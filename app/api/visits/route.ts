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
  INSERT INTO portfolio_visit_stats (
    id,
    lifetime_visits,
    monthly_visits,
    month_start
  )
  VALUES (
    1,
    1,
    1,
    DATE_TRUNC('month', CURRENT_DATE)::DATE
  )
  ON CONFLICT (id)
  DO UPDATE SET
    lifetime_visits =
      portfolio_visit_stats.lifetime_visits + 1,

    monthly_visits =
      CASE
        WHEN portfolio_visit_stats.month_start =
          DATE_TRUNC('month', CURRENT_DATE)::DATE
        THEN portfolio_visit_stats.monthly_visits + 1
        ELSE 1
      END,

    month_start =
      DATE_TRUNC('month', CURRENT_DATE)::DATE

  RETURNING lifetime_visits, monthly_visits
`;

    return NextResponse.json({
  success: true,
  total_views: Number(stats.lifetime_visits),
  monthly_views: Number(stats.monthly_visits),
});
  } catch (error) {
    console.error("Visitor statistics retrieval failed:", error);

    return NextResponse.json(
      { error: "Unable to retrieve visitor statistics" },
      { status: 500 }
    );
  }
}
