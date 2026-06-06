"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Field, TextArea, SelectField } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Enter a valid email address."),
  inquiryType: z.string().min(1),
  location: z.string().min(1),
  message: z.string().min(10, "Tell us a little more (10+ characters)."),
});

type FormValues = z.infer<typeof schema>;

const inquiryTypes = ["Executive Recruitment", "Workforce Consulting", "Partnership", "Press Inquiry"];
const locations = ["London", "New York", "Dubai", "Singapore", "Remote / Other"];

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { inquiryType: inquiryTypes[0], location: locations[0] },
  });

  const onSubmit = async (data: FormValues) => {
    // Simulated submission — wire to your CRM / API route in production.
    await new Promise((r) => setTimeout(r, 700));
    // eslint-disable-next-line no-console
    console.info("Inquiry submitted", data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-surface-container-low p-12 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
          <Icon name="check" className="text-3xl" />
        </span>
        <h3 className="font-headline-md text-headline-md">Inquiry received</h3>
        <p className="text-on-surface-variant">
          Thank you. A senior partner will respond within one business day.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id="fullName" label="Full Name" placeholder="Alexander Hamilton" {...register("fullName")} error={errors.fullName?.message} />
        <Field id="email" label="Email Address" type="email" placeholder="alex@company.com" {...register("email")} error={errors.email?.message} />
        <SelectField id="inquiryType" label="Inquiry Type" options={inquiryTypes} {...register("inquiryType")} />
        <SelectField id="location" label="Location of Interest" options={locations} {...register("location")} />
      </div>
      <TextArea id="message" label="Message" placeholder="Tell us about your executive search needs…" {...register("message")} error={errors.message?.message} />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
