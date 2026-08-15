"use client";

import * as React from "react";
import { BellRing, Mail } from "lucide-react";
import { toast } from "sonner";
import { newsletterTopics } from "@/constants/devotional";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = React.useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.includes("@")) {
      toast.error("సరైన ఇమెయిల్ ఇవ్వండి");
      return;
    }
    toast.success("న్యూస్‌లెటర్ సబ్‌స్క్రిప్షన్ నమోదు అయింది");
    setEmail("");
  }

  return (
    <section className="container py-10">
      <div className="grid gap-6 rounded-lg border bg-card p-6 shadow-soft lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase text-primary">
            <BellRing className="h-4 w-4" />
            Newsletter
          </p>
          <h2 className="font-display text-3xl font-black">రోజూ ఉదయం భక్తి అప్‌డేట్లు</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {newsletterTopics.map((topic) => (
              <span key={topic} className="rounded-md bg-muted px-3 py-2 text-sm">
                {topic}
              </span>
            ))}
          </div>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              placeholder="మీ ఇమెయిల్"
              className="pl-9"
              aria-label="Email"
            />
          </div>
          <Button type="submit">సబ్‌స్క్రైబ్</Button>
        </form>
      </div>
    </section>
  );
}
