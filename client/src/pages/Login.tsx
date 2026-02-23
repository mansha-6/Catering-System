import { useState } from "react";
import { useLocation } from "wouter";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [, setLocation] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Welcome back!", description: "Successfully logged in." });
        // Check for admin credentials
        if (email === "admin@gmail.com") {
          try { await fetch("/api/admin/claim", { method: "POST" }); } catch (e) { console.error("Admin claim failed", e); }
          setLocation("/admin/products");
        } else {
          // IMPORTANT: Revoke admin access if logging in as normal user to reset demo state
          try { await fetch("/api/admin/unclaim", { method: "POST" }); } catch (e) { console.error("Admin unclaim failed", e); }
          setLocation("/");
        }
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: email.split('@')[0] });
        toast({ title: "Account created", description: "Welcome to Gourmet Catering!" });
        
        if (email === "admin@gmail.com") {
          try { await fetch("/api/admin/claim", { method: "POST" }); } catch (e) { console.error("Admin claim failed", e); }
          setLocation("/admin/products");
        } else {
          // Revoke for new users too
          try { await fetch("/api/admin/unclaim", { method: "POST" }); } catch (e) { console.error("Admin unclaim failed", e); }
          setLocation("/");
        }
      }
    } catch (error: any) {
      console.error(error);
      let message = "An error occurred.";
      if (error.code === 'auth/invalid-credential') message = "Invalid email or password. You may need to Register first.";
      if (error.code === 'auth/email-already-in-use') message = "Email already in use.";
      if (error.code === 'auth/weak-password') message = "Password should be at least 6 characters.";
      toast({ 
        title: "Error", 
        description: message, 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid px-4 md:px-0 md:place-items-center">
      <div className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-center">{isLogin ? "Sign In" : "Register"}</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email">Email</label>
            <input 
              id="email" 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              required 
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password">Password</label>
            <input 
              id="password" 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              required 
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
          >
            {loading ? "Loading..." : (isLogin ? "Sign In" : "Register")}
          </button>
        </form>
        <div className="text-center text-sm">
          <button 
            type="button" 
            onClick={() => setIsLogin(!isLogin)}
            className="hover:underline"
          >
            {isLogin ? "Need an account? Register" : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}
