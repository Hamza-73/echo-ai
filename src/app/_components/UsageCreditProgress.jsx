import { Progress } from "@/components/ui/progress";
import React from "react";

export default function UsageCreditProgress() {
  return (
    <div className="border rounded-2xl p-3 mb-5 flex flex-col gap-2">
      <h2 className="font-bold text-xl">Free Messages</h2>
      <p className="text-gray-400">0/5 Used</p>
      <Progress value={33} />
    </div>
  );
}
