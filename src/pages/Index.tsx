import { useState } from "react";
import { Hero } from "@/components/landing/Hero";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Dashboard } from "./Dashboard";

const Index = () => {
  // For demo purposes, we'll show the landing page by default
  // When authentication is implemented, this will check if user is logged in
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (isAuthenticated) {
    return (
      <DashboardLayout>
        <Dashboard />
      </DashboardLayout>
    );
  }

  return <Hero />;
};

export default Index;
