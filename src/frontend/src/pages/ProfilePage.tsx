import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { CalendarDays, LogOut, Phone, ShieldCheck, User } from "lucide-react";
import { motion } from "motion/react";
import { useAuthContext } from "../context/AuthContext";

export function ProfilePage() {
  const { userId, phone, isLoggedIn, clearAuth } = useAuthContext();
  const navigate = useNavigate();

  function handleLogout() {
    clearAuth();
    navigate({ to: "/" });
  }

  if (!isLoggedIn) {
    return (
      <main
        className="max-w-xl mx-auto px-4 py-16 text-center"
        data-ocid="profile.section"
      >
        <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Your Profile</h2>
        <p className="text-muted-foreground mb-6">
          Please login to view your profile.
        </p>
        <Button
          className="bg-primary hover:bg-primary-dark text-white"
          onClick={() => navigate({ to: "/" })}
          data-ocid="profile.home.primary_button"
        >
          Go to Home
        </Button>
      </main>
    );
  }

  return (
    <main
      className="max-w-xl mx-auto px-4 py-8 pb-28"
      data-ocid="profile.section"
    >
      <h1 className="text-2xl font-extrabold mb-6">My Profile</h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        {/* Avatar */}
        <div className="bg-card rounded-2xl p-6 shadow-xs text-center border border-border">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <User className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-lg font-bold">{phone ?? "Player"}</h2>
          <Badge
            className="mt-1 bg-primary/10 text-primary border-primary/30"
            variant="outline"
          >
            <ShieldCheck className="h-3 w-3 mr-1" /> Verified
          </Badge>
        </div>

        {/* Info Cards */}
        <div className="bg-card rounded-xl p-4 shadow-xs border border-border">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Account Info
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center shrink-0">
                <Phone className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="font-medium text-sm">{phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center shrink-0">
                <User className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">User ID</p>
                <p className="font-medium text-sm font-mono truncate max-w-[200px]">
                  {userId}
                </p>
              </div>
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => navigate({ to: "/bookings" })}
          data-ocid="profile.bookings.button"
        >
          <CalendarDays className="mr-2 h-4 w-4" /> My Bookings
        </Button>

        <Button
          variant="destructive"
          className="w-full"
          onClick={handleLogout}
          data-ocid="profile.logout.delete_button"
        >
          <LogOut className="mr-2 h-4 w-4" /> Logout
        </Button>
      </motion.div>
    </main>
  );
}
