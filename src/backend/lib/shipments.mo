import Types "../types/shipments";
import List "mo:core/List";

module {
  public func initShipments(store : List.List<Types.Shipment>) {
    let data : [Types.Shipment] = [
      { id = "SHP-001"; origin = "Shanghai, China"; destination = "Los Angeles, USA"; currentLocation = "Pacific Ocean"; coordinates = { lat = 30.5; lng = -150.2 }; status = #InTransit; delayRisk = #Low; eta = "2026-04-22"; carrier = "COSCO Shipping"; cargo = "Electronics"; weight = "24,500 kg" },
      { id = "SHP-002"; origin = "Rotterdam, Netherlands"; destination = "New York, USA"; currentLocation = "North Atlantic"; coordinates = { lat = 48.3; lng = -35.8 }; status = #InTransit; delayRisk = #Medium; eta = "2026-04-20"; carrier = "Maersk Line"; cargo = "Automotive Parts"; weight = "18,200 kg" },
      { id = "SHP-003"; origin = "Dubai, UAE"; destination = "Hamburg, Germany"; currentLocation = "Suez Canal"; coordinates = { lat = 30.5; lng = 32.3 }; status = #Delayed; delayRisk = #High; eta = "2026-04-25"; carrier = "MSC"; cargo = "Chemical Compounds"; weight = "31,000 kg" },
      { id = "SHP-004"; origin = "Tokyo, Japan"; destination = "Seattle, USA"; currentLocation = "Port of Tokyo"; coordinates = { lat = 35.6; lng = 139.8 }; status = #AtPort; delayRisk = #Low; eta = "2026-04-28"; carrier = "NYK Line"; cargo = "Machinery"; weight = "42,000 kg" },
      { id = "SHP-005"; origin = "Singapore"; destination = "Sydney, Australia"; currentLocation = "Coral Sea"; coordinates = { lat = -18.4; lng = 152.6 }; status = #InTransit; delayRisk = #Low; eta = "2026-04-19"; carrier = "Evergreen Marine"; cargo = "Consumer Goods"; weight = "15,800 kg" },
      { id = "SHP-006"; origin = "Mumbai, India"; destination = "Felixstowe, UK"; currentLocation = "Arabian Sea"; coordinates = { lat = 18.9; lng = 62.4 }; status = #InTransit; delayRisk = #Critical; eta = "2026-05-02"; carrier = "CMA CGM"; cargo = "Textiles"; weight = "22,300 kg" },
      { id = "SHP-007"; origin = "Busan, South Korea"; destination = "Long Beach, USA"; currentLocation = "North Pacific"; coordinates = { lat = 38.2; lng = -170.5 }; status = #InTransit; delayRisk = #Medium; eta = "2026-04-23"; carrier = "HMM"; cargo = "Steel Coils"; weight = "55,000 kg" },
      { id = "SHP-008"; origin = "Antwerp, Belgium"; destination = "Montreal, Canada"; currentLocation = "Mid-Atlantic"; coordinates = { lat = 45.1; lng = -45.3 }; status = #InTransit; delayRisk = #Low; eta = "2026-04-21"; carrier = "Hapag-Lloyd"; cargo = "Food Products"; weight = "19,700 kg" },
      { id = "SHP-009"; origin = "Guangzhou, China"; destination = "Mombasa, Kenya"; currentLocation = "Indian Ocean"; coordinates = { lat = -5.2; lng = 68.9 }; status = #InTransit; delayRisk = #Medium; eta = "2026-04-30"; carrier = "COSCO Shipping"; cargo = "Construction Materials"; weight = "38,500 kg" },
      { id = "SHP-010"; origin = "Houston, USA"; destination = "Rotterdam, Netherlands"; currentLocation = "Gulf of Mexico"; coordinates = { lat = 25.8; lng = -90.1 }; status = #AtWarehouse; delayRisk = #Low; eta = "2026-04-26"; carrier = "Maersk Line"; cargo = "Petrochemicals"; weight = "28,900 kg" },
      { id = "SHP-011"; origin = "Barcelona, Spain"; destination = "Alexandria, Egypt"; currentLocation = "Mediterranean Sea"; coordinates = { lat = 36.2; lng = 14.8 }; status = #InTransit; delayRisk = #High; eta = "2026-04-20"; carrier = "MSC"; cargo = "Vehicles"; weight = "45,000 kg" },
      { id = "SHP-012"; origin = "Qingdao, China"; destination = "Felixstowe, UK"; currentLocation = "Malacca Strait"; coordinates = { lat = 2.5; lng = 102.3 }; status = #Delayed; delayRisk = #Critical; eta = "2026-05-05"; carrier = "Evergreen Marine"; cargo = "Industrial Equipment"; weight = "67,200 kg" },
      { id = "SHP-013"; origin = "Colombo, Sri Lanka"; destination = "Durban, South Africa"; currentLocation = "Indian Ocean"; coordinates = { lat = -20.3; lng = 75.4 }; status = #InTransit; delayRisk = #Low; eta = "2026-04-24"; carrier = "PIL"; cargo = "Rubber Products"; weight = "16,400 kg" },
      { id = "SHP-014"; origin = "Santos, Brazil"; destination = "Tianjin, China"; currentLocation = "South Atlantic"; coordinates = { lat = -28.7; lng = -28.9 }; status = #InTransit; delayRisk = #Medium; eta = "2026-05-08"; carrier = "CMA CGM"; cargo = "Iron Ore"; weight = "82,000 kg" },
      { id = "SHP-015"; origin = "Vancouver, Canada"; destination = "Yokohama, Japan"; currentLocation = "North Pacific"; coordinates = { lat = 45.6; lng = -165.2 }; status = #InTransit; delayRisk = #Low; eta = "2026-04-27"; carrier = "K Line"; cargo = "Lumber"; weight = "34,600 kg" },
      { id = "SHP-016"; origin = "Durban, South Africa"; destination = "Rotterdam, Netherlands"; currentLocation = "Cape of Good Hope"; coordinates = { lat = -34.4; lng = 18.5 }; status = #InTransit; delayRisk = #High; eta = "2026-05-01"; carrier = "Hapag-Lloyd"; cargo = "Mining Equipment"; weight = "48,300 kg" },
      { id = "SHP-017"; origin = "Le Havre, France"; destination = "Halifax, Canada"; currentLocation = "North Atlantic"; coordinates = { lat = 50.2; lng = -28.7 }; status = #Delivered; delayRisk = #Low; eta = "2026-04-18"; carrier = "MSC"; cargo = "Wine & Spirits"; weight = "12,100 kg" },
      { id = "SHP-018"; origin = "Piraeus, Greece"; destination = "Singapore"; currentLocation = "Red Sea"; coordinates = { lat = 20.1; lng = 40.8 }; status = #Delayed; delayRisk = #High; eta = "2026-04-29"; carrier = "Maersk Line"; cargo = "Pharmaceuticals"; weight = "8,900 kg" },
    ];
    for (shipment in data.vals()) {
      store.add(shipment);
    };
  };

  public func getAll(store : List.List<Types.Shipment>) : [Types.Shipment] {
    store.toArray();
  };
};
