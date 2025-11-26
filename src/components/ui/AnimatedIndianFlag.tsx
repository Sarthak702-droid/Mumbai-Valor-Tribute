'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const AnimatedIndianFlag = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const flag = {
            width: width * 0.8,
            height: height * 0.6,
            x: width * 0.1,
            y: height * 0.2,
        };

        const saffron = '#FF9933';
        const white = '#FFFFFF';
        const green = '#138808';
        const navy = '#000080';

        let t = 0;
        const waveAmp = 20;
        const waveFreq = 0.02;
        const waveSpeed = 0.02;

        function draw() {
            t += waveSpeed;
            ctx!.clearRect(0, 0, width, height);

            const stripeHeight = flag.height / 3;

            // Saffron stripe
            drawWavyStripe(ctx!, flag.x, flag.y, flag.width, stripeHeight, saffron, t);

            // White stripe
            drawWavyStripe(ctx!, flag.x, flag.y + stripeHeight, flag.width, stripeHeight, white, t);

            // Green stripe
            drawWavyStripe(ctx!, flag.x, flag.y + stripeHeight * 2, flag.width, stripeHeight, green, t);

            // Ashoka Chakra
            drawChakra(ctx!, flag.x + flag.width / 2, flag.y + flag.height / 2, stripeHeight / 2.5, t);

            requestAnimationFrame(draw);
        }

        function drawWavyStripe(
            context: CanvasRenderingContext2D,
            x: number,
            y: number,
            w: number,
            h: number,
            color: string,
            time: number
        ) {
            context.fillStyle = color;
            context.beginPath();
            context.moveTo(x, y + Math.sin(x * waveFreq + time) * waveAmp);
            for (let i = 1; i <= w; i++) {
                const waveOffset = Math.sin((x + i) * waveFreq + time) * waveAmp;
                context.lineTo(x + i, y + waveOffset);
            }
            for (let i = w; i >= 0; i--) {
                const waveOffset = Math.sin((x + i) * waveFreq + time) * waveAmp;
                context.lineTo(x + i, y + h + waveOffset);
            }
            context.closePath();
            context.fill();
        }

        function drawChakra(
            context: CanvasRenderingContext2D,
            cx: number,
            cy: number,
            radius: number,
            time: number
        ) {
            const waveOffsetX = Math.sin(cx * waveFreq + time) * waveAmp;
            const waveOffsetY = Math.sin(cy * waveFreq + time) * waveAmp;
            const chakraX = cx;
            const chakraY = cy + waveOffsetY / 2;

            context.strokeStyle = navy;
            context.lineWidth = 4;
            context.beginPath();
            context.arc(chakraX, chakraY, radius, 0, 2 * Math.PI);
            context.stroke();

            for (let i = 0; i < 24; i++) {
                const angle = (i * Math.PI) / 12;
                const startX = chakraX;
                const startY = chakraY;
                const endX = chakraX + radius * Math.cos(angle);
                const endY = chakraY + radius * Math.sin(angle);
                context.beginPath();
                context.moveTo(startX, startY);
                context.lineTo(endX, endY);
                context.stroke();
            }
        }

        draw();

    }, []);


    return <canvas ref={canvasRef} className="absolute inset-0 object-cover w-full h-full" />;
};

export default AnimatedIndianFlag;
