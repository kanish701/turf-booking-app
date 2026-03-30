import { Link, useRouterState } from "@tanstack/react-router";
import { CalendarDays, Home, User } from "lucide-react";

export function BottomNav() {
  const { location } = useRouterState();
  const path = location.pathname;

  const links = [
    { to: "/", label: "Home", icon: Home, ocid: "bottomnav.home.link" },
    {
      to: "/bookings",
      label: "Bookings",
      icon: CalendarDays,
      ocid: "bottomnav.bookings.link",
    },
    {
      to: "/profile",
      label: "Profile",
      icon: User,
      ocid: "bottomnav.profile.link",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border md:hidden">
      <div className="grid grid-cols-3">
        {links.map(({ to, label, icon: Icon, ocid }) => {
          const active = path === to || (to !== "/" && path.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-1 py-2 text-xs font-medium transition-colors ${
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={ocid}
            >
              <Icon className={`h-5 w-5 ${active ? "stroke-[2.5]" : ""}`} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
