"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";

import DashboardLayout from "@/components/dashboard/layout/dashboard-layout";

import { useAppSelector } from "@/stores/hooks";

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({
  children,
}: LayoutProps) => {
  const router = useRouter();

  const { isAuthenticated } =
    useAppSelector(
      (state) => state.auth,
    );

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
};

export default Layout;