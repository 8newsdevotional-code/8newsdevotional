"use client";

import { useActionState } from "react";
import { LockKeyhole, Mail } from "lucide-react";
import { loginAction, resetPasswordAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState = { ok: false, message: "" };

export function LoginForm({ nextPath }: { nextPath?: string }) {
  const [state, action, pending] = useActionState(async (_state: typeof initialState, formData: FormData) => {
    return (await loginAction(formData)) ?? initialState;
  }, initialState);

  const [, resetAction, resetPending] = useActionState(async (_state: typeof initialState, formData: FormData) => {
    return (await resetPasswordAction(formData)) ?? initialState;
  }, initialState);

  return (
    <div className="rounded-lg border bg-card p-6 shadow-lift">
      <form action={action} className="grid gap-4">
        <input type="hidden" name="next" value={nextPath ?? "/admin"} />
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input name="email" type="email" placeholder="Email" className="pl-9" required />
        </div>
        <div className="relative">
          <LockKeyhole className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input name="password" type="password" placeholder="Password" className="pl-9" required minLength={8} />
        </div>
        {state.message ? <p className="text-sm text-destructive">{state.message}</p> : null}
        <Button type="submit" disabled={pending}>
          {pending ? "Signing in..." : "Secure Login"}
        </Button>
      </form>
      <form action={resetAction} className="mt-4">
        <input name="email" type="email" className="sr-only" aria-hidden="true" />
        <Button type="submit" variant="ghost" size="sm" disabled={resetPending}>
          Password Reset
        </Button>
      </form>
    </div>
  );
}
