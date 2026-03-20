"use client";

import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particlesArray: any[] = [];
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    let mouse = { x: -1000, y: -1000, radius: 150 };

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      init();
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    class Particle {
      x: number;
      y: number;
      size: number;
      baseX: number;
      baseY: number;
      density: number;
      color: string;
      type: "cross" | "dot" | "pulse";
      rotation: number;
      rotSpeed: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 3 + 2;
        this.density = (Math.random() * 30) + 1;
        this.color = ['#00c9a7', '#0078d4', '#40a9ff'][Math.floor(Math.random() * 3)];
        
        let rand = Math.random();
        if (rand > 0.8) {
          this.type = "cross"; // Medical cross
          this.size = Math.random() * 4 + 3; // make crosses slightly larger
        } else if (rand > 0.5) {
          this.type = "pulse"; // Heartbeat / Cell pulse
        } else {
          this.type = "dot";
        }
        
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() * 0.05) - 0.025;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;

        if (this.type === "cross") {
          ctx.beginPath();
          const s = this.size * 0.8;
          ctx.rect(-s*1.5, -s/2, s*3, s);
          ctx.rect(-s/2, -s*1.5, s, s*3);
          ctx.fill();
        } else if (this.type === "pulse") {
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
          ctx.globalAlpha = 0.5 + Math.sin(Date.now() / 300) * 0.3; // Throbbing effect like a heartbeat/cell
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      }

      update() {
        this.rotation += this.rotSpeed;
        
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        let maxDistance = mouse.radius;
        let force = (maxDistance - distance) / maxDistance;
        let directionX = forceDirectionX * force * this.density;
        let directionY = forceDirectionY * force * this.density;

        if (distance < mouse.radius) {
          this.x -= directionX;
          this.y -= directionY;
        } else {
          if (this.x !== this.baseX) {
            let dx = this.x - this.baseX;
            this.x -= dx / 20;
          }
          if (this.y !== this.baseY) {
            let dy = this.y - this.baseY;
            this.y -= dy / 20;
          }
        }
      }
    }

    const init = () => {
      particlesArray = [];
      const numberOfParticles = Math.floor((w * h) / 12000);
      for (let i = 0; i < numberOfParticles; i++) {
        let x = Math.random() * w;
        let y = Math.random() * h;
        particlesArray.push(new Particle(x, y));
      }
    };
    init();

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      
      // Draw DNA-like / Neural network connections
      for (let i = 0; i < particlesArray.length; i++) {
        for (let j = i; j < particlesArray.length; j++) {
          let dx = particlesArray[i].x - particlesArray[j].x;
          let dy = particlesArray[i].y - particlesArray[j].y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 90) {
            ctx.beginPath();
            ctx.strokeStyle = particlesArray[i].color;
            ctx.globalAlpha = 0.8 * (1 - (distance / 90)); // DNA/Medical connection lines
            ctx.lineWidth = 1;
            ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
      requestAnimationFrame(animate);
    };
    let animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 z-0 pointer-events-none opacity-[0.55] mix-blend-multiply" 
    />
  );
}
