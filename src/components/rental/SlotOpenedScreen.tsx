import { CheckCircle2 } from "lucide-react";

const SlotOpenedScreen = () => {
  return (
    <div className="app-shell safe-bottom items-center justify-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
        <CheckCircle2 className="h-12 w-12 text-success" />
      </div>
      <h2 className="text-center text-xl font-bold text-foreground">Slot Opened</h2>
      <p className="mt-2 text-center text-sm text-muted-foreground">Please take your powerbank and start charging.</p>
    </div>
  );
};

export default SlotOpenedScreen;
