"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.success("మీ సందేశం ఎడిటోరియల్ బృందానికి పంపబడింది");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-lg border bg-card p-5 shadow-soft">
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="name" placeholder="పేరు" required />
        <Input name="email" type="email" placeholder="ఇమెయిల్" required />
      </div>
      <Input name="subject" placeholder="విషయం" required />
      <Textarea name="message" placeholder="మీ సందేశం" required />
      <Button type="submit" className="w-fit">
        <Send className="h-4 w-4" />
        పంపండి
      </Button>
    </form>
  );
}
