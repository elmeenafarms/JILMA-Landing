// extract-jigawa.js
//
// Extracts Jigawa State from Nigeria's senatorial districts GeoJSON.
//
// Usage:
//   1. Put this file next to:
//        nga_senatorialdistricts_em.geojson
//   2. Run:  node extract-jigawa.js
//   3. Outputs:
//        jigawa-state.geojson                 ← copy this to public/data/
//        jigawa-senatorial-districts.geojson  ← optional (3 districts)
//
// No dependencies required (Node.js built-in fs/path only).

const fs = require("fs");
const path = require("path");

const INPUT = path.join(__dirname, "nga_senatorialdistricts_em.geojson");
const OUT_STATE = path.join(__dirname, "jigawa-state.geojson");
const OUT_DISTRICTS = path.join(__dirname, "jigawa-senatorial-districts.geojson");

// ---------------------------------------------------------------------------
// 1. Read input
// ---------------------------------------------------------------------------
if (!fs.existsSync(INPUT)) {
  console.error(`✖ Input file not found: ${INPUT}`);
  process.exit(1);
}

let geo;
try {
  geo = JSON.parse(fs.readFileSync(INPUT, "utf8"));
} catch (err) {
  console.error(`✖ Failed to parse input JSON: ${err.message}`);
  process.exit(1);
}

if (!geo || geo.type !== "FeatureCollection" || !Array.isArray(geo.features)) {
  console.error("✖ Input is not a FeatureCollection with a features array.");
  process.exit(1);
}

console.log(`✔ Loaded input: ${geo.features.length} features`);

// ---------------------------------------------------------------------------
// 2. Filter Jigawa features
// ---------------------------------------------------------------------------
const jigawaFeatures = geo.features.filter(
  (f) => f?.properties?.admin1name_en === "Jigawa",
);

if (jigawaFeatures.length === 0) {
  console.error("✖ No features with admin1name_en === 'Jigawa'.");
  console.error("  Sample admin1name_en values in your file:");
  const samples = new Set(
    geo.features.map((f) => f?.properties?.admin1name_en).filter(Boolean),
  );
  [...samples].slice(0, 15).forEach((s) => console.error(`    - ${s}`));
  process.exit(1);
}

console.log(`✔ Found ${jigawaFeatures.length} Jigawa district(s):`);
jigawaFeatures.forEach((f) => {
  const p = f.properties || {};
  console.log(`    • ${p.sendist_en}  (${p.sendistpcode})`);
});

// ---------------------------------------------------------------------------
// 3. Write districts FeatureCollection (optional output)
// ---------------------------------------------------------------------------
fs.writeFileSync(
  OUT_DISTRICTS,
  JSON.stringify(
    {
      type: "FeatureCollection",
      name: "jigawa_senatorial_districts",
      crs: geo.crs,
      features: jigawaFeatures,
    },
    null,
    2,
  ),
  "utf8",
);
console.log(`✔ Wrote: ${path.basename(OUT_DISTRICTS)}`);

// ---------------------------------------------------------------------------
// 4. Merge into single MultiPolygon feature
// ---------------------------------------------------------------------------
const mergedPolygons = [];
for (const f of jigawaFeatures) {
  const g = f.geometry;
  if (!g || !g.coordinates) continue;
  if (g.type === "Polygon") {
    mergedPolygons.push(g.coordinates);
  } else if (g.type === "MultiPolygon") {
    for (const poly of g.coordinates) mergedPolygons.push(poly);
  } else {
    console.warn(`  ! Skipping unsupported geometry: ${g.type}`);
  }
}

if (mergedPolygons.length === 0) {
  console.error("✖ No polygon geometries found.");
  process.exit(1);
}

const jigawaState = {
  type: "Feature",
  properties: {
    name: "Jigawa",
    admin0name_en: "Nigeria",
    admin0pcode: "NG",
    admin1name_en: "Jigawa",
    admin1pcode: "NG018",
  },
  geometry: {
    type: "MultiPolygon",
    coordinates: mergedPolygons,
  },
};

fs.writeFileSync(OUT_STATE, JSON.stringify(jigawaState, null, 2), "utf8");
console.log(`✔ Wrote: ${path.basename(OUT_STATE)}`);

// ---------------------------------------------------------------------------
// 5. Sanity-check bounding box
// ---------------------------------------------------------------------------
let minLat = Infinity, maxLat = -Infinity;
let minLng = Infinity, maxLng = -Infinity;

for (const poly of mergedPolygons) {
  for (const ring of poly) {
    for (const [lng, lat] of ring) {
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
    }
  }
}

console.log("");
console.log("Merged geometry bounding box:");
console.log(`  south: ${minLat.toFixed(4)}`);
console.log(`  north: ${maxLat.toFixed(4)}`);
console.log(`  west : ${minLng.toFixed(4)}`);
console.log(`  east : ${maxLng.toFixed(4)}`);

const ok =
  minLat >= 10.5 && maxLat <= 13.5 &&
  minLng >= 7.5 && maxLng <= 10.7;

console.log(
  ok
    ? "✔ Bounding box looks correct for Jigawa State."
    : "⚠ Bounding box looks WRONG. Expected: lat 10.95–13.05, lng 7.95–10.20.",
);

console.log("");
console.log("Next: copy jigawa-state.geojson → public/data/jigawa-state.geojson");