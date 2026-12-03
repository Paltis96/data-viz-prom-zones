import { dataStyle } from "./data-style";
import { theme } from "@/theme";

const url = "pmtiles://" + import.meta.env.BASE_URL + 'basemap.pmtiles'
const glyphsUrl = new URL(import.meta.env.BASE_URL, window.location.href).href + 'fonts/{fontstack}/{range}.pbf'

export const style = {
    "version": 8,
    "sources": {
        "protomaps": {
            "type": "vector",
            "url": url
        }, ...dataStyle.sources
    },
    "layers": [...theme.basemap, ...dataStyle.layers],
    "glyphs": glyphsUrl
}
