/** How it works: four steps along a road that draws itself as you scroll. */
export const howItWorks = {
  label: "How it works",
  title: { before: "From first class to first ", em: "application,", after: " in 4 steps." },
  cta: { label: "Start step 1 on WhatsApp", message: "Hi! I'd like to start with step 1." },
} as const;

export type Step = {
  /** Words left and right of the icon. */
  left: string;
  right: string;
  /** Lottie animation in public/lottie/<icon>.json. */
  icon: "chat" | "cal" | "hat" | "cert";
  note: string;
  /** Which side the note hangs on. */
  side: "l" | "r";
  /** Point on the road (canvas units, 1440 x 1568), and the same point as % of the stage. */
  x: number;
  y: number;
  leftPct: number;
  topPct: number;
  /** Where the step sits along ROAD, 0..1 (closest point on the road, measured once; checked by an e2e test). */
  at: number;
  /** Phones: the step's point on the phone road (units of ROAD_PHONE_SIZE) and its place along ROAD_PHONE. */
  phone: { x: number; y: number; at: number };
};

export const steps: readonly Step[] = [
  {
    left: "Message",
    right: "us",
    icon: "chat",
    note: "Tell us your background and goal. An advisor suggests the right course and sends the fee.",
    side: "l",
    x: 1132.6,
    y: 301,
    leftPct: 78.653,
    topPct: 19.196,
    at: 0.0698,
    phone: { x: 60, y: 80, at: 0.1798 },
  },
  {
    left: "Confirm",
    right: "batch",
    icon: "cal",
    note: "Pick the dates that suit you, and the advisor confirms your seat.",
    side: "r",
    x: 387.0,
    y: 509.4,
    leftPct: 26.875,
    topPct: 32.487,
    at: 0.3095,
    phone: { x: 330, y: 360, at: 0.4867 },
  },
  {
    left: "Train",
    right: "hands-on",
    icon: "hat",
    note: "30 to 60 hours in a small group with working chefs and hospitality trainers.",
    side: "r",
    x: 894.2,
    y: 967,
    leftPct: 62.097,
    topPct: 61.671,
    at: 0.5071,
    phone: { x: 60, y: 640, at: 0.7238 },
  },
  {
    left: "Get",
    right: "certified",
    icon: "cert",
    note: "Finish the course and get your certificate.",
    side: "r",
    x: 447.6,
    y: 1387,
    leftPct: 31.083,
    topPct: 88.457,
    at: 0.9143,
    phone: { x: 330, y: 920, at: 0.9532 },
  },
];

/** The road (canvas units). Start dot at (1440, 123.7), end dot at (0, 1434). */
export const ROAD =
  "M1440.0 123.7 C1316.9 142.5 1159.8 200.2 1128.3 314.4 C1126.1 322.5 1125.1 330.9 1125.1 339.4 C1125.1 381.1 1150.5 425.4 1187.5 449.9 C1200.7 458.6 1218.4 465.1 1233.3 465.1 C1249.6 465.1 1262.6 457.3 1262.6 436.1 C1262.6 435.7 1262.6 435.4 1262.6 435.1 C1261.5 380.8 1182.1 366.3 1111.7 366.3 C1076.4 366.3 1043.3 370.0 1023.7 374.0 C969.4 385.2 958.4 432.8 933.8 468.5 C906.7 507.9 864.7 542.1 814.4 560.5 C794.3 567.8 776.3 570.7 759.1 570.7 C722.8 570.7 690.3 557.9 650.6 547.1 C596.1 532.4 493.2 502.9 434.0 502.9 C430.2 502.9 426.6 503.0 423.1 503.3 C332.9 510.1 258.6 577.9 258.6 652.0 C258.6 667.2 261.7 682.6 268.4 697.8 C280.9 726.0 300.5 752.7 323.0 776.0 C355.4 809.5 408.8 848.7 464.4 848.7 C468.5 848.7 472.5 848.4 476.6 848.0 C503.5 845.1 525.9 827.4 548.2 816.1 C588.7 795.7 636.3 780.5 683.4 780.5 C708.7 780.5 733.8 784.9 757.5 795.1 C820.5 822.1 825.1 874.0 855.4 921.0 C896.6 985.0 972.4 1028.4 1051.0 1054.5 C1081.8 1064.7 1115.7 1071.4 1148.8 1073.6 C1158.6 1074.2 1168.9 1074.5 1179.4 1074.5 C1197.5 1074.5 1216.1 1073.6 1233.0 1071.6 C1255.5 1069.1 1282.9 1065.3 1309.0 1065.3 C1356.3 1065.3 1399.1 1077.8 1399.1 1132.7 C1399.1 1137.7 1399.2 1142.0 1399.2 1146.0 C1399.2 1156.5 1398.3 1164.7 1392.2 1178.5 C1379.5 1207.3 1353.4 1234.5 1328.5 1256.7 C1322.5 1262.0 1285.2 1293.5 1276.2 1298.6 C1221.9 1329.8 1142.7 1337.7 1064.7 1337.7 C1007.6 1337.7 951.1 1333.5 905.4 1331.0 C862.0 1328.7 818.9 1328.8 775.7 1323.4 C752.9 1320.6 729.8 1318.6 707.5 1313.9 C653.9 1302.4 560.6 1266.4 560.6 1212.2 C560.6 1202.2 563.8 1191.6 571.0 1180.4 C583.8 1160.4 644.9 1118.8 686.6 1118.8 C698.2 1118.8 708.3 1122.0 715.4 1129.8 C718.7 1133.4 719.7 1138.5 719.7 1144.0 C719.7 1152.1 717.5 1160.9 716.6 1166.5 C709.9 1208.5 687.7 1238.5 655.2 1270.0 C538.8 1382.6 337.9 1427.6 168.3 1436.0 C139.4 1437.4 120.2 1438.0 103.3 1438.0 C74.2 1438.0 52.2 1436.2 0.0 1434.0";

/**
 * Phones: the road redrawn for a 390-wide screen. It swings across the screen between the steps,
 * which sit left and right in turn, and loops once after step 1, like the desktop road.
 */
export const ROAD_PHONE_SIZE = { w: 390, h: 1060 } as const;
export const ROAD_PHONE =
  "M392 10 C300 14 120 0 60 80 C40 170 60 228 130 252 C190 272 250 244 236 216 C222 192 184 214 200 252 " +
  "C218 300 312 300 330 360 C346 470 330 520 250 540 C150 565 60 560 60 640 " +
  "C52 740 120 790 200 800 C300 812 342 840 330 920 C334 960 330 990 330 1010";
