import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "సంప్రదించండి | 8 NEWS Devotional",
  description: "8 NEWS Devotional ఎడిటోరియల్, ప్రకటనలు, ఆలయ సమాచారం, భాగస్వామ్యాల కోసం సంప్రదింపు పేజీ."
});

export default function ContactPage() {
  return (
    <section className="container grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="mb-2 text-sm font-bold uppercase text-primary">Contact</p>
        <h1 className="font-display text-4xl font-black">సంప్రదించండి</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          ఆలయ ప్రకటనలు, ఫోటోలు, వీడియోలు, ప్రకటనల భాగస్వామ్యం, సవరణ సూచనల కోసం మీ వివరాలు పంపండి.
        </p>
        <div className="mt-6 grid gap-3 text-sm">
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" /> devotional@8news.example
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" /> +91 90000 80008
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" /> Hyderabad, Telangana
          </p>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
