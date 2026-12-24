# PV-Detektion

Leaflet viewer (PWA) for ground-mounted photovoltaic detection tests in Bavaria:
EarthPV candidates, Muse VLM full-scene scan markers, Sentinel-2 composite swipe
against LDBV basemaps (DOP20, Webkarte Vektor, Esri), and ATKIS ground truth
for all of Bavaria as toggleable outline layers.

Test areas: TK25 7340 Niederviehbach, TK25 7941 Trostberg.

## Data sources / attribution

- ATKIS Basis-DLM (51002 Photovoltaikanlage, 41002 Kraftwerk Sonne):
  Bayerische Vermessungsverwaltung – www.geodaten.bayern.de, CC BY 4.0,
  retrieved 2026-12-24. Locally embedded snapshot, simplified (7 m tolerance).
- Basemaps: LDBV DOP20 / Webkarte Vektor (CC BY 4.0), Esri World Imagery.
- Sentinel-2 L2A composites (Apr–Sep 2026), Copernicus.
- Detection: EarthPV v28 segmentation (open-energy-transition/earthpv).

Map tiles require a network connection; the app shell and embedded data
work offline after first load.
