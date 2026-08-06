import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Repair from "@/lib/models/Repair";

export async function POST(request: Request) {
  try {
    await connectDB();

    const { phone } = await request.json();

    const repair = await Repair.findOne({ phone });

    if (!repair) {
      return NextResponse.json(
        {
          success: false,
          message: "Repair not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      repair,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}