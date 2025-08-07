import ClientDashboard from "@/components/ClientDashboard";
import SellFilterForm from "@/components/SellFilterForm";

export default async function DashboardsPage() {
  return (
    <div className="max-w-10xl mx-auto px-2 py-2">
      <h1 className="text-2xl font-bold mb-4">Dashboards</h1>
      <SellFilterForm />
      <ClientDashboard />
    </div>
  );
}
