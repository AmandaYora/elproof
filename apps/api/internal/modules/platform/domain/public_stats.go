package domain

const (
	// PublicWeddingOrganizerMinimum is the least real count at which the
	// public pages may claim a number at all.
	PublicWeddingOrganizerMinimum = 20
	// publicWeddingOrganizerStep is the rounding step: the claim is always
	// floored to a multiple of it so it can never be above reality.
	publicWeddingOrganizerStep = 10
)

// PublicWeddingOrganizerCount turns the real number of registered wedding
// organizer workspaces into the figure the public pages may show ("20+").
// It floors to a multiple of ten and reports show=false below the minimum,
// so the page drops the claim instead of inflating it.
func PublicWeddingOrganizerCount(real int) (count int, show bool) {
	if real < PublicWeddingOrganizerMinimum {
		return 0, false
	}
	return real / publicWeddingOrganizerStep * publicWeddingOrganizerStep, true
}
