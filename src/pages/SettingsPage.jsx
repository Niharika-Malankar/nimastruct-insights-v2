import { useEffect, useState } from "react";
import { toast } from "sonner";
import AppShell from "@/components/layout/AppShell";
import SectionCard from "@/components/SectionCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

const roles = [
  { role: "Admin", description: "Full access, user management and report approval." },
  {
    role: "Engineer",
    description: "Verifies AI observations, signs findings and generates reports.",
  },
  {
    role: "Inspector",
    description: "Creates inspections, uploads images and runs AI analysis.",
  },
  { role: "Viewer", description: "Read-only access to inspections and published reports." },
];

export default function SettingsPage() {
  const { user, profile, role } = useAuth();
  const [saving, setSaving] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedRole, setSelectedRole] = useState("Engineer");

  useEffect(() => {
    if (profile?.full_name) setFullName(profile.full_name);
    if (user?.email) setEmail(user.email);
    if (role) setSelectedRole(role.charAt(0).toUpperCase() + role.slice(1));
  }, [profile, user, role]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from("profiless")
        .update({ full_name: fullName, email })
        .eq("id", user.id);
      if (error) throw error;
      toast.success("Profile updated successfully.");
    } catch (err) {
      toast.error(err.message ?? "Unable to update profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell title="Settings" subtitle="Profile, roles and inspection preferences">
      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Profile">
          <form className="grid gap-4" onSubmit={handleSave}>
            <div className="space-y-1.5">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="role">Role</Label>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger id="role" className="rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r.role} value={r.role}>
                      {r.role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="rounded-xl sm:w-fit" disabled={saving}>
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </form>
        </SectionCard>

        <SectionCard title="Roles & Permissions" description="Role-based access across NimaStruct.">
          <ul className="space-y-3">
            {roles.map((r) => (
              <li key={r.role} className="rounded-xl border border-border p-3">
                <p className="text-sm font-medium">{r.role}</p>
                <p className="text-xs text-muted-foreground">{r.description}</p>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Inspection Preferences" className="lg:col-span-2">
          <div className="space-y-4">
            {[
              ["Require engineer verification for every AI observation", true],
              ["Notify me when a finding is marked Critical", true],
              ["Auto-generate a draft report when an inspection completes", false],
            ].map(([label, checked]) => (
              <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
                <span className="text-sm">{label}</span>
                <Switch defaultChecked={checked} aria-label={label} />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
