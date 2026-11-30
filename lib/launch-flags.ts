/**
 * Ad Performance and Trends are launched: on everywhere by default.
 *
 * Emergency off switch, per Vercel environment (and .env.local): set
 *   NEXT_PUBLIC_AD_PERFORMANCE_LIVE=false
 *   NEXT_PUBLIC_TRENDS_LIVE=false
 * and redeploy. The sidebar then shows "Soon" and the page sits behind a "Coming soon" card.
 * NEXT_PUBLIC_ values are built into the page, so a change needs a redeploy.
 */
const isOff = (value: string | undefined) => value?.trim().toLowerCase() === 'false';

export const AD_PERFORMANCE_LIVE = !isOff(process.env.NEXT_PUBLIC_AD_PERFORMANCE_LIVE);
export const TRENDS_LIVE = !isOff(process.env.NEXT_PUBLIC_TRENDS_LIVE);
