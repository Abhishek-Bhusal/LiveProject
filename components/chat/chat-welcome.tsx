import React from "react";
import { MessageCircle } from "lucide-react";

interface ChatWelcomeProps {
  name: string;
  type: "channel" | "conversation";
}

export function ChatWelcome({ name, type }: ChatWelcomeProps) {
  const displayName = name === "general" ? "Group Chat" : name;
  return (
    <div className="space-y-2 px-4 mb-4">
      {type === "channel" && (
        <div className="h-[75px] w-[75px] rounded-full bg-blue-500 dark:bg-blue-600 flex items-center justify-center">
          <MessageCircle className="h-12 w-12 text-white" />
        </div>
      )}
      <p className="text-xl md:text-3xl font-bold">
        {type === "channel" ? "" : ""}
        {displayName}
      </p>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm">
        {type === "channel"
          ? `This is the start of the ${displayName}.`
          : `This is the start of your conversation with ${name}`}
      </p>
    </div>
  );
}
