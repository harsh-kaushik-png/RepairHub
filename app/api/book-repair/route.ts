import { repairSchema } from "@/lib/validations/repair";
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Repair from "@/lib/models/Repair";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

const validation = repairSchema.safeParse(body);

if (!validation.success) {
  return NextResponse.json(
    {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    },
    { status: 400 }
  );
}

const repair = await Repair.create(validation.data);

    return NextResponse.json(
      {
        success: true,
        message: "Repair booked successfully",
        repair,
      },
      { status: 201 }
    );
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