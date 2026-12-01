"use server";

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export const getDashboardData = async () => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");

  try {
    const dbUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
      include: {
        availabilities: {
          where: { status: "AVAILABLE" },
          orderBy: { startTime: "asc" },
        },
        bookingsAsInterviewer: {
          where: { status: "SCHEDULED" },
          orderBy: { startTime: "asc" },
          include: {
            interviewee: {
              select: { name: true, imageUrl: true },
            },
          },
        },
      },
    });

    return dbUser;
  } catch (err) {
    console.error("getDashboardData error:", err);
    return null;
  }
};

export const addAvailability = async ({ startTime, endTime }) => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");

  try {
    const dbUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
    });

    if (!dbUser || dbUser.role !== "INTERVIEWER") {
      throw new Error("Only interviewers can set availability");
    }

    await db.availability.create({
      data: {
        interviewerId: dbUser.id,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        status: "AVAILABLE",
      },
    });

    return { success: true };
  } catch (err) {
    console.error("addAvailability error:", err);
    throw new Error("Failed to add availability");
  }
};

export const removeAvailability = async (id) => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");

  try {
    const dbUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
    });

    await db.availability.delete({
      where: { id, interviewerId: dbUser.id },
    });

    return { success: true };
  } catch (err) {
    console.error("removeAvailability error:", err);
    throw new Error("Failed to remove availability");
  }
};
