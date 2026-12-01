"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, TriangleAlert } from "lucide-react";
import { Button } from "@rikuj/ui/button";
import { Input } from "@rikuj/ui/input";
import { availableProfiles, setWorkspaceProfile } from "./ui-session";
import { pageByKey } from "../../config/navigation";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  return (
    <main className="sign-in-page">
      <form
        className="sign-in-form"
        onSubmit={(event) => {
          event.preventDefault();
          // Local fixture adapter only: credentials never leave this browser or become Auth tokens.
          const profile = availableProfiles.find(
            (person) => person.email === email.trim().toLowerCase(),
          );
          if (!profile || password !== "rikuj") {
            setError("Couldn’t sign in.");
            return;
          }
          try {
            setWorkspaceProfile(profile.id);
            setPassword("");
            router.replace(pageByKey("start.day").path);
          } catch {
            setError(
              "Allow session storage in this browser to open your workspace.",
            );
          }
        }}
      >
        <Image
          className="sign-in-wordmark"
          src="/brand/rikuj-entry-wordmark.png"
          alt="Rikuj"
          width={98}
          height={32}
          priority
        />
        <h1>Welcome back</h1>
        {error && (
          <div className="sign-in-error" role="alert">
            <TriangleAlert aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
        <Input
          className="sign-in-email"
          type="email"
          aria-label="Email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          required
        />
        <div className="sign-in-password">
          <Input
            type={showPassword ? "text" : "password"}
            aria-label="Password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="off"
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((value) => !value)}
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </Button>
        </div>
        <Button type="submit" className="sign-in-submit">
          Sign in
        </Button>
        <Button
          type="button"
          variant="link"
          className="sign-in-recovery"
          disabled
          title="Password recovery will be connected with authentication"
        >
          Forgot password?
        </Button>
      </form>
    </main>
  );
}
