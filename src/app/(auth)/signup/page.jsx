"use client";

import { useActionState } from "react";
import { signupAction } from "@/actions/auth/signup/signupAction";

export default function Signup() {
  const [state, formAction, isPending] = useActionState(signupAction, null);

  return (
    <div>
      <h2>SignUp</h2>

      <form action={formAction} className="space-y-3">
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
        />

        <button type="submit" disabled={isPending} className="border px-4 py-2">
          {isPending ? "Signing up..." : "Sign Up"}
        </button>
      </form>

      {/* Messages */}
      {state?.error && <p>{state.error}</p>}
      {state?.success && <p>{state.success}</p>}
    </div>
  );
}
