import { timelineEvents } from "@/lib/data";
import { Clock } from "lucide-react";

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
              className="group relative mb-12 animate-in fade-in zoom-in-95 duration-1000"
              style={{ animationDelay: `${index * 150}ms`}}
            >
              <div className="absolute left-1/2 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-border transition-colors group-hover:bg-primary"></div>
              
              <div className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                <div className="w-1/2"></div>
                <div className="w-1/2 px-6">
                  <div className={`rounded-lg bg-card p-6 shadow-md transition-shadow hover:shadow-lg ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                    <p className="mb-2 text-sm font-semibold text-primary flex items-center gap-2 justify-end">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
