import { DataTable } from "@/components/admin/data-table";
import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";

const users = [
  { name: "8 NEWS Super Admin", email: "admin@8news.example", role: "Super Admin", status: "Active" },
  { name: "Devotional Editor", email: "editor@8news.example", role: "Editor", status: "Active" },
  { name: "Temple Reporter", email: "reporter@8news.example", role: "Reporter", status: "Pending Invite" }
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-black">User & Reporter Management</h1>
      <DataTable columns={["Name", "Email", "Role", "Status"]}>
        {users.map((user) => (
          <TableRow key={user.email}>
            <TableCell className="font-semibold">{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.role}</TableCell>
            <TableCell>
              <Badge variant={user.status === "Active" ? "secondary" : "muted"}>{user.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}
