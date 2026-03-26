import { Loader2 } from "lucide-react";

const UnlockingScreen = () => {
  return (
    <div className="app-shell safe-bottom items-center justify-center">
      <div className="relative mb-8">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Loader2 className="h-10 w-10 animate-spin-slow text-primary" />
        </div>
        <div className="absolute inset-0 h-20 w-20 animate-pulse-ring rounded-full border-2 border-primary/30" />
      </div>
      <h2 className="text-center text-xl font-bold text-foreground">Unlocking your powerbank</h2>
      <p className="mt-2 text-center text-sm text-muted-foreground">Please wait a moment while we open your slot.</p>
    </div>
  );
};

export default UnlockingScreen;
