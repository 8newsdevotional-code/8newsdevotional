import { SeoForm } from "@/components/admin/seo-form";

export default function AdminSeoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black">SEO Management</h1>
        <p className="text-sm text-muted-foreground">Manage dynamic metadata, canonical URLs, Open Graph, Twitter cards, and schema-ready descriptions.</p>
      </div>
      <SeoForm />
    </div>
  );
}
