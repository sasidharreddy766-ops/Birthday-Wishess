import type { Metadata } from "next";
import { AdminWizard } from "@/components/admin/AdminWizard";

export const metadata: Metadata = {
  title: "Create Birthday Surprise | Admin Wizard",
};

export default function AdminPage() {
  return (
    <main className="sky-gradient-bg min-h-screen pb-14">
      <AdminWizard />
    </main>
  );
}
