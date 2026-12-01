"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Circle, CircleDot, UserRound } from "lucide-react";
import { Button } from "@rikuj/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@rikuj/ui/select";
import { previewBusinesses } from "../../config/workspace-fixtures";
import { entryPages, pageByKey } from "../../config/navigation";
import {
  setWorkspaceProfile,
  useWorkspaceProfile,
  useWorkspaceSelection,
  setWorkspaceSelection,
} from "./ui-session";
import { SignInForm } from "./sign-in-form";

export function ContextSelection() {
  const router = useRouter();
  const profile = useWorkspaceProfile();
  const selection = useWorkspaceSelection();
  const [draft, setDraft] = useState<{
    businessId: string;
    facilityId: string;
  } | null>(null);
  const businessId = draft?.businessId ?? selection?.businessId ?? "savera";
  const facilityId =
    draft?.facilityId ?? selection?.facilityId ?? "jaipur-clinic";
  const [error, setError] = useState("");
  const business =
    previewBusinesses.find((item) => item.id === businessId) ??
    previewBusinesses[0];
  if (!profile) return <SignInForm />;
  return (
    <main className="context-page">
      <div className="context-frame">
        <header className="context-header">
          <Image
            src="/brand/rikuj-entry-wordmark.png"
            alt="Rikuj"
            width={94}
            height={31}
            priority
          />
          <div className="context-account">
            <UserRound aria-hidden="true" />
            <span>{profile.name}</span>
            <span className="context-header-divider" />
            <Button
              variant="link"
              onClick={() => {
                setWorkspaceProfile(null);
                router.replace(entryPages.login.path);
              }}
            >
              Sign out
            </Button>
          </div>
        </header>
        <form
          className="context-form"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              setWorkspaceSelection(business.id, facilityId);
              router.replace(pageByKey("start.day").path);
            } catch {
              setError(
                "Choose an available site and allow session storage to continue.",
              );
            }
          }}
        >
          <h1>{entryPages.context.title}</h1>
          <p>Select your organisation and site to continue.</p>
          <label htmlFor="working-organisation">Organisation</label>
          <Select
            value={business.id}
            onValueChange={(id) => {
              const next = previewBusinesses.find((item) => item.id === id);
              if (next) {
                setDraft({
                  businessId: next.id,
                  facilityId:
                    next.facilities.find((item) => item.kind === "Clinic")
                      ?.id ?? next.facilities[0].id,
                });
                setError("");
              }
            }}
          >
            <SelectTrigger
              id="working-organisation"
              className="context-organisation"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {previewBusinesses.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <fieldset className="context-sites">
            <legend>Site</legend>
            <div className="context-site-options">
              {[...business.facilities]
                .sort((a, b) => a.kind.localeCompare(b.kind))
                .map((site) => {
                  const selected = site.id === facilityId;
                  return (
                    <Button
                      type="button"
                      variant="outline"
                      key={site.id}
                      aria-pressed={selected}
                      className={
                        "context-site " +
                        (selected ? "context-site-selected" : "")
                      }
                      onClick={() => {
                        setDraft({
                          businessId: business.id,
                          facilityId: site.id,
                        });
                        setError("");
                      }}
                    >
                      {selected ? (
                        <CircleDot aria-hidden="true" />
                      ) : (
                        <Circle aria-hidden="true" />
                      )}
                      <span>{site.name}</span>
                    </Button>
                  );
                })}
            </div>
          </fieldset>
          {error && (
            <p role="alert" className="context-error">
              {error}
            </p>
          )}
          <div className="context-actions">
            <Button type="submit">Continue</Button>
          </div>
        </form>
      </div>
    </main>
  );
}
