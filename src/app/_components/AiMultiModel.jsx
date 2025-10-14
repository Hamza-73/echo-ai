"use client";
import React, { useState } from "react";
import { aiModelList } from "../shared/aiModelsList";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AiMultiModel() {
  const [aiModels, setAiModels] = useState(aiModelList);

  const onToggle = (model, value) => {
    setAiModels((prev) =>
      prev.map((m) => (m.model === model ? { ...m, enable: value } : m))
    );
  };

  return (
    <div className="flex flex-1 w-full max-w-screen h-[67vh] border-b border-gray-500 overflow-auto">
      <div className="flex flex-nowrap">
        {aiModels?.map((model, index) => (
          <div
            key={index}
            className={`flex flex-col border-r h-full transition-all duration-300 ${
              model.enable
                ? "flex-1 min-w-[350px] sm:min-w-[400px]"
                : "flex-none min-w-[80px]"
            } overflow-hidden`}
          >
            <div className="flex w-full items-center justify-between border-b p-3 sm:p-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <Image
                  alt="model"
                  src={model.icon}
                  width={100}
                  height={100}
                  className="w-7 h-7 sm:w-8 sm:h-8"
                />
                {model.enable && (
                  <Select>
                    <SelectTrigger className="w-[120px] sm:w-[150px]">
                      <SelectValue placeholder={model.submodel[0].name} />
                    </SelectTrigger>
                    <SelectContent>
                      {model.submodel.map((sub, index) => (
                        <SelectItem key={index} value={sub.name}>
                          {sub.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
              <div>
                {model.enable ? (
                  <Switch
                    checked={model.enable}
                    onCheckedChange={(v) => onToggle(model.model, v)}
                  />
                ) : (
                  <MessageSquare
                    className="cursor-pointer hover:text-blue-500"
                    onClick={() => onToggle(model.model, true)}
                  />
                )}
              </div>
            </div>
            {model.premium && model.enable && (
              <div className="flex justify-center items-center h-full">
                <Button>Upgrade to Unlock</Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
