import { gratitudeMessages } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import GratitudeForm from "./GratitudeForm";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

export default function GratitudeSection() {
  return (
    <section id="gratitude">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-10 duration-700">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Share Your Gratitude
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Leave a message to honor our heroes and express your support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="animate-in fade-in slide-in-from-left-10 duration-1000">
            <h3 className="font-headline text-2xl mb-6">Messages of Support</h3>
            <ScrollArea className="h-96 pr-4">
              <div className="space-y-4">
                {gratitudeMessages.map((msg, index) => (
                  <Card 
                    key={msg.id} 
                    className="bg-card animate-in fade-in slide-in-from-bottom-5 duration-500"
                    style={{ animationDelay: `${index * 150}ms` }}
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
              </div>
            </ScrollArea>
          </div>
          <div className="animate-in fade-in slide-in-from-right-10 duration-1000">
            <h3 className="font-headline text-2xl mb-6">Leave Your Message</h3>
            <GratitudeForm />
          </div>
        </div>
      </div>
    </section>
  );
}
