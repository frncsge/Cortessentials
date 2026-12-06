import { useState } from "react";
import { useNavigate } from "react-router";
import { BiHide, BiShow } from "react-icons/bi";
import { supabase } from "../lib/supabase";

export default function AdminLogin() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [hidePassword, setHidePassword] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message); // e.g. "Invalid login credentials"
      return;
    }

    navigate("/admin");
  };

  return (
    <div className="min-h-svh bg-neutral-50 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:20px_20px] flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="card p-7 flex flex-col gap-5 w-full max-w-sm mx-4"
      >
        <div className="flex flex-col gap-1.5 mb-4">
          <span className="text-xs uppercase tracking-widest text-muted">
            Barber Portal
          </span>
          <h1 className="text-subheading font-display leading-tight">
            CORTEssentials
          </h1>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm">
            Email
          </label>
          <input
            className="input-field"
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm">
            Password
          </label>
          <div className="relative">
            <input
              className="input-field pr-10!"
              id="password"
              type={hidePassword ? "password" : "text"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 px-3 flex items-center cursor-pointer"
              onClick={() => setHidePassword(!hidePassword)}
            >
              {hidePassword ? <BiHide size={20} /> : <BiShow size={20} />}
            </button>
          </div>
          <p className="self-end py-2 text-muted cursor-pointer hover:underline text-sm">
            Forgot password?
          </p>
        </div>
        <button className="btn-primary" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
        {error && (
          <p className="text-red-600 text-sm text-center italic">{error}</p>
        )}
      </form>
    </div>
  );
}
