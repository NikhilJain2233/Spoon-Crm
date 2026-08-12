import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import LoginButton from "../components/LoginButton";
import { apiRequest } from "../lib/api";
import { storeAuth, type AuthUser } from "../lib/auth";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    try {
      setError("");
      setIsSubmitting(true);
      const data = await apiRequest<AuthUser>("/auth/login", { method: "POST", auth: false, body: { email, password } });
      if (data.token && data.user) {
        storeAuth(data.token, data.user);
        navigate("/dashboard");
      }
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-3">
      <div className="grid h-[90vh] w-full max-w-screen-2xl grid-cols-1 overflow-hidden rounded-3xl bg-zinc-950 shadow-2xl md:grid-cols-5">
        <div className="col-span-3 flex items-center justify-center bg-zinc-900 px-6">
          <div className="w-full max-w-sm">
            <h1 className="text-center text-3xl font-bold text-white">Log in to SPOON</h1>
            <p className="mt-3 text-center text-sm text-zinc-400">Manage your teams, projects, and productivity in one place.</p>
            <p className="my-7 text-center text-sm text-zinc-500">continue with email</p>
            <div className="space-y-4">
              <Input label="Email" placeholder="Enter your email" value={email} onChange={(event) => setEmail(event.target.value)} />
              <Input label="Password" placeholder="Enter your password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
            </div>
            {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
            <LoginButton placeholder={isSubmitting ? "Logging in..." : "Login"} onClick={handleLogin} />
            <button onClick={() => navigate("/signup")} className="mt-4 w-full text-base text-zinc-400 transition hover:text-white">
              Don't have an account? <span className="font-semibold text-white">Create Account</span>
            </button>
          </div>
        </div>
        <div className="relative col-span-2 hidden md:block">
          <img src="https://images.unsplash.com/photo-1598638567141-696be94b464a?q=80&w=2340&auto=format&fit=crop" alt="Office building" className="h-full w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 p-10">
            <p className="rounded-3xl border border-white/20 bg-white/10 p-8 text-center text-2xl font-semibold text-white backdrop-blur-xl">India's CRM for focused, fast-moving teams</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
