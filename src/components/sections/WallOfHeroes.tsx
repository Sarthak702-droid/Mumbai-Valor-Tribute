'use client';
import { heroes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import Stack from "../ui/Stack";
import { motion } from "framer-motion";

export default function WallOfHeroes() {
  const heroCards = heroes.map((hero) => {
    const heroImage = PlaceHolderImages.find(p => p.id === hero.imageId);
    return {
      id: hero.id,
      content: (
        <Card className="h-full w-full overflow-hidden transition-all duration-300 shadow-xl group">
          <CardHeader className="p-0">
            {heroImage && (
              <div className="aspect-[4/5] relative">
                 <Image
                    src={heroImage.imageUrl}
                    alt={`Portrait of ${hero.name}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    data-ai-hint={heroImage.imageHint}
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
            )}
             <div className="absolute bottom-0 p-4">
                <CardTitle className="font-headline text-xl text-white">{hero.name}</CardTitle>
                <CardDescription className="text-primary flex items-center gap-1 text-sm">
                    <ShieldCheck className="h-4 w-4" />{hero.rank}
                </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-4 bg-card">
            <p className="text-sm text-muted-foreground">{hero.story}</p>
          </CardContent>
        </Card>
      )
    };
  });

  return (
    <section id="heroes" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
        >
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Wall of Heroes
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Honoring the brave souls who made the ultimate sacrifice for our safety. Drag the top card to view the next hero.
          </p>
        </motion.div>

        <div className="flex justify-center items-center h-[550px]">
            <Stack cardsData={heroCards} cardDimensions={{width: 300, height: 450}} randomRotation={true}/>
        </div>
      </div>
    </section>
  );
}
