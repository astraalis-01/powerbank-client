import { CheckCircle2 } from "lucide-react";

interface CompletionScreenProps {
  onDone: () => void;
}

const CompletionScreen = ({ onDone }: CompletionScreenProps) => {
  return (
    <div className="app-shell safe-bottom">
      <div className="app-screen items-center justify-center text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="h-14 w-14 text-success" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Rental Completed</h1>
        <p className="max-w-[280px] text-sm text-muted-foreground">
          Your refund is being processed. Thank you for using Powerbank.
        </p>
      </div>

      <button onClick={onDone} className="cta-button bg-secondary text-foreground">
        Done
      </button>
    </div>
  );
};

export default CompletionScreen;
