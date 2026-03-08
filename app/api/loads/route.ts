import { NextResponse } from "next/server";
import { mockLoads } from "@/app/lib/mockData";

export async function GET() {
  return NextResponse.json({
    loads: mockLoads,
    totalResults: 69,
    similarResults: 812,
    laneRate: { rate: 1178, perMile: 1.81 },
    triHaul: 1065,
  });
}
