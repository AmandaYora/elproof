import { useEffect, useState } from "react";
import { fetchPublicStats } from "@/modules/homepage/services/stats.service";

/**
 * The lowest number the page ever claims. The API already answers null below it; this second check only stops a faulty
 * answer (a count under 20) from turning into a smaller claim than "20+". It never raises or rounds the number.
 */
export const MIN_SHOWN_WEDDING_ORGANIZERS = 20;

/**
 * How many wedding organizers use ElProof, for the "20+" band. Null while loading, when the API fails or answers in
 * another shape, and when there is nothing honest to show: the band is then simply absent from the page.
 */
export function useWeddingOrganizerCount(): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublicStats(controller.signal)
      .then((stats) => {
        const n = stats.weddingOrganizerCount;
        setCount(n !== null && n >= MIN_SHOWN_WEDDING_ORGANIZERS ? n : null);
      })
      .catch(() => {
        // No number is better than a wrong one: the band stays out.
      });
    return () => controller.abort();
  }, []);

  return count;
}
