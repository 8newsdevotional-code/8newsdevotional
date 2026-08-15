import { ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "గురించి | 8 NEWS Devotional",
  description: "8 NEWS Devotional తెలుగు భక్తి వార్తల ఎడిటోరియల్ ప్రమాణాలు, సేవా దృష్టి, డిజిటల్ ధ్యేయం."
});

export default function AboutPage() {
  const values = [
    { icon: ShieldCheck, title: "ధృవీకరణ", text: "ఆలయాలు, పంచాంగం, సేవల సమాచారాన్ని అధికారిక మూలాలతో ధృవీకరించడం మా ప్రాథమిక ప్రమాణం." },
    { icon: Sparkles, title: "భక్తి భావం", text: "కథనాల్లో భక్తుల అనుభూతి, ప్రాంతీయ సంప్రదాయం, సాత్విక భాషకు ప్రాధాన్యం ఇస్తాము." },
    { icon: UsersRound, title: "సమాజ సేవ", text: "ఆలయ సేవ, అన్నదానం, భద్రతా అవగాహన, సాంస్కృతిక పరిరక్షణపై బాధ్యతాయుత కవరేజ్ అందిస్తాము." }
  ];

  return (
    <section className="container py-12">
      <div className="max-w-3xl">
        <p className="mb-2 text-sm font-bold uppercase text-primary">About</p>
        <h1 className="font-display text-4xl font-black md:text-5xl">8 NEWS Devotional గురించి</h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          తెలుగు భక్తి వార్తలు, ఆలయ సమాచారం, పంచాంగం, పండుగలు, ప్రత్యక్ష దర్శనం, స్తోత్రాలు, ఆధ్యాత్మిక జీవన విశేషాలను బాధ్యతగా అందించేందుకు రూపొందించిన ప్రీమియం డిజిటల్ మీడియా వేదిక.
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {values.map((value) => {
          const Icon = value.icon;
          return (
            <div key={value.title} className="rounded-lg border bg-card p-5 shadow-soft">
              <Icon className="mb-4 h-8 w-8 text-primary" />
              <h2 className="font-display text-xl font-bold">{value.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{value.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
