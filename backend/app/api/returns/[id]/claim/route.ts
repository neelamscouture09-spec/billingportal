import { NextRequest, NextResponse } from "next/server";
import { corsHeaders, corsOptions } from "../../../../../lib/cors";

export const OPTIONS = (req: NextRequest) => corsOptions(req);

export async function POST(req: NextRequest) {
  return NextResponse.json({
    success: false,
    error: "Use the return receipt in Billing to claim the credit.",
  }, { status: 410, headers: corsHeaders(req) });
}
