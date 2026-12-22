"use client";

import { sendEmail } from "@/lib/actions";
import { ContactFormSchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRef, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/AlertDialog";
import SendButton from "./SendButton";
import { Input } from "./ui/Input";
import { Textarea } from "./ui/Textarea";

type Inputs = z.infer<typeof ContactFormSchema>;

export default function ContactForm() {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [formData, setFormData] = useState<Inputs | null>(null);
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const handleFormSubmit: SubmitHandler<Inputs> = async (data) => {
    const formElement = document.querySelector("form");
    const honeypot = formElement?.querySelector(
      'input[name="website"]',
    ) as HTMLInputElement;

    if (honeypot?.value) {
      toast.error("Something went wrong. Please try again.");
      return;
    }

    setFormData(data);
    setShowConfirmDialog(true);
  };

  const processForm = async () => {
    if (!formData) return;

    setSending(true);
    setShowConfirmDialog(false);
    const result = await sendEmail(formData);
    setSending(false);

    if (result.error) {
      toast.error("An error occurred! Please try again later.");
      return;
    }

    toast.success("Message sent successfully!");
    reset();
    setFormData(null);
  };

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit(handleFormSubmit)}>
        {/* Honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="pointer-events-none absolute -left-[9999px] opacity-0"
        />

        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="hud">
              Your name
            </label>
            <Input
              id="name"
              type="text"
              placeholder="Asha Verma"
              autoComplete="name"
              aria-invalid={!!errors.name}
              {...register("name")}
            />

            {errors.name?.message && (
              <p className="input-error">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="hud">
              Your email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="asha@company.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register("email")}
            />

            {errors.email?.message && (
              <p className="input-error">{errors.email.message}</p>
            )}
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="message" className="hud">
              Message
            </label>
            <Textarea
              id="message"
              rows={5}
              placeholder="A role, a project, feedback on the site, or just hi."
              className="resize-none"
              aria-invalid={!!errors.message}
              {...register("message")}
            />

            {errors.message?.message && (
              <p className="input-error">{errors.message.message}</p>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5">
          <SendButton
            label="Send message"
            disabled={isSubmitting}
            onSend={() => formRef.current?.requestSubmit()}
          />
          <p className="text-xs text-hud">
            By submitting this form, I agree to the{" "}
            <Link href="/privacy" className="text-bone underline decoration-line underline-offset-4 transition-colors hover:text-paper/60">
              privacy&nbsp;policy.
            </Link>
          </p>
        </div>
      </form>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Check your email</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div>
                <p>I reply to the address you typed, so make sure it is correct.</p>
                <p className="mt-4 font-mono text-xs">
                  Reply goes to:{" "}
                  <span className="normal-case tracking-normal text-paper">{formData?.email}</span>
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="items-center gap-4 sm:justify-between">
            <AlertDialogCancel>Fix it</AlertDialogCancel>
            <SendButton
              label={sending ? "Sending…" : "Send it"}
              disabled={sending}
              onSend={processForm}
            />
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
