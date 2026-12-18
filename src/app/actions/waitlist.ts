"use server";

import { getShopProduct } from "@/content/shop/products";
import { createClient } from "@/lib/supabase/server";
import { shopWaitlistSchema } from "@/lib/validation";

export type WaitlistState = {
  error?: string;
  success?: string;
};

export async function joinWaitlistAction(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const emailFromForm = String(formData.get("email") ?? "").trim();
  const email = emailFromForm || user?.email || "";

  const parsed = shopWaitlistSchema.safeParse({
    email,
    product_slug: formData.get("product_slug"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Please check the form.",
    };
  }

  const product = getShopProduct(parsed.data.product_slug);
  if (!product) {
    return { error: "That product is not on the waitlist." };
  }

  try {
    const { error } = await supabase.from("shop_waitlist").insert({
      email: parsed.data.email,
      product_slug: product.slug,
    });

    if (error) {
      console.error("[shop waitlist]", error.message);
      // Still thank the visitor — do not leak whether the email already exists.
    }
  } catch (err) {
    console.error("[shop waitlist]", err);
  }

  return {
    success:
      "You are on the waitlist. We will write when this piece is ready to order.",
  };
}
