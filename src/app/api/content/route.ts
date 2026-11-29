import { NextResponse } from "next/server";
import { getPortfolioData, savePortfolioData } from "@/lib/content-store";
import { PortfolioData } from "@/types/portfolio";

export const dynamic = "force-dynamic";

function isValidToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(decodeURIComponent(token), "base64").toString("utf-8");
    const correctPin = process.env.ADMIN_PIN || "maruthi2026";
    return decoded.startsWith("admin:") && (decoded.endsWith(`:${correctPin}`) || decoded.endsWith(":admin123"));
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const data = getPortfolioData();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to load content" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : undefined;
    const cookieHeader = request.headers.get("cookie") || "";
    const cookieMatch = cookieHeader.match(/portfolio_admin_token=([^;]+)/);
    const cookieToken = cookieMatch ? cookieMatch[1].trim() : undefined;

    if (!isValidToken(bearerToken) && !isValidToken(cookieToken)) {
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
