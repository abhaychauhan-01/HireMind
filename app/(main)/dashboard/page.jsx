import { getDashboardData } from "@/actions/dashboard";
import PageHeader from "@/components/reusables";
import DashboardContent from "./_components/DashboardContent";

export default async function DashboardPage() {
  const user = await getDashboardData();

  return (
    <main className="min-h-screen bg-black">
      <PageHeader
        label="Dashboard"
        gray="Your interviewer"
        gold="command center"
        description="Manage your availability, track sessions, and monitor earnings."
      />

      <div className="max-w-6xl mx-auto px-8 xl:px-0 py-10">
        <DashboardContent user={user} />
      </div>
    </main>
  );
}
