import { useMutation, useQuery } from "@tanstack/react-query";
import * as api from "../services/api";
import type { Booking, SlotView, Turf } from "../types";
import { useActor } from "./useActor";

export function useGetTurfs(city: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Turf[]>({
    queryKey: ["turfs", city],
    queryFn: () => api.getTurfs(actor, city),
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useGetTurf(id: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Turf | null>({
    queryKey: ["turf", id],
    queryFn: () => api.getTurf(actor, id),
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetAvailableSlots(turfId: string, date: string) {
  const { actor, isFetching } = useActor();
  return useQuery<SlotView[]>({
    queryKey: ["slots", turfId, date],
    queryFn: () => api.getAvailableSlots(actor, turfId, date),
    enabled: !!actor && !isFetching && !!turfId && !!date,
  });
}

export function useGetUserBookings(userId: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Booking[]>({
    queryKey: ["bookings", userId],
    queryFn: () => api.getUserBookings(actor, userId!),
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useLockSlot() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: ({ slotId, userId }: { slotId: string; userId: string }) =>
      api.lockSlot(actor, slotId, userId),
  });
}

export function useCreateCheckoutSession() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: (params: {
      priceInCents: bigint;
      slotId: string;
      userId: string;
      successUrl: string;
      cancelUrl: string;
    }) =>
      api.createCheckoutSession(
        actor,
        params.priceInCents,
        params.slotId,
        params.userId,
        params.successUrl,
        params.cancelUrl,
      ),
  });
}

export function useVerifyPayment() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: (params: {
      sessionId: string;
      slotId: string;
      userId: string;
    }) =>
      api.verifyPayment(actor, params.sessionId, params.slotId, params.userId),
  });
}
