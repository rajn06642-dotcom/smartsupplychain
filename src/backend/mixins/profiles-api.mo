import ProfileTypes "../types/profiles";
import ProfileLib "../lib/profiles";

mixin () {
  public query func getUserProfile() : async ProfileTypes.UserProfile {
    ProfileLib.getProfile();
  };
};
