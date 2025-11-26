import { heroes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export default function WallOfHeroes() {
  return (
    <section id="heroes" className="bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-10 duration-700">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Wall of Heroes
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Honoring the brave souls who made the ultimate sacrifice for our safety.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {heroes.map((hero, index) => {
            const heroImage = PlaceHolderImages.find(p => p.id === hero.imageId);
            return (
              <div key={hero.id} className="animate-in fade-in slide-in-from-bottom-12 duration-1000 ease-out" style={{ animationDelay: `${index * 100}ms`}}>
                <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  <CardHeader className="p-0">
                    {heroImage && (
                      <div className="aspect-[4/5] relative">
                         <Image
                            src={heroImage.imageUrl}
                            alt={`Portrait of ${hero.name}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            data-ai-hint={heroImage.imageHint}
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      </div>
                    )}
                     <div className="absolute bottom-0 p-4">
                        <CardTitle className="font-headline text-xl text-white">{hero.name}</CardTitle>
                        <CardDescription className="text-primary flex items-center gap-1 text-sm">
                            <ShieldCheck className="h-4 w-4" />{hero.rank}
                        </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">{hero.story}</p>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
