import { o as createLucideIcon } from "./index-8jqJrUJg.js";
import { u as useQuery } from "./useQuery-CIsSR3JF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode);
const MOCK_SHIPMENTS = [
  {
    id: "SHP-001",
    origin: "Shanghai, China",
    destination: "Rotterdam, Netherlands",
    currentLocation: "Suez Canal",
    coordinates: { lat: 30.4, lng: 32.3 },
    status: "InTransit",
    delayRisk: "Medium",
    eta: "2026-04-24T14:00:00Z",
    carrier: "Maersk Line",
    cargo: "Electronics",
    weight: "24,500 kg"
  },
  {
    id: "SHP-002",
    origin: "Los Angeles, USA",
    destination: "Tokyo, Japan",
    currentLocation: "Pacific Ocean",
    coordinates: { lat: 35.6, lng: -155.2 },
    status: "InTransit",
    delayRisk: "Low",
    eta: "2026-04-21T08:00:00Z",
    carrier: "NYK Line",
    cargo: "Automotive Parts",
    weight: "18,200 kg"
  },
  {
    id: "SHP-003",
    origin: "Hamburg, Germany",
    destination: "Mumbai, India",
    currentLocation: "Port Said, Egypt",
    coordinates: { lat: 31.2, lng: 32.3 },
    status: "Delayed",
    delayRisk: "High",
    eta: "2026-04-26T10:00:00Z",
    carrier: "MSC",
    cargo: "Machinery",
    weight: "42,000 kg"
  },
  {
    id: "SHP-004",
    origin: "Singapore",
    destination: "Dubai, UAE",
    currentLocation: "Singapore Port",
    coordinates: { lat: 1.3, lng: 103.8 },
    status: "AtPort",
    delayRisk: "Critical",
    eta: "2026-04-22T16:00:00Z",
    carrier: "COSCO",
    cargo: "Chemical Goods",
    weight: "31,000 kg"
  },
  {
    id: "SHP-005",
    origin: "New York, USA",
    destination: "London, UK",
    currentLocation: "Atlantic Ocean",
    coordinates: { lat: 48.2, lng: -30.1 },
    status: "InTransit",
    delayRisk: "Low",
    eta: "2026-04-20T12:00:00Z",
    carrier: "Hapag-Lloyd",
    cargo: "Pharmaceuticals",
    weight: "8,400 kg"
  },
  {
    id: "SHP-006",
    origin: "Busan, South Korea",
    destination: "Vancouver, Canada",
    currentLocation: "Busan Warehouse",
    coordinates: { lat: 35.1, lng: 129 },
    status: "AtWarehouse",
    delayRisk: "Medium",
    eta: "2026-04-28T09:00:00Z",
    carrier: "Evergreen",
    cargo: "Consumer Goods",
    weight: "15,700 kg"
  },
  {
    id: "SHP-007",
    origin: "São Paulo, Brazil",
    destination: "Barcelona, Spain",
    currentLocation: "Cape Verde Islands",
    coordinates: { lat: 15.1, lng: -23.6 },
    status: "InTransit",
    delayRisk: "Low",
    eta: "2026-04-25T18:00:00Z",
    carrier: "Hamburg Süd",
    cargo: "Agricultural Products",
    weight: "36,800 kg"
  },
  {
    id: "SHP-008",
    origin: "Durban, South Africa",
    destination: "Antwerp, Belgium",
    currentLocation: "Gulf of Guinea",
    coordinates: { lat: 2.4, lng: 5.6 },
    status: "Delayed",
    delayRisk: "High",
    eta: "2026-04-30T06:00:00Z",
    carrier: "Safmarine",
    cargo: "Mining Equipment",
    weight: "58,200 kg"
  },
  {
    id: "SHP-009",
    origin: "Houston, USA",
    destination: "Lagos, Nigeria",
    currentLocation: "Mid-Atlantic",
    coordinates: { lat: 12.5, lng: -28.3 },
    status: "InTransit",
    delayRisk: "Medium",
    eta: "2026-04-27T14:00:00Z",
    carrier: "CMA CGM",
    cargo: "Petrochemical Equipment",
    weight: "44,100 kg"
  },
  {
    id: "SHP-010",
    origin: "Melbourne, Australia",
    destination: "Osaka, Japan",
    currentLocation: "Coral Sea",
    coordinates: { lat: -16.2, lng: 153.8 },
    status: "InTransit",
    delayRisk: "Low",
    eta: "2026-04-23T09:00:00Z",
    carrier: "Pacific Basin",
    cargo: "Iron Ore",
    weight: "87,500 kg"
  },
  {
    id: "SHP-011",
    origin: "Piraeus, Greece",
    destination: "Alexandria, Egypt",
    currentLocation: "Mediterranean Sea",
    coordinates: { lat: 34.8, lng: 26.2 },
    status: "Delivered",
    delayRisk: "Low",
    eta: "2026-04-18T11:00:00Z",
    carrier: "Attica Group",
    cargo: "Building Materials",
    weight: "29,300 kg"
  },
  {
    id: "SHP-012",
    origin: "Guangzhou, China",
    destination: "Toronto, Canada",
    currentLocation: "North Pacific",
    coordinates: { lat: 42.8, lng: -168.4 },
    status: "InTransit",
    delayRisk: "Medium",
    eta: "2026-04-29T16:00:00Z",
    carrier: "OOCL",
    cargo: "Consumer Electronics",
    weight: "21,600 kg"
  },
  {
    id: "SHP-013",
    origin: "Istanbul, Turkey",
    destination: "Colombo, Sri Lanka",
    currentLocation: "Red Sea",
    coordinates: { lat: 18.5, lng: 41.2 },
    status: "AtPort",
    delayRisk: "High",
    eta: "2026-05-02T08:00:00Z",
    carrier: "Turkish Cargo",
    cargo: "Textiles",
    weight: "12,900 kg"
  }
];
function useShipments() {
  return useQuery({
    queryKey: ["shipments"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return MOCK_SHIPMENTS;
    },
    refetchInterval: 1e4,
    staleTime: 5e3
  });
}
export {
  ChevronDown as C,
  useShipments as u
};
