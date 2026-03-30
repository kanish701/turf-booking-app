import Time "mo:core/Time";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Bool "mo:core/Bool";
import Array "mo:core/Array";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Stripe "./stripe/stripe";
import OutCall "./http-outcalls/outcall";

actor {
  // ===== TYPES =====
  type User = {
    id: Text;
    phone: Text;
    createdAt: Int;
  };

  type Turf = {
    id: Text;
    name: Text;
    city: Text;
    address: Text;
    pricePerHour: Nat;
    imageUrl: Text;
  };

  type Slot = {
    id: Text;
    turfId: Text;
    date: Text;
    startTime: Text;
    endTime: Text;
    var status: Text; // available, locked, booked
    var lockedBy: Text;
    var lockedUntil: Int;
  };

  type SlotView = {
    id: Text;
    turfId: Text;
    date: Text;
    startTime: Text;
    endTime: Text;
    status: Text;
    lockedBy: Text;
    lockedUntil: Int;
  };

  type Booking = {
    id: Text;
    userId: Text;
    slotId: Text;
    turfId: Text;
    turfName: Text;
    date: Text;
    startTime: Text;
    endTime: Text;
    status: Text;
    paymentId: Text;
    createdAt: Int;
  };

  // ===== STATE =====
  var users = List.empty<User>();
  var turfs = List.empty<Turf>();
  var slots = List.empty<Slot>();
  var bookings = List.empty<Booking>();
  var pendingOTPs = List.empty<(Text, Text)>(); // (phone, userId)
  var nextId : Nat = 1;

  func genId() : Text {
    let id = nextId;
    nextId += 1;
    id.toText();
  };

  // ===== INIT =====
  func initData() {
    let turf1 : Turf = {
      id = "turf1";
      name = "Green Arena";
      city = "Coimbatore";
      address = "123 Sport Street, Coimbatore";
      pricePerHour = 800;
      imageUrl = "";
    };
    let turf2 : Turf = {
      id = "turf2";
      name = "Premier Turf";
      city = "Coimbatore";
      address = "456 Stadium Road, Coimbatore";
      pricePerHour = 1000;
      imageUrl = "";
    };
    turfs.add(turf1);
    turfs.add(turf2);

    // Seed slots for next 7 days
    let hours = ["08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21"];
    let turfIds = ["turf1", "turf2"];
    let today = Time.now();
    // We seed with fixed dates relative to a base
    let dates = ["2026-03-30", "2026-03-31", "2026-04-01", "2026-04-02", "2026-04-03", "2026-04-04", "2026-04-05"];

    for (turfId in turfIds.vals()) {
      for (date in dates.vals()) {
        for (hour in hours.vals()) {
          let nextHourNum = switch (hour) {
            case "08" "09"; case "09" "10"; case "10" "11"; case "11" "12";
            case "12" "13"; case "13" "14"; case "14" "15"; case "15" "16";
            case "16" "17"; case "17" "18"; case "18" "19"; case "19" "20";
            case "20" "21"; case "21" "22"; case _ "09";
          };
          let slot : Slot = {
            id = turfId # "-" # date # "-" # hour;
            turfId = turfId;
            date = date;
            startTime = hour # ":00";
            endTime = nextHourNum # ":00";
            var status = "available";
            var lockedBy = "";
            var lockedUntil = 0;
          };
          slots.add(slot);
        };
      };
    };
  };

  initData();

  // ===== AUTH =====
  public func login(phone: Text) : async Text {
    // Find or create user
    for (u in users.values()) {
      if (u.phone == phone) { return u.id };
    };
    let userId = "user-" # genId();
    let user : User = { id = userId; phone = phone; createdAt = Time.now() };
    users.add(user);
    userId;
  };

  public func verifyOTP(phone: Text, otp: Text) : async (Bool, Text) {
    if (otp != "1234") { return (false, "") };
    for (u in users.values()) {
      if (u.phone == phone) { return (true, u.id) };
    };
    // Create user if not exists
    let userId = "user-" # genId();
    let user : User = { id = userId; phone = phone; createdAt = Time.now() };
    users.add(user);
    (true, userId);
  };

  public query func getUser(userId: Text) : async ?User {
    for (u in users.values()) {
      if (u.id == userId) { return ?u };
    };
    null;
  };

  // ===== TURFS =====
  public query func getTurfs(city: Text) : async [Turf] {
    let result = List.empty<Turf>();
    for (t in turfs.values()) {
      if (t.city == city) { result.add(t) };
    };
    result.toArray();
  };

  public query func getTurf(id: Text) : async ?Turf {
    for (t in turfs.values()) {
      if (t.id == id) { return ?t };
    };
    null;
  };

  // ===== SLOTS =====
  func slotToView(s: Slot) : SlotView {
    { id = s.id; turfId = s.turfId; date = s.date; startTime = s.startTime;
      endTime = s.endTime; status = s.status; lockedBy = s.lockedBy; lockedUntil = s.lockedUntil };
  };

  func releaseExpiredLocks() {
    let now = Time.now();
    for (s in slots.values()) {
      if (s.status == "locked" and s.lockedUntil < now) {
        s.status := "available";
        s.lockedBy := "";
        s.lockedUntil := 0;
      };
    };
  };

  public func getAvailableSlots(turfId: Text, date: Text) : async [SlotView] {
    releaseExpiredLocks();
    let result = List.empty<SlotView>();
    for (s in slots.values()) {
      if (s.turfId == turfId and s.date == date and s.status == "available") {
        result.add(slotToView(s));
      };
    };
    result.toArray();
  };

  public func lockSlot(slotId: Text, userId: Text) : async Bool {
    releaseExpiredLocks();
    for (s in slots.values()) {
      if (s.id == slotId) {
        if (s.status == "available") {
          s.status := "locked";
          s.lockedBy := userId;
          s.lockedUntil := Time.now() + 300_000_000_000; // 5 minutes
          return true;
        };
        return false;
      };
    };
    false;
  };

  public func releaseSlot(slotId: Text) : async Bool {
    for (s in slots.values()) {
      if (s.id == slotId) {
        s.status := "available";
        s.lockedBy := "";
        s.lockedUntil := 0;
        return true;
      };
    };
    false;
  };

  func confirmSlotInternal(slotId: Text) {
    for (s in slots.values()) {
      if (s.id == slotId) {
        s.status := "booked";
        s.lockedBy := "";
        s.lockedUntil := 0;
      };
    };
  };

  // ===== BOOKINGS =====
  public func createBooking(userId: Text, slotId: Text, paymentId: Text) : async ?Booking {
    // Find slot
    for (s in slots.values()) {
      if (s.id == slotId) {
        // Find turf
        for (t in turfs.values()) {
          if (t.id == s.turfId) {
            let booking : Booking = {
              id = "booking-" # genId();
              userId = userId;
              slotId = slotId;
              turfId = t.id;
              turfName = t.name;
              date = s.date;
              startTime = s.startTime;
              endTime = s.endTime;
              status = "confirmed";
              paymentId = paymentId;
              createdAt = Time.now();
            };
            bookings.add(booking);
            confirmSlotInternal(slotId);
            return ?booking;
          };
        };
      };
    };
    null;
  };

  public query func getUserBookings(userId: Text) : async [Booking] {
    let result = List.empty<Booking>();
    for (b in bookings.values()) {
      if (b.userId == userId) { result.add(b) };
    };
    result.toArray();
  };

  // ===== STRIPE PAYMENTS =====
  public query func transform(input: OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public func createCheckoutSession(priceInCents: Nat, slotId: Text, userId: Text, successUrl: Text, cancelUrl: Text) : async Text {
    let config : Stripe.StripeConfiguration = {
      secretKey = "sk_test_placeholder";
      allowedCountries = [];
    };
    let items : [Stripe.ShoppingItem] = [{
      currency = "inr";
      productName = "Turf Booking";
      productDescription = "Sports turf slot booking - " # slotId;
      priceInCents = priceInCents;
      quantity = 1;
    }];
    await Stripe.createCheckoutSession(config, Principal.fromText(userId), items, successUrl, cancelUrl, transform);
  };

  public func verifyPayment(sessionId: Text, slotId: Text, userId: Text) : async (Bool, Text) {
    let config : Stripe.StripeConfiguration = {
      secretKey = "sk_test_placeholder";
      allowedCountries = [];
    };
    let result = await Stripe.getSessionStatus(config, sessionId, transform);
    switch (result) {
      case (#completed({ response; userPrincipal })) {
        let booking = await createBooking(userId, slotId, sessionId);
        switch (booking) {
          case (?b) { (true, b.id) };
          case (null) { (false, "Failed to create booking") };
        };
      };
      case (#failed({ error })) {
        ignore await releaseSlot(slotId);
        (false, error);
      };
    };
  };
};
