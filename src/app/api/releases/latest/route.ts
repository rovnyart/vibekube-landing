import { NextResponse } from "next/server";
import { getLatestRelease } from "@/lib/releases";

export async function GET() {
  try {
    const release = await getLatestRelease();

    return NextResponse.json(
      { release },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        release: null,
        error:
          error instanceof Error
            ? error.message
            : "Could not read the Vibekube release bucket",
      },
      { status: 502 },
    );
  }
}
