"use client";

import React, { useEffect } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./_components/AppSidebar";
import AppHeader from "./_components/AppHeader";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/config/FirebaseConfig";
import { useUser } from "@clerk/nextjs";

export default function Provider({ children, ...props }) {
  const { user } = useUser();
  const createUser = async () => {
    const userRef = doc(db, "users", user?.primaryEmailAddress?.emailAddress);
    const userSnap = await getDoc(userRef);
    console.log("userRef", userRef);
    console.log("userSnap", userSnap);

    if (!userSnap.exists()) {
      console.log("exist");
      return;
    } else {
      const userData = {
        name: user?.fullName,
        email: user?.primaryEmailAddress?.emailAddress,
        plan: "Free",
        credits: 1000,
        remainingMsgs: 5,
        createdAt: new Date(),
      };

      await setDoc(userref, userData);
      console.log("User created in Firestore");
    }
  };

  useEffect(() => {
    if (user) {
      createUser();
    }
  }, [user]);

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      <SidebarProvider>
        <AppSidebar />
        <div className="w-full">
          <AppHeader />
          {children}
        </div>
      </SidebarProvider>
    </NextThemesProvider>
  );
}
