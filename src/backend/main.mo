import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Order "mo:core/Order";

actor {
  type Submission = {
    name : Text;
    email : Text;
    message : ?Text;
  };

  module Submission {
    public func compare(submission1 : Submission, submission2 : Submission) : Order.Order {
      Text.compare(submission1.email, submission2.email);
    };
  };

  let submissions = Map.empty<Text, Submission>();

  public shared ({ caller }) func submit(name : Text, email : Text, message : ?Text) : async () {
    let submission : Submission = {
      name;
      email;
      message;
    };
    if (submissions.containsKey(email)) {
      Runtime.trap("Submission with this email already exists");
    };
    submissions.add(email, submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.values().toArray().sort();
  };
};
