import { DataTable } from "@/components/admin/data-table";
import { TableCell, TableRow } from "@/components/ui/table";
import { tags } from "@/lib/sample-data";

export default function AdminTagsPage() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-black">Tags</h1>
      <DataTable columns={["Name", "Slug", "ID"]}>
        {tags.map((tag) => (
          <TableRow key={tag.id}>
            <TableCell className="font-semibold">{tag.name}</TableCell>
            <TableCell>{tag.slug}</TableCell>
            <TableCell className="font-mono text-xs">{tag.id}</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}
