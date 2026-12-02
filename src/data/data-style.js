import competitor from "@/data/competitor.json";
import prom from "@/data/prom.json";
import mask from "@/data/kyiv-mask.json";
import { theme } from "@/theme";
import { promLayers } from "./prom-style";

const d = theme.data;

export const dataStyle = {
    "sources": {
        "prom": {
            "type": "geojson",
            "data": prom,
            "promoteId": "id",
        }, "competitor": {
            "type": "geojson",
            "data": competitor,
        }, "mask": {
            "type": "geojson",
            "data": mask,
        }
    },
    "layers": [
        {
            id: "mask",
            type: "fill",
            source: "mask",
            paint: {
                "fill-color": d.mask,
                "fill-opacity": d.maskOpacity,
            },
        },
        ...promLayers,
        {
            id: "competitor-layer",
            type: "circle",
            source: "competitor",
            paint: {
                "circle-radius": ["get", "size"],
                "circle-stroke-width": 4,
                "circle-color": d.competitor,
                "circle-stroke-color": d.competitorStroke,
            },
            filter: ["in", "promka_id", ""],
        },
        {
            id: "competitor-symbol",
            type: "symbol",
            source: "competitor",
            layout: {
                "text-field": ["get", "Name"],
                "text-size": 10,
                "text-transform": "uppercase",
                "text-anchor": "top",
                'text-font': [
                    "Noto Sans Regular"
                ],
                "text-offset": [
                    "interpolate",
                    ["linear"],
                    ["get", "size"],
                    8,
                    ["literal", [0, 1]],
                    14,
                    ["literal", [0, 2]],
                ],
            },
            paint: {
                "text-halo-blur": 5,
                "text-color": d.competitorLabel,
            },
            filter: ["in", "promka_id", ""],
        }
    ],
}