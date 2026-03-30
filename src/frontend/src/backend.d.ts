import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;

export interface User {
    id: string;
    phone: string;
    createdAt: bigint;
}

export interface Turf {
    id: string;
    name: string;
    city: string;
    address: string;
    pricePerHour: bigint;
    imageUrl: string;
}

export interface SlotView {
    id: string;
    turfId: string;
    date: string;
    startTime: string;
    endTime: string;
    status: string;
    lockedBy: string;
    lockedUntil: bigint;
}

export interface Booking {
    id: string;
    userId: string;
    slotId: string;
    turfId: string;
    turfName: string;
    date: string;
    startTime: string;
    endTime: string;
    status: string;
    paymentId: string;
    createdAt: bigint;
}

export interface backendInterface {
    _initializeAccessControlWithSecret(adminToken: string): Promise<void>;
    // Auth
    login(phone: string): Promise<string>;
    verifyOTP(phone: string, otp: string): Promise<[boolean, string]>;
    getUser(userId: string): Promise<Option<User>>;
    // Turfs
    getTurfs(city: string): Promise<Turf[]>;
    getTurf(id: string): Promise<Option<Turf>>;
    // Slots
    getAvailableSlots(turfId: string, date: string): Promise<SlotView[]>;
    lockSlot(slotId: string, userId: string): Promise<boolean>;
    releaseSlot(slotId: string): Promise<boolean>;
    // Bookings
    createBooking(userId: string, slotId: string, paymentId: string): Promise<Option<Booking>>;
    getUserBookings(userId: string): Promise<Booking[]>;
    // Payments
    createCheckoutSession(priceInCents: bigint, slotId: string, userId: string, successUrl: string, cancelUrl: string): Promise<string>;
    verifyPayment(sessionId: string, slotId: string, userId: string): Promise<[boolean, string]>;
}
