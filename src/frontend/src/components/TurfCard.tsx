import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { MapPin, Star } from "lucide-react";
import type { Turf } from "../types";

const FALLBACK_IMAGES = [
  "/assets/generated/turf-coimbatore.dim_800x400.jpg",
  "/assets/generated/turf-indoor.dim_800x400.jpg",
  "/assets/generated/turf-chennai.dim_800x400.jpg",
];

interface Props {
  turf: Turf;
  index?: number;
}

export function TurfCard({ turf, index = 0 }: Props) {
  const navigate = useNavigate();
  const imgSrc =
    turf.imageUrl || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
  const price = Number(turf.pricePerHour);

  return (
    <div
      className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-hero transition-shadow group"
      data-ocid={`turf.item.${index + 1}`}
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={imgSrc}
          alt={turf.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
          }}
        />
        <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-0.5 flex items-center gap-1">
          <Star className="h-3 w-3 fill-star text-star" />
          <span className="text-xs font-bold">4.8</span>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="font-bold text-base text-foreground">{turf.name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
            <span className="text-xs text-muted-foreground truncate">
              {turf.address}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-primary">₹{price}</span>
            <span className="text-xs text-muted-foreground">/hr</span>
          </div>
          <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full font-medium">
            {turf.city}
          </span>
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary-dark text-white font-semibold"
          onClick={() => navigate({ to: `/turf/${turf.id}` })}
          data-ocid={`turf.view_button.${index + 1}`}
        >
          View & Book
        </Button>
      </div>
    </div>
  );
}
