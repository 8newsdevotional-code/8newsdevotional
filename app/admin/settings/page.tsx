import { savePanchangamAction, saveSettingAction } from "@/actions/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AdminSettingsPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className="rounded-lg border bg-card p-5 shadow-soft">
        <h1 className="font-display text-3xl font-black">Settings</h1>
        <form
          action={async (formData) => {
            "use server";
            await saveSettingAction(formData);
          }}
          className="mt-5 grid gap-4"
        >
          <div className="grid gap-2">
            <Label htmlFor="key">Key</Label>
            <Input id="key" name="key" placeholder="homepage_notice" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="value">Value</Label>
            <Textarea id="value" name="value" required />
          </div>
          <Button type="submit" className="w-fit">
            Save Setting
          </Button>
        </form>
      </section>
      <section className="rounded-lg border bg-card p-5 shadow-soft">
        <h2 className="font-display text-3xl font-black">Panchangam Entry</h2>
        <form
          action={async (formData) => {
            "use server";
            await savePanchangamAction(formData);
          }}
          className="mt-5 grid gap-4"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input name="date" type="date" required />
            <Input name="tithi" placeholder="Tithi" required />
            <Input name="nakshatram" placeholder="Nakshatram" required />
            <Input name="yoga" placeholder="Yoga" required />
            <Input name="karana" placeholder="Karana" required />
            <Input name="sunrise" placeholder="Sunrise" required />
            <Input name="sunset" placeholder="Sunset" required />
            <Input name="rahukalam" placeholder="Rahukalam" required />
            <Input name="yamagandam" placeholder="Yamagandam" required />
          </div>
          <Textarea name="festivals" placeholder="Festival information, comma separated" />
          <Button type="submit" className="w-fit">
            Save Panchangam
          </Button>
        </form>
      </section>
    </div>
  );
}
