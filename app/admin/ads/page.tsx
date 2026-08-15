import { adConfig } from "@/config/ads";
import { DataTable } from "@/components/admin/data-table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TableCell, TableRow } from "@/components/ui/table";

export default function AdminAdsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black">Advertisement Management</h1>
        <p className="text-sm text-muted-foreground">Google AdSense-ready placements for header, sidebar, footer, in-article, and sticky mobile ads.</p>
      </div>
      <div className="rounded-lg border bg-card p-5 shadow-soft">
        <Label htmlFor="adsense">AdSense Client</Label>
        <Input id="adsense" className="mt-2" defaultValue={adConfig.adsenseClient ?? ""} placeholder="ca-pub-..." />
      </div>
      <DataTable columns={["Placement", "Slot Key"]}>
        {Object.entries(adConfig.placements).map(([placement, slot]) => (
          <TableRow key={placement}>
            <TableCell className="font-semibold">{placement}</TableCell>
            <TableCell>{slot}</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}
