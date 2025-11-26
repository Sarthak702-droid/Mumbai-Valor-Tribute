import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function PhotoGallery() {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery'));

  return (
    <section id="gallery" className="bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-10 duration-700">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Photo Gallery
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Images of remembrance, resilience, and hope.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div key={image.id} className="animate-in fade-in zoom-in-95 duration-1000" style={{ animationDelay: `${index * 100}ms` }}>
              <Card className="overflow-hidden group">
                <CardContent className="p-0 aspect-video relative">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    data-ai-hint={image.imageHint}
                  />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
