import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

// Initialize a singleton instance if needed, or just standard new PrismaClient()
const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, phone, serviceSelected, details } = body;

    const newOrder = await prisma.order.create({
      data: {
        customerName,
        phone,
        serviceSelected,
        details
      }
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error("Failed to create order:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
