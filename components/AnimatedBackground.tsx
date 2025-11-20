const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Main animated orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 orb-blue animate-float opacity-40 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 orb-purple animate-float-delayed opacity-30 blur-3xl" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 orb-gradient animate-pulse-glow opacity-20 blur-3xl" />
      
      {/* Additional floating elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-primary/20 to-transparent rounded-full animate-float blur-2xl" />
      <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-gradient-to-tr from-accent/15 to-transparent rounded-full animate-float-delayed blur-2xl" />
      
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
    </div>
  );
};

export default AnimatedBackground;
