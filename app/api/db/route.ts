import { NextRequest, NextResponse } from "next/server";
import { POST as handleAIPost } from "./ai";

export async function GET() {
  return NextResponse.json({ message: "Hello from DB API!" });
}

export async function POST(req: NextRequest) {
  return handleAIPost(req);
}


