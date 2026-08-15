import { roleLabels, rolePermissions } from "@/constants/permissions";

export default function AdminRolesPage() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-black">Role Management</h1>
      <div className="grid gap-4 lg:grid-cols-2">
        {Object.entries(rolePermissions).map(([role, permissions]) => (
          <div key={role} className="rounded-lg border bg-card p-5 shadow-soft">
            <h2 className="font-display text-xl font-bold">{roleLabels[role as keyof typeof roleLabels]}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {permissions.map((permission) => (
                <span key={permission} className="rounded-md bg-muted px-3 py-2 text-xs font-semibold">
                  {permission}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
