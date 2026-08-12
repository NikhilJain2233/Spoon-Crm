import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import LoginButton from "../components/LoginButton";
import { apiRequest } from "../lib/api";
import { storeAuth, type AuthUser } from "../lib/auth";

function Signup() {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignup = async () => {
    try {
      setError("");
      setIsSubmitting(true);
      const data = await apiRequest<AuthUser>("/auth/register", { method: "POST", auth: false, body: { companyName, name, email, password } });
      if (data.token && data.user) {
        storeAuth(data.token, data.user);
        navigate("/dashboard");
      }
    } catch (signupError) {
      setError(signupError instanceof Error ? signupError.message : "Signup failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-3">
      <div className="grid h-[90vh] w-full max-w-screen-2xl grid-cols-1 overflow-hidden rounded-3xl bg-zinc-950 shadow-2xl md:grid-cols-5">
        <div className="col-span-3 flex items-center justify-center bg-zinc-900 px-6">
          <div className="w-full max-w-sm">
            <h1 className="text-center text-4xl font-bold text-white">Create Account</h1>
            <p className="mb-8 mt-3 text-center text-zinc-400">Set up your company workspace.</p>
            <div className="space-y-4">
              <Input label="Company" placeholder="Enter company name" value={companyName} onChange={(event) => setCompanyName(event.target.value)} />
              <Input label="Name" placeholder="Enter your name" value={name} onChange={(event) => setName(event.target.value)} />
              <Input label="Email" placeholder="Enter your email" value={email} onChange={(event) => setEmail(event.target.value)} />
              <Input label="Password" placeholder="Enter your password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
            </div>
            {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
            <LoginButton placeholder={isSubmitting ? "Creating..." : "Create Account"} onClick={handleSignup} />
            <button onClick={() => navigate("/")} className="mt-4 w-full text-zinc-400 transition hover:text-white">Already have an account? Login</button>
          </div>
        </div>
        <div className="relative col-span-2 hidden md:block">
          <img src="https://images.unsplash.com/photo-1598638567141-696be94b464a?q=80&w=2340&auto=format&fit=crop" alt="Office building" className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  );
}

export default Signup;
