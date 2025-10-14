import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";

export default function AppHeader() {
  return (
    <div className="p-3 shadow border-b">
      <SidebarTrigger />
    </div>
  );
}
