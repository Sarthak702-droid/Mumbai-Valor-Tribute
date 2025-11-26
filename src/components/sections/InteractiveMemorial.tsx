import Lanyard from "@/components/ui/Lanyard";
import { motion } from "framer-motion";

export default function InteractiveMemorial() {
  return (
    <section id="memorial" className="relative h-[600px] overflow-hidden">
        <motion.div 
            className="absolute inset-x-0 top-16 z-20 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
        >
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Interactive Memorial
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Drag the card to interact with this memorial tribute. A symbol of identity and remembrance.
          </p>
        </motion.div>
        <Lanyard />
    </section>
  );
}