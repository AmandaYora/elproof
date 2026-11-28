import { httpClient } from "@/shared/services/http-client";
import { API } from "@/shared/services/api-endpoints";
import { publicStatsSchema, type PublicStats } from "@/modules/homepage/schemas/stats.schema";

/** The public numbers of the Beranda. Throws when the API is unreachable or answers in another shape. */
export async function fetchPublicStats(signal?: AbortSignal): Promise<PublicStats> {
  const res = await httpClient.get(API.public.stats, { signal });
  return publicStatsSchema.parse(res.data.data);
}
