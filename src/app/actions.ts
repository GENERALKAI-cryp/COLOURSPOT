"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function markOrderCompleted(orderId: string) {
  try {
    await prisma.order.update({
      where: { id: orderId },
      data: { status: "COMPLETED" },
    });
    revalidatePath("/shibu-admin");
    return { success: true };
  } catch (error) {
    console.error("Error marking order as completed:", error);
    return { success: false, error: "Failed to update order status." };
  }
}

export async function updateSettings(formData: FormData) {
  try {
    const phone = formData.get("phone") as string;
    const whatsapp = formData.get("whatsapp") as string;
    const email = formData.get("email") as string;

    await prisma.settings.upsert({
      where: { id: "default" },
      update: { phone, whatsapp, email },
      create: { id: "default", phone, whatsapp, email },
    });

    revalidatePath("/");
    revalidatePath("/shibu-admin");
    return { success: true };
  } catch (error) {
    console.error("Error updating settings:", error);
    return { success: false, error: "Failed to update settings." };
  }
}
