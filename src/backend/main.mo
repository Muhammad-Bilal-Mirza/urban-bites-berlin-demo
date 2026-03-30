import Map "mo:core/Map";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Int "mo:core/Int";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(a : ContactSubmission, b : ContactSubmission) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  type Reservation = {
    id : Nat;
    name : Text;
    date : Text;
    time : Text;
    guests : Nat;
    contact : Text;
  };

  module Reservation {
    public func compare(res1 : Reservation, res2 : Reservation) : Order.Order {
      Nat.compare(res1.id, res2.id);
    };
  };

  let contactSubmissions = Map.empty<Nat, ContactSubmission>();
  var nextContactId = 0;

  let reservations = Map.empty<Nat, Reservation>();
  var nextReservationId = 0;

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text) : async Nat {
    let id = nextContactId;
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    contactSubmissions.add(id, submission);
    nextContactId += 1;
    id;
  };

  public shared ({ caller }) func submitReservation(name : Text, date : Text, time : Text, guests : Nat, contact : Text) : async Nat {
    let id = nextReservationId;
    let reservation : Reservation = {
      id;
      name;
      date;
      time;
      guests;
      contact;
    };
    reservations.add(id, reservation);
    nextReservationId += 1;
    id;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort();
  };

  public query ({ caller }) func getAllReservations() : async [Reservation] {
    reservations.values().toArray().sort();
  };
};
