import { PanchangamCard } from "@/components/home/panchangam-card";
import { createMetadata } from "@/lib/seo/metadata";
import { getTodayPanchangam } from "@/services/settings.service";

export const metadata = createMetadata({
  title: "ఈరోజు పంచాంగం | 8 NEWS Devotional",
  description: "తిథి, నక్షత్రం, యోగం, కరణం, సూర్యోదయం, సూర్యాస్తమయం, రాహుకాలం, యమగండం వివరాలు."
});

export default async function PanchangamPage() {
  const panchangam = await getTodayPanchangam();
  return (
    <section className="container grid gap-8 py-12 lg:grid-cols-[420px_1fr]">
      <PanchangamCard panchangam={panchangam} />
      <div className="rounded-lg border bg-card p-6 shadow-soft">
        <p className="mb-2 text-sm font-bold uppercase text-primary">Panchangam Desk</p>
        <h1 className="font-display text-4xl font-black">రోజువారీ పంచాంగం వివరాలు</h1>
        <p className="mt-4 leading-8 text-muted-foreground">
          పంచాంగ సమయాలు స్థానిక సూర్యోదయం, ప్రాంతీయ సంప్రదాయాలు, ఆలయ అధికారిక ప్రకటనల ఆధారంగా ఎడిటోరియల్ బృందం ద్వారా నవీకరించబడతాయి. ముఖ్య ఆచరణలకు ముందు కుటుంబ పండితులు లేదా స్థానిక ఆలయాన్ని సంప్రదించడం మంచిది.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {panchangam.festivals.map((festival) => (
            <div key={festival} className="rounded-md bg-muted p-4 font-semibold">
              {festival}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
