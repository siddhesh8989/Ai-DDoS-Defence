import { Link, useLocation } from "wouter";
import { Shield, Activity, Bell, Ban, Terminal, BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: Terminal },
  { name: "Live Traffic", href: "/traffic", icon: Activity },
  { name: "Security Alerts", href: "/alerts", icon: Bell },
  { name: "Blocked IPs", href: "/blocked", icon: Ban },
  { name: "ML Insights", href: "/ml", icon: BrainCircuit },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 border-r border-border bg-card/50 backdrop-blur-md flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3 border-b border-border/50">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
          <Shield className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight uppercase tracking-widest text-primary">Aegis</h1>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">DDoS Defense</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 uppercase tracking-wide group relative overflow-hidden",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20 shadow-[inset_0_0_20px_rgba(0,255,255,0.05)]" 
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground border border-transparent"
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
              )}
              <item.icon className={cn("w-5 h-5", isActive ? "animate-pulse" : "group-hover:scale-110 transition-transform")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="rounded-lg bg-secondary/50 p-4 border border-border">
          <p className="text-xs text-muted-foreground font-mono mb-2">System Status</p>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
            </span>
            <span className="text-sm font-semibold text-success uppercase">Online & Defending</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
