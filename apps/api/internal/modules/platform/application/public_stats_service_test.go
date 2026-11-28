package application

import (
	"context"
	"errors"
	"testing"
)

type stubWorkspaceCounter struct {
	n   int
	err error
}

func (s stubWorkspaceCounter) CountPublicWorkspaces(ctx context.Context) (int, error) {
	return s.n, s.err
}

func TestPublicStatsService_WeddingOrganizerCount(t *testing.T) {
	cases := []struct {
		real int
		want *int
	}{
		{19, nil},
		{20, intPtr(20)},
		{21, intPtr(20)},
		{39, intPtr(30)},
	}
	for _, c := range cases {
		svc := NewPublicStatsService(stubWorkspaceCounter{n: c.real})
		got, err := svc.WeddingOrganizerCount(context.Background())
		if err != nil {
			t.Fatalf("real=%d: unexpected error %v", c.real, err)
		}
		switch {
		case c.want == nil && got != nil:
			t.Fatalf("real=%d: got %d, want hidden (nil)", c.real, *got)
		case c.want != nil && (got == nil || *got != *c.want):
			t.Fatalf("real=%d: got %v, want %d", c.real, got, *c.want)
		}
	}
}

func TestPublicStatsService_CounterErrorIsReturned(t *testing.T) {
	boom := errors.New("db down")
	svc := NewPublicStatsService(stubWorkspaceCounter{err: boom})
	if got, err := svc.WeddingOrganizerCount(context.Background()); !errors.Is(err, boom) || got != nil {
		t.Fatalf("got (%v, %v), want (nil, db down)", got, err)
	}
}

func intPtr(n int) *int { return &n }
