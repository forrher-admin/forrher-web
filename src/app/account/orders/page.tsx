import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { Order } from "@/lib/types";

export const instant = false;

export const metadata = {
  title: "Orders",
  description: "Your ForrHer checkout history.",
};

const statusLabel: Record<Order["status"], string> = {
  checkout_started: "Checkout started",
  paid: "Paid",
  cancelled: "Cancelled",
};

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/account/login");

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[orders list]", error.message);
  }

  const orders = (data ?? []) as Order[];

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl text-mocha">Orders</h1>
      <p className="mt-3 text-base text-muted">
        Checkout notes from Paystack payment links. Full paid confirmation will
        appear here once Paystack webhooks are connected.
      </p>

      {error ? (
        <p className="mt-8 text-base text-muted">
          Orders are not available yet. Run the orders SQL migration in Supabase
          to enable this list.
        </p>
      ) : orders.length === 0 ? (
        <p className="mt-8 text-base text-muted">
          No checkouts yet.{" "}
          <Link
            href="/shop"
            className="text-mocha underline underline-offset-4"
          >
            Visit the shop
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {orders.map((order) => (
            <li
              key={order.id}
              className="rounded-2xl border border-border bg-cream/50 px-4 py-4"
            >
              <p className="text-sm text-gold">{statusLabel[order.status]}</p>
              <p className="mt-1 font-heading text-xl text-mocha">
                {order.product_title}
              </p>
              <p className="mt-2 text-sm text-muted">
                {order.amount_label} ·{" "}
                {new Date(order.created_at).toLocaleString()}
              </p>
              <Link
                href={`/shop/${order.product_slug}`}
                className="mt-3 inline-flex min-h-11 items-center text-base text-mocha underline underline-offset-4"
              >
                View product
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-8">
        <Link
          href="/account"
          className="text-base text-muted underline underline-offset-4"
        >
          Back to account
        </Link>
      </p>
    </section>
  );
}
