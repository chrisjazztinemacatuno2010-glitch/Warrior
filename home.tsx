import { ToolCard } from "@/components/ui/tool-card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Github, MessageCircle, Terminal, Shield, Code2, Zap } from "lucide-react";
import heroBg from '@assets/generated_images/dark_cyberpunk_grid_background.png';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-[-1]">
        <div className="absolute inset-0 bg-background/90 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 z-0"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-20 mix-blend-overlay pointer-events-none"></div>
      </div>

      {/* Navbar */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center relative z-50">
        <div></div>
        <nav className="hidden md:flex gap-6 items-center">
          <a href="#generators" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">GENERATORS</a>
          <a href="#bypassers" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">BYPASSERS</a>
          <a href="#tutorial" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">TUTORIAL</a>
        </nav>
        <div className="flex gap-4">
          <a href="https://discord.gg/t44uGTAMm" target="_blank" rel="noreferrer">
            <Button variant="outline" size="sm" className="border-primary/50 hover:bg-primary/10 hover:border-primary text-primary gap-2 transition-all duration-300 hover:box-glow">
              <MessageCircle className="w-4 h-4" />
              <span>DISCORD</span>
            </Button>
          </a>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col gap-20 relative z-10">
        
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center gap-6 py-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            SYSTEM ONLINE v2.0
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black font-mono tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 drop-shadow-2xl">
            THE <span className="text-primary text-glow">WARRIOR</span>
          </h1>
          
          <p className="text-muted-foreground max-w-2xl text-lg font-light">
            Advanced tools for digital exploration. Bylassing restrictions and enhancing workflows with state-of-the-art automation scripts.
          </p>
        </section>

        {/* Generators Grid */}
        <section id="generators" className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-mono font-bold text-primary text-glow">GENERATORS</h2>
            <Separator className="flex-1 bg-primary/20" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ToolCard 
              title="Main Generator" 
              status="supported" 
              description="Main generator Is #1 best beaming site thats have auto off authenticator and auto change age"
              href="https://www.logged.tg/auth/warriors"
            />
            <ToolCard 
              title="Backup Site" 
              status="supported" 
              description="The Backup site is working you can use it if the main site is under maintenance"
              href="https://immortal.rs/?code=NDIxMzcwODEyMDMyMDI2NjI1NA=="
            />
          </div>
        </section>

        {/* Bypassers Grid */}
        <section id="bypassers" className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-mono font-bold text-primary text-glow">BYPASSERS</h2>
            <Separator className="flex-1 bg-primary/20" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ToolCard 
              title="Hyperlink Bypasser" 
              status="supported" 
              description="Skip link shorteners instantly."
              href="https://www.shorturl.asia/en/"
            />
             <ToolCard 
              title="Bypasser" 
              status="supported" 
              description="New method using proxy chains."
              href="https://rbx-tool.com/BypassAge/Warrior"
            />
          </div>
        </section>

        {/* Tutorial Section */}
        <section id="tutorial" className="bg-card/30 border border-primary/20 rounded-xl p-8 backdrop-blur-sm relative overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
           <div className="absolute top-0 right-0 p-4 opacity-10">
              <Terminal className="w-32 h-32 text-primary" />
           </div>
           
           <h2 className="text-2xl font-mono font-bold mb-6 flex items-center gap-2">
             <span className="text-primary">#</span> TUTORIAL
           </h2>
           
           <div className="space-y-4 max-w-3xl">
             <div className="flex gap-4">
               <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold font-mono shrink-0">1</div>
               <div>
                 <h3 className="font-bold text-lg mb-1">Select a Tool</h3>
                 <p className="text-muted-foreground">Choose the generator or bypasser you need from the dashboard above. Check the status indicator to ensure it's online.</p>
               </div>
             </div>
             
             <div className="flex gap-4">
               <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold font-mono shrink-0">2</div>
               <div>
                 <h3 className="font-bold text-lg mb-1">Join Discord</h3>
                 <p className="text-muted-foreground">For some tools, you may need to be in our Discord server for authentication keys or support.</p>
               </div>
             </div>
             
             <div className="flex gap-4">
               <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold font-mono shrink-0">3</div>
               <div>
                 <h3 className="font-bold text-lg mb-1">Execute</h3>
                 <p className="text-muted-foreground">Follow the on-screen prompts. Most tools are automated and require minimal input.</p>
               </div>
             </div>
           </div>

           <div className="mt-8">
             <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono">
               WATCH VIDEO TUTORIAL
             </Button>
           </div>
        </section>
        
        {/* Status Banner */}
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 flex items-start gap-3">
           <div className="mt-1">
             <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
           </div>
           <div>
             <h4 className="font-bold text-yellow-500 font-mono text-sm">SYSTEM NOTICE</h4>
             <p className="text-xs text-yellow-500/80 mt-1">
               If sites are down or flagged, please be patient as we're working to fix them ASAP. Join Discord for real-time updates.
             </p>
           </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 py-8 mt-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground font-mono">© 2025 SXULL. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><MessageCircle className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
