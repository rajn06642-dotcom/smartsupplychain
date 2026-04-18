import AlertTypes "../types/alerts";
import AlertLib "../lib/alerts";
import List "mo:core/List";

mixin (alerts : List.List<AlertTypes.Alert>) {
  public query func getAlerts() : async [AlertTypes.Alert] {
    AlertLib.getAll(alerts);
  };
};
