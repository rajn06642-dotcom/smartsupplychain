// ─── Common ──────────────────────────────────────────────────────────────────

export type Timestamp = number;
export type ShipmentId = string;
export type AlertId = string;
export type UserId = string;
export type RouteId = string;

// ─── Shipments ───────────────────────────────────────────────────────────────

export type ShipmentStatus =
  | "InTransit"
  | "AtPort"
  | "Delayed"
  | "Delivered"
  | "AtWarehouse";

export type DelayRisk = "Low" | "Medium" | "High" | "Critical";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Shipment {
  id: ShipmentId;
  origin: string;
  destination: string;
  currentLocation: string;
  coordinates: Coordinates;
  status: ShipmentStatus;
  delayRisk: DelayRisk;
  eta: string;
  carrier: string;
  cargo: string;
  weight: string;
}

// ─── Alerts ──────────────────────────────────────────────────────────────────

export type AlertSeverity = "Critical" | "High" | "Medium" | "Low";

export type AlertType =
  | "Weather"
  | "PortDelay"
  | "Traffic"
  | "EquipmentFailure"
  | "CustomsHold"
  | "StrikeAction";

export interface Alert {
  id: AlertId;
  shipmentId: ShipmentId;
  alertType: AlertType;
  severity: AlertSeverity;
  timestamp: Timestamp;
  description: string;
  location: string;
  resolved: boolean;
}

// ─── Profile ─────────────────────────────────────────────────────────────────

export type UserRole = "Admin" | "Manager" | "Analyst" | "Viewer";

export interface ActivityLog {
  timestamp: Timestamp;
  action: string;
  details: string;
}

export interface UserProfile {
  id: UserId;
  name: string;
  email: string;
  role: UserRole;
  joinDate: string;
  lastLogin: string;
  activityLog: ActivityLog[];
}

// ─── Analytics ───────────────────────────────────────────────────────────────

export interface MonthlyKpi {
  month: string;
  onTimeDeliveryPct: number;
  totalShipments: number;
  delayedShipments: number;
  disruptionCount: number;
}

export interface RegionShipmentCount {
  region: string;
  count: number;
}

export interface DisruptionByType {
  disruptionType: string;
  count: number;
}

export interface RegionEfficiency {
  region: string;
  efficiency: number;
}

export interface Analytics {
  monthlyKpis: MonthlyKpi[];
  shipmentsByRegion: RegionShipmentCount[];
  disruptionsByType: DisruptionByType[];
  regionEfficiency: RegionEfficiency[];
  totalActiveShipments: number;
  totalAlerts: number;
  avgOnTimeDeliveryPct: number;
}

// ─── Routes ──────────────────────────────────────────────────────────────────

export interface RouteWaypoint {
  location: string;
  eta: string;
}

export interface Route {
  id: RouteId;
  name: string;
  distance: string;
  estimatedTime: string;
  cost: string;
  riskScore: number;
  waypoints: RouteWaypoint[];
  isCurrent: boolean;
  isAiOptimized: boolean;
}

export interface RouteOptions {
  shipmentId: ShipmentId;
  currentRoute: Route;
  alternatives: Route[];
  selectedRouteId: RouteId;
}
