package presentation

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
)

type stubStats struct {
	count *int
	err   error
}

func (s stubStats) WeddingOrganizerCount(ctx context.Context) (*int, error) { return s.count, s.err }

func getStats(t *testing.T, s stubStats) *httptest.ResponseRecorder {
	t.Helper()
	rec := httptest.NewRecorder()
	NewPublicStatsHandler(s).Get(rec, httptest.NewRequest(http.MethodGet, "/api/v1/public/stats", nil))
	return rec
}

func decodeStats(t *testing.T, rec *httptest.ResponseRecorder) map[string]any {
	t.Helper()
	var env struct {
		Success bool           `json:"success"`
		Data    map[string]any `json:"data"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &env); err != nil {
		t.Fatalf("body is not JSON: %v (%s)", err, rec.Body.String())
	}
	return env.Data
}

func TestPublicStatsHandler_ShowsFlooredCount(t *testing.T) {
	twenty := 20
	rec := getStats(t, stubStats{count: &twenty})
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", rec.Code)
	}
	if got := decodeStats(t, rec)["weddingOrganizerCount"]; got != float64(20) {
		t.Fatalf("weddingOrganizerCount = %v, want 20", got)
	}
	if cc := rec.Header().Get("Cache-Control"); cc != "public, max-age=300" {
		t.Fatalf("Cache-Control = %q, want public, max-age=300", cc)
	}
}

func TestPublicStatsHandler_BelowMinimumIsNull(t *testing.T) {
	rec := getStats(t, stubStats{})
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", rec.Code)
	}
	data := decodeStats(t, rec)
	v, present := data["weddingOrganizerCount"]
	if !present || v != nil {
		t.Fatalf("weddingOrganizerCount = %v (present=%v), want explicit null", v, present)
	}
}

func TestPublicStatsHandler_ErrorIsNotCached(t *testing.T) {
	rec := getStats(t, stubStats{err: errors.New("db down")})
	if rec.Code != http.StatusInternalServerError {
		t.Fatalf("status = %d, want 500", rec.Code)
	}
	if cc := rec.Header().Get("Cache-Control"); cc == "public, max-age=300" {
		t.Fatalf("an error response must not be cached, got %q", cc)
	}
}
