import { useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "../components/Navbar";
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
    <>
      <Navbar isAdmin={true}/>

      <div className="h-[calc(100svh-4rem)] flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 w-[330px] max-w-[80%]"
        >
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
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="password">Password</label>
            <div className="relative">
              <input
                className="w-full border p-2"
                id="password"
                type={hidePassword ? "password" : "text"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 px-3 flex items-center cursor-pointer"
                onClick={() => setHidePassword(!hidePassword)}
              >
                {hidePassword ? <BiHide size={20} /> : <BiShow size={20} />}
              </button>
            </div>
            <p className="self-end py-2 text-muted cursor-pointer hover:underline">
              Forgot password?
            </p>
          </div>
          <button
            className="py-3 px-4 bg-dark text-light cursor-pointer hover:opacity-85 disabled:opacity-50 transition"
            disabled={loading}
          >
            {loading ? "Loading..." : "Login"}
          </button>
          {error && (
            <p className="text-red-600 text-sm text-center italic">{error}</p>
          )}
        </form>
      </div>
    </>
  );
}
