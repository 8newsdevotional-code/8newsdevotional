"use client";

import * as React from "react";
import { MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Comments({ articleId }: { articleId: string }) {
  const [pending, setPending] = React.useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      toast.success("మీ వ్యాఖ్య moderation కోసం నమోదు అయింది");
      event.currentTarget.reset();
    }, 450);
  }

  return (
    <Card id="comments">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          వ్యాఖ్యలు
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid gap-3">
          <input type="hidden" name="articleId" value={articleId} />
          <div className="grid gap-3 md:grid-cols-2">
            <Input name="name" placeholder="మీ పేరు" required minLength={2} />
            <Input name="email" type="email" placeholder="ఇమెయిల్" required />
          </div>
          <Textarea name="comment" placeholder="మీ అభిప్రాయం" required minLength={20} />
          <Button type="submit" disabled={pending} className="w-fit">
            {pending ? "నమోదవుతోంది..." : "వ్యాఖ్య పంపండి"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
