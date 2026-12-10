export function checkoutPath(planId: string): string {
  return `/checkout?plan=${encodeURIComponent(planId)}`;
}

export function checkoutLoginPath(planId: string): string {
  const params = new URLSearchParams({ redirect: checkoutPath(planId), plan: planId });
  return `/login?${params.toString()}`;
}