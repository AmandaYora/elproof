package application

import (
	"context"

	"elproof/internal/modules/platform/domain"
)

// WorkspaceCounter is the port the public stats read through: how many
// workspaces count as registered wedding organizers (not frozen by the
// platform team, not marked internal/demo).
type WorkspaceCounter interface {
	CountPublicWorkspaces(ctx context.Context) (int, error)
}

// PublicStatsService answers the one number the public pages may claim. The
// frontend only displays it, never computes it.
type PublicStatsService struct {
	counter WorkspaceCounter
}

func NewPublicStatsService(counter WorkspaceCounter) *PublicStatsService {
	return &PublicStatsService{counter: counter}
}

// WeddingOrganizerCount returns the floored claim, or nil when the real count
// is below the minimum (the page then drops the section).
func (s *PublicStatsService) WeddingOrganizerCount(ctx context.Context) (*int, error) {
	real, err := s.counter.CountPublicWorkspaces(ctx)
	if err != nil {
		return nil, err
	}
	count, show := domain.PublicWeddingOrganizerCount(real)
	if !show {
		return nil, nil
	}
	return &count, nil
}
