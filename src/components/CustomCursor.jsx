import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailing, setTrailing] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Only show on devices with mouse pointer
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    setIsVisible(true);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const colors = ['#00f0ff', '#38bdf8', '#818cf8', '#c084fc', '#ffffff'];

    class TrailParticle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2.8 + 1.2;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = (Math.random() - 0.5) * 1.5;
        this.alpha = 1;
        this.decay = Math.random() * 0.035 + 0.025;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.size *= 0.95;
        this.alpha -= this.decay;
      }

      draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Spawn stardust comet particles along cursor trail
      for (let i = 0; i < 2; i++) {
        particles.push(new TrailParticle(e.clientX, e.clientY));
      }
      if (particles.length > 50) particles.shift();
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('resize', onResize);

    // Track hover on clickable elements
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('cursor-pointer') ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    // Trailing interpolation & particle rendering loop
    let animId;
    let currX = -100;
    let currY = -100;

    const loop = () => {
      // Smooth spring trailing for outer HUD ring
      currX += (position.x - currX) * 0.22;
      currY += (position.y - currY) * 0.22;
      setTrailing({ x: currX, y: currY });

      // Clear & render stardust trail
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].alpha <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
    };
  }, [position.x, position.y]);

  if (!isVisible) return null;

  return (
    <>
      {/* 1. Fluid Stardust Comet Trail Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9997]"
      />

      {/* 2. Central Precision Laser Dot with Crosshair */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      >
        <div
          className={`w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#00f0ff] transition-transform duration-75 ${
            isClicking ? 'scale-50 bg-white' : isHovered ? 'scale-125 bg-white' : 'scale-100'
          }`}
        />
      </div>

      {/* 3. Cybernetic Target Lock Reticle with Corner Brackets */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[9998] transition-all duration-150 transform -translate-x-1/2 -translate-y-1/2 ${
          isHovered
            ? 'w-12 h-12 rotate-45 border-cyan-400 bg-cyan-500/10 backdrop-blur-[2px] shadow-[0_0_20px_rgba(6,182,212,0.4)]'
            : 'w-7 h-7 rotate-0 border-cyan-500/30'
        } ${isClicking ? 'scale-75' : 'scale-100'}`}
        style={{
          left: `${trailing.x}px`,
          top: `${trailing.y}px`,
          borderRadius: isHovered ? '10px' : '9999px',
          borderWidth: '1.5px',
          borderStyle: isHovered ? 'solid' : 'dashed',
        }}
      >
        {/* Subtle corner ticks when hovering */}
        {isHovered && (
          <>
            <span className="absolute -top-1 -left-1 w-1.5 h-1.5 border-t-2 border-l-2 border-white" />
            <span className="absolute -top-1 -right-1 w-1.5 h-1.5 border-t-2 border-r-2 border-white" />
            <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 border-b-2 border-l-2 border-white" />
            <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 border-b-2 border-r-2 border-white" />
          </>
        )}
      </div>

      {/* 4. Click Energy Shockwave Ripple */}
      {isClicking && (
        <div
          className="fixed top-0 left-0 pointer-events-none z-[9996] rounded-full border border-cyan-300 animate-ping transform -translate-x-1/2 -translate-y-1/2 w-8 h-8"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
          }}
        />
      )}
    </>
  );
}
