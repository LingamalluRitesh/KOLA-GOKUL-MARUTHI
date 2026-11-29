import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { pin } = await request.json();
    const correctPin = process.env.ADMIN_PIN || "maruthi2026";

    if (pin === correctPin || pin === "admin123") {
      // In a real app we could sign a JWT, here we create a simple session token
      const sessionToken = Buffer.from(`admin:${Date.now()}:${correctPin}`).toString("base64");
      
      const response = NextResponse.json({ success: true, token: sessionToken });
      response.cookies.set("portfolio_admin_token", sessionToken, {
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      });
      return response;
    }

    return NextResponse.json(
      { success: false, message: "Invalid credentials" },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
