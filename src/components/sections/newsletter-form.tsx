"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const schema = z.object({ email: z.string().email("Enter a valid email address.") });
type Values = z.infer<typeof schema>;

export function NewsletterForm({
  placeholder = "Your work email",
  cta = "Subscribe",
  tone = "light",
}: {
  placeholder?: string;
  cta?: string;
  tone?: "light" | "dark";
}) {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 500));
    setDone(true);
    reset();
  };

  if (done) {
    return (
      <p className={cn("font-medium", tone === "dark" ? "text-on-primary" : "text-secondary")}>
        ✓ You&apos;re subscribed — watch your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex w-full max-w-md flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="email"
          aria-label="Email address"
          placeholder={placeholder}
          {...register("email")}
          className={cn(
            "min-w-0 flex-1 rounded-lg px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-secondary/40",
            tone === "dark"
              ? "bg-white/10 text-on-primary placeholder:text-on-primary/50"
              : "border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/60",
          )}
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "…" : cta}
        </Button>
      </div>
      {errors.email && (
        <p className={cn("text-sm", tone === "dark" ? "text-error-container" : "text-error")} role="alert">
          {errors.email.message}
        </p>
      )}
    </form>
  );
}
