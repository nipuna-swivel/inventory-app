"use client";

import ClientOnly from "@/components/ClientOnly";
import DashboardContent from "@/components/template/DashboardContent";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClientOnly>
      <DashboardContent>{children}</DashboardContent>
    </ClientOnly>
  );
}
