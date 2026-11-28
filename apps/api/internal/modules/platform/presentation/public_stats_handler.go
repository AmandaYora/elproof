package presentation

import (
	"context"
	"net/http"

	"elproof/internal/shared/logger"
	"elproof/internal/shared/response"
)

// PublicStatsReader is what the handler needs from the application layer.
type PublicStatsReader interface {
	WeddingOrganizerCount(ctx context.Context) (*int, error)
}

// PublicStatsHandler serves the one number the public pages may claim:
// GET /api/v1/public/stats. Unauthenticated by design (marketing content, no
// tenant data); the answer is a single, already-floored figure.
type PublicStatsHandler struct {
	stats PublicStatsReader
}

func NewPublicStatsHandler(stats PublicStatsReader) *PublicStatsHandler {
	return &PublicStatsHandler{stats: stats}
}

type publicStatsResponse struct {
	// WeddingOrganizerCount is null while the real count is under the minimum:
	// the page then drops the claim instead of inflating it.
	WeddingOrganizerCount *int `json:"weddingOrganizerCount"`
}

// Get answers with the floored count (or null). Cached for five minutes so a
// burst of visitors does not hit the database; an error is never cached.
func (h *PublicStatsHandler) Get(w http.ResponseWriter, r *http.Request) {
	count, err := h.stats.WeddingOrganizerCount(r.Context())
	if err != nil {
		logger.Error("platform: public stats: %v", err)
		response.Error(w, http.StatusInternalServerError, "Gagal memuat data", nil)
		return
	}
	w.Header().Set("Cache-Control", "public, max-age=300")
	response.OK(w, "ok", publicStatsResponse{WeddingOrganizerCount: count})
}
