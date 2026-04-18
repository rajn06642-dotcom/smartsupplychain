import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Route, RouteOptions } from "../types";

const MOCK_ROUTES: Record<string, RouteOptions> = {
  "SHP-001": {
    shipmentId: "SHP-001",
    selectedRouteId: "RT-001",
    currentRoute: {
      id: "RT-001",
      name: "Suez Canal Route",
      distance: "19,550 km",
      estimatedTime: "22 days",
      cost: "$42,800",
      riskScore: 0.58,
      isCurrent: true,
      isAiOptimized: false,
      waypoints: [
        { location: "Shanghai", eta: "2026-04-18T08:00:00Z" },
        { location: "Malacca Strait", eta: "2026-04-20T14:00:00Z" },
        { location: "Suez Canal", eta: "2026-04-24T09:00:00Z" },
        { location: "Mediterranean Sea", eta: "2026-04-26T18:00:00Z" },
        { location: "Rotterdam", eta: "2026-04-30T10:00:00Z" },
      ],
    },
    alternatives: [
      {
        id: "RT-002",
        name: "Cape of Good Hope",
        distance: "24,100 km",
        estimatedTime: "28 days",
        cost: "$38,200",
        riskScore: 0.22,
        isCurrent: false,
        isAiOptimized: true,
        waypoints: [
          { location: "Shanghai", eta: "2026-04-18T08:00:00Z" },
          { location: "Cape Town", eta: "2026-04-27T12:00:00Z" },
          { location: "Atlantic Ocean", eta: "2026-05-03T08:00:00Z" },
          { location: "Rotterdam", eta: "2026-05-07T10:00:00Z" },
        ],
      },
      {
        id: "RT-003",
        name: "Arctic Northern Route",
        distance: "15,200 km",
        estimatedTime: "18 days",
        cost: "$55,400",
        riskScore: 0.71,
        isCurrent: false,
        isAiOptimized: false,
        waypoints: [
          { location: "Shanghai", eta: "2026-04-18T08:00:00Z" },
          { location: "Bering Strait", eta: "2026-04-22T06:00:00Z" },
          { location: "Arctic Ocean", eta: "2026-04-25T12:00:00Z" },
          { location: "Rotterdam", eta: "2026-05-06T08:00:00Z" },
        ],
      },
    ],
  },
  "SHP-003": {
    shipmentId: "SHP-003",
    selectedRouteId: "RT-010",
    currentRoute: {
      id: "RT-010",
      name: "Standard Suez Route",
      distance: "21,200 km",
      estimatedTime: "26 days",
      cost: "$51,000",
      riskScore: 0.74,
      isCurrent: true,
      isAiOptimized: false,
      waypoints: [
        { location: "Hamburg", eta: "2026-04-16T10:00:00Z" },
        { location: "Port Said", eta: "2026-04-21T08:00:00Z" },
        { location: "Red Sea", eta: "2026-04-23T16:00:00Z" },
        { location: "Mumbai", eta: "2026-04-28T10:00:00Z" },
      ],
    },
    alternatives: [
      {
        id: "RT-011",
        name: "AI Optimized — Cape Route",
        distance: "25,800 km",
        estimatedTime: "31 days",
        cost: "$44,500",
        riskScore: 0.18,
        isCurrent: false,
        isAiOptimized: true,
        waypoints: [
          { location: "Hamburg", eta: "2026-04-16T10:00:00Z" },
          { location: "Cape Town", eta: "2026-04-26T14:00:00Z" },
          { location: "Durban", eta: "2026-04-29T08:00:00Z" },
          { location: "Mumbai", eta: "2026-05-05T12:00:00Z" },
        ],
      },
    ],
  },
};

function generateDefaultRoutes(shipmentId: string): RouteOptions {
  return {
    shipmentId,
    selectedRouteId: `RT-DEFAULT-${shipmentId}`,
    currentRoute: {
      id: `RT-DEFAULT-${shipmentId}`,
      name: "Standard Ocean Route",
      distance: "18,000 km",
      estimatedTime: "21 days",
      cost: "$38,000",
      riskScore: 0.35,
      isCurrent: true,
      isAiOptimized: false,
      waypoints: [
        {
          location: "Origin Port",
          eta: new Date(Date.now() + 86400000).toISOString(),
        },
        {
          location: "Mid Ocean",
          eta: new Date(Date.now() + 7 * 86400000).toISOString(),
        },
        {
          location: "Destination Port",
          eta: new Date(Date.now() + 21 * 86400000).toISOString(),
        },
      ],
    },
    alternatives: [
      {
        id: `RT-ALT-${shipmentId}`,
        name: "AI Optimized Route",
        distance: "19,200 km",
        estimatedTime: "20 days",
        cost: "$36,500",
        riskScore: 0.18,
        isCurrent: false,
        isAiOptimized: true,
        waypoints: [
          {
            location: "Origin Port",
            eta: new Date(Date.now() + 86400000).toISOString(),
          },
          {
            location: "Optimized Waypoint",
            eta: new Date(Date.now() + 6 * 86400000).toISOString(),
          },
          {
            location: "Destination Port",
            eta: new Date(Date.now() + 20 * 86400000).toISOString(),
          },
        ],
      },
    ],
  };
}

export function useRoutes(shipmentId: string) {
  return useQuery<RouteOptions>({
    queryKey: ["routes", shipmentId],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
      return MOCK_ROUTES[shipmentId] ?? generateDefaultRoutes(shipmentId);
    },
    enabled: !!shipmentId,
    staleTime: 30_000,
  });
}

export function useAcceptRoute() {
  const queryClient = useQueryClient();

  return useMutation<
    { success: boolean; route: Route },
    Error,
    { shipmentId: string; routeId: string }
  >({
    mutationFn: async ({ shipmentId, routeId }) => {
      await new Promise((r) => setTimeout(r, 600));
      const options = MOCK_ROUTES[shipmentId];
      if (!options) throw new Error("Shipment not found");
      const route =
        options.currentRoute.id === routeId
          ? options.currentRoute
          : options.alternatives.find((r) => r.id === routeId);
      if (!route) throw new Error("Route not found");
      return { success: true, route };
    },
    onSuccess: (_, { shipmentId }) => {
      queryClient.invalidateQueries({ queryKey: ["routes", shipmentId] });
    },
  });
}
