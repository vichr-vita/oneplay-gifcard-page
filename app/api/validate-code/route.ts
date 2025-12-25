import { NextRequest, NextResponse } from "next/server";

const CORRECT_CODE = process.env.CORRECT_CODE;
const GIFT_CARD_LINK = process.env.GIFT_CARD_LINK;

export async function POST(request: NextRequest) {
  try {
    if (!GIFT_CARD_LINK) {
      console.error("GIFT_CARD_LINK environment variable is not set");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 },
      );
    }

    if (!CORRECT_CODE) {
      console.error("CORRECT_CODE environment variable is not set");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 },
      );
    }

    const { code } = await request.json();

    if (!code || typeof code !== "string") {
      return NextResponse.json({ error: "Code is required" }, { status: 400 });
    }

    const upperCode = code.toUpperCase().trim();

    if (upperCode.length !== 6) {
      return NextResponse.json(
        { error: "Code must be 6 letters" },
        { status: 400 },
      );
    }

    if (upperCode === CORRECT_CODE) {
      return NextResponse.json({
        success: true,
        giftCardLink: GIFT_CARD_LINK,
      });
    } else {
      return NextResponse.json(
        { error: "Špatný kód. Zkus to znovu!" },
        { status: 401 },
      );
    }
  } catch (error) {
    console.error("Error validating code:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
