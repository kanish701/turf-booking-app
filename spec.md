# Turf Booking App

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Phone number + mock OTP authentication (static OTP: 1234)
- City selector (default: Coimbatore) on home screen
- Turf listing screen with cards showing name, price/hr, location
- Turf details screen with images, address, price, and Book Now button
- Slot booking screen: date picker, available time slots fetched from backend, slot selection, booking summary
- Stripe payment integration: create order, open checkout, verify on success, show error on failure
- My Bookings screen: list bookings with turf name, date, time, status
- Profile screen: user info + logout
- Slot locking system: lock slot for 5 min on selection, confirm on payment, release on failure/timeout

### Modify
N/A — new project

### Remove
N/A — new project

## Implementation Plan

### Backend (Motoko)
- User model: id, phone, createdAt
- Turf model: id, name, city, address, pricePerHour, imageUrl, createdAt
- Slot model: id, turfId, date, startTime, endTime, status (available/locked/booked), lockedBy, lockedUntil
- Booking model: id, userId, slotId, status, paymentId, createdAt
- Auth: login(phone) → returns userId, verifyOTP(phone, otp) → validates static 1234
- Turfs: getTurfs(city), getTurf(id)
- Slots: getAvailableSlots(turfId, date), lockSlot(slotId, userId), releaseExpiredLocks()
- Bookings: createBooking(userId, slotId, paymentId), getUserBookings(userId)
- Payments: createStripeOrder(amount), verifyPayment(paymentId) via Stripe component
- Seed data: 2 turfs in Coimbatore, pre-generated slots for upcoming days

### Frontend (React + TypeScript)
- Auth flow: phone input → OTP screen → session stored in localStorage
- Home: city selector dropdown, turf cards grid
- Turf Detail: image, name, address, price, Book Now button
- Slot Booking: date picker, slot grid, summary panel
- Payment: Stripe Checkout integration
- My Bookings: booking list with status badges
- Profile: user info, logout button
- Global state: user session context
- Mobile-first responsive layout
