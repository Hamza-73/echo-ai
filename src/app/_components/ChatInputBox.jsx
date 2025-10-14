import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Mic, Paperclip, Send } from "lucide-react";
import React from "react";
import AiMultiModel from "./AiMultiModel";

export default function ChatInputBox() {
  return (
    <div className="relative">
      <div className="-z-10">
        <AiMultiModel/>
      </div>
      <div className="fixed bottom-4 flex left-0 w-full justify-center items-center z-10">
        <div className="w-full border border-gray-400 rounded-xl shadow-lg max-w-2xl p-4">
          <Textarea
            placeholder="Ask me anything...."
            className="w-full border-0 outline-none focus:outline-none focus:ring-0 focus:border-transparent resize-none max-h-[7.5rem] overflow-y-auto"
            rows={1}
          />
          <div className="flex justify-between mt-3">
            <Button
              className={"cursor-pointer"}
              size={"icon"}
              variant={"ghost"}
            >
              <Paperclip className="w-5 h-5" />
            </Button>
            <div className="flex gap-5">
              <Button
                className={"cursor-pointer"}
                size={"icon"}
                variant={"ghost"}
              >
                <Mic className="w-5 h-5" />
              </Button>
              <Button className={"cursor-pointer"}>
                <Send className="h- w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
