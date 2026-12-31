// Hier kannst du alles anpassen.
// link:  Adresse des Produkts im Shop
// exakt: true  = genau dieses Produkt  -> Knopf "Bei ... bestellen"
//        false = nur eine Shop-Suche   -> Knopf "Ähnliche Modelle ansehen"
// x, y:  Position des Punkts im Bild in Prozent (von links, von oben)
// zoom:  Bildausschnitt in der Liste (größer = näher dran)
const GERAETE = [
  { id: "bank", name: "Hantelbank", text: "Für Brust, Rücken, Bauch und Beine. Steht mitten im Raum, mit Blick in den Spiegel.",
    link: "https://www.amazon.de/dp/B08YWHN79N/?psc=1", shop: "Amazon", exakt: true, x: 48.5, y: 63.5, zoom: 2.6 },
  { id: "hanteln", name: "Kurzhanteln", text: "Ein verstellbares Hantel-Set, das mit dir mitwächst. Sein Platz ist unter dem Fenster.",
    link: "https://www.otto.de/p/hantel-set-hantel-kurzhantel-set-dumbbell-verstellbar-20-25-30-40kg-S056S0O4/?variationId=S056S0O42LQV", shop: "OTTO", exakt: true, x: 64.5, y: 61.5, zoom: 5 },
  { id: "langhantel", name: "Langhantel mit Wandhalter", text: "Hängt griffbereit an der Wand und nimmt am Boden keinen Platz weg.",
    link: "https://www.otto.de/suche/langhantel%20wandhalterung/", shop: "OTTO", exakt: false, x: 43, y: 53.3, zoom: 6 },
  { id: "matte", name: "Trainingsmatte", text: "Schont den Boden und deine Knie.",
    link: "https://www.otto.de/suche/bodenschutzmatte%20fitness/", shop: "OTTO", exakt: false, x: 61.5, y: 83.5, zoom: 2.4 },
  { id: "spiegel", name: "Großer Spiegel", text: "Damit du deine Haltung siehst und der Raum größer wirkt.",
    link: "https://www.otto.de/suche/ganzk%C3%B6rperspiegel%20holzrahmen/", shop: "OTTO", exakt: false, x: 30.8, y: 50, zoom: 3.2 },
  { id: "neon", name: "Neonschild", text: "„Du schaffst das!“ Für die letzten drei Wiederholungen.",
    link: "https://www.otto.de/suche/led%20neon%20schild/", shop: "OTTO", exakt: false, x: 44.2, y: 44, zoom: 7 },
  { id: "licht", name: "Lichtleiste", text: "Warmes Licht rund um die Decke für Training am Abend.",
    link: "https://www.otto.de/suche/led%20strip%20warmwei%C3%9F/", shop: "OTTO", exakt: false, x: 25, y: 34.6, zoom: 3 },
  { id: "regal", name: "Wandregal", text: "Platz für Handtücher, Musik und ein bisschen Grün.",
    link: "https://www.otto.de/suche/wandregal%20holz/", shop: "OTTO", exakt: false, x: 13, y: 50.3, zoom: 5 },
  { id: "pflanze", name: "Pflanze", text: "Macht aus einem Sportraum einen schönen Raum.",
    link: "https://www.otto.de/suche/k%C3%BCnstliche%20sansevieria%20topf/", shop: "OTTO", exakt: false, x: 20.6, y: 63, zoom: 4.6 }
];
