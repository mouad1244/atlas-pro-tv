import type { Metadata } from "next";
import { GuidePage } from "@/components/guide-page";

export const metadata: Metadata = {
  title: "Coupures IPTV et buffering : améliorer la lecture",
  description: "Réduisez les coupures et le buffering : diagnostic de connexion, Wi-Fi, Ethernet et réglages de lecture.",
  alternates: { canonical: "/aide/coupures-buffering-iptv" },
};

export default function Page() {
  return <GuidePage eyebrow="AIDE ET DÉPANNAGE" title="Coupures et buffering : les vérifications utiles" intro="Une lecture instable provient souvent de la connexion locale ou de l'appareil. Suivez ces vérifications avant de contacter le support Atlas Pro TV." sections={[
    { title: "Tester la connexion", paragraphs: ["Essayez un autre service sur le même appareil, puis redémarrez la box Internet et le téléviseur ou boîtier. Une connexion Ethernet est généralement plus stable que le Wi-Fi."] },
    { title: "Réduire les perturbations Wi-Fi", paragraphs: ["Rapprochez l'appareil du routeur, utilisez la bande Wi-Fi la plus adaptée et évitez les téléchargements importants pendant le visionnage."] },
    { title: "Mettre à jour l'appareil", paragraphs: ["Vérifiez les mises à jour de l'application et du système. Si les coupures persistent, contactez le support en indiquant l'appareil, la connexion et le moment où le problème se produit."] },
  ]} />;
}
