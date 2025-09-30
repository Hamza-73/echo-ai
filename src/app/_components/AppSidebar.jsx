"use client";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";

export function AppSidebar() {
  const { theme, setTheme } = useTheme();
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="p-3 flex items-center justify-between">
          <div className="flex gap-3 items-center justify-center">
            <Image
            alt="logo"
              src={"/images/logo.svg"}
              width={10}
              height={10}
              className="w-6 h-6"
            />
            <span className="font-semibold text-xl">Echo AI</span>
          </div>
          <Button variant={"ghost"} onClick={toggleTheme} className={"cursor-pointer"}>
            {theme === "light" ? <Sun /> : <Moon />}
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
