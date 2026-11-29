import { NextResponse } from "next/server";
import { getPortfolioData, savePortfolioData } from "@/lib/content-store";
import { PortfolioData } from "@/types/portfolio";

export async function GET() {
  try {
    const data = getPortfolioData();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to load content" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    // Verify auth header or cookie if present
    const cookieHeader = request.headers.get("cookie") || "";
    const hasAdminCookie = cookieHeader.includes("portfolio_admin_token=");
    const hasAuthHeader = authHeader?.startsWith("Bearer ");

    if (!hasAdminCookie && !hasAuthHeader) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const payload = (await request.json()) as PortfolioData;
    if (!payload.settings || !payload.practices || !payload.projects) {
      return NextResponse.json({ error: "Invalid data schema" }, { status: 400 });
    }

    const success = savePortfolioData(payload);
    if (!success) {
      return NextResponse.json({ error: "Failed to persist data" }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: payload });
  } catch (error) {
    return NextResponse.json({ error: "Server error updating content" }, { status: 500 });
  }
}
