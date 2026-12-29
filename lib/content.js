// EDIT TEXT HERE: company details and product information used across the whole site.
export const site = {
  name: "THEDGE MONITORING",
  legal: "GE THEDGE NIG LTD",
  tagline: "Know Your Level. Any Tank. Anywhere.",
  email: "thedgemonitoring@gmail.com", // switch to info@ once the domain mailbox exists
  phones: ["08037763045", "08068755592"],
  whatsapp: "2348037763045", // number used by every WhatsApp button
  address: "Suite 9, Peemos Complex, 13 Jere Street, Garki 2, Abuja.",
  url: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "https://thedgemonitoring.com"),
};
export const wa = (text = "Hello THEDGE MONITORING, I would like to make an enquiry.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const categories = [
  { id: "vehicle", name: "Vehicle & Tanker Monitoring", short: "Trucks, buses, tankers and machines" },
  { id: "stationary", name: "Stationary Tank Monitoring", short: "Diesel, fuel and water tanks on site" },
  { id: "industrial", name: "Industrial, LPG & Special", short: "Gas, chemicals, silos and fire trucks" },
];

// render: true marks a 3D concept image; remove it when you add a real photo.
// uses: diesel, water, lpg, chemical, vehicle (drives the product finder)
export const products = [
  { slug: "vf2", n: 1, cat: "vehicle", name: "VF2 Vehicle Fuel Monitoring", images: ["r-vf2"], render: true, uses: ["vehicle","diesel"],
    summary: "Monitors up to 3 tanks in one vehicle and shows fueling, theft or drain and consumption on a map.",
    features: ["Up to 3 tanks per vehicle","Works with GPS, panic button and ignition","Stores 120,000 records"],
    best: "Trucks, buses, trailers, construction machines and mining vehicles." },
  { slug: "dafs3", n: 2, cat: "vehicle", name: "DAFS3 Fuel Sensor Adapter", images: ["r-dafs3"], render: true, uses: ["vehicle","diesel"],
    summary: "Add fuel monitoring without drilling the tank, using the vehicle's existing factory sensor.",
    features: ["No tank drilling","Uses the factory fuel sensor"] },
  { slug: "um15", n: 3, cat: "vehicle", name: "UM15 Mobile Tanker Sensor (Bluetooth)", images: ["r-um15"], render: true, uses: ["vehicle","diesel"],
    summary: "Sticks to the outside bottom of a tanker by magnet and measures level and temperature from outside.",
    features: ["No drilling","Level and temperature","Battery 2+ years","Range up to 3m","IP66"] },
  { slug: "tnk-gf", n: 4, cat: "vehicle", name: "TNK-GF Ultrasonic Fuel Tank Sensor", uses: ["vehicle","diesel"],
    images: ["p4a","p4b"],
    summary: "Magnetic sensor for the bottom of the tank. Anti-theft and works even when the vehicle is off.",
    features: ["Android and iOS app","Maximum depth 1.5m","Accuracy 1mm","IP67"] },
  { slug: "tnk-gt", n: 5, cat: "vehicle", name: "TNK-GT Mobile Tanker Sensor (LCD)", images: ["r-tnk-gt"], render: true, uses: ["vehicle","diesel"],
    summary: "For tanker trucks. Shows the level in Kg and % on an LCD screen.",
    features: ["No drilling","Maximum depth 3m","Accuracy 1mm","IP67"], best: "Tanker trucks." },
  { slug: "fsm2", n: 6, cat: "stationary", name: "FSM2 Fuel Storage Tank Monitoring", images: ["r-fsm2"], render: true, uses: ["diesel"],
    summary: "Monitors diesel and fuel tanks 24/7 with alerts for fueling and theft.",
    features: ["Fueling and theft alerts","Graphs, history and reports","View from PC or phone"],
    best: "Generator tanks, over-ground and under-ground tanks, depots, factories and telecom sites." },
  { slug: "dlle-dlls", n: 7, cat: "stationary", name: "DLLE / DLLS Fuel Level Sensors", images: ["r-dlle-dlls"], render: true, uses: ["diesel","vehicle"],
    summary: "High-accuracy sensors fitted inside the tank.", features: ["High accuracy","Connects to VF2 or FSM2"] },
  { slug: "jbb01", n: 8, cat: "stationary", name: "JBB01 Safety Barrier", images: ["r-jbb01"], render: true, uses: ["diesel"],
    summary: "Safety device between the sensor and main unit in fuel environments.", features: ["Two-channel","Made for fuel environments"] },
  { slug: "jjy-yld4-bs", n: 9, cat: "stationary", name: "JJY-YLD4-BS Solar 4G Radar Level Meter", uses: ["water"],
    images: ["p9a","p9b"], captions: ["Version A: Standard (separate solar panel)","Version B: Integrated Solar (design render)"],
    summary: "All-in-one radar, 4G, battery and solar. No mains power needed.",
    features: ["Range 0.05m to 40m","Battery up to 180 days","Version A: separate solar panel","Version B: built-in panel, easier to install"],
    best: "Water tanks, underground fire tanks, deep wells, fish ponds and drainage." },
  { slug: "rtu-modules", n: 10, cat: "stationary", name: "RTU Modules (TNK-RTUGH / GF / GC)", images: ["r-rtu-modules"], render: true, uses: ["diesel","lpg","vehicle"],
    summary: "Makes sensors send their data to the internet.",
    features: ["RTUGH: stationary tanks","RTUGF: mobile tankers and vehicles","RTUGC: gas cylinders"] },
  { slug: "80ghz-radar", n: 11, cat: "industrial", name: "Industrial 80GHz Radar", uses: ["chemical","diesel"], images: ["p11"],
    summary: "Non-contact radar for silos and chemical tanks: dust, powder, solids and chemicals.",
    features: ["Accuracy ±0.2%","Ranges from 0-3m up to 0-120m","Aluminium alloy and stainless steel"],
    best: "Grain silos, chemical storage and diesel tanks." },
  { slug: "tnk-gh", n: 12, cat: "industrial", name: "TNK-GH Non-Invasive Ultrasonic Level Sensor", images: ["r-tnk-gh"], render: true, uses: ["lpg","chemical","diesel"],
    summary: "Measures from outside the tank: LPG, diesel, gasoline, chemicals and ammonia.",
    features: ["Range 6m / 15m / 30m","Accuracy ±0.5%","Explosion-proof","IP67"] },
  { slug: "tnk-sw", n: 13, cat: "industrial", name: "TNK-SW Non-Invasive Level Switch", images: ["r-tnk-sw"], render: true, uses: ["chemical"],
    summary: "High or low level alarm, safe for toxic, acid and alkali liquids.",
    features: ["Output: Relay, RS485, HART, Bluetooth","Tank wall up to 60mm","IP67"] },
  { slug: "portable-indicator", n: 14, cat: "industrial", name: "Portable Level Indicator", images: ["r-portable-indicator"], render: true, uses: ["lpg","diesel","chemical"],
    summary: "Handheld device to check any tank quickly, with no contact.",
    features: ["Battery-powered","Range up to 5m","USB charging","12+ hours of use"] },
  { slug: "tnk-gci02", n: 15, cat: "industrial", name: "TNK-GCi02 Gas Cylinder Level Sensor", images: ["r-tnk-gci02"], render: true, uses: ["lpg"],
    summary: "Magnetic sensor under an LPG cylinder that shows the remaining gas in the app via Bluetooth.",
    features: ["For 5kg, 10kg, 15kg and 50kg cylinders","Battery 1-2 years","Bluetooth app"] },
  { slug: "fire-truck-control", n: 16, cat: "industrial", name: "Fire Truck Intelligent Control System", images: ["r-fire-truck-control"], render: true, uses: ["vehicle","water"],
    summary: "Controls pump, tank and inlet/outlet from one 10-inch touch screen, replacing the manual pump panel.",
    features: ["Real-time view of pump and engine","10-inch touch screen","DC 24V","IP55"], best: "Fire trucks." },
  { slug: "ubm1", cat: "industrial", name: "UBM1 Power Backup", images: ["r-ubm1"], render: true, uses: [], extra: true,
    summary: "Accessory that keeps the system working during a power failure.",
    features: ["Works with battery, solar, wind and AC/DC"] },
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
  ["What can you monitor?","Water, diesel, fuel, LPG and chemical tanks, gas cylinders, silos and tanker trucks."],
  ["Do you have to drill my tank?","Not always. Several sensors attach by magnet or measure from outside the tank. We advise after a survey."],
  ["How do I see my tank level?","Depending on the system, on your phone or a PC."],
  ["Can it work where there is no mains power?","Yes. There are solar and battery-powered options."],
  ["Will I know if fuel is stolen?","Our monitoring systems can alert you to theft or unusual drain, leakage, low level and refill. Alert features depend on the product."],
  ["How much does it cost?","It depends on your tank, vehicle and the sensor required. Request a free quote."],
];
