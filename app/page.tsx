import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 relative overflow-hidden">
      
      {/* Subtle background glow to prevent it from looking completely flat */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="z-10 flex flex-col items-center text-center space-y-16">
        
        {/* Main Hero Typography */}
        <div className="space-y-6">
          <h1 className="text-7xl md:text-9xl font-serif text-zinc-100 tracking-tighter leading-none">
            WORDS<br/>MATTER.
          </h1>
          <p className="text-zinc-400 font-sans tracking-[0.2em] uppercase text-xs md:text-sm">
            Coefficient: A Modern Vocabulary
          </p>
        </div>

        {/* The Call to Action Button */}
        <Link 
          href="/lexicon" 
          className="group relative inline-flex items-center justify-center px-10 py-5 bg-transparent text-zinc-400 font-mono text-sm uppercase tracking-[0.2em] transition-colors duration-300 hover:text-white overflow-hidden"
        >
          <span className="relative z-10">Explore the Lexicon</span>
          
          {/* Static Border */}
          <div className="absolute inset-0 border border-zinc-800 transition-colors duration-300 group-hover:border-zinc-500" />
          
          {/* Hover Fill Effect (Slides in from the left) */}
          <div className="absolute inset-0 bg-white/[0.03] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
        </Link>

      </div>
    </main>
  );
}