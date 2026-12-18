"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { saveItemSchema } from "@/lib/validation";

export async function saveItemAction(input: unknown) {
  const parsed = saveItemSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, message: "Could not save that item." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false as const, message: "Please sign in to save items." };
  }

  const row = {
    user_id: user.id,
    item_type: parsed.data.item_type,
    item_key: parsed.data.item_key,
    title: parsed.data.title,
    href: parsed.data.href,
  };

  // Prefer insert; treat unique conflict as already saved. Upsert alone needs
  // UPDATE grants that older databases may not have yet.
  const { error: insertError } = await supabase.from("saved_items").insert(row);

  if (insertError) {
    if (insertError.code === "23505") {
      const { error: updateError } = await supabase
        .from("saved_items")
        .update({
          title: row.title,
          href: row.href,
        })
        .eq("user_id", user.id)
        .eq("item_type", row.item_type)
        .eq("item_key", row.item_key);

      if (updateError) {
        console.error("[saved items update]", updateError.message);
        // Unique row already exists — treat as saved even if title update fails.
        revalidatePath("/account");
        revalidatePath("/account/saved");
        return { ok: true as const, message: "Already saved to your account." };
      }

      revalidatePath("/account");
      revalidatePath("/account/saved");
      return { ok: true as const, message: "Saved to your account." };
    }

    console.error("[saved items insert]", insertError.message, insertError.code);
    return { ok: false as const, message: "Saving failed. Please try again." };
  }

  revalidatePath("/account");
  revalidatePath("/account/saved");
  return { ok: true as const, message: "Saved to your account." };
}

export async function removeSavedItemAction(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false as const, message: "Please sign in." };
  }

  const { error } = await supabase
    .from("saved_items")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { ok: false as const, message: "Could not remove that item." };
  }

  revalidatePath("/account/saved");
  revalidatePath("/account");
  return { ok: true as const, message: "Removed." };
}
