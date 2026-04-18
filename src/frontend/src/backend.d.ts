import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Shipment {
    id: string;
    eta: string;
    weight: string;
    status: ShipmentStatus;
    destination: string;
    delayRisk: DelayRisk;
    cargo: string;
    origin: string;
    currentLocation: string;
    carrier: string;
    coordinates: Coordinates;
}
export interface Coordinates {
    lat: number;
    lng: number;
}
export interface ActivityLog {
    action: string;
    timestamp: bigint;
    details: string;
}
export interface RegionShipmentCount {
    region: string;
    count: bigint;
}
export interface MonthlyKpi {
    month: string;
    disruptionCount: bigint;
    delayedShipments: bigint;
    totalShipments: bigint;
    onTimeDeliveryPct: number;
}
export interface RouteOptions {
    selectedRouteId: string;
    currentRoute: Route;
    shipmentId: string;
    alternatives: Array<Route>;
}
export interface RouteWaypoint {
    eta: string;
    location: string;
}
export interface Analytics {
    totalAlerts: bigint;
    totalActiveShipments: bigint;
    disruptionsByType: Array<DisruptionByType>;
    shipmentsByRegion: Array<RegionShipmentCount>;
    monthlyKpis: Array<MonthlyKpi>;
    avgOnTimeDeliveryPct: number;
}
export interface DisruptionByType {
    count: bigint;
    disruptionType: string;
}
export interface Alert {
    id: string;
    resolved: boolean;
    alertType: AlertType;
    description: string;
    timestamp: bigint;
    severity: AlertSeverity;
    shipmentId: string;
    location: string;
}
export interface UserProfile {
    id: string;
    joinDate: string;
    name: string;
    role: UserRole;
    email: string;
    activityLog: Array<ActivityLog>;
    lastLogin: string;
}
export interface Route {
    id: string;
    cost: string;
    name: string;
    waypoints: Array<RouteWaypoint>;
    distance: string;
    isAiOptimized: boolean;
    isCurrent: boolean;
    estimatedTime: string;
    riskScore: number;
}
export enum AlertSeverity {
    Low = "Low",
    High = "High",
    Medium = "Medium",
    Critical = "Critical"
}
export enum AlertType {
    PortDelay = "PortDelay",
    CustomsHold = "CustomsHold",
    Traffic = "Traffic",
    StrikeAction = "StrikeAction",
    Weather = "Weather",
    EquipmentFailure = "EquipmentFailure"
}
export enum ShipmentStatus {
    InTransit = "InTransit",
    AtWarehouse = "AtWarehouse",
    Delivered = "Delivered",
    Delayed = "Delayed",
    AtPort = "AtPort"
}
export enum UserRole {
    Viewer = "Viewer",
    Analyst = "Analyst",
    Admin = "Admin",
    Manager = "Manager"
}
export interface backendInterface {
    acceptRoute(shipmentId: string, routeId: string): Promise<void>;
    getAlerts(): Promise<Array<Alert>>;
    getAnalytics(): Promise<Analytics>;
    getRoutes(shipmentId: string): Promise<RouteOptions | null>;
    getShipments(): Promise<Array<Shipment>>;
    getUserProfile(): Promise<UserProfile>;
}
