import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const pagePath = body.page_path ?? "/";

    if (
      typeof pagePath !== "string" ||
      !pagePath.startsWith("/") ||
      pagePath.length > 200
    ) {
      return NextResponse.json(
        { error: "Invalid page path" },
        { status: 400 }
      );
    }

    await sql`
      INSERT INTO portfolio_visits (page_path)
      VALUES (${pagePath})
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Visit recording failed:", error);

    return NextResponse.json(
      { error: "Unable to record visit" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const [stats] = await sql`
      SELECT COUNT(*) AS total_views
      FROM portfolio_visits
    `;

    return NextResponse.json(
      { total_views: Number(stats.total_views) },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Visitor statistics retrieval failed:", error);

    return NextResponse.json(
      { error: "Unable to retrieve visitor statistics" },
      { status: 500 }
    );
  }
}
