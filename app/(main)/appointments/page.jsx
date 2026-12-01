import { redirect } from "next/navigation";
import { getAppointments } from "@/actions/appointments";
import { checkUser } from "@/lib/checkUser";
import PageHeader from "@/components/reusables";
import AppointmentsList from "./_components/AppointmentsList";

export default async function AppointmentsPage() {
  const user = await checkUser();
  if (!user || user.role === "UNASSIGNED") redirect("/onboarding");
  if (user.role !== "INTERVIEWEE") redirect("/dashboard");
  const appointments = await getAppointments();
  return <main className="min-h-screen bg-black">
    <PageHeader label="Appointments" gray="Your interview" gold="sessions" description="Review your upcoming sessions and completed interviews." />
    <div className="max-w-6xl mx-auto px-8 xl:px-0 py-10"><AppointmentsList appointments={appointments} /></div>
  </main>;
}