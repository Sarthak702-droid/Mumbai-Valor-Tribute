import { timelineEvents } from "@/lib/data";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function EventTimeline() {
  return (
    <section id="timeline">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center animate-in fade-in slide-in-from-bottom-10 duration-700">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Timeline of Events
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            A chronological account of the events that unfolded over 60 hours.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>

          {timelineEvents.map((event, index) => (
            <div
              key={event.id}
              className="group relative mb-12"
            >
              <div className="absolute left-1/2 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-border transition-all duration-300 group-hover:scale-150 group-hover:bg-primary"></div>
              
              <div
                className={cn(
                  "w-1/2 animate-in",
                  index % 2 === 0 
                    ? "ml-auto pl-8 text-left slide-in-from-left-16" 
                    : "pr-8 text-right slide-in-from-right-16"
                )}
                style={{ animationDelay: '200ms', animationFillMode: 'both', animationTimingFunction: 'ease-out' }}
              >
                  <div className={`rounded-lg bg-card p-6 shadow-md transition-shadow hover:shadow-lg `}>
                    <p className={cn(
                        "mb-2 text-sm font-semibold text-primary flex items-center gap-2",
                        index % 2 === 0 ? 'justify-start' : 'justify-end'
                      )}>
                      {event.time}
                      <Clock className="h-4 w-4" />
                    </p>
                    <h3 className="font-headline text-xl font-bold text-foreground">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground">{event.description}</p>
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
