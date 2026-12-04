"use client";
import { useId, type ReactNode } from "react";
import { Card, CardContent, CardHeader } from "./card";

export function FormSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Card id={id} className="gap-4 rounded-lg shadow-none">
      <CardHeader>
        <h2 className="text-base font-semibold">{title}</h2>
      </CardHeader>
      <CardContent className="grid gap-5">{children}</CardContent>
    </Card>
  );
}
type ControlProps = {
  id: string;
  name: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};
export function FormField({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const uid = useId();
  const id = `${name}-${uid}`;
  return (
    <div className="grid min-w-0 gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children({
        id,
        name,
        ...(error
          ? { "aria-invalid": true as const, "aria-describedby": id + "-error" }
          : {}),
      })}
      {error && (
        <p id={id + "-error"} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
export function FormActions({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 flex flex-wrap justify-end gap-2 rounded-md border bg-card p-4">
      {children}
    </div>
  );
}
