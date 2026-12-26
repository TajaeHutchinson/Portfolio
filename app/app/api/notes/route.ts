
import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const displayName =
      typeof body.display_name === "string"
        ? body.display_name.trim()
        : null;

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (
      !message ||
      message.length > 1000 ||
      (displayName !== null && displayName.length > 80)
    ) {
      return NextResponse.json(
        { error: "Invalid name or message" },
        { status: 400 }
      );
    }

    await sql`
      INSERT INTO portfolio_notes (display_name, message)
      VALUES (${displayName || null}, ${message})
    `;

    return NextResponse.json(
      { success: true, message: "Note submitted for review" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Note submission failed:", error);

    return NextResponse.json(
      { error: "Unable to submit note" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const notes = await sql`
      SELECT id, display_name, message, submitted_at
      FROM portfolio_notes
      WHERE is_approved = TRUE
      ORDER BY submitted_at DESC
    `;

    return return NextResponse.json(notes);
  } catch (error) {
    console.error("Approved notes retrieval failed:", error);

    return NextResponse.json(
      { error: "Unable to retrieve notes" },
      { status: 500 }
    );
  }
}
