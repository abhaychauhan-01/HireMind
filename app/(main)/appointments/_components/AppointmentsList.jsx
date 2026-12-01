"use client";

import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { STATUS_STYLES } from "@/lib/data";
import { formatDate, formatDuration, formatTime } from "@/lib/helpers";

export default function AppointmentsList({ appointments }) {
  if (appointments.length === 0) return <div className="py-20 text-center"><CalendarDays size={30} className="mx-auto text-stone-600 mb-4" /><p className="font-serif text-xl text-stone-300">No appointments yet</p><p className="text-sm text-stone-600 mt-2">Find an interviewer and book a practice session when you&apos;re ready.</p><Button variant="gold" className="mt-6" asChild><Link href="/explore">Explore interviewers</Link></Button></div>;

  return <div className="flex flex-col gap-3">{appointments.map((appointment) => <Card key={appointment.id} className="border-white/10"><CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3 min-w-0"><Avatar className="w-11 h-11 border border-white/10 shrink-0"><AvatarImage src={appointment.interviewer.imageUrl} alt={appointment.interviewer.name} /><AvatarFallback className="bg-amber-400/10 text-amber-400">{appointment.interviewer.name?.[0] ?? "?"}</AvatarFallback></Avatar><div className="min-w-0"><p className="text-sm text-stone-200">{appointment.interviewer.name}</p>{appointment.interviewer.title && <p className="text-xs text-stone-500 truncate">{appointment.interviewer.title}{appointment.interviewer.company ? ` · ${appointment.interviewer.company}` : ""}</p>}<p className="text-xs text-stone-500 mt-1">{formatDate(appointment.startTime)} · {formatTime(appointment.startTime)} – {formatTime(appointment.endTime)}</p></div></div><div className="flex items-center gap-3 sm:justify-end"><span className="text-xs text-stone-600 flex items-center gap-1"><Clock size={13} />{formatDuration(appointment.startTime, appointment.endTime)}</span><Badge variant="outline" className={STATUS_STYLES[appointment.status]}>{appointment.status.charAt(0) + appointment.status.slice(1).toLowerCase()}</Badge></div></CardContent></Card>)}</div>;
}