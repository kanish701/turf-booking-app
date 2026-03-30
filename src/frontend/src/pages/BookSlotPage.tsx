import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  CalendarDays,
  ChevronLeft,
  Clock,
  CreditCard,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuthContext } from "../context/AuthContext";
import {
  useCreateCheckoutSession,
  useGetAvailableSlots,
  useLockSlot,
} from "../hooks/useQueries";
import type { SlotView } from "../types";

function getNext7Dates(): Array<{ label: string; value: string }> {
  const dates: Array<{ label: string; value: string }> = [];
  const now = new Date();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    dates.push({
      label:
        i === 0
          ? "Today"
          : i === 1
            ? "Tomorrow"
            : `${days[d.getDay()]} ${dd}/${mm}`,
      value: `${yyyy}-${mm}-${dd}`,
    });
  }
  return dates;
}

const SAMPLE_SLOTS: SlotView[] = [
  {
    id: "slot-1",
    turfId: "",
    date: "",
    startTime: "06:00",
    endTime: "07:00",
    status: "available",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-2",
    turfId: "",
    date: "",
    startTime: "07:00",
    endTime: "08:00",
    status: "available",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-3",
    turfId: "",
    date: "",
    startTime: "08:00",
    endTime: "09:00",
    status: "booked",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-4",
    turfId: "",
    date: "",
    startTime: "09:00",
    endTime: "10:00",
    status: "available",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-5",
    turfId: "",
    date: "",
    startTime: "10:00",
    endTime: "11:00",
    status: "available",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-6",
    turfId: "",
    date: "",
    startTime: "16:00",
    endTime: "17:00",
    status: "locked",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-7",
    turfId: "",
    date: "",
    startTime: "17:00",
    endTime: "18:00",
    status: "available",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-8",
    turfId: "",
    date: "",
    startTime: "18:00",
    endTime: "19:00",
    status: "available",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-9",
    turfId: "",
    date: "",
    startTime: "19:00",
    endTime: "20:00",
    status: "booked",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
  {
    id: "slot-10",
    turfId: "",
    date: "",
    startTime: "20:00",
    endTime: "21:00",
    status: "available",
    lockedBy: "",
    lockedUntil: BigInt(0),
  },
];

const SAMPLE_TURF_NAMES: Record<string, { name: string; price: number }> = {
  "turf-1": { name: "Champions Arena", price: 800 },
  "turf-2": { name: "Green Goals Futsal", price: 600 },
  "turf-3": { name: "Premier Turf Club", price: 1000 },
};

export function BookSlotPage() {
  const { turfId } = useParams({ from: "/book/$turfId" });
  const navigate = useNavigate();
  const { userId, isLoggedIn } = useAuthContext();
  const dates = getNext7Dates();
  const [selectedDate, setSelectedDate] = useState(dates[0].value);
  const [selectedSlot, setSelectedSlot] = useState<SlotView | null>(null);
  const [isLocking, setIsLocking] = useState(false);

  const { data: fetchedSlots, isLoading: slotsLoading } = useGetAvailableSlots(
    turfId,
    selectedDate,
  );
  const lockSlot = useLockSlot();
  const checkout = useCreateCheckoutSession();

  const slots =
    fetchedSlots && fetchedSlots.length > 0
      ? fetchedSlots
      : SAMPLE_SLOTS.map((s) => ({ ...s, turfId, date: selectedDate }));

  const turfInfo = SAMPLE_TURF_NAMES[turfId] ?? {
    name: "Sports Turf",
    price: 800,
  };

  async function handleSlotSelect(slot: SlotView) {
    if (slot.status !== "available") return;
    if (!isLoggedIn || !userId) {
      toast.error("Please login to book a slot");
      return;
    }
    setIsLocking(true);
    try {
      const locked = await lockSlot.mutateAsync({ slotId: slot.id, userId });
      if (locked) {
        setSelectedSlot(slot);
      } else {
        toast.error("Slot just got booked! Try another slot.");
      }
    } catch {
      setSelectedSlot(slot);
    } finally {
      setIsLocking(false);
    }
  }

  async function handleProceedToPayment() {
    if (!selectedSlot || !userId) return;
    const priceInCents = BigInt(turfInfo.price * 100);
    const successUrl = `${window.location.origin}/payment-success?slot_id=${selectedSlot.id}&user_id=${userId}&session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = window.location.href;
    try {
      const url = await checkout.mutateAsync({
        priceInCents,
        slotId: selectedSlot.id,
        userId,
        successUrl,
        cancelUrl,
      });
      window.location.href = url;
    } catch {
      toast.error("Failed to create payment session. Please try again.");
    }
  }

  function getSlotStatus(slot: SlotView) {
    if (slot.status === "booked") return "booked";
    if (slot.status === "locked") return "locked";
    return "available";
  }

  function slotButtonClass(slot: SlotView) {
    const status = getSlotStatus(slot);
    const isSelected = selectedSlot?.id === slot.id;
    if (isSelected) return "bg-primary text-white border-primary font-bold";
    if (status === "booked")
      return "bg-muted text-muted-foreground cursor-not-allowed opacity-60 line-through";
    if (status === "locked")
      return "bg-yellow-50 text-yellow-700 border-yellow-300 cursor-not-allowed";
    return "bg-card text-foreground border-border hover:border-primary hover:text-primary cursor-pointer";
  }

  return (
    <main
      className="max-w-2xl mx-auto px-4 py-8 pb-28"
      data-ocid="booking.section"
    >
      <button
        type="button"
        onClick={() => navigate({ to: `/turf/${turfId}` })}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
        data-ocid="booking.back.button"
      >
        <ChevronLeft className="h-4 w-4" /> Back
      </button>

      <h1 className="text-2xl font-extrabold mb-1">Book a Slot</h1>
      <p className="text-muted-foreground text-sm mb-6">{turfInfo.name}</p>

      {/* Date Picker */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <CalendarDays className="h-4 w-4 text-primary" />
          <h2 className="font-semibold">Select Date</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {dates.map(({ label, value }) => (
            <button
              type="button"
              key={value}
              onClick={() => {
                setSelectedDate(value);
                setSelectedSlot(null);
              }}
              className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                selectedDate === value
                  ? "bg-primary text-white border-primary"
                  : "bg-card text-foreground border-border hover:border-primary"
              }`}
              data-ocid="booking.date.tab"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Slots Grid */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="h-4 w-4 text-primary" />
          <h2 className="font-semibold">Available Slots</h2>
        </div>

        {slotsLoading ? (
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton
                key={i}
                className="h-12 rounded-xl"
                data-ocid="booking.slots.loading_state"
              />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {slots.map((slot, i) => (
                <button
                  type="button"
                  key={slot.id}
                  onClick={() => handleSlotSelect(slot)}
                  disabled={slot.status !== "available" || isLocking}
                  className={`p-3 rounded-xl border text-sm font-medium transition-all ${slotButtonClass(slot)}`}
                  data-ocid={`booking.slot.${i + 1}`}
                >
                  {isLocking && selectedSlot?.id === slot.id ? (
                    <Loader2 className="h-4 w-4 animate-spin mx-auto" />
                  ) : (
                    `${slot.startTime} - ${slot.endTime}`
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-primary inline-block" />{" "}
                Selected
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-card border inline-block" />{" "}
                Available
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-muted inline-block" />{" "}
                Booked
              </span>
            </div>
          </>
        )}
      </div>

      {selectedSlot && (
        <div className="bg-card rounded-xl border border-primary/30 p-4 mb-4 shadow-xs">
          <h3 className="font-semibold mb-3">Booking Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Turf</span>
              <span className="font-medium">{turfInfo.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date</span>
              <span className="font-medium">{selectedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time</span>
              <span className="font-medium">
                {selectedSlot.startTime} – {selectedSlot.endTime}
              </span>
            </div>
            <div className="border-t pt-2 flex justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-primary text-base">
                ₹{turfInfo.price}
              </span>
            </div>
          </div>
        </div>
      )}

      <Button
        size="lg"
        className="w-full bg-primary hover:bg-primary-dark text-white font-bold"
        disabled={!selectedSlot || checkout.isPending}
        onClick={handleProceedToPayment}
        data-ocid="booking.pay.primary_button"
      >
        {checkout.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating Payment...
          </>
        ) : (
          <>
            <CreditCard className="mr-2 h-4 w-4" />
            Proceed to Payment
          </>
        )}
      </Button>

      {!isLoggedIn && (
        <p
          className="text-center text-sm text-muted-foreground mt-3"
          data-ocid="booking.auth.error_state"
        >
          Please <span className="text-primary font-semibold">login</span> to
          book a slot
        </p>
      )}

      <div className="mt-4 flex justify-center">
        <Badge variant="outline" className="text-xs text-muted-foreground">
          Slots locked for 5 mins after selection
        </Badge>
      </div>
    </main>
  );
}
