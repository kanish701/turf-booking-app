import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  ChevronRight,
  CreditCard,
  MapPin,
  Search,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { TurfCard } from "../components/TurfCard";
import { useGetTurfs } from "../hooks/useQueries";

const CITIES = ["Coimbatore", "Chennai", "Bangalore"];

export function HomePage() {
  const [selectedCity, setSelectedCity] = useState("Coimbatore");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { data: turfs, isLoading } = useGetTurfs(selectedCity);

  const filteredTurfs =
    turfs?.filter(
      (t) =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.address.toLowerCase().includes(searchQuery.toLowerCase()),
    ) ?? [];

  const displayTurfs =
    filteredTurfs.length > 0 ? filteredTurfs : isLoading ? [] : SAMPLE_TURFS;

  const steps = [
    {
      icon: Search,
      title: "Find a Turf",
      desc: "Browse available turfs in your city and compare prices and facilities.",
    },
    {
      icon: CalendarDays,
      title: "Pick a Slot",
      desc: "Choose your preferred date and time slot from real-time availability.",
    },
    {
      icon: CreditCard,
      title: "Pay & Play",
      desc: "Secure online payment via Stripe. Get instant booking confirmation.",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[520px] flex items-center overflow-hidden">
        <img
          src="/assets/generated/turf-hero.dim_1920x600.jpg"
          alt="Football turf at sunset"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <span className="inline-block bg-primary/20 text-primary border border-primary/40 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              🏟️ Book Premium Turfs
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Book Your Next
              <br />
              <span className="text-primary">Match Today!</span>
            </h1>
            <p className="text-white/75 text-lg mb-8">
              Discover and book top-quality sports turfs in Coimbatore, Chennai
              &amp; Bangalore. Instant slot locking, secure payments.
            </p>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3 rounded-xl text-base"
              onClick={() => navigate({ to: "/" })}
              data-ocid="hero.primary_button"
            >
              Explore Turfs <ChevronRight className="ml-1 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Floating Search Card */}
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="-mt-10 relative z-20 bg-card rounded-2xl shadow-hero p-5 flex flex-col sm:flex-row gap-3 items-end"
        >
          <div className="flex-1 space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              City
            </p>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger data-ocid="search.city.select">
                <MapPin className="h-4 w-4 mr-2 text-primary" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CITIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-[2] space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Search Turf
            </p>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by turf name or area..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-ocid="search.input"
              />
            </div>
          </div>
          <Button
            className="bg-primary hover:bg-primary-dark text-white px-6 shrink-0"
            data-ocid="search.submit_button"
          >
            Search
          </Button>
        </motion.div>
      </div>

      {/* Featured Turfs */}
      <section
        className="max-w-6xl mx-auto px-4 py-12"
        data-ocid="turfs.section"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-extrabold">Featured Turfs</h2>
            <p className="text-muted-foreground text-sm mt-1">
              Top-rated turfs in {selectedCity}
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card rounded-xl overflow-hidden"
                data-ocid="turfs.loading_state"
              >
                <Skeleton className="h-44 w-full" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : displayTurfs.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {displayTurfs.map((turf, i) => (
              <motion.div
                key={turf.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <TurfCard turf={turf} index={i} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="turfs.empty_state"
          >
            <p className="text-lg font-medium">
              No turfs found in {selectedCity}
            </p>
            <p className="text-sm mt-1">Try a different city</p>
          </div>
        )}
      </section>

      {/* How to Book */}
      <section className="bg-secondary/40 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-extrabold">How to Book</h2>
            <p className="text-muted-foreground mt-2">
              3 simple steps to get on the turf
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card rounded-xl p-6 shadow-xs text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mx-auto -mt-8 mb-4 relative">
                  {i + 1}
                </div>
                <h3 className="font-bold text-base mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

const SAMPLE_TURFS = [
  {
    id: "turf-1",
    name: "Champions Arena",
    city: "Coimbatore",
    address: "Saravanampatti, Coimbatore - 641035",
    pricePerHour: BigInt(800),
    imageUrl: "/assets/generated/turf-coimbatore.dim_800x400.jpg",
  },
  {
    id: "turf-2",
    name: "Green Goals Futsal",
    city: "Coimbatore",
    address: "RS Puram, Coimbatore - 641002",
    pricePerHour: BigInt(600),
    imageUrl: "/assets/generated/turf-indoor.dim_800x400.jpg",
  },
  {
    id: "turf-3",
    name: "Premier Turf Club",
    city: "Coimbatore",
    address: "Peelamedu, Coimbatore - 641004",
    pricePerHour: BigInt(1000),
    imageUrl: "/assets/generated/turf-chennai.dim_800x400.jpg",
  },
];
