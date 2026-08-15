import Link from "next/link";
import { HandHeart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function DonationInfo() {
  return (
    <Card className="border-secondary/40">
      <CardContent className="space-y-4 p-5">
        <HandHeart className="h-8 w-8 text-secondary" />
        <h2 className="font-display text-2xl font-black">దానం సమాచారం</h2>
        <p className="text-sm leading-7 text-muted-foreground">
          ఆలయ దానం లేదా సేవా టికెట్ల కోసం అధికారిక దేవస్థానం పోర్టల్, ధృవీకరించిన కౌంటర్ లేదా ఆలయ ప్రకటనలనే అనుసరించండి.
        </p>
        <div className="flex items-center gap-2 rounded-md bg-muted p-3 text-sm">
          <ShieldCheck className="h-4 w-4 text-secondary" />
          వ్యక్తిగత OTP, బ్యాంకింగ్ వివరాలు ఎవరితోనూ పంచుకోకండి.
        </div>
        <Button asChild variant="secondary" className="w-full">
          <Link href="/temple-news">ధృవీకరించిన సూచనలు</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
