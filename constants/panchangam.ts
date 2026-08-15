import type { Panchangam } from "@/types";

export const fallbackPanchangam: Panchangam = {
  date: new Date().toISOString(),
  tithi: "పంచాంగం నమోదు అవసరం",
  nakshatram: "స్థానిక పంచాంగం ఆధారంగా సవరించండి",
  yoga: "ఆలయ డెస్క్ ధృవీకరణలో ఉంది",
  karana: "నిర్వాహక ప్యానెల్‌లో నవీకరించండి",
  sunrise: "06:00 AM",
  sunset: "06:42 PM",
  rahukalam: "స్థానిక సమయానికి అనుగుణంగా నమోదు చేయండి",
  yamagandam: "స్థానిక సమయానికి అనుగుణంగా నమోదు చేయండి",
  festivals: ["ఈ రోజు ప్రత్యేక వివరాలు ఎడిటోరియల్ బృందం ద్వారా నవీకరించాలి"]
};
