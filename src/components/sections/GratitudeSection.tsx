'use client';

import { gratitudeMessages } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import GratitudeForm from "./GratitudeForm";
import { Quote } from "lucide-react";
import AnimatedList from "../ui/AnimatedList";
import { motion } from "framer-motion";

export default function GratitudeSection() {
  return (
    <section id="gratitude">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
        >
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Share Your Gratitude
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Leave a message to honor our heroes and express your support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="font-headline text-2xl mb-6">Messages of Support</h3>
            <AnimatedList showGradients={true}>
              {gratitudeMessages.map((msg) => (
                <Card 
                  key={msg.id} 
                  className="bg-card/50"
                >
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                     <Avatar>
                      <AvatarFallback>{msg.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-sm font-medium">{msg.name}</CardTitle>
                    </div>
                    <Quote className="h-5 w-5 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{msg.message}</p>
                  </CardContent>
                </Card>
              ))}
            </AnimatedList>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
           >
            <h3 className="font-headline text-2xl mb-6">Leave Your Message</h3>
            <GratitudeForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
