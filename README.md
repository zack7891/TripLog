# TripLog

**[Open the app](https://zack7891.github.io/demos/triplog/)**

Log the points of interest on a trip by latitude and longitude, see them on a map in order, and take the data with you.

## What it does

- Add a stop by tapping the map, using the device's location, or typing coordinates. It reads decimals (`38.8893, -77.0502`), compass letters (`38.8893 N 77.0502 W`) and degrees, minutes and seconds (`38°53'21"N 77°3'1"W`).
- Give each stop a name, type, time and note. Stops are numbered and joined in time order.
- See the distance between stops and for the whole trip. Distances are straight lines, not driving routes.
- Keep several trips. Deleting a stop or a trip can be undone for a few seconds.
- Export to CSV or GPX, and import CSV files that have latitude and longitude columns.

## Privacy

Trips are stored only in the browser, on the device (`localStorage`). Clearing the browser's data removes them, so export a copy. Map images come from OpenStreetMap, which can see which areas are viewed.

## Run it

It is plain HTML, CSS and JavaScript with no build step.

```
python3 -m http.server      # then open http://localhost:8000
node --test tests/geo.test.js
```

`geo.js` holds the coordinate, distance and file code. `app.js` runs the page. [Leaflet](https://leafletjs.com) 1.9.4 is included in `vendor/`. The page header and fonts load from zack7891.github.io, which hosts a copy of this app in `demos/triplog/`. Changes here must be copied across.
