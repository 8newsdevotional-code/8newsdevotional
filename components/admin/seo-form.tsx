"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function SeoForm() {
  return (
    <form
      className="grid gap-4 rounded-lg border bg-card p-5 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        toast.success("SEO defaults saved in the admin workflow.");
      }}
    >
      <div className="grid gap-2">
        <Label htmlFor="path">Path</Label>
        <Input id="path" placeholder="/festivals" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="title">Meta Title</Label>
        <Input id="title" maxLength={70} required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description">Meta Description</Label>
        <Textarea id="description" maxLength={165} required />
      </div>
      <Button type="submit" className="w-fit">
        Save SEO
      </Button>
    </form>
  );
}
