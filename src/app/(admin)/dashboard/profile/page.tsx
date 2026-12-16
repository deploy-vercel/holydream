import type { Metadata } from "next";
import { PasswordForm, ProfileForm } from "@/components/admin/profile-forms";
import { PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "My Profile" };

export default async function ProfilePage() {
  const admin = await requireAdmin();
  return (
    <>
      <PageHeader title="My Profile" description="Update your name and password." />
      <div className="grid max-w-4xl gap-6 lg:grid-cols-2">
        <ProfileForm name={admin.name} email={admin.email} />
        <PasswordForm />
      </div>
    </>
  );
}
