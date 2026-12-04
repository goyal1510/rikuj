"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@rikuj/ui/button";
import { SelectionChip } from "@rikuj/ui/chips";
import { profiles, resolveWorkspace } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { workspaceStore } from "../workspace/workspace-provider";
import { localSessionStore } from "./local-session";
export function LoginPage() {
  const router = useRouter();
  const [profileId, setProfileId] = useState("administrator");
  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm rounded-xl border bg-card p-8 shadow-sm">
        <Image
          src="/brand/rikuj-entry-wordmark.png"
          alt="Rikuj"
          width={94}
          height={31}
          className="mx-auto h-auto w-[126px]"
          priority
        />
        <h1 className="mb-7 mt-7 text-center text-2xl font-semibold tracking-tight">
          Welcome Back
        </h1>
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            workspaceStore.write(resolveWorkspace({ version: 1, profileId }));
            localSessionStore.write({ signedIn: true });
            router.replace(pageRegistry.build("start.day"));
          }}
        >
          <div className="grid gap-2">
            <span className="text-sm font-medium">Account</span>
            <SelectionChip
              label="Account"
              value={profileId}
              options={profiles.map((profile) => ({
                value: profile.id,
                label: profile.name,
              }))}
              onValueChange={setProfileId}
            />
          </div>
          <Button type="submit" className="w-full">
            Continue
          </Button>
        </form>
      </div>
    </main>
  );
}
