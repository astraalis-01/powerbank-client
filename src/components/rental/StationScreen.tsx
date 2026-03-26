import { Battery, Zap } from "lucide-react";

interface StationScreenProps {
  onProceed: () => void;
}

const StationScreen = ({ onProceed }: StationScreenProps) => {
  return (
    <div className="app-shell safe-bottom">
      <div className="text-center pt-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-3">
          <Zap className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Powerbank</h1>
        <p className="mt-1 text-sm text-muted-foreground">Central Mall · Station 12</p>
      </div>

      <div className="app-screen">
        <div className="rounded-2xl bg-secondary p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <Battery className="h-7 w-7 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">Available now</p>
              <p className="text-3xl font-bold text-foreground">
                5 <span className="text-base font-medium text-muted-foreground">powerbanks</span>
              </p>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-8 w-2 rounded-full bg-primary" />
              ))}
              <div className="h-8 w-2 rounded-full bg-border" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-secondary p-4">
            <p className="text-xs font-medium text-muted-foreground">Rate</p>
            <p className="text-lg font-bold text-foreground">
              ₹2<span className="text-sm font-normal text-muted-foreground">/min</span>
            </p>
          </div>
          <div className="rounded-xl bg-secondary p-4">
            <p className="text-xs font-medium text-muted-foreground">Deposit</p>
            <p className="text-lg font-bold text-foreground">₹300</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">How it works</p>
          <div className="space-y-3">
            {[
              { step: "1", text: "Pay deposit to unlock a slot" },
              { step: "2", text: "Use the powerbank while moving" },
              { step: "3", text: "Return at any station and get refund" },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {item.step}
                </div>
                <p className="text-sm text-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button onClick={onProceed} className="cta-button mt-2 bg-primary text-primary-foreground">
        Rent Powerbank
      </button>
    </div>
  );
};

export default StationScreen;
