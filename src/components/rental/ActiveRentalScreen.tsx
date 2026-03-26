import { MapPin } from "lucide-react";

interface ActiveRentalScreenProps {
  seconds: number;
  cost: number;
  onEndRental: () => void;
}

const pad = (n: number) => n.toString().padStart(2, "0");

const ActiveRentalScreen = ({ seconds, cost, onEndRental }: ActiveRentalScreenProps) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className="app-shell safe-bottom">
      <p className="pt-4 text-center text-xs font-semibold uppercase tracking-wider text-primary">Active Rental</p>

      <div className="app-screen items-center justify-center">
        <div className="relative mb-2">
          <div className="flex h-44 w-44 items-center justify-center rounded-full border-4 border-primary/20">
            <div className="text-center">
              <p className="text-5xl font-bold tracking-tight text-foreground tabular-nums">
                {pad(mins)}:{pad(secs)}
              </p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">elapsed</p>
            </div>
          </div>
          <svg className="absolute inset-0 h-44 w-44 -rotate-90" viewBox="0 0 176 176">
            <circle
              cx="88"
              cy="88"
              r="84"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 84}
              strokeDashoffset={2 * Math.PI * 84 * (1 - (seconds % 60) / 60)}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
        </div>

        <div className="rounded-xl bg-secondary px-6 py-3 text-center">
          <p className="text-sm font-medium text-muted-foreground">Current charges</p>
          <p className="text-2xl font-bold text-foreground">₹{cost}</p>
        </div>

        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <p className="text-sm">Return at any nearby station</p>
        </div>
      </div>

      <button onClick={onEndRental} className="cta-button bg-destructive text-destructive-foreground">
        End Rental
      </button>
    </div>
  );
};

export default ActiveRentalScreen;
