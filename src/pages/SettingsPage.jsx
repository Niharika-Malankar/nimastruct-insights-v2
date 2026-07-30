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

const roles = [
  { role: "Admin", description: "Full access, user management and report approval." },
  { role: "Engineer", description: "Verifies AI observations, signs findings and generates reports." },
  { role: "Inspector", description: "Creates inspections, uploads images and runs AI analysis." },
  { role: "Viewer", description: "Read-only access to inspections and published reports." },
];

export default function SettingsPage() {
  return (
    <AppShell title="Settings" subtitle="Profile, roles and inspection preferences">
      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Profile">
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Profile updated successfully.");
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="fullName">Full name</Label>
              <Input id="fullName" defaultValue="Ar. Nikita Rao" className="rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="nikita.rao@nimastruct.app" className="rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="role">Role</Label>
              <Select defaultValue="Engineer">
                <SelectTrigger id="role" className="rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {roles.map((r) => <SelectItem key={r.role} value={r.role}>{r.role}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="rounded-xl sm:w-fit">Save changes</Button>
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
