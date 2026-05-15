"use client";

import "leaflet/dist/leaflet.css";
import { useState, useCallback, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Tooltip, ZoomControl } from "react-leaflet";
import { divIcon } from "leaflet";
import type { Student } from "@/types";
import { companyColors } from "@/data/students";
import StudentModal from "@/components/ui/StudentModal";

function createIcon(color: string, photoUrl: string, initial: string) {
  return divIcon({
    className: "",
    html: `
      <div class="marker-avatar" style="--mc:${color}">
        <img
          class="marker-avatar-img"
          src="${photoUrl}"
          alt=""
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
        />
        <span class="marker-avatar-fallback" style="display:none">${initial}</span>
        <div class="marker-pulse"></div>
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    tooltipAnchor: [0, -15],
  });
}

type Props = {
  students: Student[];
};

const TILES = {
  dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  light: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
};

export default function MapView({ students }: Props) {
  const [selected, setSelected] = useState<Student | null>(null);
  const handleClose = useCallback(() => setSelected(null), []);

  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    setIsDark(root.classList.contains("dark"));

    const observer = new MutationObserver(() =>
      setIsDark(root.classList.contains("dark"))
    );
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="absolute inset-0">
      <MapContainer
        center={[46.2276, 2.2137]}
        zoom={6}
        className="h-full w-full"
        zoomControl={false}
        attributionControl
      >
        <TileLayer
          key={isDark ? "dark" : "light"}
          url={isDark ? TILES.dark : TILES.light}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains="abcd"
          maxZoom={19}
        />
        <ZoomControl position="bottomright" />

        {students.map((student) => {
          const color = companyColors[student.company] ?? "#888888";
          const initial = student.name.split(" ").map((n) => n[0]).join("");
          return (
            <Marker
              key={student.id}
              position={[student.lat, student.lng]}
              icon={createIcon(color, student.image, initial)}
              eventHandlers={{ click: () => setSelected(student) }}
            >
              <Tooltip direction="top" offset={[0, -20]} opacity={1}>
                <span className="font-medium">{student.name}</span>
                {" · "}
                <span className="opacity-70">{student.city}</span>
              </Tooltip>
            </Marker>
          );
        })}
      </MapContainer>

      <StudentModal student={selected} onClose={handleClose} />
    </div>
  );
}
