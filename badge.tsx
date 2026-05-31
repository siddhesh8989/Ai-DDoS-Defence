import { useToggleSimulation, useGetSimulationStatus } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Zap, ShieldAlert, Wifi } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export function Header() {
  const { data: status } = useGetSimulationStatus({ query: { refetchInterval: 2000 } });
  const { mutate: toggle, isPending } = useToggleSimulation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const isSimulating = status?.isSimulating || false;

  const handleToggle = () => {
    toggle(
      { data: { enabled: !isSimulating } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries();
          toast({
            title: !isSimulating ? "Simulation Engaged" : "Simulation Stopped",
            description: !isSimulating ? "Injecting attack patterns into traffic stream." : "Returning to normal traffic monitoring.",
            variant: !isSimulating ? "destructive" : "default",
          });
        }
      }
    );
  };

  return (
    <header className="h-20 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-8">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold uppercase tracking-wider text-foreground hidden md:block">
          Network Operations Center
        </h2>
        {isSimulating && (
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/30 animate-pulse">
            <ShieldAlert className="w-4 h-4 text-destructive" />
            <span className="text-xs font-bold text-destructive uppercase tracking-widest">Attack Simulation Active</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
          <Wifi className="w-4 h-4" />
          <span>Server: aws-us-east-1</span>
        </div>
        
        <Button 
          variant={isSimulating ? "destructive" : "outline"}
          onClick={handleToggle}
          disabled={isPending}
          className="gap-2 w-48"
        >
          <Zap className="w-4 h-4" />
          {isPending ? "Configuring..." : (isSimulating ? "Stop Simulation" : "Simulate Attack")}
        </Button>
      </div>
    </header>
  );
}
