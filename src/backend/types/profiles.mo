module {
  public type UserRole = {
    #Admin;
    #Manager;
    #Analyst;
    #Viewer;
  };

  public type ActivityLog = {
    timestamp : Int;
    action : Text;
    details : Text;
  };

  public type UserProfile = {
    id : Text;
    name : Text;
    email : Text;
    role : UserRole;
    joinDate : Text;
    lastLogin : Text;
    activityLog : [ActivityLog];
  };
};
