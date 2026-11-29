import type { Metadata } from "next";
import Dashboard from "@/components/dashboard/Dashboard";

export const metadata: Metadata = {
  title: "Demo dashboard",
  description: "Try the Veylo demonstration workspace: a daily briefing, client feedback turned into tasks, approvals, team load and project reports. Sample data only.",
  alternates: { canonical: "/dashboard" },
};

export default function DashboardPage() {
  return <Dashboard />;
}
