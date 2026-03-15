import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import OutCall "http-outcalls/outcall";
import Runtime "mo:core/Runtime";



actor {
  type Submission = {
    name : Text;
    email : Text;
    message : ?Text;
  };

  module Submission {
    public func compare(s1 : Submission, s2 : Submission) : Order.Order {
      Text.compare(s1.email, s2.email);
    };
  };

  let submissions = Map.empty<Text, Submission>();

  var webhookUrl : Text = "https://script.google.com/macros/s/AKfycbwGcbMcGhJ6mK3ICy5EmKu1k2zn9vWflie0cI0-JPWuAj2pV3OkVMFKTjMd2_fsG1A4/exec";

  public shared func setWebhookUrl(url : Text) : async () {
    webhookUrl := url;
  };

  public query func getWebhookUrl() : async Text {
    webhookUrl;
  };

  public shared func submit(name : Text, email : Text, message : ?Text) : async () {
    if (submissions.containsKey(email)) {
      Runtime.trap("Submission with this email already exists");
    };

    let submission : Submission = { name; email; message };
    submissions.add(email, submission);

    if (webhookUrl != "") {
      let msg = switch (message) {
        case (null) { "" };
        case (?m) { m };
      };

      // Send as "phone" to match the deployed Apps Script field name
      let jsonBody : Text =
        "{\"name\":\"" # name #
        "\",\"email\":\"" # email #
        "\",\"phone\":\"" # msg # "\"}";

      let contentTypeHeader : OutCall.Header = {
        name = "Content-Type";
        value = "application/json";
      };

      try {
        ignore await OutCall.httpPostRequest(
          webhookUrl,
          [contentTypeHeader],
          jsonBody,
          transform,
        );
      } catch (_) {};
    };
  };

  public query func getAllSubmissions() : async [Submission] {
    submissions.values().toArray().sort();
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
