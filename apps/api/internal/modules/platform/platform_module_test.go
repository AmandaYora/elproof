package platform

import (
	"context"
	"net/http"
	"net/http/httptest"
	"testing"

	"elproof/internal/modules/platform/presentation"
)

type stubStatsReader struct{ called bool }

func (s *stubStatsReader) WeddingOrganizerCount(ctx context.Context) (*int, error) {
	s.called = true
	return nil, nil
}

// The public stats route answers without any Authorization header (it is
// registered outside `authed`) and only to GET.
func TestPublicRoutes_StatsTanpaSesiDanHanyaGet(t *testing.T) {
	stats := &stubStatsReader{}
	mux := http.NewServeMux()
	registerPublicRoutes(mux, publicHandlers{stats: presentation.NewPublicStatsHandler(stats)})

	w := httptest.NewRecorder()
	mux.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/api/v1/public/stats", nil))
	if w.Code != http.StatusOK || !stats.called {
		t.Fatalf("GET status = %d (called=%v), want 200 tanpa sesi", w.Code, stats.called)
	}

	for _, method := range []string{http.MethodPost, http.MethodPut, http.MethodPatch, http.MethodDelete} {
		stats.called = false
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, httptest.NewRequest(method, "/api/v1/public/stats", nil))
		if w.Code != http.StatusMethodNotAllowed {
			t.Fatalf("%s status = %d, want 405", method, w.Code)
		}
		if stats.called {
			t.Fatalf("%s mencapai service; harus ditolak sebelum kueri", method)
		}
	}
}
