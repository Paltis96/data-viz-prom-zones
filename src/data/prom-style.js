export const priceColor = [
    "interpolate",
    ["linear"],
    ["get", "price_promka_real"],
    20000,
    ["to-color", "#ffff00"],
    40000,
    ["to-color", "#ff7200"],
    60000,
    ["to-color", "#ff0000"],
    80000,
    ["to-color", "#C70050"],
    100000,
    ["to-color", "#B80FAE"],
];

export const zoneFill = {
    id: "prom",
    type: "fill",
    source: "prom",
    layout: {},
    paint: {
        "fill-color": priceColor,
        "fill-opacity": 0.25,
    },
};

const zoneOutline = {
    id: "outline",
    type: "line",
    source: "prom",
    layout: {},
    paint: {
        "line-color": priceColor,
        "line-width": 2,
    },
};

const zoneHover = {
    id: "hover",
    type: "line",
    source: "prom",
    paint: {
        "line-color": "#ffffff",
        "line-width": 3,
        "line-opacity": ["case", ["boolean", ["feature-state", "hover"], false], 0.7, 0],
    },
};

const zoneHighlight = {
    id: "highlighted",
    type: "line",
    source: "prom",
    paint: {
        "line-color": "#08a0f7",
        "line-width": 4,
    },
    filter: ["in", "id", ""],
};

export const promLayers = [zoneFill, zoneOutline, zoneHover, zoneHighlight];
