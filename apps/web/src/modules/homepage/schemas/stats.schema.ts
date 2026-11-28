import { z } from "zod";

/**
 * GET /api/v1/public/stats. `weddingOrganizerCount` is already rounded down to a multiple of 10 by the API, and is
 * null while the real count is below the threshold the API decides (20). The page only displays it, never computes it.
 */
export const publicStatsSchema = z.object({
  weddingOrganizerCount: z.number().int().nonnegative().nullable(),
});

export type PublicStats = z.infer<typeof publicStatsSchema>;
