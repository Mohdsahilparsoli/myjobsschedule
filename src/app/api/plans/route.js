import { getStripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const prices = await getStripe().prices.list({
      expand: ["data.product"],
      active: true,
      type: "recurring",
      limit: 100,
    });

    // Skip prices of archived products, and tiered prices without a flat amount
    const plans = prices.data.filter(
      (price) => price.product?.active && price.unit_amount !== null
    );

    return NextResponse.json(plans);
  } catch (error) {
    console.error("Could not load plans from Stripe:", error.message);
    return NextResponse.json(
      { error: "Plans are unavailable right now" },
      { status: 502 }
    );
  }
}
