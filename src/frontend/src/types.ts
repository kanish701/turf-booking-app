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

export interface AuthState {
  userId: string | null;
  phone: string | null;
}
