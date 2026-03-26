import { useState } from "react";
import { Wallet, Building2, CheckCircle2 } from "lucide-react";

interface RefundScreenProps {
  refund: number;
  onProceed: () => void;
}

const options = [
  { id: "wallet", label: "App Wallet", desc: "Instant refund", icon: Wallet },
  { id: "bank", label: "Bank Account", desc: "1-3 business days", icon: Building2 },
] as const;

const RefundScreen = ({ refund, onProceed }: RefundScreenProps) => {
  const [selected, setSelected] = useState<string>("wallet");

  return (
    <div className="app-shell safe-bottom">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-foreground">Refund To</h1>
        <p className="mt-2 text-sm text-muted-foreground">Choose where to receive your ₹{refund} refund.</p>
      </div>

      <div className="app-screen">
        {options.map((opt) => {
          const isActive = selected === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 transition-all duration-200 active:scale-[0.98] ${
                isActive ? "border-primary bg-primary/5" : "border-border bg-secondary"
              }`}
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${isActive ? "bg-primary/10" : "bg-muted"}`}>
                <opt.icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-foreground">{opt.label}</p>
                <p className="text-xs text-muted-foreground">{opt.desc}</p>
              </div>
              {isActive && <CheckCircle2 className="h-5 w-5 text-primary" />}
            </button>
          );
        })}
      </div>

      <button onClick={onProceed} className="cta-button bg-primary text-primary-foreground">
        Confirm Refund
      </button>
    </div>
  );
};

export default RefundScreen;
