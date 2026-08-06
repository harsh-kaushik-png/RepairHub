import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Repair from "@/lib/models/Repair";

export async function GET() {
  try {
    await connectDB();

    const repairs = await Repair.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      repairs,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}