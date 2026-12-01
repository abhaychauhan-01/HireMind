"use server";

import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

export const getAppointments = async () => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");
  const interviewee = await db.user.findUnique({ where: { clerkUserId: user.id }, select: { id: true, role: true } });
  if (!interviewee || interviewee.role !== "INTERVIEWEE") return [];

  return db.booking.findMany({
    where: { intervieweeId: interviewee.id }, orderBy: { startTime: "asc" },
    include: { interviewer: { select: { name: true, imageUrl: true, title: true, company: true } }, feedback: true },
  });
};