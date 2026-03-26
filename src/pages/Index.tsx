import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import StationScreen from "@/components/rental/StationScreen";
import DepositScreen from "@/components/rental/DepositScreen";
import UnlockingScreen from "@/components/rental/UnlockingScreen";
import SlotOpenedScreen from "@/components/rental/SlotOpenedScreen";
import ActiveRentalScreen from "@/components/rental/ActiveRentalScreen";
import BillingSummaryScreen from "@/components/rental/BillingSummaryScreen";
import RefundScreen from "@/components/rental/RefundScreen";
import CompletionScreen from "@/components/rental/CompletionScreen";

export type RentalStep =
  | "station"
  | "deposit"
  | "unlocking"
  | "slotOpened"
  | "activeRental"
  | "billing"
  | "refund"
  | "completion";

const slideUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
};

const Index = () => {
  const [step, setStep] = useState<RentalStep>("station");
  const [rentalSeconds, setRentalSeconds] = useState(0);

  const costPerMinute = 2;
  const deposit = 300;
  const rentalCost = Math.ceil(rentalSeconds / 60) * costPerMinute;
  const refund = deposit - rentalCost;

  const goTo = useCallback((s: RentalStep) => setStep(s), []);

  useEffect(() => {
    if (step === "unlocking") {
      const t = setTimeout(() => goTo("slotOpened"), 2500);
      return () => clearTimeout(t);
    }
  }, [step, goTo]);

  useEffect(() => {
    if (step === "slotOpened") {
      const t = setTimeout(() => goTo("activeRental"), 2000);
      return () => clearTimeout(t);
    }
  }, [step, goTo]);

  useEffect(() => {
    if (step === "activeRental") {
      const interval = setInterval(() => setRentalSeconds((s) => s + 1), 1000);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleReset = () => {
    setRentalSeconds(0);
    setStep("station");
  };

  return (
    <div className="min-h-[100dvh] bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          className="mx-auto flex min-h-[100dvh] w-full max-w-md flex-col"
          {...slideUp}
        >
          {step === "station" && <StationScreen onProceed={() => goTo("deposit")} />}
          {step === "deposit" && <DepositScreen deposit={deposit} onProceed={() => goTo("unlocking")} onBack={() => goTo("station")} />}
          {step === "unlocking" && <UnlockingScreen />}
          {step === "slotOpened" && <SlotOpenedScreen />}
          {step === "activeRental" && (
            <ActiveRentalScreen
              seconds={rentalSeconds}
              cost={rentalCost}
              onEndRental={() => goTo("billing")}
            />
          )}
          {step === "billing" && (
            <BillingSummaryScreen
              seconds={rentalSeconds}
              cost={rentalCost}
              deposit={deposit}
              refund={refund}
              onProceed={() => goTo("refund")}
            />
          )}
          {step === "refund" && <RefundScreen refund={refund} onProceed={() => goTo("completion")} />}
          {step === "completion" && <CompletionScreen onDone={handleReset} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Index;
