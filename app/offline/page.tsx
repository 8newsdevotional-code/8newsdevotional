import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function OfflinePage() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm font-semibold uppercase text-primary">Offline Mode</p>
      <h1 className="font-display text-4xl font-black">ఇంటర్నెట్ కనెక్షన్ లేదు</h1>
      <p className="max-w-xl text-muted-foreground">
        గతంలో తెరిచిన పేజీలు అందుబాటులో ఉండవచ్చు. కనెక్షన్ వచ్చిన తర్వాత తాజా భక్తి వార్తలు స్వయంగా నవీకరించబడతాయి.
      </p>
      <Button asChild>
        <Link href="/">హోమ్ పేజీకి వెళ్లండి</Link>
      </Button>
    </section>
  );
}
