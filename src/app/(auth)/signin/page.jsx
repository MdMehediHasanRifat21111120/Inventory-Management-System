import { signinAction } from "@/actions/auth/signin/signinAction";

export default async function Signin() {
  return (
    <div>
      <h2>Signin</h2>
      <form action={signinAction}>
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

        <button type="submit" className="border px-4 py-2">
          Login
        </button>
      </form>
    </div>
  );
}
