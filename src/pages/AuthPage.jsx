import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { HardHat } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const submit = (message) => (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(message);
      navigate({ to: "/" });
    }, 700);
  };

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-ink p-10 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand">
            <HardHat className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight">NimaStruct</span>
        </div>
        <div className="relative max-w-md">
          <h2 className="text-3xl font-semibold leading-tight">
            AI-assisted structural inspection, verified by engineers.
          </h2>
          <p className="mt-3 text-sm text-primary-foreground/75">
            Capture building details, upload structural images and receive preliminary observations —
            every finding is confirmed by a qualified engineer before it reaches a report.
          </p>
        </div>
        <p className="relative text-xs text-primary-foreground/60">
          NimaStruct does not replace professional structural assessment.
        </p>
      </section>

      <section className="flex items-center justify-center bg-background p-6">
        <div className="card-surface w-full max-w-md p-6">
          <h1 className="text-xl font-semibold tracking-tight">Welcome to NimaStruct</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage your structural inspections.
          </p>

          <Tabs defaultValue="login" className="mt-5">
            <TabsList className="w-full rounded-xl">
              <TabsTrigger value="login" className="flex-1 rounded-lg">Log in</TabsTrigger>
              <TabsTrigger value="signup" className="flex-1 rounded-lg">Sign up</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form className="mt-4 grid gap-4" onSubmit={submit("Signed in successfully.")}>
                <div className="space-y-1.5">
                  <Label htmlFor="loginEmail">Email</Label>
                  <Input id="loginEmail" type="email" required className="rounded-xl" placeholder="you@firm.com" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="loginPassword">Password</Label>
                  <Input id="loginPassword" type="password" required className="rounded-xl" placeholder="••••••••" />
                </div>
                <Button type="submit" className="rounded-xl" disabled={loading}>
                  {loading ? "Signing in…" : "Log in"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form className="mt-4 grid gap-4" onSubmit={submit("Account created successfully.")}>
                <div className="space-y-1.5">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" required className="rounded-xl" placeholder="Er. Aditya Menon" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="signupEmail">Email</Label>
                  <Input id="signupEmail" type="email" required className="rounded-xl" placeholder="you@firm.com" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="signupRole">Role</Label>
                  <Select defaultValue="Engineer">
                    <SelectTrigger id="signupRole" className="rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Admin", "Engineer", "Inspector", "Viewer"].map((r) => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="signupPassword">Password</Label>
                  <Input id="signupPassword" type="password" required className="rounded-xl" placeholder="••••••••" />
                </div>
                <Button type="submit" className="rounded-xl" disabled={loading}>
                  {loading ? "Creating account…" : "Create account"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  );
}
