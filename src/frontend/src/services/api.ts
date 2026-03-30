import type { Booking, SlotView, Turf } from "../types";

// Actor is passed in from hooks that use useActor()
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyActor = any;

export async function login(actor: AnyActor, phone: string): Promise<string> {
  return await actor.login(phone);
}

export async function verifyOTP(
  actor: AnyActor,
  phone: string,
  otp: string,
): Promise<[boolean, string]> {
  return await actor.verifyOTP(phone, otp);
}

export async function getTurfs(actor: AnyActor, city: string): Promise<Turf[]> {
  return await actor.getTurfs(city);
}

export async function getTurf(
  actor: AnyActor,
  id: string,
): Promise<Turf | null> {
  return await actor.getTurf(id);
}

export async function getAvailableSlots(
  actor: AnyActor,
  turfId: string,
  date: string,
): Promise<SlotView[]> {
  return await actor.getAvailableSlots(turfId, date);
}

export async function lockSlot(
  actor: AnyActor,
  slotId: string,
  userId: string,
): Promise<boolean> {
  return await actor.lockSlot(slotId, userId);
}

export async function releaseSlot(
  actor: AnyActor,
  slotId: string,
): Promise<boolean> {
  return await actor.releaseSlot(slotId);
}

export async function createBooking(
  actor: AnyActor,
  userId: string,
  slotId: string,
  paymentId: string,
): Promise<Booking | null> {
  return await actor.createBooking(userId, slotId, paymentId);
}

export async function getUserBookings(
  actor: AnyActor,
  userId: string,
): Promise<Booking[]> {
  return await actor.getUserBookings(userId);
}

export async function createCheckoutSession(
  actor: AnyActor,
  priceInCents: bigint,
  slotId: string,
  userId: string,
  successUrl: string,
  cancelUrl: string,
): Promise<string> {
  return await actor.createCheckoutSession(
    priceInCents,
    slotId,
    userId,
    successUrl,
    cancelUrl,
  );
}

export async function verifyPayment(
  actor: AnyActor,
  sessionId: string,
  slotId: string,
  userId: string,
): Promise<[boolean, string]> {
  return await actor.verifyPayment(sessionId, slotId, userId);
}
