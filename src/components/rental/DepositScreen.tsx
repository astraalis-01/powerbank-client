import { ArrowLeft, Shield } from "lucide-react";

interface DepositScreenProps {
  deposit: number;
  onProceed: () => void;
  onBack: () => void;
}

const DepositScreen = ({ deposit, onProceed, onBack }: DepositScreenProps) => {
  return (
    <div className="app-shell safe-bottom">
      <button onClick={onBack} className="mb-2 flex items-center gap-2 text-muted-foreground transition-opacity active:opacity-60">
        <ArrowLeft className="h-5 w-5" />
        <span className="text-sm font-medium">Back</span>
      </button>

      <div className="app-screen">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Confirm Deposit</h1>
          <p className="mt-2 text-sm text-muted-foreground">A refundable deposit is required to unlock your powerbank.</p>
        </div>

        <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Refundable Deposit</span>
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <p className="text-4xl font-bold text-foreground">₹{deposit}</p>
          <p className="mt-2 text-xs text-muted-foreground">Refunded on return after usage charges are deducted.</p>
        </div>

        <div className="rounded-xl bg-secondary p-4">
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-muted-foreground">Usage rate</span>
            <span className="font-medium text-foreground">₹2/min</span>
          </div>
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-muted-foreground">Deposit</span>
            <span className="font-medium text-foreground">₹{deposit}</span>
          </div>
          <div className="my-2 border-t border-border" />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Amount to pay now</span>
            <span className="font-bold text-foreground">₹{deposit}</span>
          </div>
        </div>
      </div>

      <button onClick={onProceed} className="cta-button bg-primary text-primary-foreground">
        Pay ₹{deposit} and Unlock
      </button>
    </div>
  );
};

export default DepositScreen;
