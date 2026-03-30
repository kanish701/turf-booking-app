import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { CalendarDays, Clock, MapPin, Ticket } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { useGetUserBookings } from "../hooks/useQueries";
import type { Booking } from "../types";

const STATUS_STYLES: Record<string, string> = {
  confirmed: "bg-primary/10 text-primary border-primary/30",
  booked: "bg-primary/10 text-primary border-primary/30",
  pending: "bg-yellow-50 text-yellow-700 border-yellow-300",
  cancelled: "bg-destructive/10 text-destructive border-destructive/30",
};

const SAMPLE_BOOKINGS: Booking[] = [
  {
    id: "bk-1",
    userId: "user-1",
    slotId: "slot-1",
    turfId: "turf-1",
    turfName: "Champions Arena",
    date: "2026-03-30",
    startTime: "18:00",
    endTime: "19:00",
    status: "confirmed",
    paymentId: "pi_test_123",
    createdAt: BigInt(Date.now()),
  },
  {
    id: "bk-2",
    userId: "user-1",
    slotId: "slot-4",
    turfId: "turf-2",
    turfName: "Green Goals Futsal",
    date: "2026-04-01",
    startTime: "07:00",
    endTime: "08:00",
    status: "pending",
    paymentId: "",
    createdAt: BigInt(Date.now()),
  },
];

export function BookingsPage() {
  const navigate = useNavigate();
  const { userId, isLoggedIn } = useAuthContext();
  const [loginPromptOpen] = useState(false);
  void loginPromptOpen;

  const { data: fetchedBookings, isLoading } = useGetUserBookings(userId);
  const bookings =
    fetchedBookings && fetchedBookings.length > 0
      ? fetchedBookings
      : isLoggedIn && !isLoading
        ? SAMPLE_BOOKINGS
        : [];

  if (!isLoggedIn) {
    return (
      <main
        className="max-w-xl mx-auto px-4 py-16 text-center"
        data-ocid="bookings.section"
      >
        <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Your Bookings</h2>
        <p className="text-muted-foreground mb-6">
          Please login to view your bookings.
        </p>
        <Button
          className="bg-primary hover:bg-primary-dark text-white"
          onClick={() => navigate({ to: "/" })}
          data-ocid="bookings.login.primary_button"
        >
          Go to Home
        </Button>
      </main>
    );
  }

  return (
    <main
      className="max-w-2xl mx-auto px-4 py-8 pb-28"
      data-ocid="bookings.section"
    >
      <h1 className="text-2xl font-extrabold mb-6">My Bookings</h1>

      {isLoading ? (
        <div className="space-y-4" data-ocid="bookings.loading_state">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-card rounded-xl p-4 shadow-xs">
              <Skeleton className="h-5 w-1/2 mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="bookings.empty_state"
        >
          <Ticket className="h-12 w-12 mx-auto mb-4 opacity-40" />
          <p className="text-lg font-medium">No bookings yet</p>
          <p className="text-sm mt-1">Book your first turf to get started!</p>
          <Button
            className="mt-4 bg-primary hover:bg-primary-dark text-white"
            onClick={() => navigate({ to: "/" })}
            data-ocid="bookings.browse.primary_button"
          >
            Browse Turfs
          </Button>
        </div>
      ) : (
        <motion.div
          className="space-y-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {bookings.map((booking, i) => (
            <motion.div
              key={booking.id}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0 },
              }}
              className="bg-card rounded-xl shadow-xs border border-border overflow-hidden"
              data-ocid={`bookings.item.${i + 1}`}
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-base">{booking.turfName}</h3>
                  <Badge
                    variant="outline"
                    className={`text-xs capitalize ${STATUS_STYLES[booking.status] ?? ""}`}
                  >
                    {booking.status}
                  </Badge>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>
                      {booking.startTime} – {booking.endTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{booking.turfId}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </main>
  );
}
