"use client";

import React from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useModal } from "@/hooks/use-modal-store";

export function ServerActionModal() {
  const { isOpen, onClose, onOpen, type } = useModal();

  const isModalOpen = isOpen && type === "serverAction";

  const handleCreateServer = () => {
    onOpen("createServer");
  };

  const handleJoinServer = () => {
    onOpen("joinServer");
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white text-black p-0 overflow-hidden">
        <DialogHeader className="pt-8 px-6">
          <DialogTitle className="text-2xl text-center font-bold">
            Manage Servers
          </DialogTitle>
          <DialogDescription className="text-center text-zinc-500">
            Would you like to create a new server or join an existing one?
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 px-6 pb-8">
          <Button
            onClick={handleCreateServer}
            variant="primary"
            className="w-full"
          >
            Create a Server
          </Button>
          <Button onClick={handleJoinServer} className="w-full bg-slate-800 text-white hover:bg-slate-900">
            Join a Server
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
