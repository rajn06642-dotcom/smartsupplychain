import Types "../types/alerts";
import List "mo:core/List";

module {
  public func initAlerts(store : List.List<Types.Alert>) {
    let data : [Types.Alert] = [
      { id = "ALT-001"; shipmentId = "SHP-003"; alertType = #PortDelay; severity = #Critical; timestamp = 1713398400000000000; description = "Suez Canal congestion causing 48-hour delay. Multiple vessels queuing for passage."; location = "Suez Canal, Egypt"; resolved = false },
      { id = "ALT-002"; shipmentId = "SHP-006"; alertType = #Weather; severity = #High; timestamp = 1713312000000000000; description = "Severe cyclone warning in Arabian Sea. Vessel rerouting to safer corridor."; location = "Arabian Sea"; resolved = false },
      { id = "ALT-003"; shipmentId = "SHP-012"; alertType = #EquipmentFailure; severity = #Critical; timestamp = 1713225600000000000; description = "Engine malfunction detected. Emergency repairs underway at Malacca Strait anchorage."; location = "Malacca Strait"; resolved = false },
      { id = "ALT-004"; shipmentId = "SHP-011"; alertType = #CustomsHold; severity = #High; timestamp = 1713139200000000000; description = "Customs inspection hold initiated at Barcelona port. Documentation review required."; location = "Barcelona, Spain"; resolved = false },
      { id = "ALT-005"; shipmentId = "SHP-018"; alertType = #StrikeAction; severity = #High; timestamp = 1713052800000000000; description = "Port workers strike at Piraeus. Vessel departure delayed by 72 hours."; location = "Piraeus, Greece"; resolved = false },
      { id = "ALT-006"; shipmentId = "SHP-007"; alertType = #Traffic; severity = #Medium; timestamp = 1712966400000000000; description = "High vessel traffic density in North Pacific shipping lane causing minor delays."; location = "North Pacific Ocean"; resolved = false },
      { id = "ALT-007"; shipmentId = "SHP-002"; alertType = #Weather; severity = #Medium; timestamp = 1712880000000000000; description = "Storm system detected ahead. Vessel taking precautionary northern detour."; location = "North Atlantic Ocean"; resolved = false },
      { id = "ALT-008"; shipmentId = "SHP-016"; alertType = #Weather; severity = #High; timestamp = 1712793600000000000; description = "Gale force winds at Cape of Good Hope. Reduced speed recommended for safe passage."; location = "Cape of Good Hope, South Africa"; resolved = false },
      { id = "ALT-009"; shipmentId = "SHP-009"; alertType = #PortDelay; severity = #Medium; timestamp = 1712707200000000000; description = "Mombasa port congestion. Estimated 24-hour delay for berth allocation."; location = "Mombasa, Kenya"; resolved = true },
      { id = "ALT-010"; shipmentId = "SHP-004"; alertType = #CustomsHold; severity = #Low; timestamp = 1712620800000000000; description = "Routine customs documentation review for machinery import classification."; location = "Port of Tokyo, Japan"; resolved = true },
      { id = "ALT-011"; shipmentId = "SHP-014"; alertType = #Traffic; severity = #Low; timestamp = 1712534400000000000; description = "Minor vessel traffic at Santos port. 6-hour loading delay expected."; location = "Santos, Brazil"; resolved = true },
      { id = "ALT-012"; shipmentId = "SHP-005"; alertType = #EquipmentFailure; severity = #Medium; timestamp = 1712448000000000000; description = "Refrigeration unit malfunction in cargo hold. Temperature-sensitive goods at risk."; location = "Coral Sea"; resolved = false },
    ];
    for (alert in data.vals()) {
      store.add(alert);
    };
  };

  public func getAll(store : List.List<Types.Alert>) : [Types.Alert] {
    store.toArray();
  };
};
