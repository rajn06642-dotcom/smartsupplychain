import AnalyticsTypes "../types/analytics";
import AnalyticsLib "../lib/analytics";

mixin () {
  public query func getAnalytics() : async AnalyticsTypes.Analytics {
    AnalyticsLib.getAnalytics();
  };
};
