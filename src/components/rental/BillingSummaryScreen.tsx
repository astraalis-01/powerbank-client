import { Receipt } from "lucide-react";

interface BillingSummaryScreenProps {
  seconds: number;
  cost: number;
  deposit: number;
  refund: number;
  onProceed: () => void;
}

const BillingSummaryScreen = ({ seconds, cost, deposit, refund, onProceed }: BillingSummaryScreenProps) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className="app-shell safe-bottom">
      <div className="pt-4 text-center">
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Receipt className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Rental Summary</h1>
      </div>

      <div className="app-screen">
        <div className="rounded-2xl bg-secondary p-5">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium text-foreground">
                {mins}m {secs}s
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Usage cost</span>
              <span className="font-medium text-foreground">₹{cost}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Deposit paid</span>
              <span className="font-medium text-foreground">₹{deposit}</span>
            </div>
            <div className="my-1 border-t border-border" />
            <div className="flex justify-between">
              <span className="font-semibold text-foreground">Refund amount</span>
              <span className="text-xl font-bold text-success">₹{refund}</span>
            </div>
          </div>
        </div>
      </div>

      <button onClick={onProceed} className="cta-button bg-primary text-primary-foreground">
        Choose Refund Method
      </button>
    </div>
  );
};

export default BillingSummaryScreen;
