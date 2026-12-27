const test = require("node:test"), assert = require("node:assert"), G = require("../geo.js");
const near = (a, b, by) => assert.ok(Math.abs(a - b) <= by, `${a} is not within ${by} of ${b}`);
const at = (text, lat, lng) => { const p = G.parseCoords(text); assert.ok(p, "could not read " + text); near(p.lat, lat, 1e-4); near(p.lng, lng, 1e-4); };

test("reads the common ways to write coordinates", () => {
  at("38.8893, -77.0502", 38.8893, -77.0502);
  at("38.8893 -77.0502", 38.8893, -77.0502);
  at("38.8893 N, 77.0502 W", 38.8893, -77.0502);
  at("N 38.8893 W 77.0502", 38.8893, -77.0502);
  at("77.0502W 38.8893N", 38.8893, -77.0502);
  at("38°53'21.5\"N 77°03'00.7\"W", 38.88931, -77.05019);
  at("33°51′24″S, 151°12′55″E", -33.85667, 151.21528);
  at("lat: 0, long: 0", 0, 0);
});
test("rejects bad coordinates", () => {
  ["", "hello", "38.9", "91, 0", "0, 181", "38°61'0\"N 77°0'0\"W", "1,2,3", "10 N 20 N", "38.8, abc"].forEach((t) => assert.equal(G.parseCoords(t), null, t));
});
test("measures distance", () => {
  near(G.distanceKm({ lat: 0, lng: 0 }, { lat: 0, lng: 1 }), 111.195, 0.01); // one degree at the equator
  near(G.distanceKm({ lat: 51.5074, lng: -0.1278 }, { lat: 48.8566, lng: 2.3522 }), 343.6, 1); // London to Paris
  near(G.distanceKm({ lat: 0, lng: 179.5 }, { lat: 0, lng: -179.5 }), 111.195, 0.01); // across the date line
  near(G.totalKm([{ lat: 0, lng: 0 }, { lat: 0, lng: 1 }, { lat: 0, lng: 0 }]), 222.39, 0.02);
  assert.equal(G.totalKm([]), 0);
  near(G.miles(1.609344), 1, 1e-4);
});
test("orders stops by time without changing the original", () => {
  const s = [{ when: "2026-02-01T10:00" }, { when: "" }, { when: "2026-01-01T10:00" }];
  assert.deepEqual(G.inOrder(s).map((x) => x.when), ["2026-01-01T10:00", "2026-02-01T10:00", ""]);
  assert.equal(s[1].when, "");
});
test("CSV survives a round trip", () => {
  const stops = [{ name: 'Joe\'s "Best", Diner', type: "Food", lat: 27.95, lng: -82.45, when: "2026-01-02T09:30", note: "line one\nline two" }, { name: "=SUM(1)", type: "", lat: -1, lng: 2, when: "", note: "" }];
  const text = G.toCsv(stops);
  assert.ok(text.includes("'=SUM(1)"));
  assert.deepEqual(G.fromCsv(text), { stops, skipped: 0 });
});
test("CSV import skips bad rows and needs coordinates", () => {
  const r = G.fromCsv("Lat,Lon,Name\n1,2,A\n,3,B\n99,0,C\n");
  assert.equal(r.stops.length, 1); assert.equal(r.skipped, 2);
  assert.throws(() => G.fromCsv("name\nA"), /latitude/);
});
test("GPX escapes text", () => {
  const g = G.toGpx("A & B", [{ name: "<x>", type: "", lat: 1, lng: 2, when: "", note: "" }]);
  assert.ok(g.includes("A &#38; B") && g.includes("&#60;x&#62;") && g.includes('<wpt lat="1" lon="2">'));
});
