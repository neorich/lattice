import React, { useState, useEffect, useRef, useMemo } from 'react';
import { CATEGORIES } from './constants';
import { AppView, Category, MentalModel } from './types';
import * as LucideIcons from 'lucide-react';
import { ArrowRight, BookOpen, Quote, CheckCircle2, Lightbulb, ArrowLeft, Search, Sparkles, History, ScrollText, PlayCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

// --- Components ---

const LatticeLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">
    <path d="M12 2L2 12L12 22L22 12L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-90"/>
    <path d="M2 12H22" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3"/>
    <path d="M12 2V22" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3"/>
    <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const CustomCursor = ({ isActive }: { isActive: boolean }) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        // Using translate3d for hardware acceleration
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    
    // Add event to window to catch movement even outside root
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div 
      ref={cursorRef} 
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-screen"
      style={{ left: 0, top: 0 }} // Position reset, handled by transform
    >
      <div 
        className={`relative -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out ${isActive ? 'scale-125' : 'scale-90 opacity-60'}`}
      >
        {/* Glow effect when active */}
        <div className={`absolute inset-0 bg-yellow-400 blur-xl rounded-full transition-opacity duration-300 ${isActive ? 'opacity-60' : 'opacity-0'}`}></div>
        
        <Lightbulb 
          className={`w-8 h-8 transition-all duration-300 ${
            isActive 
              ? 'text-yellow-300 fill-yellow-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.8)]' 
              : 'text-slate-400'
          }`}
          strokeWidth={isActive ? 1.5 : 1}
        />
        
        {/* Filament Spark */}
        {isActive && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white rounded-full blur-[1px] animate-pulse"></div>
        )}
      </div>
    </div>
  );
};

const ParticleLatticeBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Use Refs for mutable state to avoid re-renders during animation loops
  const mouseRef = useRef({ x: 0, y: 0 });
  const rotationRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Event listener attached once
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized mouse position (-1 to 1)
      mouseRef.current = {
        x: (e.clientX - window.innerWidth / 2) * 0.0005, // Reduced sensitivity for smoother feel
        y: (e.clientY - window.innerHeight / 2) * 0.0005
      };
    };
    window.addEventListener('mousemove', handleMouseMove);

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Handle DPI for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    // Configuration
    const GLOBE_RADIUS = Math.min(width, height) * 0.45; 
    const DOT_COUNT = 450; 
    const DOT_SIZE = 2;
    const PERSPECTIVE = width * 0.8; 
    const CONNECTION_DISTANCE = 45; 
    
    // Fibonacci Sphere Algorithm - Pre-calculated
    const dots: { x: number, y: number, z: number, color: string }[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); 
    const colors = ['#22d3ee', '#818cf8', '#d8b4fe', '#2dd4bf'];

    for (let i = 0; i < DOT_COUNT; i++) {
      const y = 1 - (i / (DOT_COUNT - 1)) * 2; 
      const radius = Math.sqrt(1 - y * y); 
      const theta = phi * i; 
      dots.push({
        x: Math.cos(theta) * radius * GLOBE_RADIUS,
        y: y * GLOBE_RADIUS,
        z: Math.sin(theta) * radius * GLOBE_RADIUS,
        color: colors[i % colors.length]
      });
    }

    let animationFrameId: number;

    const render = () => {
      // Clear with slight fade for trail effect? No, simple clear is better for performance here
      ctx.clearRect(0, 0, width, height);
      
      // Smoothly interpolate rotation towards mouse position
      // Using refs ensures we are reading the latest mouse pos without re-rendering
      rotationRef.current.x += (mouseRef.current.y - rotationRef.current.x) * 0.05;
      rotationRef.current.y += (mouseRef.current.x - rotationRef.current.y) * 0.05;

      const time = Date.now() * 0.0001;
      const autoRotateY = time; 
      
      const cx = width / 2;
      const cy = height / 2;

      // Calculate Rotation Matrix Values
      const cosRx = Math.cos(rotationRef.current.x);
      const sinRx = Math.sin(rotationRef.current.x);
      const cosRy = Math.cos(rotationRef.current.y + autoRotateY);
      const sinRy = Math.sin(rotationRef.current.y + autoRotateY);

      // Project all dots
      const projectedDots = dots.map(dot => {
        // Rotate Y
        const x1 = dot.x * cosRy - dot.z * sinRy;
        const z1 = dot.z * cosRy + dot.x * sinRy;
        
        // Rotate X
        const y1 = dot.y * cosRx - z1 * sinRx;
        const z2 = z1 * cosRx + dot.y * sinRx;

        const scale = PERSPECTIVE / (PERSPECTIVE + z2);
        
        return {
          x: cx + x1 * scale,
          y: cy + y1 * scale,
          z: z2,
          scale: scale,
          color: dot.color
        };
      });

      // Sort painters algorithm
      // Optimization: Only sort if we need strict Z-ordering. For dots it's okay, for lines it helps.
      projectedDots.sort((a, b) => a.z - b.z);

      // Render
      projectedDots.forEach((p, index) => {
        // Culling: Don't draw if too far back or off screen
        if (p.z < -GLOBE_RADIUS || p.scale < 0) return;

        const alpha = Math.max(0.1, (p.z + GLOBE_RADIUS) / (2 * GLOBE_RADIUS));
        
        // Connections (Lattice)
        if (alpha > 0.5) {
           // Limit checks to nearby indices for performance (imperfect but fast)
           const neighborLimit = 8; 
           for (let j = index + 1; j < Math.min(index + neighborLimit, projectedDots.length); j++) {
               const p2 = projectedDots[j];
               // Simple distance check in 2D is faster than 3D
               const dx = p.x - p2.x;
               const dy = p.y - p2.y;
               if (Math.abs(dx) > CONNECTION_DISTANCE * p.scale) continue; // Early exit x
               if (Math.abs(dy) > CONNECTION_DISTANCE * p.scale) continue; // Early exit y
               
               const distSq = dx*dx + dy*dy;
               const maxDistSq = (CONNECTION_DISTANCE * p.scale) ** 2;

               if (distSq < maxDistSq) {
                   ctx.beginPath();
                   ctx.moveTo(p.x, p.y);
                   ctx.lineTo(p2.x, p2.y);
                   ctx.strokeStyle = `rgba(129, 140, 248, ${0.3 * alpha})`; // Neon Indigo
                   ctx.lineWidth = 0.5 * p.scale;
                   ctx.stroke();
               }
           }
        }

        // Draw Dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, DOT_SIZE * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        
        // Front-facing glow
        if (p.z > 0) {
           ctx.shadowBlur = 10 * p.scale;
           ctx.shadowColor = p.color;
           // Double draw for neon core effect on top layer
           if (alpha > 0.8) {
             ctx.fill();
           }
           ctx.shadowBlur = 0;
        }
        ctx.globalAlpha = 1.0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
    };
  }, []); // Empty dependency array = Setup Once, Run Forever

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-black">
        <canvas ref={canvasRef} className="absolute inset-0" />
        {/* Radial Vignette to focus center */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-70"></div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeModel, setActiveModel] = useState<MentalModel | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [cursorActive, setCursorActive] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' }); 
  }, [view, activeModel]);

  const handleSelectModel = (model: MentalModel) => {
    setActiveModel(model);
    setView(AppView.MODEL_DETAIL);
    setCursorActive(false); // Reset cursor on click
  };

  const handleNavigateHome = () => {
    setView(AppView.HOME);
    setActiveModel(null);
  };

  // Filter Logic
  const filteredCategories = activeCategory === 'all' 
    ? CATEGORIES 
    : CATEGORIES.filter(c => c.id === activeCategory);

  const getFilteredModels = () => {
    if (searchQuery) {
      return CATEGORIES.flatMap(c => c.models).filter(m => 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        m.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return [];
  };

  const searchResults = getFilteredModels();
  const isSearching = searchQuery.length > 0;

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-cyan-500/30 relative overflow-x-hidden">
      
      {/* Custom Cursor */}
      <CustomCursor isActive={cursorActive} />

      {/* Interactive Background */}
      <ParticleLatticeBackground />

      {/* Glass Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-500 border-b ${
          scrolled 
          ? 'bg-black/80 backdrop-blur-xl border-white/10 py-4 shadow-2xl shadow-cyan-900/10' 
          : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div 
            className="flex items-center gap-4 cursor-pointer group"
            onClick={handleNavigateHome}
            onMouseEnter={() => setCursorActive(true)}
            onMouseLeave={() => setCursorActive(false)}
          >
             <div className="relative w-12 h-12 flex items-center justify-center transition-transform duration-500 group-hover:rotate-12">
               <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 rounded-xl blur-md"></div>
               <div className="absolute inset-0 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]">
                  <LatticeLogo />
               </div>
             </div>
             
             <div className="flex flex-col justify-center">
               <span className="font-serif font-bold text-2xl tracking-tight text-white leading-none group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-white transition-all duration-300">Lattice</span>
               <span className="text-[10px] text-cyan-300/60 font-bold tracking-[0.2em] uppercase mt-1">by Mayank Pandey</span>
             </div>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] backdrop-blur-md rounded-full p-1.5 border border-white/[0.06] shadow-inner">
             <FilterButton label="All" isActive={activeCategory === 'all'} onClick={() => setActiveCategory('all')} />
             {CATEGORIES.map(cat => (
               <FilterButton key={cat.id} label={cat.name} isActive={activeCategory === cat.id} onClick={() => { setActiveCategory(cat.id); setView(AppView.HOME); }} />
             ))}
          </div>

          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-cyan-300 transition-colors" />
            <input 
              type="text" 
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/[0.03] border border-white/[0.06] rounded-full pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:bg-white/[0.08] focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] w-32 md:w-48 focus:w-64 transition-all duration-500 backdrop-blur-sm"
            />
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 relative z-10 max-w-7xl mx-auto min-h-screen">
        
        {view === AppView.HOME && (
          <div className="animate-in fade-in duration-1000 slide-in-from-bottom-8">
            
            {!isSearching && activeCategory === 'all' && (
              <header className="mb-20 md:mb-32 text-center mt-8 md:mt-16 relative perspective-[1000px]">
                 {/* Floating Elements */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 text-xs font-bold uppercase tracking-widest mb-8 animate-float backdrop-blur-sm shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                  <Sparkles className="w-3 h-3 text-cyan-400" /> Mental Models Library
                </div>
                
                <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 text-white tracking-tight leading-[1.1] drop-shadow-2xl">
                  Think <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300 animate-shimmer bg-[length:200%_auto]">Clearer</span>. <br/>
                  Act <span className="italic text-cyan-200/90 font-light">Better</span>.
                </h1>
                
                <p className="text-lg md:text-xl text-slate-300/80 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md">
                  A curated visual library of the world's most powerful decision-making frameworks.
                  <br className="hidden md:block" /> Upgrade your cognitive toolkit with crystal clarity.
                </p>
              </header>
            )}

            <div className="space-y-24">
              {isSearching ? (
                 <div>
                   <h2 className="text-xl text-slate-400 mb-8 font-light">Found <span className="text-white font-medium">{searchResults.length}</span> results</h2>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {searchResults.map((model, i) => (
                        <ModelCard 
                          key={model.id} 
                          model={model} 
                          onClick={() => handleSelectModel(model)} 
                          index={i} 
                          onMouseEnter={() => setCursorActive(true)}
                          onMouseLeave={() => setCursorActive(false)}
                        />
                      ))}
                   </div>
                 </div>
              ) : (
                filteredCategories.map((category) => (
                  <div key={category.id} className="animate-in fade-in duration-700">
                    <div className="flex items-center gap-6 mb-10 group">
                       <div className={`p-3 rounded-2xl bg-gradient-to-br ${category.gradient} bg-opacity-10 backdrop-blur-xl border border-white/10 shadow-lg shadow-cyan-900/20 group-hover:scale-110 transition-transform duration-500`}>
                          <CategoryIcon categoryId={category.id} className="w-6 h-6 text-white" />
                       </div>
                       <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-serif drop-shadow-md">
                         {category.name}
                       </h2>
                       <div className="h-px bg-gradient-to-r from-white/10 to-transparent flex-grow ml-4"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[1000px]">
                      {category.models.map((model, i) => (
                        <ModelCard 
                          key={model.id} 
                          model={model} 
                          onClick={() => handleSelectModel(model)} 
                          index={i}
                          onMouseEnter={() => setCursorActive(true)}
                          onMouseLeave={() => setCursorActive(false)}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {view === AppView.MODEL_DETAIL && activeModel && (
          <div className="animate-in fade-in slide-in-from-top-12 duration-700 ease-out">
             
             {/* Back Nav */}
             <button 
               onClick={handleNavigateHome}
               onMouseEnter={() => setCursorActive(true)}
               onMouseLeave={() => setCursorActive(false)}
               className="mb-10 pl-1 pr-5 py-2 rounded-full glass hover:bg-white/10 transition-all duration-300 flex items-center gap-3 group text-sm font-medium text-slate-300 hover:text-white hover:border-white/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] w-fit"
             >
               <div className="p-1.5 rounded-full bg-white/10 group-hover:scale-110 transition-transform duration-300">
                 <ArrowLeft className="w-4 h-4" />
               </div>
               Back to Library
             </button>

            {/* Header */}
             <header className="mb-16 relative">
               <div className={`absolute top-0 left-0 w-32 h-32 ${activeModel.content.visualColor} blur-[100px] opacity-30 animate-pulse-slow pointer-events-none`}></div>
               
               <div className="flex items-center gap-3 mb-6">
                 <div className="h-px w-8 bg-cyan-500/50"></div>
                 <span className="text-cyan-400 font-bold tracking-widest text-xs uppercase">{CATEGORIES.find(c => c.models.includes(activeModel))?.name}</span>
               </div>
               
               <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 tracking-tight drop-shadow-xl animate-in slide-in-from-left-8 fade-in duration-700">
                 {activeModel.name}
               </h1>
               <p className="text-xl md:text-2xl text-slate-300 font-light max-w-3xl leading-relaxed border-l-2 border-cyan-500/30 pl-6 animate-in slide-in-from-left-8 fade-in duration-700 delay-100 bg-gradient-to-r from-white/5 to-transparent py-4 rounded-r-2xl">
                 {activeModel.shortDescription}
               </p>
            </header>

            {/* Glass Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 auto-rows-min">
              
              {/* Definition */}
              <div 
                className="md:col-span-6 lg:col-span-8 glass-panel rounded-[2.5rem] p-10 relative overflow-hidden group hover:border-white/20 transition-colors duration-500 animate-in fade-in zoom-in-95 duration-700 fill-mode-backwards shadow-2xl shadow-black/50"
                style={{ animationDelay: '0ms' }}
              >
                 <div className={`absolute -top-32 -right-32 w-[30rem] h-[30rem] ${activeModel.content.visualColor} blur-[120px] opacity-20 group-hover:opacity-30 transition-opacity duration-1000`}></div>
                 <div className="flex items-center gap-3 mb-8 relative z-10">
                    <div className="p-2.5 bg-white/5 rounded-xl text-cyan-300 border border-white/5 shadow-inner">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">The Concept</h3>
                 </div>
                 <p className="text-3xl md:text-4xl font-serif text-slate-100 leading-normal relative z-10 drop-shadow-md">
                   {activeModel.content.definition}
                 </p>
              </div>

              {/* Analogy Icon */}
              <div 
                className="md:col-span-6 lg:col-span-4 glass-panel rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group min-h-[320px] animate-in fade-in zoom-in-95 duration-700 fill-mode-backwards shadow-2xl shadow-black/50 hover:border-white/20 transition-colors"
                style={{ animationDelay: '100ms' }}
              >
                 <div className={`absolute inset-0 bg-gradient-to-b ${activeModel.content.visualColor.replace('bg-', 'from-')}/20 to-transparent opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                 
                 <div className="relative z-10 animate-float">
                    <div className={`w-28 h-28 rounded-[2rem] ${activeModel.content.visualColor} bg-opacity-20 backdrop-blur-md border border-white/10 flex items-center justify-center mb-8 shadow-[0_0_40px_-10px_rgba(255,255,255,0.2)] group-hover:shadow-[0_0_60px_-10px_rgba(255,255,255,0.3)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                      <DynamicIcon name={activeModel.content.analogyIcon} className={`w-14 h-14 text-white drop-shadow-lg`} />
                    </div>
                 </div>
                 
                 <h3 className="text-lg font-bold text-white mb-2 relative z-10">Think like...</h3>
                 <p className="text-slate-400 font-medium px-4 relative z-10">{activeModel.content.analogy}</p>
              </div>

              {/* Origin Story */}
              <div 
                className="md:col-span-6 lg:col-span-4 rounded-[2.5rem] p-1 border border-white/10 relative overflow-hidden group animate-in fade-in zoom-in-95 duration-700 fill-mode-backwards shadow-2xl"
                style={{ animationDelay: '200ms' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#111] to-black rounded-[2.5rem]"></div>
                <div className={`absolute top-0 right-0 w-64 h-64 ${activeModel.content.visualColor} blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                
                <div className="relative h-full bg-white/[0.02] backdrop-blur-xl rounded-[2.3rem] p-8 hover:bg-white/[0.04] transition-colors duration-500">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-300 border border-amber-500/20 shadow-[0_0_15px_-3px_rgba(245,158,11,0.3)] group-hover:scale-110 transition-transform duration-500">
                        <History className="w-5 h-5" />
                        </div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Origin Story</h3>
                    </div>
                    <p className="text-slate-300 leading-relaxed font-light text-lg">
                    {activeModel.content.origin}
                    </p>
                </div>
              </div>

              {/* How to Use Checklist */}
              <div 
                className="md:col-span-6 lg:col-span-4 glass-panel rounded-[2.5rem] p-10 hover:border-white/20 transition-all duration-500 animate-in fade-in zoom-in-95 duration-700 fill-mode-backwards shadow-2xl shadow-black/50"
                style={{ animationDelay: '300ms' }}
              >
                 <div className="flex items-center gap-3 mb-8">
                    <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-300 border border-emerald-500/20 shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Playbook</h3>
                 </div>
                 <div className="space-y-6">
                   {activeModel.content.howToUse.map((step, i) => (
                     <div key={i} className="flex gap-5 group/item">
                       <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 border border-white/10 text-slate-400 flex items-center justify-center text-sm font-bold group-hover/item:bg-emerald-500 group-hover/item:text-black group-hover/item:border-emerald-400 transition-all duration-300 shadow-lg">{i + 1}</div>
                       <p className="text-slate-300 text-lg leading-relaxed pt-0.5 group-hover/item:text-white transition-colors">{step}</p>
                     </div>
                   ))}
                 </div>
              </div>

              {/* Examples */}
              <div 
                className="md:col-span-12 lg:col-span-4 glass-panel rounded-[2.5rem] p-8 flex flex-col hover:border-white/20 transition-all duration-500 animate-in fade-in zoom-in-95 duration-700 fill-mode-backwards shadow-2xl shadow-black/50"
                style={{ animationDelay: '400ms' }}
              >
                 <div className="flex items-center gap-3 mb-8">
                    <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-300 border border-blue-500/20 shadow-[0_0_15px_-3px_rgba(59,130,246,0.3)]">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">In Practice</h3>
                 </div>
                 <div className="space-y-4 overflow-y-auto max-h-[450px] pr-2 custom-scrollbar">
                    {activeModel.content.examples.map((example, idx) => (
                      <div key={idx} className="bg-white/[0.03] hover:bg-white/[0.08] p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300 group cursor-default shadow-inner">
                        <ReactMarkdown 
                          components={{
                            strong: ({node, ...props}) => <strong className="text-cyan-300 font-bold block mb-2 text-md group-hover:text-cyan-200 transition-colors" {...props} />,
                            p: ({node, ...props}) => <p className="text-slate-400 leading-relaxed text-sm group-hover:text-slate-300" {...props} />
                          }}
                        >
                          {example}
                        </ReactMarkdown>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Quote */}
              {activeModel.content.quote && (
                <div 
                  className="md:col-span-6 lg:col-span-12 relative overflow-hidden rounded-[2.5rem] p-1 animate-in fade-in zoom-in-95 duration-700 fill-mode-backwards"
                  style={{ animationDelay: '500ms' }}
                >
                   <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-violet-500/10 to-cyan-500/20 blur-xl opacity-50"></div>
                   <div className="relative bg-[#050505]/80 backdrop-blur-xl border border-cyan-500/30 rounded-[2.3rem] p-12 text-center h-full flex flex-col items-center justify-center">
                     <Quote className="w-10 h-10 text-cyan-400/80 mx-auto mb-6" />
                     <p className="text-3xl md:text-4xl font-serif italic text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-100 to-cyan-300 leading-relaxed max-w-4xl mx-auto">
                       "{activeModel.content.quote}"
                     </p>
                   </div>
                </div>
              )}
            </div>
            
            <div className="h-32"></div>
          </div>
        )}

      </main>

      <footer className="border-t border-white/5 py-16 text-center text-slate-600 text-sm relative z-10 backdrop-blur-sm bg-black/40">
        <div className="flex justify-center items-center gap-2 mb-4 opacity-70 hover:opacity-100 transition-opacity">
           <LatticeLogo />
           <span className="font-serif font-bold text-lg text-slate-400">Lattice</span>
        </div>
        <p className="text-slate-500">
          Built with <span className="text-cyan-400">❖</span> by <a 
            href="https://mayank-portfolio-rose.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-300 transition-colors underline decoration-slate-700 hover:decoration-cyan-500/50 underline-offset-4 relative z-20 cursor-none"
            onMouseEnter={() => setCursorActive(true)}
            onMouseLeave={() => setCursorActive(false)}
          >
            Mayank Pandey
          </a>
        </p>
      </footer>
    </div>
  );
}

// --- Sub-components ---

interface FilterButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({ label, isActive, onClick }) => {
    return (
        <button 
        onClick={onClick}
        className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 relative overflow-hidden group ${
            isActive ? 'text-white shadow-[0_0_20px_rgba(255,255,255,0.2)]' : 'text-slate-400 hover:text-white'
        }`}
        >
        {isActive && (
            <div className="absolute inset-0 bg-white/10 rounded-full animate-in fade-in zoom-in duration-300"></div>
        )}
        <span className="relative z-10">{label}</span>
        </button>
    )
}

interface ModelCardProps { 
  model: MentalModel;
  onClick: () => void;
  index: number;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const ModelCard: React.FC<ModelCardProps> = ({ 
  model, 
  onClick, 
  index,
  onMouseEnter,
  onMouseLeave
}) => {
  return (
    <div 
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="glass-card group relative rounded-[2rem] p-8 h-[320px] cursor-none transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)] hover:border-white/30 overflow-hidden"
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
    >
      {/* Background Glow */}
      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${model.content.visualColor.replace('bg-', 'from-')}/20 to-transparent blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full translate-x-1/3 -translate-y-1/3`}></div>
      <div className={`absolute bottom-0 left-0 w-40 h-40 bg-white/5 blur-[50px] opacity-0 group-hover:opacity-30 transition-opacity duration-700 rounded-full -translate-x-1/3 translate-y-1/3`}></div>
      
      <div className="relative z-10 flex flex-col h-full justify-between pointer-events-none">
        <div className="flex justify-between items-start">
           <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 text-slate-300 group-hover:scale-110 group-hover:bg-white/10 group-hover:text-white transition-all duration-500 shadow-lg backdrop-blur-md`}>
              <DynamicIcon name={model.content.analogyIcon} className="w-7 h-7" />
           </div>
           
           <div className="w-10 h-10 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-slate-500 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-all duration-500">
              <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-500 cubic-bezier(0.34, 1.56, 0.64, 1)" />
           </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cyan-200 transition-all duration-300 font-serif tracking-tight">
            {model.name}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 group-hover:text-slate-300 transition-colors font-light">
            {model.shortDescription}
          </p>
        </div>
      </div>
    </div>
  )
}

const DynamicIcon = ({ name, className }: { name: string, className?: string }) => {
    const Icon = (LucideIcons as any)[name] || LucideIcons.HelpCircle;
    return <Icon className={className} />;
};

function CategoryIcon({ categoryId, className }: { categoryId: string, className?: string }) {
    switch (categoryId) {
        case 'decision-making': return <LucideIcons.BrainCircuit className={className} />;
        case 'systems-thinking': return <LucideIcons.Network className={className} />;
        case 'psychology': return <LucideIcons.Users className={className} />;
        case 'productivity': return <LucideIcons.Zap className={className} />;
        default: return <LucideIcons.LayoutGrid className={className} />;
    }
}
