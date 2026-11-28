package domain

import "testing"

// The public "20+ wedding organizer" claim is never above reality: the real
// count is floored to a multiple of 10 and nothing is shown below 20.
func TestPublicWeddingOrganizerCount(t *testing.T) {
	cases := []struct {
		name string
		real int
		want int
		show bool
	}{
		{"nol", 0, 0, false},
		{"negatif dianggap nol", -3, 0, false},
		{"satu di bawah ambang", 19, 0, false},
		{"tepat di ambang", 20, 20, true},
		{"satu di atas ambang", 21, 20, true},
		{"akhir kelipatan sepuluh", 29, 20, true},
		{"kelipatan berikutnya", 30, 30, true},
		{"ratusan", 137, 130, true},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			got, show := PublicWeddingOrganizerCount(c.real)
			if got != c.want || show != c.show {
				t.Fatalf("PublicWeddingOrganizerCount(%d) = (%d, %v), want (%d, %v)", c.real, got, show, c.want, c.show)
			}
			if show && got > c.real {
				t.Fatalf("angka %d melebihi kenyataan %d", got, c.real)
			}
		})
	}
}
