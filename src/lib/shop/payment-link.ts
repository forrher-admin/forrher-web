export function envPaymentLinkForSlug(slug: string): string | undefined {
  const key = `PAYSTACK_LINK_${slug.replace(/-/g, "_").toUpperCase()}`;
  const value = process.env[key]?.trim();
  return value || undefined;
}

export function resolveProductPaymentLink(
  slug: string,
  configured?: string,
): string | undefined {
  const fromProduct = configured?.trim();
  if (fromProduct) return fromProduct;
  return envPaymentLinkForSlug(slug);
}
