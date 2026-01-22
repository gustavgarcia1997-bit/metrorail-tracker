"use client";

import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Route, Clock, TrainFront } from "lucide-react";

/* ------------------------------
   Dummy route + station data
   (Replace later with GTFS)
-------------------------------- */
const ROUTES = [
  {
    id: "green",
    name: "Green Line",
    colorLabel: "Green",
    stations: [
      "Dadeland South",
      "Dadeland North",
      "South Miami",
      "University",
      "Douglas Road",
      "Coconut Grove",
      "Vizcaya",
      "Brickell",
      "Government Center",
    ],
  },
  {
    id: "orange",
    name: "Orange Line",
    colorLabel: "Orange",
    stations: [
      "Dadeland South",
      "Dadeland North",
      "South Miami",
      "University",
      "Douglas Road",
      "Coconut Grove",
      "Miami Intl Airport",
    ],
  },
];

/* ------------------------------
   Fake schedule generator
-------------------------------- */
function fakeSchedule(station: string) {
  const now = new Date();
  return Array.from({ length: 5 }).map((_, i) => {
    const t = new Date(now.getTime() + (i + 1) * 7 * 60000);
    return {
      id: `${station}-${i}`,
      time: t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      direction: i % 2 === 0 ? "Northbound" : "Southbound",
      status: i === 0 ? "Arriving" : "On time",
    };
  });
}

/* ------------------------------
   MAIN APP
-------------------------------- */
export default function MetrorailTrackerApp() {
  const [routeId, setRouteId] = useState("");
  const [station, setStation] = useState("");
  const [schedule, setSchedule] = useState<any[]>([]);

  const route = useMemo(
    () => ROUTES.find((r) => r.id === routeId),
    [routeId]
  );

  function loadSchedule() {
    if (station) {
      setSchedule(fakeSchedule(station));
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="flex items-center gap-3 border-b px-6 py-4">
        <TrainFront className="h-6 w-6" />
        <h1 className="text-lg font-semibold">Metrorail Tracker</h1>
        <Badge variant="secondary">Frontend MVP</Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        {/* Sidebar */}
        <div className="lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Selection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Route */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium">
                  <Route className="h-4 w-4" /> Route
                </label>
                <select
                  className="mt-1 w-full rounded border p-2"
                  value={routeId}
                  onChange={(e) => {
                    setRouteId(e.target.value);
                    setStation("");
                    setSchedule([]);
                  }}
                >
                  <option value="">Select line</option>
                  {ROUTES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Station */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium">
                  <MapPin className="h-4 w-4" /> Station
                </label>
                <select
                  className="mt-1 w-full rounded border p-2"
                  value={station}
                  disabled={!route}
                  onChange={(e) => setStation(e.target.value)}
                >
                  <option value="">Select station</option>
                  {route?.stations.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <Separator />

              <Button className="w-full" onClick={loadSchedule} disabled={!station}>
                <Clock className="mr-2 h-4 w-4" />
                Load Schedule
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="space-y-6 lg:col-span-8">
          {/* Route Info */}
          <Card>
            <CardHeader>
              <CardTitle>Route Information</CardTitle>
            </CardHeader>
            <CardContent>
              {!route ? (
                <p className="text-sm text-muted-foreground">
                  Select a route to view stations.
                </p>
              ) : (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {route.stations.map((s) => (
                    <li
                      key={s}
                      className={`rounded border p-2 ${
                        s === station ? "bg-muted font-medium" : ""
                      }`}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              {schedule.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No schedule loaded.
                </p>
              ) : (
                <div className="space-y-2">
                  {schedule.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded border p-2"
                    >
                      <div>
                        <div className="font-medium">{item.time}</div>
                        <div className="text-xs text-muted-foreground">
                          {item.direction}
                        </div>
                      </div>
                      <Badge>{item.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}