import { DataTable } from "@/components/admin/data-table";
import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import { getCategories } from "@/services/articles.service";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-black">Categories</h1>
      <DataTable columns={["Name", "English", "Slug", "Color", "Description"]}>
        {categories.map((category) => (
          <TableRow key={category.id}>
            <TableCell className="font-semibold">{category.name}</TableCell>
            <TableCell>{category.nameEn}</TableCell>
            <TableCell>{category.slug}</TableCell>
            <TableCell>
              <Badge style={{ backgroundColor: category.color }}>{category.color}</Badge>
            </TableCell>
            <TableCell className="max-w-md text-muted-foreground">{category.description}</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}
