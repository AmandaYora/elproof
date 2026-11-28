package infrastructure

import (
	"context"
	"database/sql"
	"elproof/internal/shared/utils"
	"strings"
	"time"

	"elproof/internal/modules/platform/domain"
	"elproof/internal/shared/pagination"
)

type MySQLTenantRepository struct {
	db *sql.DB
}

func NewMySQLTenantRepository(db *sql.DB) *MySQLTenantRepository {
	return &MySQLTenantRepository{db: db}
}

const tenantColumns = `id, business_name, owner_name, username, email, phone, city, joined_at, plan_id,
	subscription_status, subscription_expires_at, trial_ends_at, is_suspended, last_credential_reset_at,
	logo_storage_path, signup_source, onboarding_dismissed_at, created_at, updated_at`

func scanTenant(scan func(dest ...interface{}) error) (*domain.Tenant, error) {
	var t domain.Tenant
	var planID sql.NullInt64
	var status string
	var expiresAt, trialEndsAt, lastReset, onboardingDismissed sql.NullTime
	var logoStoragePath sql.NullString
	var signupSource string

	err := scan(
		&t.ID, &t.BusinessName, &t.OwnerName, &t.Username, &t.Email, &t.Phone, &t.City, &t.JoinedAt, &planID,
		&status, &expiresAt, &trialEndsAt, &t.IsSuspended, &lastReset, &logoStoragePath,
		&signupSource, &onboardingDismissed, &t.CreatedAt, &t.UpdatedAt,
	)
	if err == sql.ErrNoRows {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}

	t.SubscriptionStatus = domain.SubscriptionStatus(status)
	if planID.Valid {
		t.PlanID = &planID.Int64
	}
	if expiresAt.Valid {
		t.SubscriptionExpiresAt = &expiresAt.Time
	}
	if trialEndsAt.Valid {
		t.TrialEndsAt = &trialEndsAt.Time
	}
	if lastReset.Valid {
		t.LastCredentialResetAt = &lastReset.Time
	}
	if logoStoragePath.Valid {
		t.LogoStoragePath = &logoStoragePath.String
	}
	t.SignupSource = domain.SignupSource(signupSource)
	if onboardingDismissed.Valid {
		t.OnboardingDismissedAt = &onboardingDismissed.Time
	}
	return &t, nil
}

func (r *MySQLTenantRepository) List(ctx context.Context) ([]domain.Tenant, error) {
	rows, err := r.db.QueryContext(ctx, `SELECT `+tenantColumns+` FROM tenants ORDER BY joined_at DESC, id DESC`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var tenants []domain.Tenant
	for rows.Next() {
		t, err := scanTenant(rows.Scan)
		if err != nil {
			return nil, err
		}
		tenants = append(tenants, *t)
	}
	return tenants, rows.Err()
}

// tenantWhere turns a filter into a WHERE clause and its arguments.
func tenantWhere(f domain.TenantFilter) (string, []interface{}) {
	var conditions []string
	var args []interface{}
	if f.Search != "" {
		conditions = append(conditions, `(business_name LIKE ? OR owner_name LIKE ? OR email LIKE ?)`)
		like := "%" + utils.EscapeLike(f.Search) + "%"
		args = append(args, like, like, like)
	}
	switch {
	case f.Status == domain.FilterFrozen:
		conditions = append(conditions, `is_suspended = TRUE`)
	case f.Status != "":
		// A frozen tenant is not "Aktif" (or any other lifecycle state) while
		// frozen — same rule as the Ringkasan's counts (EP-09).
		conditions = append(conditions, `subscription_status = ? AND is_suspended = FALSE`)
		args = append(args, f.Status)
	}
	if f.PlanID != nil {
		conditions = append(conditions, `plan_id = ?`)
		args = append(args, *f.PlanID)
	}
	if f.Source == string(domain.SignupSourceSelfService) || f.Source == string(domain.SignupSourcePlatform) {
		conditions = append(conditions, `signup_source = ?`)
		args = append(args, f.Source)
	}
	if len(conditions) == 0 {
		return "", nil
	}
	return ` WHERE ` + strings.Join(conditions, " AND "), args
}

// tenantSortColumns is the sort whitelist of GET /tenants (ADR-0035). createdAt
// is the date the workspace registered (the joinedAt the row shows); status is
// the stored (hourly refreshed) subscription status; planName is replaced by a
// column ranked by plan name (billing owns the names) in the application layer.
var tenantSortColumns = map[string]pagination.SortColumn{
	"name":        pagination.Col("business_name"),
	"status":      pagination.Col("subscription_status"),
	"createdAt":   pagination.Col("joined_at"),
	"trialEndsAt": pagination.NullableCol("trial_ends_at"),
	"planName":    pagination.NullableCol("plan_id"),
}

// ListSortSpec is the whitelist and the default order of GET /tenants (today's:
// newest first).
func (r *MySQLTenantRepository) ListSortSpec() (map[string]pagination.SortColumn, pagination.Sort) {
	return tenantSortColumns, pagination.By("createdAt", true)
}

// ListPaginated backs the real `GET /tenants` list page — List above stays
// for the few callers that need every tenant.
func (r *MySQLTenantRepository) ListPaginated(ctx context.Context, params pagination.Params, f domain.TenantFilter, sort pagination.Sort) ([]domain.Tenant, int64, error) {
	where, args := tenantWhere(f)
	var total int64
	if err := r.db.QueryRowContext(ctx, `SELECT COUNT(*) FROM tenants`+where, args...).Scan(&total); err != nil {
		return nil, 0, err
	}
	rows, err := r.db.QueryContext(ctx,
		`SELECT `+tenantColumns+` FROM tenants`+where+sort.OrderBy("id")+` LIMIT ? OFFSET ?`,
		append(args, params.Limit, params.Offset())...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()
	var tenants []domain.Tenant
	for rows.Next() {
		t, err := scanTenant(rows.Scan)
		if err != nil {
			return nil, 0, err
		}
		tenants = append(tenants, *t)
	}
	return tenants, total, rows.Err()
}

func (r *MySQLTenantRepository) ListFiltered(ctx context.Context, f domain.TenantFilter) ([]domain.Tenant, error) {
	where, args := tenantWhere(f)
	rows, err := r.db.QueryContext(ctx, `SELECT `+tenantColumns+` FROM tenants`+where+` ORDER BY joined_at DESC, id DESC`, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var tenants []domain.Tenant
	for rows.Next() {
		t, err := scanTenant(rows.Scan)
		if err != nil {
			return nil, err
		}
		tenants = append(tenants, *t)
	}
	return tenants, rows.Err()
}

func (r *MySQLTenantRepository) FindByID(ctx context.Context, id int64) (*domain.Tenant, error) {
	row := r.db.QueryRowContext(ctx, `SELECT `+tenantColumns+` FROM tenants WHERE id = ? LIMIT 1`, id)
	return scanTenant(row.Scan)
}

func (r *MySQLTenantRepository) Create(ctx context.Context, tenant *domain.Tenant) error {
	result, err := r.db.ExecContext(ctx,
		`INSERT INTO tenants (business_name, owner_name, username, email, phone, city, joined_at, plan_id, subscription_status, trial_ends_at, signup_source)
		 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		tenant.BusinessName, tenant.OwnerName, tenant.Username, tenant.Email, tenant.Phone, tenant.City,
		tenant.JoinedAt, tenant.PlanID, string(tenant.SubscriptionStatus), tenant.TrialEndsAt,
		signupSourceOrDefault(tenant.SignupSource),
	)
	if err != nil {
		return err
	}
	id, err := result.LastInsertId()
	if err != nil {
		return err
	}
	tenant.ID = id
	return nil
}

func (r *MySQLTenantRepository) Update(ctx context.Context, tenant *domain.Tenant) error {
	_, err := r.db.ExecContext(ctx,
		`UPDATE tenants SET business_name = ?, owner_name = ?, email = ?, phone = ?, city = ? WHERE id = ?`,
		tenant.BusinessName, tenant.OwnerName, tenant.Email, tenant.Phone, tenant.City, tenant.ID,
	)
	return err
}

func (r *MySQLTenantRepository) UpdateLogo(ctx context.Context, id int64, logoStoragePath *string) error {
	_, err := r.db.ExecContext(ctx, `UPDATE tenants SET logo_storage_path = ? WHERE id = ?`, logoStoragePath, id)
	return err
}

func (r *MySQLTenantRepository) SetSuspended(ctx context.Context, id int64, suspended bool) error {
	_, err := r.db.ExecContext(ctx, `UPDATE tenants SET is_suspended = ? WHERE id = ?`, suspended, id)
	return err
}

// SetSubscriptionStatus refreshes the cached status column (the status
// sweeper; the lifecycle itself is computed from dates).
func (r *MySQLTenantRepository) SetSubscriptionStatus(ctx context.Context, id int64, status domain.SubscriptionStatus) error {
	_, err := r.db.ExecContext(ctx, `UPDATE tenants SET subscription_status = ? WHERE id = ?`, string(status), id)
	return err
}

func (r *MySQLTenantRepository) SetCredentialResetAt(ctx context.Context, id int64, when time.Time) error {
	_, err := r.db.ExecContext(ctx, `UPDATE tenants SET last_credential_reset_at = ? WHERE id = ?`, when, id)
	return err
}

func (r *MySQLTenantRepository) UpdateSubscription(ctx context.Context, id int64, planID int64, status domain.SubscriptionStatus, expiresAt time.Time) error {
	_, err := r.db.ExecContext(ctx,
		`UPDATE tenants SET plan_id = ?, subscription_status = ?, subscription_expires_at = ? WHERE id = ?`,
		planID, string(status), expiresAt, id,
	)
	return err
}

func signupSourceOrDefault(s domain.SignupSource) string {
	if s == "" {
		return string(domain.SignupSourcePlatform)
	}
	return string(s)
}

// CreateForSignup inserts a self-service tenant and records it on its signup
// row in one transaction, so a crash can never leave a tenant no signup
// owns. ok=false (nothing written) when the signup already has a tenant.
func (r *MySQLTenantRepository) CreateForSignup(ctx context.Context, tenant *domain.Tenant, signupID int64) (bool, error) {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return false, err
	}
	defer func() { _ = tx.Rollback() }()
	res, err := tx.ExecContext(ctx,
		`INSERT INTO tenants (business_name, owner_name, username, email, phone, city, joined_at, plan_id, subscription_status, trial_ends_at, signup_source)
		 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		tenant.BusinessName, tenant.OwnerName, tenant.Username, tenant.Email, tenant.Phone, tenant.City,
		tenant.JoinedAt, tenant.PlanID, string(tenant.SubscriptionStatus), tenant.TrialEndsAt,
		signupSourceOrDefault(tenant.SignupSource),
	)
	if err != nil {
		return false, err
	}
	id, err := res.LastInsertId()
	if err != nil {
		return false, err
	}
	upd, err := tx.ExecContext(ctx,
		`UPDATE signup_requests SET tenant_id = ? WHERE id = ? AND tenant_id IS NULL`, id, signupID)
	if err != nil {
		return false, err
	}
	if n, err := upd.RowsAffected(); err != nil || n != 1 {
		return false, err
	}
	if err := tx.Commit(); err != nil {
		return false, err
	}
	tenant.ID = id
	return true, nil
}

// UpdateUsername replaces the Owner username recorded on a tenant.
func (r *MySQLTenantRepository) UpdateUsername(ctx context.Context, id int64, username string) error {
	_, err := r.db.ExecContext(ctx, `UPDATE tenants SET username = ? WHERE id = ?`, username, id)
	return err
}

// UpdateProfile is the WO Owner's own edit (Lengkapi Profil): business
// name, WhatsApp number and city only.
func (r *MySQLTenantRepository) UpdateProfile(ctx context.Context, id int64, businessName, phone, city string) error {
	_, err := r.db.ExecContext(ctx,
		`UPDATE tenants SET business_name = ?, phone = ?, city = ? WHERE id = ?`, businessName, phone, city, id)
	return err
}

// GetBusinessDetails returns the tenant's details; an unset tenant has none
// (the zero value), not an error.
func (r *MySQLTenantRepository) GetBusinessDetails(ctx context.Context, tenantID int64) (domain.BusinessDetails, error) {
	var d domain.BusinessDetails
	err := r.db.QueryRowContext(ctx,
		`SELECT address, bank_name, bank_account_number, bank_account_holder FROM tenant_business_details WHERE tenant_id = ?`, tenantID,
	).Scan(&d.Address, &d.BankName, &d.BankAccountNumber, &d.BankAccountHolder)
	if err == sql.ErrNoRows {
		return domain.BusinessDetails{}, nil
	}
	return d, err
}

func (r *MySQLTenantRepository) SaveBusinessDetails(ctx context.Context, tenantID int64, d domain.BusinessDetails) error {
	_, err := r.db.ExecContext(ctx,
		`INSERT INTO tenant_business_details (tenant_id, address, bank_name, bank_account_number, bank_account_holder)
		 VALUES (?, ?, ?, ?, ?)
		 ON DUPLICATE KEY UPDATE address = VALUES(address), bank_name = VALUES(bank_name),
		   bank_account_number = VALUES(bank_account_number), bank_account_holder = VALUES(bank_account_holder)`,
		tenantID, d.Address, d.BankName, d.BankAccountNumber, d.BankAccountHolder)
	return err
}

// GetQuoteSettings reads the Penawaran part of the business details. A tenant
// without a row, or with no document code yet, is not found.
func (r *MySQLTenantRepository) GetQuoteSettings(ctx context.Context, tenantID int64) (domain.QuoteSettings, bool, error) {
	var q domain.QuoteSettings
	var terms sql.NullString
	err := r.db.QueryRowContext(ctx,
		`SELECT document_code, is_pkp, default_quote_validity_days, default_terms_text
		 FROM tenant_business_details WHERE tenant_id = ?`, tenantID,
	).Scan(&q.DocumentCode, &q.IsPKP, &q.DefaultValidityDays, &terms)
	if err == sql.ErrNoRows {
		return domain.QuoteSettings{}, false, nil
	}
	if err != nil {
		return domain.QuoteSettings{}, false, err
	}
	q.DefaultTermsText = terms.String
	return q, q.DocumentCode != "", nil
}

// SaveQuoteSettings upserts only the Penawaran columns; the address and bank
// account of the same row are left alone.
func (r *MySQLTenantRepository) SaveQuoteSettings(ctx context.Context, tenantID int64, q domain.QuoteSettings) error {
	_, err := r.db.ExecContext(ctx,
		`INSERT INTO tenant_business_details (tenant_id, document_code, is_pkp, default_quote_validity_days, default_terms_text)
		 VALUES (?, ?, ?, ?, ?)
		 ON DUPLICATE KEY UPDATE document_code = VALUES(document_code), is_pkp = VALUES(is_pkp),
		   default_quote_validity_days = VALUES(default_quote_validity_days), default_terms_text = VALUES(default_terms_text)`,
		tenantID, q.DocumentCode, q.IsPKP, q.DefaultValidityDays, q.DefaultTermsText)
	return err
}

// FreeGrantTenantIDs returns tenants whose current paid period (the date their
// subscription ends) was set by a manual activation with a non-revenue reason.
// A later paid renewal moves the end date, so the tenant counts again.
func (r *MySQLTenantRepository) FreeGrantTenantIDs(ctx context.Context) (map[int64]bool, error) {
	rows, err := r.db.QueryContext(ctx, `
		SELECT DISTINCT t.id FROM tenants t
		JOIN manual_activations m ON m.tenant_id = t.id AND DATE(m.expires_at) = DATE(t.subscription_expires_at)
		WHERE m.reason IN ('compensation', 'trial_extension', 'internal')`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := map[int64]bool{}
	for rows.Next() {
		var id int64
		if err := rows.Scan(&id); err != nil {
			return nil, err
		}
		out[id] = true
	}
	return out, rows.Err()
}

// CountPublicWorkspaces is the real number of workspaces the public pages may
// count as registered wedding organizers: not frozen by the platform team and
// not marked internal/demo by a manual activation. Billing lapses (read-only,
// past due, trialing) still count as registered; the claim says "terdaftar".
func (r *MySQLTenantRepository) CountPublicWorkspaces(ctx context.Context) (int, error) {
	var n int
	err := r.db.QueryRowContext(ctx, `
		SELECT COUNT(*) FROM tenants t
		WHERE t.is_suspended = 0
		  AND NOT EXISTS (
		    SELECT 1 FROM manual_activations m
		    WHERE m.tenant_id = t.id AND m.reason = 'internal'
		  )`).Scan(&n)
	return n, err
}

func (r *MySQLTenantRepository) JoinedSince(ctx context.Context, since time.Time) ([]time.Time, error) {
	rows, err := r.db.QueryContext(ctx, `SELECT joined_at FROM tenants WHERE joined_at >= ? ORDER BY joined_at`, since)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []time.Time
	for rows.Next() {
		var t time.Time
		if err := rows.Scan(&t); err != nil {
			return nil, err
		}
		out = append(out, t)
	}
	return out, rows.Err()
}

func (r *MySQLTenantRepository) NamesByIDs(ctx context.Context, ids []int64) (map[int64]string, error) {
	out := map[int64]string{}
	if len(ids) == 0 {
		return out, nil
	}
	rows, err := r.db.QueryContext(ctx, `SELECT id, business_name FROM tenants WHERE id IN (`+utils.Placeholders(len(ids))+`)`, utils.Int64Args(ids)...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	for rows.Next() {
		var id int64
		var name string
		if err := rows.Scan(&id, &name); err != nil {
			return nil, err
		}
		out[id] = name
	}
	return out, rows.Err()
}

// SearchIDsByName returns the ids of up to limit tenants whose business name
// contains text (billing's transaction search by tenant name).
func (r *MySQLTenantRepository) SearchIDsByName(ctx context.Context, text string, limit int) ([]int64, error) {
	rows, err := r.db.QueryContext(ctx,
		`SELECT id FROM tenants WHERE business_name LIKE ? ORDER BY id LIMIT ?`, "%"+utils.EscapeLike(text)+"%", limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var ids []int64
	for rows.Next() {
		var id int64
		if err := rows.Scan(&id); err != nil {
			return nil, err
		}
		ids = append(ids, id)
	}
	return ids, rows.Err()
}

// SetOnboardingDismissed records that the Owner closed the checklist.
func (r *MySQLTenantRepository) SetOnboardingDismissed(ctx context.Context, id int64, when time.Time) error {
	_, err := r.db.ExecContext(ctx, `UPDATE tenants SET onboarding_dismissed_at = ? WHERE id = ?`, when, id)
	return err
}
