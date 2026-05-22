import { NextRequest, NextResponse } from "next/server";
import { sendCareer } from "./sendCareer";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    const formData = new FormData();
    formData.set("fullname", data.fullname || "");
    formData.set("email", data.email || "");
    formData.set("phone", data.phone || "");
    formData.set("address", data.address || "");
    formData.set("message", data.message || "");
    formData.set("cvUrls", Array.isArray(data.cvUrls) ? data.cvUrls.join(",") : "");

    await sendCareer(formData);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Career email API error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
