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
        <div className="p-3">
          <div className="flex items-center justify-between">
            <div className="flex gap-3 items-center justify-center">
              <Image
                alt="logo"
                src={"/images/logo.svg"}
                width={10}
                height={10}
                className="w-8 h-8"
              />
              <span className="font-semibold text-xl">Echo AI</span>
            </div>
            <Button
              variant={"ghost"}
              onClick={toggleTheme}
              className={"cursor-pointer"}
            >
              {theme === "light" ? <Sun /> : <Moon />}
            </Button>
          </div>
          <Button className={"mt-7 w-full cursor-pointer"} size={"lg"}>
            + New Chat
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className={"p-3"}>
          <h2 className="font-semibold">Chat</h2>
          <p className="text-sm text-gray-500">Sign In to start Chat</p>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="p-3 mb-10">
          <Button className={"w-full cursor-pointer"}>Sign In/Sign Up</Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
