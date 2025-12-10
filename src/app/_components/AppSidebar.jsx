"use client";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { SignInButton, SignOutButton, useUser } from "@clerk/nextjs";
import { Moon, Sun, User2, Zap } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import UsageCreditProgress from "./UsageCreditProgress";

export function AppSidebar() {
  const { theme, setTheme } = useTheme();
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");
  const { user } = useUser();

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
            <SignInButton mode="modal">
              <Button
                variant={"ghost"}
                onClick={toggleTheme}
                className={"cursor-pointer"}
              >
                {theme === "light" ? <Sun /> : <Moon />}
              </Button>
            </SignInButton>
          </div>
          {user ? (
            <Button className={"mt-7 w-full cursor-pointer"} size={"lg"}>
              + New Chat
            </Button>
          ) : (
            <div>
              <SignInButton mode="modal">
                <Button className={"mt-7 w-full cursor-pointer"} size={"lg"}>
                  + New Chat
                </Button>
              </SignInButton>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className={"p-3"}>
          <h2 className="font-semibold">Chat</h2>
          <p className="text-sm text-gray-500">Sign In to start Chat</p>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="relative z-10 mb-10">
        {!user ? (
          <SignInButton mode="modal">
            <Button className={"w-full cursor-pointer"}>Sign In/Sign Up</Button>
          </SignInButton>
        ) : (
          <div className="">
            <UsageCreditProgress />
            <Button className={"w-full mb-3"}>
              {" "}
              <Zap /> Upgrade Plan
            </Button>
            <Button className={"flex"} variant={"ghost"}>
              <User2 /> <h2>Settings</h2>
            </Button>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
