import { AshokaChakraIcon } from "@/components/ui/AshokaChakraIcon";

export default function Footer() {
  return (
    <footer className="bg-background/50 py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
        <div className="flex justify-center items-center gap-2 mb-2">
            <AshokaChakraIcon className="h-5 w-5 text-primary"/>
            <p className="font-headline text-sm">In memory of the brave hearts.</p>
        </div>
        <p className="text-xs">&copy; {new Date().getFullYear()} Mumbai Valor Tribute. All Rights Reserved. Jai Hind.</p>
      </div>
    </footer>
  );
}
