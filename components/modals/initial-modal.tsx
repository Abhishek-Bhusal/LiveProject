"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/file-upload";

const createServerSchema = z.object({
  name: z.string().min(1, { message: "Server name is required." }),
  imageUrl: z.string().min(1, { message: "Server image is required." })
});

const joinServerSchema = z.object({
  inviteCode: z
    .string()
    .min(1, { message: "Invite code is required." })
    .regex(/^[a-zA-Z0-9\-]+$/, { message: "Invalid invite code format." })
});

type CreateServerFormData = z.infer<typeof createServerSchema>;
type JoinServerFormData = z.infer<typeof joinServerSchema>;

export function InitialModal() {
  const [isMounted, setIsMounted] = useState(false);
  const [step, setStep] = useState<"choice" | "create" | "join">("choice");

  const router = useRouter();

  const createForm = useForm<CreateServerFormData>({
    resolver: zodResolver(createServerSchema),
    defaultValues: {
      name: "",
      imageUrl: ""
    }
  });

  const joinForm = useForm<JoinServerFormData>({
    resolver: zodResolver(joinServerSchema),
    defaultValues: {
      inviteCode: ""
    }
  });

  const isLoading = createForm.formState.isSubmitting || joinForm.formState.isSubmitting;

  const onCreateSubmit = async (values: CreateServerFormData) => {
    try {
      const response = await axios.post("/api/servers", values);
      const serverId = response.data.id;

      createForm.reset();
      router.push(`/servers/${serverId}`);
    } catch (error) {
      console.error(error);
    }
  };

  const onJoinSubmit = async (values: JoinServerFormData) => {
    try {
      window.location.href = `/invite/${values.inviteCode}`;
    } catch (error) {
      console.error(error);
      joinForm.setError("inviteCode", {
        type: "manual",
        message: "Failed to join server. Please check the invite code."
      });
    }
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <Dialog open>
      <DialogContent className="bg-white text-black p-0 overflow-hidden">
        {step === "choice" ? (
          <>
            <DialogHeader className="pt-8 px-6">
              <DialogTitle className="text-2xl text-center font-bold">
                Get Started with TeamTalk
              </DialogTitle>
              <DialogDescription className="text-center text-zinc-500">
                Would you like to create a new server or join an existing one?
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 px-6 pb-8">
              <Button
                onClick={() => setStep("create")}
                variant="primary"
                className="w-full"
              >
                Create a Server
              </Button>
              <Button
                onClick={() => setStep("join")}
                className="w-full bg-black text-white hover:bg-gray-800"
              >
                Join a Server
              </Button>
            </div>
          </>
        ) : step === "create" ? (
          <>
            <DialogHeader className="pt-8 px-6">
              <DialogTitle className="text-2xl text-center font-bold">
                Customize your server
              </DialogTitle>
              <DialogDescription className="text-center text-zinc-500">
                Give your server a personality with a name and an image. You can
                always change it later.
              </DialogDescription>
            </DialogHeader>
            <Form {...createForm}>
              <form onSubmit={createForm.handleSubmit(onCreateSubmit)} className="space-y-8">
                <div className="space-y-8 px-6">
                  <div className="flex items-center justify-center text-center">
                    <FormField
                      control={createForm.control}
                      name="imageUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <FileUpload
                              endpoint="serverImage"
                              value={field.value}
                              onChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={createForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold text-zinc-500 dark:text-secondary/70">
                          Server Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            disabled={isLoading}
                            placeholder="Enter server name"
                            className="bg-zinc-300/50 border-0 focus-visible: ring-0 text-black focus-visible:ring-offset-0"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <DialogFooter className="bg-gray-100 px-6 py-4 flex gap-2">
                  <Button
                    disabled={isLoading}
                    onClick={() => setStep("choice")}
                    variant="outline"
                    className="bg-white text-black hover:bg-gray-100"
                  >
                    Back
                  </Button>
                  <Button disabled={isLoading} variant="primary">
                    Create
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </>
        ) : (
          <>
            <DialogHeader className="pt-8 px-6">
              <DialogTitle className="text-2xl text-center font-bold">
                Join a Server
              </DialogTitle>
              <DialogDescription className="text-center text-zinc-500">
                Enter the invite code from the server owner to join their server.
              </DialogDescription>
            </DialogHeader>
            <Form {...joinForm}>
              <form onSubmit={joinForm.handleSubmit(onJoinSubmit)} className="space-y-8">
                <div className="space-y-8 px-6">
                  <FormField
                    control={joinForm.control}
                    name="inviteCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold text-zinc-500 dark:text-secondary/70">
                          Invite Code
                        </FormLabel>
                        <FormControl>
                          <Input
                            disabled={isLoading}
                            placeholder="Paste invite code or full URL"
                            className="bg-zinc-300/50 border-0 focus-visible:ring-0 text-black focus-visible:ring-offset-0"
                            {...field}
                            onChange={(e) => {
                              let value = e.target.value.trim();
                              if (value.includes("/invite/")) {
                                const parts = value.split("/invite/");
                                value = parts[parts.length - 1];
                              } else if (value.startsWith("http://") || value.startsWith("https://")) {
                                const urlParts = value.split("/");
                                value = urlParts[urlParts.length - 1];
                              }
                              field.onChange(value);
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <DialogFooter className="bg-gray-100 px-6 py-4 flex gap-2">
                  <Button
                    disabled={isLoading}
                    onClick={() => setStep("choice")}
                    variant="outline"
                    className="bg-white text-black hover:bg-gray-100"
                  >
                    Back
                  </Button>
                  <Button disabled={isLoading} variant="primary">
                    {isLoading ? "Joining..." : "Join Server"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
