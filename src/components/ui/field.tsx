"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/** Bottom-border field that expands to full outline on focus (DESIGN.md). */
export const Field = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }
>(({ label, error, id, className, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="font-label-sm text-label-sm uppercase tracking-wide text-on-surface-variant">
      {label}
    </label>
    <input
      ref={ref}
      id={id}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      className={cn(
        "w-full rounded-lg border-b border-outline bg-transparent px-1 py-2 text-on-surface outline-none transition-all placeholder:text-on-surface-variant/60 focus:rounded-lg focus:border focus:border-secondary focus:px-3 focus:ring-2 focus:ring-secondary/20",
        error && "border-error",
        className,
      )}
      {...props}
    />
    {error && (
      <p id={`${id}-error`} className="text-sm text-error" role="alert">
        {error}
      </p>
    )}
  </div>
));
Field.displayName = "Field";

export const TextArea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string }
>(({ label, error, id, className, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="font-label-sm text-label-sm uppercase tracking-wide text-on-surface-variant">
      {label}
    </label>
    <textarea
      ref={ref}
      id={id}
      rows={4}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      className={cn(
        "w-full rounded-lg border-b border-outline bg-transparent px-1 py-2 text-on-surface outline-none transition-all placeholder:text-on-surface-variant/60 focus:rounded-lg focus:border focus:border-secondary focus:px-3 focus:ring-2 focus:ring-secondary/20",
        error && "border-error",
        className,
      )}
      {...props}
    />
    {error && (
      <p id={`${id}-error`} className="text-sm text-error" role="alert">
        {error}
      </p>
    )}
  </div>
));
TextArea.displayName = "TextArea";

export const SelectField = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string; options: string[] }
>(({ label, error, id, options, className, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="font-label-sm text-label-sm uppercase tracking-wide text-on-surface-variant">
      {label}
    </label>
    <select
      ref={ref}
      id={id}
      aria-invalid={!!error}
      className={cn(
        "w-full rounded-lg border-b border-outline bg-transparent px-1 py-2 text-on-surface outline-none transition-all focus:rounded-lg focus:border focus:border-secondary focus:px-3 focus:ring-2 focus:ring-secondary/20",
        error && "border-error",
        className,
      )}
      {...props}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
    {error && (
      <p id={`${id}-error`} className="text-sm text-error" role="alert">
        {error}
      </p>
    )}
  </div>
));
SelectField.displayName = "SelectField";
