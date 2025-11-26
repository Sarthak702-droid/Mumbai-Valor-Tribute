import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const heroBg = PlaceHolderImages.find(p => p.id === 'heroSectionBg');

  return (
    <section className="relative flex h-[calc(100vh-5rem)] min-h-[500px] items-center justify-center text-center text-white">
       {heroBg && (
         <Image
          src={heroBg.imageUrl}
          alt={heroBg.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroBg.imageHint}
        />
       )}
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 flex flex-col items-center p-4 animate-in fade-in slide-in-from-bottom-12 duration-1000 ease-out">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tighter text-shadow-lg">
          26/11
        </h1>
        <p className="mt-4 max-w-2xl font-headline text-lg md:text-xl lg:text-2xl text-primary drop-shadow-md">
          A Tribute to Valor & Sacrifice
        </p>
        <p className="mt-6 max-w-3xl text-base md:text-lg text-neutral-200">
          Remembering the heroes who stood tall in the face of terror. Their courage will forever be etched in our hearts.
        </p>
        <Button asChild variant="outline" className="mt-8 bg-transparent hover:bg-primary/20 hover:text-white border-primary text-primary">
            <Link href="#heroes">
                Explore the Tribute <ChevronDown className="ml-2 h-4 w-4"/>
            </Link>
        </Button>
      </div>
    </section>
  );
}
