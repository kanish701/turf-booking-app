import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Phone, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuthContext } from "../context/AuthContext";
import { useActor } from "../hooks/useActor";
import * as api from "../services/api";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function LoginModal({ open, onClose }: Props) {
  const { saveAuth } = useAuthContext();
  const { actor } = useActor();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSendOTP() {
    if (!phone || phone.length < 10) {
      toast.error("Enter a valid phone number");
      return;
    }
    setLoading(true);
    try {
      await api.login(actor, phone);
      setStep("otp");
      toast.success("OTP sent! Use 1234 for testing");
    } catch {
      toast.error("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOTP() {
    if (!otp) {
      toast.error("Enter the OTP");
      return;
    }
    setLoading(true);
    try {
      const [success, userId] = await api.verifyOTP(actor, phone, otp);
      if (success) {
        saveAuth(userId, phone);
        toast.success("Logged in successfully!");
        onClose();
        resetForm();
      } else {
        toast.error("Invalid OTP. Try 1234");
      }
    } catch {
      toast.error("Verification failed");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setStep("phone");
    setPhone("");
    setOtp("");
  }

  function handleOpenChange(isOpen: boolean) {
    if (!isOpen) {
      onClose();
      resetForm();
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-sm" data-ocid="login.dialog">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {step === "phone" ? "Login to TurfTime" : "Verify OTP"}
          </DialogTitle>
        </DialogHeader>

        {step === "phone" ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone-input">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="phone-input"
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="pl-9"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendOTP()}
                  data-ocid="login.input"
                />
              </div>
            </div>
            <Button
              className="w-full bg-primary hover:bg-primary-dark text-white"
              onClick={handleSendOTP}
              disabled={loading}
              data-ocid="login.primary_button"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Send OTP"
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              OTP sent to{" "}
              <span className="font-semibold text-foreground">{phone}</span>{" "}
              (use <span className="font-mono font-bold">1234</span>)
            </p>
            <div className="space-y-2">
              <Label htmlFor="otp-input">Enter OTP</Label>
              <div className="relative">
                <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="otp-input"
                  type="text"
                  placeholder="1234"
                  maxLength={6}
                  className="pl-9 tracking-widest font-mono text-lg"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleVerifyOTP()}
                  data-ocid="login.otp_input"
                />
              </div>
            </div>
            <Button
              className="w-full bg-primary hover:bg-primary-dark text-white"
              onClick={handleVerifyOTP}
              disabled={loading}
              data-ocid="login.submit_button"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify & Login"
              )}
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => setStep("phone")}
              data-ocid="login.cancel_button"
            >
              Back
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
