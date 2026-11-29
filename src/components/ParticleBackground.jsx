import { useEffect, useRef } from 'react';

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initSpace();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // Multi-layered Starfield
    let distantStars = [];
    let mediumStars = [];
    let brightStars = [];
    let shootingStars = [];

    class Star {
      constructor(depth) {
        this.depth = depth; // 1 (far), 2 (mid), 3 (close)
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseSize = depth === 1 ? Math.random() * 0.8 + 0.3 : depth === 2 ? Math.random() * 1.2 + 0.8 : Math.random() * 1.8 + 1.2;
        this.twinkleSpeed = Math.random() * 0.03 + 0.01;
        this.twinklePhase = Math.random() * Math.PI * 2;
        this.baseAlpha = depth === 1 ? Math.random() * 0.4 + 0.2 : depth === 2 ? Math.random() * 0.5 + 0.4 : Math.random() * 0.4 + 0.6;
        
        // Star color temperature tint (white, blue-white, warm amber, cyan)
        const tints = [
          '255, 255, 255',
          '200, 230, 255',
          '160, 220, 255',
          '255, 240, 220',
          '180, 255, 250',
        ];
        this.colorTint = tints[Math.floor(Math.random() * tints.length)];
      }

      draw(parallaxX, parallaxY, time) {
        const px = this.x + parallaxX * (this.depth * 0.015);
        const py = this.y + parallaxY * (this.depth * 0.015);

        // Twinkle modulation
        const twinkle = Math.sin(time * this.twinkleSpeed + this.twinklePhase);
        const alpha = Math.max(0.1, Math.min(1, this.baseAlpha + twinkle * 0.3));

        ctx.save();
        ctx.fillStyle = `rgba(${this.colorTint}, ${alpha})`;

        if (this.depth === 3 && alpha > 0.7) {
          // Subtle glow around brighter close stars
          ctx.shadowBlur = 8;
          ctx.shadowColor = `rgba(${this.colorTint}, 0.8)`;
        }

        ctx.beginPath();
        ctx.arc(px, py, this.baseSize, 0, Math.PI * 2);
        ctx.fill();

        // Cross diffraction spike for very bright stars
        if (this.depth === 3 && alpha > 0.85) {
          ctx.strokeStyle = `rgba(${this.colorTint}, ${alpha * 0.4})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(px - this.baseSize * 2.5, py);
          ctx.lineTo(px + this.baseSize * 2.5, py);
          ctx.moveTo(px, py - this.baseSize * 2.5);
          ctx.lineTo(px, py + this.baseSize * 2.5);
          ctx.stroke();
        }

        ctx.restore();
      }
    }

    class ShootingStar {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width * 1.2 - width * 0.1;
        this.y = Math.random() * (height * 0.4);
        this.length = Math.random() * 80 + 50;
        this.speed = Math.random() * 12 + 15;
        this.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3; // 45 degree streak
        this.dx = Math.cos(this.angle) * this.speed;
        this.dy = Math.sin(this.angle) * this.speed;
        this.opacity = 1;
        this.fade = Math.random() * 0.02 + 0.015;
        this.active = false;
        this.wait = Math.random() * 200 + 100; // frames before trigger
      }

      update() {
        if (!this.active) {
          this.wait--;
          if (this.wait <= 0) {
            this.active = true;
          }
          return;
        }

        this.x += this.dx;
        this.y += this.dy;
        this.opacity -= this.fade;

        if (this.opacity <= 0 || this.x > width + 100 || this.y > height + 100) {
          this.reset();
        }
      }

      draw() {
        if (!this.active || this.opacity <= 0) return;

        ctx.save();
        const tailX = this.x - Math.cos(this.angle) * this.length;
        const tailY = this.y - Math.sin(this.angle) * this.length;

        const grad = ctx.createLinearGradient(tailX, tailY, this.x, this.y);
        grad.addColorStop(0, 'rgba(6, 182, 212, 0)');
        grad.addColorStop(0.6, `rgba(56, 189, 248, ${this.opacity * 0.5})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${this.opacity})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(this.x, this.y);
        ctx.stroke();

        // Bright tip glow
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#00f0ff';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 1.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    function initSpace() {
      distantStars = [];
      mediumStars = [];
      brightStars = [];

      const count = Math.floor((width * height) / 4500);

      // Distant micro stars (65%)
      for (let i = 0; i < count * 0.65; i++) {
        distantStars.push(new Star(1));
      }
      // Medium twinkling stars (25%)
      for (let i = 0; i < count * 0.25; i++) {
        mediumStars.push(new Star(2));
      }
      // Bright hero stars (10%)
      for (let i = 0; i < count * 0.1; i++) {
        brightStars.push(new Star(3));
      }

      // 2 shooting stars in queue
      shootingStars = [new ShootingStar(), new ShootingStar()];
    }

    initSpace();

    let time = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    function animate() {
      time++;
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse parallax interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;
      parallaxX = (mouse.x - width / 2) * -1;
      parallaxY = (mouse.y - height / 2) * -1;

      // Draw starry layers
      distantStars.forEach((star) => star.draw(parallaxX, parallaxY, time));
      mediumStars.forEach((star) => star.draw(parallaxX, parallaxY, time));
      brightStars.forEach((star) => star.draw(parallaxX, parallaxY, time));

      // Draw shooting stars
      shootingStars.forEach((meteor) => {
        meteor.update();
        meteor.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020409]">
      {/* Deep Space Cosmic Nebulae */}
      <div className="absolute -top-40 -left-40 w-[38rem] h-[38rem] bg-indigo-950/30 rounded-full blur-[160px] animate-pulse-slow" />
      <div className="absolute top-1/4 -right-40 w-[42rem] h-[42rem] bg-violet-950/25 rounded-full blur-[180px] animate-pulse-slow" style={{ animationDelay: '3.5s' }} />
      <div className="absolute bottom-10 left-1/3 w-[34rem] h-[34rem] bg-cyan-950/20 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '6s' }} />
      
      {/* Deep space radial vignette */}
      <div className="absolute inset-0 bg-radial-vignette opacity-80" />
      
      {/* Canvas for Twinkling Stars & Meteors */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
