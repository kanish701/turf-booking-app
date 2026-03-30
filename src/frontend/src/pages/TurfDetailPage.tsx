import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ChevronLeft, Clock, MapPin, Star, Zap } from "lucide-react";
import { useGetTurf } from "../hooks/useQueries";

const FALLBACK_IMAGES = [
  "/assets/generated/turf-coimbatore.dim_800x400.jpg",
  "/assets/generated/turf-indoor.dim_800x400.jpg",
  "/assets/generated/turf-chennai.dim_800x400.jpg",
];

const SAMPLE_TURFS: Record<
  string,
  {
    id: string;
    name: string;
    city: string;
    address: string;
    pricePerHour: bigint;
    imageUrl: string;
  }
> = {
  "turf-1": {
    id: "turf-1",
    name: "Champions Arena",
    city: "Coimbatore",
    address: "Saravanampatti, Coimbatore - 641035",
    pricePerHour: BigInt(800),
    imageUrl: FALLBACK_IMAGES[0],
  },
  "turf-2": {
    id: "turf-2",
    name: "Green Goals Futsal",
    city: "Coimbatore",
    address: "RS Puram, Coimbatore - 641002",
    pricePerHour: BigInt(600),
    imageUrl: FALLBACK_IMAGES[1],
  },
  "turf-3": {
    id: "turf-3",
    name: "Premier Turf Club",
    city: "Coimbatore",
    address: "Peelamedu, Coimbatore - 641004",
    pricePerHour: BigInt(1000),
    imageUrl: FALLBACK_IMAGES[2],
  },
};

export function TurfDetailPage() {
  const { id } = useParams({ from: "/turf/$id" });
  const navigate = useNavigate();
  const { data: turf, isLoading } = useGetTurf(id);

  const display = turf ?? SAMPLE_TURFS[id];
  const price = display ? Number(display.pricePerHour) : 0;
  const imgSrc = display?.imageUrl || FALLBACK_IMAGES[0];

  if (isLoading) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-8 pb-24">
        <Skeleton className="h-8 w-24 mb-6" />
        <Skeleton className="h-56 w-full rounded-xl mb-6" />
        <Skeleton className="h-8 w-1/2 mb-3" />
        <Skeleton className="h-5 w-full mb-2" />
        <Skeleton className="h-5 w-3/4 mb-6" />
        <Skeleton className="h-12 w-full" />
      </main>
    );
  }

  if (!display) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-8">
        <p className="text-muted-foreground">Turf not found.</p>
        <Button variant="ghost" onClick={() => navigate({ to: "/" })}>
          ← Back
        </Button>
      </main>
    );
  }

  return (
    <main
      className="max-w-3xl mx-auto px-4 py-8 pb-24"
      data-ocid="turf_detail.section"
    >
      <button
        type="button"
        onClick={() => navigate({ to: "/" })}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        data-ocid="turf_detail.back.button"
      >
        <ChevronLeft className="h-4 w-4" /> Back to Turfs
      </button>

      <div className="rounded-2xl overflow-hidden shadow-card mb-6">
        <img
          src={imgSrc}
          alt={display.name}
          className="w-full h-56 md:h-72 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = FALLBACK_IMAGES[0];
          }}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">{display.name}</h1>
            <div className="flex items-center gap-1 mt-1">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {display.address}
              </span>
            </div>
          </div>
          <Badge
            variant="outline"
            className="shrink-0 text-primary border-primary"
          >
            {display.city}
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-secondary/50 rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star className="h-4 w-4 fill-star text-star" />
              <span className="font-bold">4.8</span>
            </div>
            <p className="text-xs text-muted-foreground">Rating</p>
          </div>
          <div className="bg-secondary/50 rounded-xl p-3 text-center">
            <p className="font-bold text-primary">₹{price}/hr</p>
            <p className="text-xs text-muted-foreground mt-1">Price</p>
          </div>
          <div className="bg-secondary/50 rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="h-4 w-4 text-primary" />
              <span className="font-bold text-sm">6 AM</span>
            </div>
            <p className="text-xs text-muted-foreground">Opens</p>
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold mb-2">Facilities</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Artificial Grass",
              "Floodlights",
              "Changing Room",
              "Parking",
              "Drinking Water",
            ].map((f) => (
              <span
                key={f}
                className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground"
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <Button
          size="lg"
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold text-base"
          onClick={() => navigate({ to: `/book/${display.id}` })}
          data-ocid="turf_detail.book.primary_button"
        >
          <Zap className="mr-2 h-5 w-5" /> Book Now
        </Button>
      </div>
    </main>
  );
}
