# PV-Detektion

Leaflet viewer (PWA) for ground-mounted photovoltaic detection tests in Bavaria:
U-Net candidates, VLM markers for Straßkirchen, Sentinel-2 scene swipe against
LDBV basemaps, and ATKIS reference outlines for all of Bavaria.

Test areas: TK25-7142 Straßkirchen, TK25-7044 Regen,
TK25-7741 Mühldorf a.Inn, TK25-5930 Ebern.
Earlier test sheets Dingolfing West through Freilassing and their PWA data
were removed on 2026-12-30 to keep the viewer lean; project reports remain
outside this repository.

## Data sources / attribution

- ATKIS Basis-DLM (51002 Photovoltaikanlage, 41002 Kraftwerk Sonne):
  Bayerische Vermessungsverwaltung – www.geodaten.bayern.de, CC BY 4.0,
  retrieved 2026-12-24. Locally embedded snapshot, simplified (7 m tolerance).
- Basemaps: LDBV Webkarte/DOP20/DOP30, OpenStreetMap, Esri World Imagery,
  Sentinel-2 current WMTS via Copernicus Data Space / WEkEO catalogue link.
- Sentinel-2 L2A scenes, Copernicus.
- Detection: own U-Net models trained with ATKIS 51002 masks.

Map tiles require a network connection; the app shell and embedded data
work offline after first load.
