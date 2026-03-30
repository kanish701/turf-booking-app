import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useActor } from "../hooks/useActor";
import * as api from "../services/api";

export function PaymentSuccessPage() {
  const navigate = useNavigate();
  const { actor } = useActor();
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!actor) return;
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id") ?? "";
    const slotId = params.get("slot_id") ?? "";
    const userId = params.get("user_id") ?? "";

    if (!sessionId || !slotId || !userId) {
      setStatus("error");
      setMessage("Invalid payment session.");
      return;
    }

    api
      .verifyPayment(actor, sessionId, slotId, userId)
      .then(([success, msg]) => {
        if (success) {
          setStatus("success");
          setMessage(msg || "Your booking is confirmed!");
        } else {
          setStatus("error");
          setMessage(msg || "Payment verification failed.");
        }
      })
      .catch(() => {
        setStatus("error");
        setMessage("Could not verify payment. Please contact support.");
      });
  }, [actor]);

  return (
    <main
      className="max-w-md mx-auto px-4 py-16 text-center"
      data-ocid="payment.section"
    >
      {status === "loading" && (
        <div data-ocid="payment.loading_state">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Verifying Payment...</h2>
          <p className="text-muted-foreground text-sm">
            Please wait while we confirm your booking.
          </p>
        </div>
      )}

      {status === "success" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          data-ocid="payment.success_state"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-2xl font-extrabold mb-2">
            Booking Confirmed! 🎉
          </h2>
          <p className="text-muted-foreground mb-6">{message}</p>
          <div className="bg-secondary/50 rounded-xl p-4 mb-6 text-left space-y-2">
            <p className="text-sm font-semibold">What&apos;s next?</p>
            <p className="text-sm text-muted-foreground">
              • Show this confirmation at the turf
            </p>
            <p className="text-sm text-muted-foreground">
              • Arrive 10 mins before your slot
            </p>
            <p className="text-sm text-muted-foreground">
              • Bring your gear and team!
            </p>
          </div>
          <Button
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold"
            onClick={() => navigate({ to: "/bookings" })}
            data-ocid="payment.bookings.primary_button"
          >
            View My Bookings
          </Button>
        </motion.div>
      )}

      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          data-ocid="payment.error_state"
        >
          <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <XCircle className="h-10 w-10 text-destructive" />
          </div>
          <h2 className="text-2xl font-extrabold mb-2">Payment Failed</h2>
          <p className="text-muted-foreground mb-6">{message}</p>
          <Button
            variant="outline"
            className="w-full mb-3"
            onClick={() => navigate({ to: "/" })}
            data-ocid="payment.retry.button"
          >
            Try Again
          </Button>
          <Button
            variant="ghost"
            className="w-full"
            onClick={() => navigate({ to: "/bookings" })}
            data-ocid="payment.bookings.secondary_button"
          >
            My Bookings
          </Button>
        </motion.div>
      )}
    </main>
  );
}
