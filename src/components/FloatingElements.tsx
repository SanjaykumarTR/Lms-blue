import { useEffect, useState } from 'react';

const FloatingElements = () => {
  const [sakuraPetals, setSakuraPetals] = useState<Array<{ id: number; left: number; delay: number; size: number }>>([]);
  const [stars, setStars] = useState<Array<{ id: number; left: number; top: number; delay: number; size: number }>>([]);

  useEffect(() => {
    // Generate sakura petals
    const petals = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      size: 8 + Math.random() * 8,
    }));
    setSakuraPetals(petals);

    // Generate twinkling stars
    const twinkleStars = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
      size: 2 + Math.random() * 3,
    }));
    setStars(twinkleStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Gradient blobs */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full animate-blob animate-float-slow opacity-20"
        style={{
          background: 'radial-gradient(circle, hsla(262, 83%, 58%, 0.4), transparent 70%)',
          top: '10%',
          left: '-5%',
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full animate-blob animate-float opacity-15"
        style={{
          background: 'radial-gradient(circle, hsla(210, 100%, 56%, 0.4), transparent 70%)',
          top: '50%',
          right: '-5%',
          animationDelay: '2s',
        }}
      />
      <div
        className="absolute w-[350px] h-[350px] rounded-full animate-blob animate-float-slow opacity-15"
        style={{
          background: 'radial-gradient(circle, hsla(330, 85%, 60%, 0.3), transparent 70%)',
          bottom: '10%',
          left: '30%',
          animationDelay: '4s',
        }}
      />
      
      {/* Additional gradient orbs for premium feel */}
      <div
        className="absolute w-[300px] h-[300px] rounded-full animate-blob opacity-10"
        style={{
          background: 'radial-gradient(circle, hsla(42, 100%, 60%, 0.3), transparent 70%)',
          top: '30%',
          right: '20%',
          animationDelay: '6s',
        }}
      />

      {/* Floating geometric shapes */}
      <div
        className="absolute w-16 h-16 border border-neon-purple/20 rotate-45 animate-float"
        style={{ top: '20%', right: '15%', animationDelay: '1s' }}
      />
      <div
        className="absolute w-8 h-8 bg-neon-blue/10 rounded-full animate-float-slow"
        style={{ top: '60%', left: '10%', animationDelay: '3s' }}
      />
      <div
        className="absolute w-12 h-12 border border-neon-pink/15 rounded-lg rotate-12 animate-float"
        style={{ bottom: '30%', right: '20%', animationDelay: '5s' }}
      />
      <div
        className="absolute w-6 h-6 bg-neon-gold/10 rotate-45 animate-float-slow"
        style={{ top: '35%', left: '60%', animationDelay: '2s' }}
      />

      {/* Anime-themed decorative elements */}
      
      {/* Twinkling stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-star-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
            boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.8)`,
          }}
        />
      ))}

      {/* Floating sakura petals */}
      {sakuraPetals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-sakura"
          style={{
            left: `${petal.left}%`,
            width: petal.size,
            height: petal.size,
            background: 'radial-gradient(circle, rgba(255, 183, 197, 0.9) 0%, rgba(255, 105, 180, 0.6) 70%)',
            borderRadius: '50% 0 50% 50%',
            transform: `rotate(${Math.random() * 360}deg)`,
            animationDelay: `${petal.delay}s`,
            filter: 'blur(0.5px)',
          }}
        />
      ))}

      {/* Decorative moon */}
      <div
        className="absolute rounded-full animate-moon-glow hidden lg:block"
        style={{
          top: '15%',
          right: '10%',
          width: 80,
          height: 80,
          background: 'linear-gradient(135deg, #fffacd 0%, #f0e68c 50%, #daa520 100%)',
          boxShadow: '0 0 40px rgba(255, 250, 205, 0.4), inset -10px -10px 20px rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* Moon craters */}
        <div className="absolute w-3 h-3 rounded-full bg-amber-200/30 top-4 left-4" />
        <div className="absolute w-5 h-5 rounded-full bg-amber-200/20 top-10 left-8" />
        <div className="absolute w-2 h-2 rounded-full bg-amber-200/25 top-6 right-6" />
      </div>

      {/* Floating anime sparkles */}
      <div
        className="absolute animate-sparkle"
        style={{
          top: '25%',
          left: '20%',
          width: 15,
          height: 15,
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, transparent 70%)',
          animationDelay: '0s',
        }}
      />
      <div
        className="absolute animate-sparkle"
        style={{
          top: '40%',
          right: '25%',
          width: 12,
          height: 12,
          background: 'radial-gradient(circle, rgba(255, 215, 0, 0.9) 0%, transparent 70%)',
          animationDelay: '0.5s',
        }}
      />
      <div
        className="absolute animate-sparkle"
        style={{
          bottom: '35%',
          left: '15%',
          width: 10,
          height: 10,
          background: 'radial-gradient(circle, rgba(255, 182, 193, 0.9) 0%, transparent 70%)',
          animationDelay: '1s',
        }}
      />
      <div
        className="absolute animate-sparkle hidden lg:block"
        style={{
          top: '55%',
          left: '70%',
          width: 18,
          height: 18,
          background: 'radial-gradient(circle, rgba(173, 216, 230, 0.9) 0%, transparent 70%)',
          animationDelay: '1.5s',
        }}
      />

      {/* Floating magic circles */}
      <div
        className="absolute hidden lg:block opacity-20"
        style={{
          top: '20%',
          left: '5%',
          width: 120,
          height: 120,
          border: '2px solid',
          borderColor: 'hsla(262, 83%, 58%, 0.5)',
          borderRadius: '50%',
          animation: 'spin-slow 30s linear infinite',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 80,
            height: 80,
            border: '1px solid',
            borderColor: 'hsla(210, 100%, 56%, 0.5)',
            borderRadius: '50%',
          }}
        />
      </div>

      {/* Additional premium floating elements */}
      <div
        className="absolute w-20 h-20 border border-neon-gold/10 rotate-45 animate-float-rotate hidden lg:block"
        style={{ 
          top: '70%', 
          left: '80%', 
          animationDelay: '4s',
        }}
      >
        <div className="absolute inset-4 border border-neon-purple/20 rotate-45" />
      </div>

      {/* Gradient horizontal line accents */}
      <div
        className="absolute w-[200px] h-[1px] opacity-30 hidden lg:block"
        style={{
          top: '45%',
          left: '5%',
          background: 'linear-gradient(90deg, transparent, hsla(262, 83%, 58%, 0.5), transparent)',
          transform: 'rotate(-15deg)',
        }}
      />
      <div
        className="absolute w-[150px] h-[1px] opacity-20 hidden lg:block"
        style={{
          top: '60%',
          right: '8%',
          background: 'linear-gradient(90deg, transparent, hsla(330, 85%, 60%, 0.5), transparent)',
          transform: 'rotate(20deg)',
        }}
      />
    </div>
  );
};

export default FloatingElements;
