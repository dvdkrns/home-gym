// Hier kannst du alles anpassen.
// link:  Adresse des Produkts im Shop
// x, y:  Position des Punkts im Bild in Prozent (von links, von oben)
// bildX, bildY: Mitte des Listenbilds, falls sie nicht beim Punkt liegt
// zoom:  Bildausschnitt in der Liste (größer = näher dran)
const GERAETE = [
  { id: "bank", name: "Hantelbank", text: "Verstellbar, für Brust, Rücken, Bauch und Beine.",
    link: "https://www.amazon.de/dp/B08YWHN79N/?psc=1", shop: "Amazon", x: 41, y: 59.3, zoom: 3.2 },
  { id: "hanteln", name: "Kurzhanteln", text: "Mit Scheiben zum Wechseln. Das Gewicht wächst mit dir mit.",
    link: "https://www.otto.de/p/hantel-set-hantel-kurzhantel-set-dumbbell-verstellbar-20-25-30-40kg-S056S0O4/", shop: "OTTO", x: 46, y: 73, bildX: 36.7, bildY: 69.6, zoom: 5.5 },
  { id: "boden", name: "Puzzleboden", text: "Zwölf Teile zum Zusammenstecken. Neben der Bank bleibt Platz für Liegestütze, Planks und Dehnen.",
    link: "https://www.otto.de/p/jeobest-bodenschutzmatte-puzzlematte-yogamatte-eva-sportmatte-fitnessmatte-schwarz-12-st-6-12-18-24-st-60x60cm-quadratisch-rutschfest-reissfest-S06D30RL/?variationId=S06D30RLDDLC", shop: "OTTO", x: 56, y: 80, zoom: 3 }
];
