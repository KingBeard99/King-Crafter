import Sidebar from "@/components/layout/Sidebar";
import DashboardCard from "@/components/layout/DashboardCard";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-[#111111] text-white">
      <Sidebar />

      <section className="flex-1 p-10">
        <h1 className="text-4xl font-bold mb-10">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <DashboardCard
            title="Plata"
            value="0"
          />

          <DashboardCard
            title="Focus"
            value="30.000"
          />

          <DashboardCard
            title="Materiales"
            value="0"
          />

          <DashboardCard
            title="Producciones"
            value="0"
          />
        </div>
      </section>
    </main>
  );
}