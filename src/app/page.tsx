import { PizzaStory } from "@/components/home/PizzaStory";
import { BestSellers, FinalCta, HowItWorks, Marquee, OrderEngineBlock, RealPhotos, Reviews, StoresTeaser } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <PizzaStory />
      <Marquee items={["In pizza we crust", "Pâte maturée 48h", "Cuite à la minute", "Click & collect 15 min", "Livraison chaude"]} />
      <BestSellers />
      <HowItWorks />
      <StoresTeaser />
      <RealPhotos />
      <Reviews />
      <OrderEngineBlock />
      <FinalCta />
    </>
  );
}
