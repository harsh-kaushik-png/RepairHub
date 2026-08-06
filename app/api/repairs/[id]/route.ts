import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Repair from "@/lib/models/Repair";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const repair = await Repair.findById(id);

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
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const body = await request.json();

    const repair = await Repair.findByIdAndUpdate(
      id,
      body,
      {
        new: true,
      }
    );

    if (!repair) {
      return NextResponse.json(
        {
          success: false,
          message: "Repair not found",
        },
        { status: 404 }
      );
    }

    // ==========================
    // SEND SMS WHEN COMPLETED
    // ==========================

    if (
      repair.status === "Completed" &&
      process.env.FAST2SMS_API_KEY
    ) {
      try {
        await fetch("http://localhost:3000/api/send-sms", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phone: repair.phone,
            message: `RepairHub: Hello ${repair.fullName}, your mobile repair has been completed. Please collect your mobile. Thank you.`,
          }),
        });
      } catch (smsError) {
        console.error("SMS Error:", smsError);
      }
    }

    return NextResponse.json({
      success: true,
      repair,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const repair = await Repair.findByIdAndDelete(id);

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
      message: "Repair deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}