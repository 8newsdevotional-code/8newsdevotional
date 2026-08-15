import { sendPushNotificationAction } from "@/actions/notifications";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AdminNotificationsPage() {
  return (
    <section className="max-w-2xl rounded-lg border bg-card p-5 shadow-soft">
      <h1 className="font-display text-3xl font-black">Push Notification Panel</h1>
      <p className="mt-2 text-sm text-muted-foreground">Queue devotional news alerts, festival reminders, and live darshan notifications.</p>
      <form
        action={async (formData) => {
          "use server";
          await sendPushNotificationAction(formData);
        }}
        className="mt-5 grid gap-4"
      >
        <div className="grid gap-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="body">Body</Label>
          <Textarea id="body" name="body" required />
        </div>
        <Button type="submit" className="w-fit">
          Queue Notification
        </Button>
      </form>
    </section>
  );
}
