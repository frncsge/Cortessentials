import { useState } from "react";
import Navbar from "../components/Navbar";

export default function AdminLogin() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [hidePassword, setHidePassword] = useState(true);
  const [loading, setLoading] = useState(false);

  return (
    <>
      <Navbar />

      <div className="h-[calc(100svh-4rem)] flex justify-center items-center">
        <form className="flex flex-col gap-6 w-[350px] max-w-[80%]">
          <h1 className="text-subheading font-display self-center">
            Admin Login
          </h1>
          <div className="flex flex-col">
            <label htmlFor="email">Email</label>
            <input
              className="border p-2"
              id="email"
              type="email"
              value={email}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="password">Password</label>
            <input
              className="border p-2"
              id="password"
              type={hidePassword ? "password" : "text"}
              value={password}
            />
            <p className="self-end py-2 text-muted cursor-pointer hover:underline">
              Forgot password?
            </p>
          </div>
          <button className="py-2 px-4 bg-dark text-light">Login</button>
        </form>
      </div>
    </>
  );
}
