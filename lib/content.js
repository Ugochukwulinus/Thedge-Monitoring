// EDIT TEXT HERE: company details and product information used across the whole site.
export const site = {
  name: "THEDGE MONITORING",
  legal: "GE THEDGE NIG LTD",
  tagline: "Know Your Level. Any Tank. Anywhere.",
  email: "info@thedgemonitoring.com",
  phones: ["08037763045", "08068755592"],
  whatsapp: "2348037763045", // number used by every WhatsApp button
  address: "Suite 9, Peemos Complex, 13 Jere Street, Garki 2, Abuja.",
  url: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "https://thedgemonitoring.com"),
};
export const wa = (text = "Hello THEDGE MONITORING, I would like to make an enquiry.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// Three focused solutions. The order here is the order on the site.
export const categories = [
  { id: "stationary", name: "Stationary Tanks", solution: "JJY Radar + THEDGE App", short: "Diesel, water, chemical and underground tanks on site.", image: "jjy-ylb4s-47", color: "#1d4ed8" },
  { id: "mobile", name: "Mobile Tankers", solution: "VF2 + UM15 Bundle", short: "Petrol tankers, delivery trucks, haulage and site vehicles.", image: "vf2-um15", color: "#e8930c" },
  { id: "gas", name: "LPG, Gas & Special", solution: "Non-Invasive Sensors", short: "LPG tanks, cooking gas cylinders and dangerous liquids.", image: "tnk-gh", color: "#0f9d8a" },
];

// render: true marks a 3D concept image; remove it when you add a real photo.
// ask: what the customer is saying when this is the right product.
export const products = [
  { slug: "jjy-ylb4s-47", cat: "stationary", flagship: true, name: "JJY-YLB4S-47 Solar 4G Radar Level Meter",
    images: ["p9a","p9b"], captions: ["Version with separate solar panel","Version with built-in panel (design render)"],
    ask: "I want to monitor my tank from my phone.",
    summary: "All-in-one radar, 4G, battery and solar. No mains power needed.",
    does: "Sends your tank level to your phone and laptop 24/7, with theft and fueling alerts, graphs and history.",
    features: ["Radar + 4G + battery + solar","Range 0.05m to 40m","Theft and fueling alerts","Graphs and history"],
    best: "Diesel tanks, water tanks, chemical tanks, underground tanks, deep wells and fire tanks.",
    not: "It is not for moving trucks." },
  { slug: "jjy-yld1258d", cat: "stationary", name: "JJY-YLD1258D-1.5 Metal Radar for Fuel", images: ["r-jjy-metal"], render: true,
    ask: "I need a tough, accurate sensor for diesel or petrol.",
    summary: "A stainless steel radar built for fuel vapour, heat and harsh station conditions.",
    does: "Connects to a display, or to the THEDGE App through a 4G unit.",
    features: ["304 stainless steel + PTFE","IP68","Accuracy ±1mm"],
    best: "Petrol stations, generator diesel tanks and fuel depots." },
  { slug: "jjy-yld138s", cat: "stationary", name: "JJY-YLD138S Wall-Mount Radar for Water", images: ["r-jjy-wall"], render: true,
    ask: "My overhead tank overflows, or my pump runs dry.",
    summary: "Reads through plastic tanks without touching the water.",
    does: "Mounts on the wall or above the tank and measures the level with no contact, so nothing contaminates your water.",
    features: ["No contact with water","Reads through plastic","Range 0.05m to 40m"],
    best: "Homes, estates, schools, hospitals and hotels with plastic water tanks." },
  { slug: "vf2-um15", cat: "mobile", name: "Mobile Tanker Monitoring Bundle (VF2 + UM15)", images: ["r-bundle"], render: true,
    ask: "My driver is stealing fuel. I don't know how much is in my tanker.",
    summary: "Live level on a map, with fueling and drain alerts, wherever your tanker goes.",
    does: "The UM15 sticks by magnet to the outside bottom of the tanker and measures level and temperature, with no drilling. The VF2 adds GPS, 4G, ignition status and a panic button, and sends the data to your phone or laptop.",
    features: ["No drilling","Live level on a map","Fueling and theft alerts","Consumption reports","Range up to 3m","Battery 2+ years"],
    best: "Petrol tankers, diesel delivery trucks, fuel haulage, construction and mining vehicles." },
  { slug: "tnk-gh", cat: "gas", name: "TNK-GH Non-Invasive Ultrasonic Sensor", images: ["r-tnk-gh"], render: true,
    ask: "I can't drill this tank. It holds LPG or something dangerous.",
    summary: "Measures from outside the tank, so you never drill or open it.",
    does: "Reads LPG, ammonia, chemicals, gasoline and diesel through the tank wall. Made for toxic and flammable liquids.",
    features: ["Range 6m / 15m / 30m","Accuracy ±0.5%","Explosion-proof","IP67"],
    best: "LPG, ammonia, chemical, gasoline and diesel tanks." },
  { slug: "tnk-gci02", cat: "gas", name: "TNK-GCi02 Gas Cylinder Level Sensor", images: ["r-tnk-gci02"], render: true,
    ask: "My gas finishes in the middle of cooking.",
    summary: "Know how much gas is left before it runs out.",
    does: "Sticks by magnet under the cylinder and shows the remaining gas in the app over Bluetooth.",
    features: ["5kg, 10kg, 15kg and 50kg cylinders","Battery 1-2 years","Bluetooth app"],
    best: "Homes, restaurants and hotels using LPG cooking gas." },
];

export const steps = [
  ["We survey your tank or vehicle","We look at what you need to monitor and where."],
  ["We install the sensor","The right sensor or tracker is fitted and set up."],
  ["You see the level live","Check your tank level on your phone."],
  ["You get alerts","Low level, theft and refill alerts reach you."],
];
export const reasons = [
  ["Stop fuel theft","Alerts tell you when fuel drops unexpectedly."],
  ["Avoid run-out","See low levels early and refill in time."],
  ["Accurate reports","Graphs and history of fueling and use."],
  ["No-drilling options","Magnetic and outside-mounted sensors."],
  ["Solar-powered options","Monitor places without mains power."],
  ["Local installation & support","Supplied, installed and supported in Nigeria."],
];
// Drafted from the supplied content. CLIENT MUST APPROVE.
export const faqs = [
  ["What can you monitor?","Water, diesel, fuel, LPG, ammonia and chemical tanks, gas cylinders and tanker trucks."],
  ["Do you have to drill my tank?","Not always. Several sensors attach by magnet or measure from outside the tank. We advise after a survey."],
  ["How do I see my tank level?","Depending on the system, on your phone or a PC."],
  ["Can it work where there is no mains power?","Yes. There are solar and battery-powered options."],
  ["Will I know if fuel is stolen?","Our monitoring systems can alert you to theft or unusual drain, leakage, low level and refill. Alert features depend on the product."],
  ["How much does it cost?","It depends on your tank, vehicle and the sensor required. Request a free quote."],
];
