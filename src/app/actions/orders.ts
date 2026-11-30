"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getShopProduct } from "@/content/shop/products";
import { resolveProductPaymentLink } from "@/lib/shop/payment-link";
import { createClient } from "@/lib/supabase/server";

export async function startCheckoutAction(formData: FormData) {
  const slug = String(formData.get("product_slug") ?? "").trim();
  const product = getShopProduct(slug);

  if (!product) {
    redirect("/shop");
  }

  const paymentLink = resolveProductPaymentLink(slug, product.paymentLink);
  if (!paymentLink) {
    redirect(`/shop/${slug}`);
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { error } = await supabase.from("orders").insert({
      user_id: user.id,
      product_slug: product.slug,
      product_title: product.name,
      amount_label: product.priceLabel,
      status: "checkout_started",
    });

    if (error) {
      // Table may not exist yet — still send the shopper to Paystack.
      console.error("[orders checkout]", error.message);
    } else {
      revalidatePath("/account");
      revalidatePath("/account/orders");
    }
  }

  redirect(paymentLink);
}
