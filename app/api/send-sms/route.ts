import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const { phone, message } = await request.json();

    const apiKey = process.env.FAST2SMS_API_KEY;

    const response = await axios.post(
      "https://www.fast2sms.com/dev/bulkV2",
      {
        route: "q",
        message,
        language: "english",
        flash: 0,
        numbers: phone,
      },
      {
        headers: {
          authorization: apiKey,
          "Content-Type": "application/json",
        },
      }
    );

    return NextResponse.json({
      success: true,
      data: response.data,
    });
  } catch (error: any) {
    console.error(error.response?.data || error);

    return NextResponse.json(
      {
        success: false,
        error: error.response?.data || "SMS Failed",
      },
      { status: 500 }
    );
  }
}