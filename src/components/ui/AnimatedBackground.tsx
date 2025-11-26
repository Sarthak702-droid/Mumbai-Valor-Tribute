'use client';

import { cn } from "@/lib/utils";
import React from "react";

const AnimatedBackground = () => {
    // We use useEffect to avoid hydration mismatch for randomized values
    const [shapes, setShapes] = React.useState<React.ReactNode[]>([]);

    React.useEffect(() => {
        const generatedShapes = Array.from({ length: 15 }).map((_, i) => {
            const size = Math.random() * 150 + 50;
            const style = {
                width: `${size}px`,
                height: `${size}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 20 + 15}s`,
                animationDelay: `${Math.random() * 5}s`,
            };
            const colorClass = i % 3 === 0 ? 'bg-primary/20' : i % 3 === 1 ? 'bg-accent/20' : 'bg-white/20';

            return <div key={i} className={cn("absolute rounded-full filter blur-2xl animate-[float_20s_ease-in-out_infinite]", colorClass)} style={style} />;
        });
        setShapes(generatedShapes);
    }, []);


  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-background">
      {shapes}
    </div>
  );
};

export default AnimatedBackground;
