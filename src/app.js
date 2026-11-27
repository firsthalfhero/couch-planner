{
  const ROOM = [
    [1170, 0],
    [3054, 0],
    [4240, 1162],
    [4240, 4677],
    [990, 4677],
    [0, 3687],
    [0, 1167],
  ];
  const WALLS = [
    "1955 window wall",
    "1660 · 134.4° to east wall",
    "3365 (check)",
    "2125 · door 865 · 257",
    "1400 fireplace",
    "2520 TV wall",
    "1650",
  ];
  const TOL = 3,
    VBW = 6350,
    KEY = "george-tvroom-planner-v1";
  const LIB = {
    angle: {
      g: "King Zaza",
      name: "Zaza angle chaise S",
      short: "Angle chaise",
      poly: [
        [-750, 0],
        [0, 0],
        [0, 875],
        [-650, 1525],
        [-1462, 712],
      ],
      back: [
        [0, 1],
        [0, 4],
      ],
      face: [0.7071, 0.7071],
      seats: 2,
    },
    two: { g: "King Zaza", name: "Zaza 2 Str Std", short: "2 Str Std", w: 1740, d: 870, seats: 2 },
    z2d: { g: "King Zaza", name: "Zaza 2 Str Deep", short: "2 Str Deep", w: 1740, d: 1040, seats: 2 },
    z25: { g: "King Zaza", name: "Zaza 2.5 Str Std", short: "2.5 Str Std", w: 2080, d: 870, seats: 2.5 },
    z25d: { g: "King Zaza", name: "Zaza 2.5 Str Deep", short: "2.5 Str Deep", w: 2080, d: 1040, seats: 2.5 },
    deep: {
      g: "King Zaza",
      name: "Zaza 2.5 Str Deep, Flex arms",
      short: "2.5 Deep Flex",
      w: 2700,
      d: 1040,
      seats: 2.5,
    },
    z3: { g: "King Zaza", name: "Zaza 3 Str Std", short: "3 Str Std", w: 2510, d: 870, seats: 3 },
    z3d: { g: "King Zaza", name: "Zaza 3 Str Deep", short: "3 Str Deep", w: 2510, d: 1040, seats: 3 },
    zsq: {
      g: "King Zaza",
      name: "Zaza square corner",
      short: "Corner",
      w: 870,
      d: 870,
      back: [
        [0, 1],
        [1, 2],
      ],
      face: [-0.7071, 0.7071],
      seats: 1,
    },
    zarm: { g: "King Zaza", name: "Zaza armchair", short: "Armchair", w: 970, d: 870, seats: 1 },
    zott: { g: "King Zaza", name: "Zaza ottoman", short: "Ottoman", w: 770, d: 770, seats: 0 },
    arm: { name: "Armchair", short: "Armchair", w: 850, d: 850, seats: 1 },
    rec: { name: "Wall-hugger recliner", short: "Recliner", w: 900, d: 950, seats: 1 },
    ott: { name: "Ottoman", short: "Ottoman", w: 1000, d: 1000, seats: 0 },
    cof: { name: "Coffee table", short: "Coffee table", w: 1200, d: 600, seats: 0 },
    side: { name: "Side table", short: "Side table", w: 500, d: 500, seats: 0 },
    ks: {
      g: "King Haven",
      name: "Haven keystone chaise",
      short: "Keystone",
      poly: [
        [0, 0],
        [810, 0],
        [1070, 20],
        [1590, 630],
        [1570, 900],
        [870, 1580],
        [0, 1070],
      ],
      back: [
        [0, 1],
        [2, 3],
      ],
      face: [-0.76, 0.65],
      seats: 2,
    },
    hs: { g: "King Haven", name: "Haven seat (armless)", short: "Haven seat", w: 900, d: 1050, seats: 1 },
    ha: { g: "King Haven", name: "Haven seat + one arm", short: "Seat + arm", w: 1050, d: 1050, seats: 1 },
    h2: { g: "King Haven", name: "Haven 2 seater", short: "Haven 2 str", w: 2100, d: 1050, seats: 2 },
    h3: { g: "King Haven", name: "Haven 3 seater", short: "Haven 3 str", w: 3000, d: 1050, seats: 3 },
    hc: { g: "King Haven", name: "Haven chaise", short: "Haven chaise", w: 1050, d: 1950, seats: 1 },
    ho: { g: "King Haven", name: "Haven ottoman 900", short: "Ottoman", w: 900, d: 900, seats: 0 },
    rw: {
      g: "RJ Living Stretch",
      name: "Stretch angled corner module",
      short: "Stretch wedge",
      poly: [
        [0, 154],
        [181, 74],
        [579, 0],
        [976, 74],
        [1151, 154],
        [801, 1020],
        [350, 1020],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
      ],
      seats: 1,
    },
    ra: {
      g: "RJ Living Stretch",
      name: "Stretch armless module",
      short: "Armless",
      w: 930,
      d: 930,
      seats: 1,
    },
    rc: {
      g: "RJ Living Stretch",
      name: "Stretch corner module",
      short: "Corner",
      w: 930,
      d: 930,
      back: [
        [0, 1],
        [1, 2],
      ],
      face: [-0.7071, 0.7071],
      seats: 1,
    },
    r3: {
      g: "RJ Living Stretch",
      name: "Stretch 3 seater",
      short: "Stretch 3 str",
      w: 1860,
      d: 930,
      seats: 3,
    },
    kc: {
      g: "Koskela Quadrant Soft",
      name: "Quadrant curved large single 45°",
      short: "Curve 45°",
      poly: [
        [0, 129],
        [319, 33],
        [651, 0],
        [982, 33],
        [1301, 129],
        [957, 961],
        [344, 961],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
      ],
      seats: 1,
    },
    ks: { g: "Koskela Quadrant Soft", name: "Quadrant single", short: "Single", w: 750, d: 900, seats: 1 },
    kd: { g: "Koskela Quadrant Soft", name: "Quadrant double", short: "Double", w: 1500, d: 900, seats: 2 },
    kk: {
      g: "Koskela Quadrant Soft",
      name: "Quadrant corner",
      short: "Corner",
      w: 900,
      d: 900,
      back: [
        [0, 1],
        [1, 2],
      ],
      face: [-0.7071, 0.7071],
      seats: 1,
    },
    qc: {
      g: "King Quantum",
      name: "Quantum curve corner (90°)",
      short: "Curve 90°",
      poly: [
        [0, 0],
        [170, 11],
        [336, 44],
        [497, 99],
        [650, 174],
        [791, 269],
        [919, 381],
        [1031, 509],
        [1126, 650],
        [1201, 803],
        [1256, 964],
        [1289, 1130],
        [1300, 1300],
        [250, 1300],
        [241, 1235],
        [217, 1175],
        [177, 1123],
        [125, 1083],
        [65, 1059],
        [0, 1050],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 10],
        [10, 11],
        [11, 12],
      ],
      face: [-0.7071, 0.7071],
      seats: 1,
    },
    qs: { g: "King Quantum", name: "Quantum chair (armless)", short: "Chair", w: 950, d: 1050, seats: 1 },
    qa: { g: "King Quantum", name: "Quantum arm", short: "Arm", w: 220, d: 1050, seats: 0 },
    dr: {
      g: "La-Z-Boy Dallas",
      name: "Dallas power recliner",
      short: "Recliner",
      w: 875,
      d: 1040,
      seats: 1,
      rx: 660,
      legs: [[-250, 250]],
    },
    d25: {
      g: "La-Z-Boy Dallas",
      name: "Dallas twin power 2.5 seater",
      short: "Dallas 2.5",
      w: 1435,
      d: 1040,
      seats: 2,
      rx: 660,
      legs: [
        [-595, -95],
        [95, 595],
      ],
    },
    d25c: {
      g: "La-Z-Boy Dallas",
      name: "Dallas twin power 2.5 seater with console",
      short: "Dallas 2.5 + console",
      w: 1740,
      d: 1040,
      seats: 2,
      rx: 660,
      legs: [
        [-745, -245],
        [245, 745],
      ],
    },
    d3: {
      g: "La-Z-Boy Dallas",
      name: "Dallas twin power 3 seater",
      short: "Dallas 3",
      w: 1995,
      d: 1040,
      seats: 3,
      rx: 660,
      legs: [
        [-850, -350],
        [350, 850],
      ],
    },
    n45: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus 45 degree corner",
      short: "45° corner",
      poly: [
        [0, 0],
        [129, 5],
        [257, 20],
        [384, 45],
        [508, 80],
        [629, 125],
        [746, 179],
        [859, 242],
        [966, 314],
        [1067, 394],
        [1162, 481],
        [443, 1200],
        [0, 1016],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 10],
      ],
      face: [-0.3827, 0.9239],
      seats: 1,
    },
    ncc: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus curved corner (90°)",
      short: "Curve 90°",
      poly: [
        [0, 0],
        [165, 11],
        [327, 43],
        [484, 96],
        [632, 169],
        [770, 261],
        [894, 371],
        [1004, 495],
        [1096, 632],
        [1169, 781],
        [1222, 938],
        [1254, 1100],
        [1265, 1265],
        [247, 1265],
        [0, 1018],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 10],
        [10, 11],
        [11, 12],
      ],
      face: [-0.7071, 0.7071],
      seats: 1,
    },
    ncw: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus curved corner wide (90°)",
      short: "Curve wide",
      poly: [
        [0, 0],
        [185, 10],
        [368, 41],
        [547, 93],
        [718, 164],
        [881, 254],
        [1032, 361],
        [1170, 485],
        [1294, 623],
        [1401, 774],
        [1491, 937],
        [1562, 1108],
        [1614, 1287],
        [1645, 1470],
        [1655, 1655],
        [601, 1655],
        [581, 1499],
        [521, 1354],
        [425, 1230],
        [301, 1134],
        [156, 1074],
        [0, 1054],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 10],
        [10, 11],
        [11, 12],
        [12, 13],
        [13, 14],
      ],
      face: [-0.7071, 0.7071],
      seats: 1,
    },
    n7r: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus chair 700R (recliner)",
      short: "700R",
      w: 705,
      d: 1040,
      seats: 1,
      rx: 460,
      legs: [[-250, 250]],
    },
    n8r: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus chair 800R (recliner)",
      short: "800R",
      w: 800,
      d: 1040,
      seats: 1,
      rx: 460,
      legs: [[-280, 280]],
    },
    n9r: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus chair 900R (recliner)",
      short: "900R",
      w: 900,
      d: 1040,
      seats: 1,
      rx: 460,
      legs: [[-320, 320]],
    },
    n7f: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus chair 700F (fixed)",
      short: "700F",
      w: 705,
      d: 1040,
      seats: 1,
    },
    n8f: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus chair 800F (fixed)",
      short: "800F",
      w: 800,
      d: 1040,
      seats: 1,
    },
    n9f: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus chair 900F (fixed)",
      short: "900F",
      w: 900,
      d: 1040,
      seats: 1,
    },
    n8ch: {
      g: "King Nimbus V",
      hide: true,
      name: "Nimbus chaise 800F",
      short: "Chaise",
      w: 800,
      d: 1585,
      seats: 1,
    },
    c45: {
      g: "King Cloud / Nimbus",
      name: "45 degree corner",
      short: "45° corner",
      poly: [
        [0, 0],
        [129, 5],
        [257, 20],
        [384, 45],
        [508, 80],
        [629, 125],
        [746, 179],
        [859, 242],
        [966, 314],
        [1067, 394],
        [1162, 481],
        [443, 1200],
        [0, 1016],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 10],
      ],
      face: [-0.3827, 0.9239],
      seats: 1,
      corner: 1,
    },
    ccc: {
      g: "King Cloud / Nimbus",
      name: "Curved corner (90°)",
      short: "Curve 90°",
      poly: [
        [0, 0],
        [165, 11],
        [327, 43],
        [484, 96],
        [632, 169],
        [770, 261],
        [894, 371],
        [1004, 495],
        [1096, 632],
        [1169, 781],
        [1222, 938],
        [1254, 1100],
        [1265, 1265],
        [247, 1265],
        [0, 1018],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 10],
        [10, 11],
        [11, 12],
      ],
      face: [-0.7071, 0.7071],
      seats: 1,
      corner: 1,
      fixside: 1,
    },
    ccw: {
      g: "King Cloud / Nimbus",
      name: "Curved corner wide (90°)",
      short: "Curve wide",
      poly: [
        [0, 0],
        [185, 10],
        [368, 41],
        [547, 93],
        [718, 164],
        [881, 254],
        [1032, 361],
        [1170, 485],
        [1294, 623],
        [1401, 774],
        [1491, 937],
        [1562, 1108],
        [1614, 1287],
        [1645, 1470],
        [1655, 1655],
        [601, 1655],
        [581, 1499],
        [521, 1354],
        [425, 1230],
        [301, 1134],
        [156, 1074],
        [0, 1054],
      ],
      back: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 10],
        [10, 11],
        [11, 12],
        [12, 13],
        [13, 14],
      ],
      face: [-0.7071, 0.7071],
      seats: 1,
      corner: 1,
    },
    c7r: {
      g: "King Cloud / Nimbus",
      name: "Chair 700R (recliner)",
      short: "700R",
      w: 705,
      d: 1040,
      seats: 1,
      rx: 460,
      legs: [[-247, 247]],
    },
    c7f: { g: "King Cloud / Nimbus", name: "Chair 700F (fixed)", short: "700F", w: 705, d: 1040, seats: 1 },
    c7ch: { g: "King Cloud / Nimbus", name: "Chaise 700F", short: "Chaise 700", w: 705, d: 1585, seats: 1 },
    c8r: {
      g: "King Cloud / Nimbus",
      name: "Chair 800R (recliner)",
      short: "800R",
      w: 800,
      d: 1040,
      seats: 1,
      rx: 460,
      legs: [[-280, 280]],
    },
    c8f: { g: "King Cloud / Nimbus", name: "Chair 800F (fixed)", short: "800F", w: 800, d: 1040, seats: 1 },
    c8ch: { g: "King Cloud / Nimbus", name: "Chaise 800F", short: "Chaise 800", w: 800, d: 1585, seats: 1 },
    c9r: {
      g: "King Cloud / Nimbus",
      name: "Chair 900R (recliner)",
      short: "900R",
      w: 900,
      d: 1040,
      seats: 1,
      rx: 460,
      legs: [[-315, 315]],
    },
    c9f: { g: "King Cloud / Nimbus", name: "Chair 900F (fixed)", short: "900F", w: 900, d: 1040, seats: 1 },
    c9ch: { g: "King Cloud / Nimbus", name: "Chaise 900F", short: "Chaise 900", w: 900, d: 1585, seats: 1 },
    cac: {
      g: "King Cloud / Nimbus",
      name: "Cloud arm compact (190)",
      short: "Cloud arm",
      w: 190,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    caw: {
      g: "King Cloud / Nimbus",
      name: "Cloud arm wide (270)",
      short: "Cloud arm wide",
      w: 270,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    cmc: {
      g: "King Cloud / Nimbus",
      name: "Media console compact (160)",
      short: "Console",
      w: 160,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    cmcs: {
      g: "King Cloud / Nimbus",
      name: "Media console compact SMART (160)",
      short: "Console SMART",
      w: 160,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    cmw: {
      g: "King Cloud / Nimbus",
      name: "Media console wide (240)",
      short: "Console",
      w: 240,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    cmws: {
      g: "King Cloud / Nimbus",
      name: "Media console wide SMART (240)",
      short: "Console SMART",
      w: 240,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    cmx: {
      g: "King Cloud / Nimbus",
      name: "Media console storage XW SMART (330)",
      short: "Console XW",
      w: 330,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    cmxc: {
      g: "King Cloud / Nimbus",
      name: "Media console storage XW SMART Charge (330)",
      short: "Console XW",
      w: 330,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    cwc: {
      g: "King Cloud / Nimbus",
      name: "Media wedge S compact SMART (338/160)",
      short: "Wedge",
      dims: "338/160 × 996",
      poly: [
        [0, 0],
        [338, 0],
        [249, 996],
        [89, 996],
      ],
      back: [[0, 1]],
      face: [0, 1],
      seats: 0,
      nc: 1,
    },
    cww: {
      g: "King Cloud / Nimbus",
      name: "Media wedge S wide SMART (418/240)",
      short: "Wedge",
      dims: "418/240 × 996",
      poly: [
        [0, 0],
        [418, 0],
        [329, 996],
        [89, 996],
      ],
      back: [[0, 1]],
      face: [0, 1],
      seats: 0,
      nc: 1,
    },
    cwwc: {
      g: "King Cloud / Nimbus",
      name: "Media wedge S wide SMART Charge (418/240)",
      short: "Wedge",
      dims: "418/240 × 996",
      poly: [
        [0, 0],
        [418, 0],
        [329, 996],
        [89, 996],
      ],
      back: [[0, 1]],
      face: [0, 1],
      seats: 0,
      nc: 1,
    },
    nac: {
      g: "King Cloud / Nimbus",
      name: "Nimbus arm compact (200)",
      short: "Nimbus arm",
      w: 200,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    naw: {
      g: "King Cloud / Nimbus",
      name: "Nimbus arm wide (280)",
      short: "Nimbus arm wide",
      w: 280,
      d: 1000,
      seats: 0,
      nc: 1,
    },
    tv: { name: 'TV 85"', short: 'TV 85"', w: 1900, d: 80, seats: 0, tv: true },
    box: { name: "Custom piece", short: "Custom", w: 1000, d: 900, seats: 0 },
  };
  for (const k in LIB) {
    const t = LIB[k];
    if (t.poly) {
      const xs = t.poly.map((p) => p[0]),
        ys = t.poly.map((p) => p[1]);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2,
        cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      t.c = t.poly.map(([x, y]) => [x - cx, y - cy]);
    }
  }
  const S2 = Math.SQRT1_2,
    HINGE = [3115, 4677],
    DR = 865;
  const DOOR = [
    HINGE,
    ...Array.from({ length: 10 }, (_, i) => {
      const t = (i * Math.PI) / 18;
      return [HINGE[0] + DR * Math.cos(t), HINGE[1] - DR * Math.sin(t)];
    }),
  ];
  const MID = [495, 4182],
    U = [S2, S2],
    N = [S2, -S2];
  const MANTEL = [
    [MID[0] - 770 * U[0], MID[1] - 770 * U[1]],
    [MID[0] + 770 * U[0], MID[1] + 770 * U[1]],
    [MID[0] + 770 * U[0] + 250 * N[0], MID[1] + 770 * U[1] + 250 * N[1]],
    [MID[0] - 770 * U[0] + 250 * N[0], MID[1] - 770 * U[1] + 250 * N[1]],
  ];
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const $ = (id) => document.getElementById(id);
  const svg = $("svg");
  function sd(p, a, b) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1];
    return (dx * (p[1] - a[1]) - dy * (p[0] - a[0])) / Math.hypot(dx, dy);
  }
  function wallDist(p) {
    let m = 1e9;
    ROOM.forEach((a, i) => {
      m = Math.min(m, sd(p, a, ROOM[(i + 1) % ROOM.length]));
    });
    return m;
  }
  function inRoom(v) {
    return v.every((p) => wallDist(p) >= -TOL);
  }
  function mkp(type, x, y, rot, flip, extra) {
    const t = LIB[type];
    return Object.assign(
      { id: 0, type, name: t.name, x, y, rot: rot || 0, flip: !!flip, w: t.w || 0, d: t.d || 0 },
      extra || {},
    );
  }
  function verts(p) {
    const t = LIB[p.type];
    let v = t.c
      ? t.c.map((a) => a.slice())
      : [
          [-p.w / 2, -p.d / 2],
          [p.w / 2, -p.d / 2],
          [p.w / 2, p.d / 2],
          [-p.w / 2, p.d / 2],
        ];
    if (p.flip) v = v.map(([x, y]) => [-x, y]);
    const r = (p.rot * Math.PI) / 180,
      c = Math.cos(r),
      s = Math.sin(r);
    return v.map(([x, y]) => [x * c - y * s + p.x, x * s + y * c + p.y]);
  }
  function facing(p) {
    const t = LIB[p.type];
    let f = t.face || [0, 1];
    if (p.flip) f = [-f[0], f[1]];
    const r = (p.rot * Math.PI) / 180;
    return [f[0] * Math.cos(r) - f[1] * Math.sin(r), f[0] * Math.sin(r) + f[1] * Math.cos(r)];
  }
  function grow(v, d) {
    const c = [v.reduce((a, p) => a + p[0], 0) / v.length, v.reduce((a, p) => a + p[1], 0) / v.length];
    return v.map(([x, y]) => {
      const L = Math.hypot(x - c[0], y - c[1]) || 1;
      return [x + ((x - c[0]) / L) * d, y + ((y - c[1]) / L) * d];
    });
  }
  function sep(a, b) {
    for (const P of [a, b]) {
      for (let i = 0; i < P.length; i++) {
        const p = P[i],
          q = P[(i + 1) % P.length];
        const nx = q[1] - p[1],
          ny = p[0] - q[0],
          L = Math.hypot(nx, ny);
        if (!L) continue;
        let a1 = 1e9,
          a2 = -1e9,
          b1 = 1e9,
          b2 = -1e9;
        for (const v of a) {
          const d = (v[0] * nx + v[1] * ny) / L;
          a1 = Math.min(a1, d);
          a2 = Math.max(a2, d);
        }
        for (const v of b) {
          const d = (v[0] * nx + v[1] * ny) / L;
          b1 = Math.min(b1, d);
          b2 = Math.max(b2, d);
        }
        if (a2 <= b1 + TOL || b2 <= a1 + TOL) return true;
      }
    }
    return false;
  }
  function segD(p, a, b) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      L = dx * dx + dy * dy;
    let t = L ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  }
  function pdist(a, b) {
    if (!sep(a, b)) return 0;
    let m = 1e9;
    for (const [P, Q] of [
      [a, b],
      [b, a],
    ])
      for (const v of P)
        for (let i = 0; i < Q.length; i++) m = Math.min(m, segD(v, Q[i], Q[(i + 1) % Q.length]));
    return m;
  }
  function cen(v) {
    return [v.reduce((s, p) => s + p[0], 0) / v.length, v.reduce((s, p) => s + p[1], 0) / v.length];
  }
  function preset(list) {
    let n = 1;
    return { pieces: list.map((a) => Object.assign(mkp(...a), { id: n++ })), next: n };
  }
  const KING = () =>
    preset([
      ["angle", 959, 1002.5, 0, false],
      ["two", 2490, 677.5, 0, false, { w: 1600, d: 875 }],
      ["deep", 3700, 2530, 90],
      ["tv", 60, 2427, 270],
    ]);
  const CORNER = () =>
    preset([
      ["angle", 3271, 1022.5, 0, true],
      ["two", 1740, 697.5, 0, false, { w: 1600, d: 875 }],
      ["two", 3782.5, 2440, 90, false, { w: 1600, d: 875 }],
      ["tv", 60, 2427, 270],
    ]);
  const HAVEN = () =>
    preset([
      ["ks", 2935, 940, 0, false],
      ["ha", 1615, 675, 0],
      ["h2", 3695, 2650, 90],
      ["tv", 60, 2427, 270],
    ]);
  const STRETCH = () =>
    preset([
      ["rw", 3668.9, 1402.0, 67.21],
      ["r3", 3755.0, 2739.7, 90],
      ["rc", 3106.1, 730.1, 44.41],
      ["tv", 60, 2427, 270],
    ]);
  const KOSK = () =>
    preset([
      ["kc", 3643.9, 1412.5, 67.21],
      ["kd", 3770.0, 2634.0, 90],
      ["ks", 3127.5, 730.0, 44.41],
      ["tv", 60, 2427, 270],
    ]);
  const QUANT = () =>
    preset([
      ["qc", 3360, 880, 0],
      ["qs", 2235, 755, 0],
      ["qa", 1650, 755, 0],
      ["qs", 3485, 2005, 90],
      ["qs", 3485, 2955, 90],
      ["qa", 3485, 3540, 90],
      ["tv", 60, 2427, 270],
    ]);
  const NIMB = () =>
    preset([
      ["c45", 3725.4, 1533.8, 45],
      ["c8r", 3700, 2260.8, 90],
      ["c8r", 3700, 3060.8, 90],
      ["nac", 3720, 3560.8, 90],
      ["c7f", 3121.8, 817.3, 45],
      ["nac", 2816.0, 483.2, 45],
      ["tv", 60, 2427, 270],
    ]);
  const CL45 = () =>
    preset([
      ["c45", 3725.4, 1533.8, 45],
      ["c8r", 3700, 2260.8, 90],
      ["c8r", 3700, 3060.8, 90],
      ["cac", 3720, 3555.8, 90],
      ["c7f", 3121.8, 817.3, 45],
      ["cac", 2819.5, 486.7, 45],
      ["tv", 60, 2427, 270],
    ]);
  const CLK7 = () =>
    preset([
      ["ccw", 3295.5, 944.5, 0],
      ["c7f", 2115.5, 637, 0],
      ["cac", 1668, 617, 0],
      ["c7f", 3603, 2124.5, 90],
      ["c7f", 3603, 2829.5, 90],
      ["cac", 3623, 3277, 90],
      ["tv", 60, 2427, 270],
    ]);
  const CLK8 = () =>
    preset([
      ["ccw", 3295.5, 944.5, 0],
      ["c8f", 2068.0, 637, 0],
      ["cac", 1573, 617, 0],
      ["c8f", 3603, 2172.0, 90],
      ["c8f", 3603, 2972.0, 90],
      ["cac", 3623, 3467, 90],
      ["tv", 60, 2427, 270],
    ]);
  const CLKD = () =>
    preset([
      ["ccw", 3392.5, 847.5, 0],
      ["c7f", 2212.5, 540, 0],
      ["cac", 1765, 520, 0],
      ["c7f", 3700, 2027.5, 90],
      ["c7f", 3700, 2732.5, 90],
      ["cac", 3720, 3180, 90],
      ["tv", 60, 2427, 270],
    ]);
  const NIML = () =>
    preset([
      ["ccw", 3295.5, 944.5, 0],
      ["c7r", 2115.5, 637, 0],
      ["c7r", 1410.5, 637, 0],
      ["c8r", 3603, 2172, 90],
      ["c8r", 3603, 2972, 90],
      ["nac", 3623, 3472, 90],
      ["tv", 60, 2427, 270],
    ]);
  const EMPTY = () => preset([["tv", 60, 2427, 270]]);
  // Option A: King's original Zaza layout, with the fixed-arm 2.5-seater so it clears the door swing.
  const OPTA = () =>
    preset([
      ["angle", 959, 1002.5, 0, false],
      ["two", 2490, 677.5, 0, false, { w: 1600, d: 875 }],
      ["z25d", 3700, 2530, 90],
      ["tv", 60, 2427, 270],
    ]);
  // Option B: King's Nimbus layout with one 800 recliner and an arm under the window (4 seats).
  const OPTB = () =>
    preset([
      ["ccw", 3295.5, 944.5, 0],
      ["c8r", 2068, 637, 0],
      ["nac", 1568, 617, 0],
      ["c8r", 3603, 2172, 90],
      ["c8r", 3603, 2972, 90],
      ["nac", 3623, 3472, 90],
      ["tv", 60, 2427, 270],
    ]);
  let S = KING(),
    sel = null,
    drag = null,
    hist = [];
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.pieces) && s.pieces.every((p) => LIB[p.type])) S = s;
  } catch (e) {}
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  }
  function change(fn) {
    hist.push(JSON.stringify(S));
    if (hist.length > 80) hist.shift();
    fn();
    save();
    render();
  }
  const get = (id) => S.pieces.find((p) => p.id === id);
  function xform(p, v) {
    if (p.flip) v = v.map(([x, y]) => [-x, y]);
    const r = (p.rot * Math.PI) / 180,
      c = Math.cos(r),
      s = Math.sin(r);
    return v.map(([x, y]) => [x * c - y * s + p.x, x * s + y * c + p.y]);
  }
  function legVerts(p) {
    const t = LIB[p.type];
    if (!t.rx) return [];
    return t.legs.map(([a, b]) =>
      xform(p, [
        [a, p.d / 2],
        [b, p.d / 2],
        [b, p.d / 2 + t.rx],
        [a, p.d / 2 + t.rx],
      ]),
    );
  }
  let RB = new Set();
  function check() {
    const W = S.pieces.map(verts),
      bad = new Set(),
      msgs = [];
    RB = new Set();
    S.pieces.forEach((p, i) => {
      const tv = LIB[p.type].tv;
      if (!inRoom(W[i])) {
        bad.add(p.id);
        msgs.push(p.name + " goes through a wall");
      }
      if (!tv && !sep(W[i], DOOR)) {
        bad.add(p.id);
        msgs.push(p.name + " is in the door swing");
      }
      if (!tv && !sep(W[i], MANTEL)) {
        bad.add(p.id);
        msgs.push(p.name + " hits the mantel");
      }
      for (let j = i + 1; j < S.pieces.length; j++)
        if (!sep(W[i], W[j])) {
          bad.add(p.id);
          bad.add(S.pieces[j].id);
          msgs.push(p.name + " overlaps " + S.pieces[j].name);
        }
    });
    S.pieces.forEach((p, i) => {
      const t = LIB[p.type];
      if (!t.corner) return;
      const g = grow(W[i], 40),
        att = [];
      S.pieces.forEach((q, j) => {
        if (j === i || LIB[q.type].tv) return;
        if (!sep(g, W[j])) att.push(q);
      });
      att
        .filter((q) => LIB[q.type].nc)
        .forEach((q) => {
          bad.add(p.id);
          bad.add(q.id);
          msgs.push(
            q.name +
              " is attached to the " +
              p.name +
              ". King rule: corners cannot be attached to an arm or media console",
          );
        });
      if (t.fixside) {
        const mods = att.filter((q) => {
          const u = LIB[q.type];
          return /Cloud|Nimbus/.test(u.g || "") && u.seats >= 1 && !u.corner;
        });
        if (mods.length && !mods.some((q) => !LIB[q.type].rx)) {
          bad.add(p.id);
          mods.forEach((q) => bad.add(q.id));
          msgs.push(
            p.name +
              " has recliners on both sides. King rule: it must have a fixed chair on at least one side to avoid footrest collision",
          );
        }
      }
    });
    S.pieces.forEach((p, i) => {
      const L = legVerts(p);
      if (!L.length) return;
      let hit = null;
      for (const g of L) {
        if (!inRoom(g)) hit = "a wall";
        else if (!sep(g, DOOR)) hit = "the door swing";
        else if (!sep(g, MANTEL)) hit = "the mantel";
        else
          S.pieces.forEach((q, j) => {
            if (j !== i && !LIB[q.type].tv && !sep(g, W[j])) hit = q.name;
          });
        if (hit) break;
      }
      if (hit) {
        RB.add(p.id);
        msgs.push(
          p.name +
            ": footrest hits " +
            hit +
            " when reclined (needs about " +
            LIB[p.type].rx +
            " mm clear in front)",
        );
      }
    });
    return { W, bad, msgs };
  }
  function along(i, len) {
    const a = ROOM[i],
      b = ROOM[(i + 1) % ROOM.length],
      L = Math.hypot(b[0] - a[0], b[1] - a[1]),
      u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L],
      m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    return [
      [m[0] - (u[0] * len) / 2, m[1] - (u[1] * len) / 2],
      [m[0] + (u[0] * len) / 2, m[1] + (u[1] * len) / 2],
    ];
  }
  const pts = (v) => v.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  function planSVG(fs, W, bad, showSel) {
    let h = `<defs><clipPath id="rc"><polygon points="${pts(ROOM)}"/></clipPath></defs><g clip-path="url(#rc)">`;
    for (let x = 500; x < 4240; x += 500)
      h += `<line x1="${x}" y1="0" x2="${x}" y2="4677" stroke="var(--line)" stroke-width="8"/>`;
    for (let y = 500; y < 4677; y += 500)
      h += `<line x1="0" y1="${y}" x2="4240" y2="${y}" stroke="var(--line)" stroke-width="8"/>`;
    h += `<polygon points="${pts(MANTEL)}" fill="var(--fire)" stroke="var(--mute)" stroke-width="10"/></g>`;
    h += `<polygon points="${pts(ROOM)}" fill="none" stroke="var(--wall)" stroke-width="60" stroke-linejoin="miter"/>`;
    for (const [i, len] of [
      [0, 1404],
      [6, 854],
      [1, 854],
    ]) {
      const [a, b] = along(i, len);
      h += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--win)" stroke-width="90"/>`;
    }
    h += `<line x1="3122" y1="4677" x2="3973" y2="4677" stroke="var(--bg)" stroke-width="80"/><line x1="${HINGE[0]}" y1="${HINGE[1]}" x2="${HINGE[0]}" y2="${HINGE[1] - DR}" stroke="var(--wall)" stroke-width="22"/><path d="M ${HINGE[0] + DR} ${HINGE[1]} A ${DR} ${DR} 0 0 0 ${HINGE[0]} ${HINGE[1] - DR}" fill="none" stroke="var(--mute)" stroke-width="12" stroke-dasharray="50 40"/>`;
    ROOM.forEach((a, i) => {
      const b = ROOM[(i + 1) % ROOM.length],
        dx = b[0] - a[0],
        dy = b[1] - a[1],
        L = Math.hypot(dx, dy),
        tw = WALLS[i].length * fs * 0.5,
        o = fs * 1.1 + (Math.abs(dy / L) * tw) / 2 + Math.abs(dx / L) * fs * 0.35;
      const x = (a[0] + b[0]) / 2 + (dy / L) * o,
        y = (a[1] + b[1]) / 2 - (dx / L) * o;
      h += `<text class="lab" x="${x}" y="${y}" font-size="${fs * 0.9}" text-anchor="middle" dominant-baseline="central">${WALLS[i]}</text>`;
    });
    S.pieces.forEach((p) => {
      for (const g of legVerts(p))
        h += `<polygon class="rx${RB.has(p.id) ? " rxbad" : ""}" points="${pts(g)}"/>`;
    });
    S.pieces.forEach((p, i) => {
      const t = LIB[p.type],
        v = W[i],
        c = cen(v);
      const cls =
        "pc" + (t.tv ? " tv" : "") + (bad.has(p.id) ? " bad" : "") + (showSel && p.id === sel ? " sel" : "");
      h += `<g data-id="${p.id}" class="${cls}"><polygon points="${pts(v)}"/>`;
      if (!t.tv)
        for (const [a, b] of t.back || [[0, 1]]) {
          const A = v[a],
            B = v[b],
            m1 = [A[0] + (B[0] - A[0]) * 0.06, A[1] + (B[1] - A[1]) * 0.06],
            m2 = [B[0] - (B[0] - A[0]) * 0.06, B[1] - (B[1] - A[1]) * 0.06];
          const f = facing(p);
          h += `<line class="bk" x1="${m1[0] + f[0] * 40}" y1="${m1[1] + f[1] * 40}" x2="${m2[0] + f[0] * 40}" y2="${m2[1] + f[1] * 40}"/>`;
        }
      let lx = c[0],
        ly = c[1];
      if (t.tv) {
        const f = facing(p);
        lx += f[0] * fs * 2.4;
        ly += f[1] * fs * 2.4;
      }
      const dim = t.c ? t.dims || "approx shape" : `${p.w} × ${p.d}`;
      h += `<text x="${lx}" y="${ly - fs * 0.45}" font-size="${fs}" font-weight="600" text-anchor="middle" dominant-baseline="central">${esc(p.name === t.name ? t.short : p.name)}</text><text class="d" x="${lx}" y="${ly + fs * 0.65}" font-size="${fs * 0.85}" text-anchor="middle" dominant-baseline="central">${dim}</text></g>`;
    });
    return h;
  }
  function render() {
    const k = (svg.clientWidth || 600) / VBW,
      fs = Math.max(95, Math.min(230, 13 / k));
    const { W, bad, msgs } = check();
    const h = planSVG(fs, W, bad, true);
    svg.innerHTML = h;
    $("issues").innerHTML = msgs.length
      ? msgs.map((m) => `<li>${esc(m)}</li>`).join("")
      : '<p class="ok" style="margin:0">Everything fits: no walls, door swing, mantel or overlaps hit.</p>';
    const tvp = S.pieces.find((p) => LIB[p.type].tv),
      tvc = tvp ? cen(verts(tvp)) : null;
    let tot = 0;
    $("seats").innerHTML =
      S.pieces
        .filter((p) => LIB[p.type].seats)
        .map((p) => {
          const s = LIB[p.type].seats;
          tot += s;
          let d = "—",
            a = "—";
          if (tvc) {
            const c = cen(verts(p)),
              v = [tvc[0] - c[0], tvc[1] - c[1]],
              L = Math.hypot(...v),
              f = facing(p);
            d = (L / 1000).toFixed(1) + " m";
            const ang = Math.round(
              (Math.acos(Math.max(-1, Math.min(1, (v[0] * f[0] + v[1] * f[1]) / L))) * 180) / Math.PI,
            );
            a = (ang < 25 ? "facing" : ang < 55 ? "angled" : "side-on") + " " + ang + "°";
          }
          return `<tr><td>${esc(p.name)}</td><td class="n">${s}</td><td class="n">${d}</td><td class="n">${a}</td><td class="n"><button class="rm" data-rm="${p.id}" aria-label="Remove ${esc(p.name)}">✕</button></td></tr>`;
        })
        .join("") || '<tr><td colspan="5" class="ok">No seats yet.</td></tr>';
    $("tot").textContent = tot % 1 ? `${Math.floor(tot)}–${Math.ceil(tot)} seats` : `${tot} seats`;
    const p = get(sel);
    $("selbox").hidden = !p;
    $("nosel").hidden = !!p;
    $("dock").classList.toggle("none", !p);
    document.body.classList.toggle("has-sel", !!p);
    if (p) $("dtype").textContent = LIB[p.type].name;
    if (p) {
      const t = LIB[p.type],
        i = S.pieces.indexOf(p),
        v = W[i];
      if (document.activeElement !== $("nm")) $("nm").value = p.name;
      if (document.activeElement !== $("pr")) $("pr").value = +(((p.rot % 360) + 360) % 360).toFixed(1);
      $("pw").value = t.c ? "" : p.w;
      $("pd").value = t.c ? "" : p.d;
      $("pw").disabled = $("pd").disabled = !!t.c;
      let wd = Math.min(...v.map(wallDist)),
        np = null,
        nd = 1e9;
      S.pieces.forEach((q, j) => {
        if (q.id === p.id) return;
        const dd = pdist(v, W[j]);
        if (dd < nd) {
          nd = dd;
          np = q;
        }
      });
      const rows = [
        ["Nearest wall", Math.max(0, Math.round(wd)) + " mm"],
        ["Nearest piece", np ? esc(np.name) + ": " + Math.round(nd) + " mm" : "none"],
        ["Rotation", +(((p.rot % 360) + 360) % 360).toFixed(1) + "°" + (p.flip ? ", flipped" : "")],
      ];
      $("read").innerHTML = rows.map((r) => `<span>${r[0]} <b>${r[1]}</b></span>`).join("");
    }
    $("undo").disabled = !hist.length;
  }
  {
    let g0 = "";
    $("lib").innerHTML = Object.entries(LIB)
      .filter(([k, t]) => !t.hide)
      .map(([k, t]) => {
        const g = t.g || "Generic",
          hd =
            g !== g0
              ? `<p style="grid-column:1/-1;margin:6px 0 0;font-size:13px;color:var(--mute)">${g}</p>`
              : "";
        g0 = g;
        return (
          hd +
          `<button data-add="${k}">${esc(t.name)}<small>${t.c ? t.dims || "angled, approx" : t.w + " × " + t.d}</small></button>`
        );
      })
      .join("");
  }
  $("lib").addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    change(() => {
      const p = mkp(b.dataset.add, 2120, 2600, 0);
      p.id = S.next++;
      S.pieces.push(p);
      sel = p.id;
    });
  });
  function toSvg(e) {
    const m = svg.getScreenCTM().inverse(),
      q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return [q.x, q.y];
  }
  svg.addEventListener("pointerdown", (e) => {
    const g = e.target.closest("[data-id]");
    if (!g) {
      sel = null;
      render();
      return;
    }
    sel = +g.dataset.id;
    const p = get(sel),
      q = toSvg(e);
    drag = { p, dx: q[0] - p.x, dy: q[1] - p.y, snap: JSON.stringify(S), moved: false };
    try {
      svg.setPointerCapture(e.pointerId);
    } catch (_) {}
    e.preventDefault();
    render();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const q = toSvg(e);
    drag.p.x = Math.round((q[0] - drag.dx) / 10) * 10;
    drag.p.y = Math.round((q[1] - drag.dy) / 10) * 10;
    drag.moved = true;
    render();
  });
  const end = () => {
    if (drag && drag.moved) {
      hist.push(drag.snap);
      save();
    }
    drag = null;
    render();
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  document.querySelectorAll("[data-rot]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = get(sel);
      if (p)
        change(() => {
          p.rot = (((p.rot + +b.dataset.rot) % 360) + 360) % 360;
        });
    }),
  );
  function setRot() {
    const p = get(sel),
      v = parseFloat($("pr").value);
    if (p && isFinite(v))
      change(() => {
        p.rot = ((v % 360) + 360) % 360;
      });
    else render();
  }
  $("setr").addEventListener("click", setRot);
  $("pr").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setRot();
    }
  });
  $("pr").addEventListener("change", setRot);
  $("seats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rm]");
    if (!b) return;
    const id = +b.dataset.rm;
    change(() => {
      S.pieces = S.pieces.filter((p) => p.id !== id);
      if (sel === id) sel = null;
    });
    msg("Removed. Undo brings it back.");
  });
  const SKEY = "george-tvroom-saved-v1";
  function getSaved() {
    try {
      return JSON.parse(localStorage.getItem(SKEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function putSaved(o) {
    try {
      localStorage.setItem(SKEY, JSON.stringify(o));
      return true;
    } catch (e) {
      return false;
    }
  }
  function renderSaved() {
    const o = getSaved(),
      names = Object.keys(o).sort((a, b) => (o[b].at || 0) - (o[a].at || 0));
    $("saved").innerHTML = names.length
      ? names
          .map(
            (n) =>
              `<div style="display:flex;gap:6px;align-items:center"><span style="flex:1;font-size:14px;overflow-wrap:anywhere">${esc(n)}</span><button data-ld="${esc(n)}" style="flex:none">Load</button><button class="rm" data-dl="${esc(n)}" aria-label="Delete saved layout ${esc(n)}" style="flex:none">✕</button></div>`,
          )
          .join("")
      : '<p class="ok" style="margin:0;font-size:13px">No saved layouts yet. Saved layouts stay in this browser only; use Copy layout to keep one anywhere else.</p>';
  }
  $("svbtn").addEventListener("click", () => {
    const n = $("svname").value.trim();
    if (!n) {
      msg("Give the layout a name first.");
      $("svname").focus();
      return;
    }
    const o = getSaved();
    const was = n in o;
    o[n] = { at: Date.now(), state: JSON.parse(JSON.stringify(S)) };
    if (putSaved(o)) {
      msg((was ? 'Updated "' : 'Saved "') + n + '".');
      $("svname").value = "";
      renderSaved();
    } else msg("This browser won't let the page save. Use Copy layout instead.");
  });
  $("svname").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      $("svbtn").click();
    }
  });
  $("saved").addEventListener("click", (e) => {
    const l = e.target.closest("[data-ld]"),
      d = e.target.closest("[data-dl]");
    const o = getSaved();
    if (l && o[l.dataset.ld]) {
      const st = o[l.dataset.ld].state;
      if (st && Array.isArray(st.pieces) && st.pieces.every((p) => LIB[p.type])) {
        change(() => {
          S = JSON.parse(JSON.stringify(st));
          sel = null;
        });
        msg('Loaded "' + l.dataset.ld + '".');
      }
    } else if (d) {
      const n = d.dataset.dl;
      if (d.dataset.sure) {
        delete o[n];
        putSaved(o);
        renderSaved();
        msg('Deleted "' + n + '".');
      } else {
        d.dataset.sure = "1";
        d.textContent = "Delete?";
        setTimeout(() => {
          if (d.isConnected) {
            delete d.dataset.sure;
            d.textContent = "✕";
          }
        }, 3000);
      }
    }
  });
  renderSaved();
  const LIGHT = {
    bg: "#ffffff",
    ink: "#16181c",
    mute: "#596170",
    line: "#e3e6ea",
    wall: "#16181c",
    sofa: "#ecdfc8",
    sofaedge: "#8a6c41",
    acc: "#1d4ed8",
    bad: "#c62f25",
    badfill: "#fbd3ce",
    win: "#3f86cc",
    fire: "#e8e2d9",
  };
  function exportSVG() {
    const { W, bad, msgs } = check(),
      fs = 115;
    let inner = planSVG(fs, W, bad, false).replace(/var\(--([a-z]+)\)/g, (m, n) => LIGHT[n] || "#000");
    const items = S.pieces.map((p) => {
      const t = LIB[p.type];
      return (
        p.name +
        "  —  " +
        (t.c
          ? t.dims
            ? "wedge " + t.dims + " mm"
            : "angled piece (approx outline)"
          : p.w + " × " + p.d + " mm") +
        (t.seats ? "  ·  " + t.seats + " seat" + (t.seats === 1 ? "" : "s") : "")
      );
    });
    const tot = S.pieces.reduce((a, p) => a + (LIB[p.type].seats || 0), 0),
      y0 = 5250,
      lh = 165;
    let foot = `<text x="-950" y="${y0}" font-size="135" font-weight="700">Pieces (${tot % 1 ? Math.floor(tot) + "–" + Math.ceil(tot) : tot} seats)</text>`;
    items.forEach((t, i) => {
      foot += `<text x="-950" y="${y0 + lh * (i + 1)}" font-size="115">${esc(t)}</text>`;
    });
    const iss = msgs.length ? msgs : ["Everything fits: no walls, door swing, mantel or overlaps hit."];
    const y1 = y0 + lh * (items.length + 1.6);
    foot += `<text x="-950" y="${y1}" font-size="135" font-weight="700">Fit check</text>`;
    iss.forEach((t, i) => {
      foot += `<text x="-950" y="${y1 + lh * (i + 1)}" font-size="115" style="fill:${msgs.length ? LIGHT.bad : LIGHT.mute}">${esc(t)}</text>`;
    });
    const H = y1 + lh * (iss.length + 1) + 300 - -900;
    const d = new Date().toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
    const css = `.pc polygon{fill:${LIGHT.sofa};stroke:${LIGHT.sofaedge};stroke-width:14}.pc.tv polygon{fill:${LIGHT.ink};stroke:${LIGHT.ink}}.pc.bad polygon{fill:${LIGHT.badfill};stroke:${LIGHT.bad}}.pc .bk{stroke:${LIGHT.sofaedge};stroke-width:70;stroke-linecap:round}.pc.bad .bk{stroke:${LIGHT.bad}}.rx{fill:none;stroke:${LIGHT.sofaedge};stroke-width:12;stroke-dasharray:45 35}.rx.rxbad{stroke:${LIGHT.bad};fill:${LIGHT.badfill}}text{font-family:Inter,Helvetica,Arial,sans-serif;fill:${LIGHT.ink};paint-order:stroke;stroke:#fff;stroke-width:18px}.lab,text.d{fill:${LIGHT.mute}}`;
    return {
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1050 -900 6350 ${H}" width="2400" height="${Math.round((2400 * H) / 6350)}"><style>${css}</style><rect x="-1050" y="-900" width="6350" height="${H}" fill="#fff"/><text x="-950" y="-640" font-size="210" font-weight="700">TV room layout</text><text x="-950" y="-460" font-size="120" style="fill:${LIGHT.mute}">Drawn to scale · mm · ${esc(d)} · sofa backs shown as thick lines</text>${inner}${foot}</svg>`,
      w: 2400,
      h: Math.round((2400 * H) / 6350),
    };
  }
  let dl = null;
  (async () => {
    try {
      dl = await window.claude?.use?.("downloads");
    } catch (e) {
      dl = null;
    }
    if (dl) $("png").hidden = false;
  })();
  $("png").addEventListener("click", async () => {
    if (!dl) return;
    const b = $("png");
    b.disabled = true;
    b.textContent = "Making image…";
    try {
      const { svg: sv, w, h } = exportSVG();
      const url = URL.createObjectURL(new Blob([sv], { type: "image/svg+xml" }));
      const img = new Image();
      await new Promise((ok, no) => {
        img.onload = ok;
        img.onerror = no;
        img.src = url;
      });
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d");
      x.fillStyle = "#fff";
      x.fillRect(0, 0, w, h);
      x.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      const blob = await new Promise((r) => c.toBlob(r, "image/png"));
      const n =
        ($("svname").value.trim() || "tv-room-layout")
          .replace(/[^\w\- ]+/g, "")
          .trim()
          .replace(/\s+/g, "-") || "tv-room-layout";
      await dl.save({ filename: n + ".png", data: blob });
      msg("Image saved.");
    } catch (e) {
      const code = e && e.code;
      msg(
        code === "declined"
          ? "Save cancelled."
          : code === "host_unavailable"
            ? "This app can’t save files. Open the planner in a browser or on a computer."
            : "Couldn’t make the image here.",
      );
      if (code === "unavailable" || code === "host_unavailable") b.hidden = true;
    } finally {
      b.disabled = false;
      b.textContent = "Save as image (PNG)";
    }
  });
  document.querySelectorAll("[data-mv]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = get(sel);
      if (!p) return;
      const [dx, dy] = b.dataset.mv.split(",").map(Number);
      change(() => {
        p.x += dx;
        p.y += dy;
      });
    }),
  );
  $("desel").addEventListener("click", () => {
    sel = null;
    render();
  });
  $("flip").addEventListener("click", () => {
    const p = get(sel);
    if (p)
      change(() => {
        p.flip = !p.flip;
      });
  });
  $("dup").addEventListener("click", () => {
    const p = get(sel);
    if (p)
      change(() => {
        const q = Object.assign({}, p, { id: S.next++, x: p.x + 200, y: p.y + 200 });
        S.pieces.push(q);
        sel = q.id;
      });
  });
  $("del").addEventListener("click", () => {
    if (get(sel))
      change(() => {
        S.pieces = S.pieces.filter((p) => p.id !== sel);
        sel = null;
      });
  });
  $("nm").addEventListener("change", (e) => {
    const p = get(sel);
    if (p)
      change(() => {
        p.name = e.target.value.trim() || LIB[p.type].name;
      });
  });
  for (const f of ["pw", "pd"])
    $(f).addEventListener("change", (e) => {
      const p = get(sel),
        v = Math.round(+e.target.value);
      if (p && v >= 100 && v <= 6000)
        change(() => {
          p[f === "pw" ? "w" : "d"] = v;
        });
      else render();
    });
  $("pk").addEventListener("click", () =>
    change(() => {
      S = KING();
      sel = null;
    }),
  );
  $("pc").addEventListener("click", () =>
    change(() => {
      S = CORNER();
      sel = null;
    }),
  );
  $("ph").addEventListener("click", () =>
    change(() => {
      S = HAVEN();
      sel = null;
    }),
  );
  $("prs").addEventListener("click", () =>
    change(() => {
      S = STRETCH();
      sel = null;
    }),
  );
  $("pks").addEventListener("click", () =>
    change(() => {
      S = KOSK();
      sel = null;
    }),
  );
  $("pqc").addEventListener("click", () =>
    change(() => {
      S = QUANT();
      sel = null;
    }),
  );
  $("pnb").addEventListener("click", () =>
    change(() => {
      S = NIMB();
      sel = null;
    }),
  );
  $("pc45").addEventListener("click", () =>
    change(() => {
      S = CL45();
      sel = null;
    }),
  );
  $("pck7").addEventListener("click", () =>
    change(() => {
      S = CLK7();
      sel = null;
    }),
  );
  $("pck8").addEventListener("click", () =>
    change(() => {
      S = CLK8();
      sel = null;
    }),
  );
  $("pnl").addEventListener("click", () =>
    change(() => {
      S = NIML();
      sel = null;
    }),
  );
  $("popa").addEventListener("click", () =>
    change(() => {
      S = OPTA();
      sel = null;
    }),
  );
  $("popb").addEventListener("click", () =>
    change(() => {
      S = OPTB();
      sel = null;
    }),
  );
  $("clr").addEventListener("click", () =>
    change(() => {
      S = EMPTY();
      sel = null;
    }),
  );
  function undo() {
    if (!hist.length) return;
    S = JSON.parse(hist.pop());
    if (!get(sel)) sel = null;
    save();
    render();
  }
  $("undo").addEventListener("click", undo);
  const msg = (t) => {
    $("msg").textContent = t;
    setTimeout(() => {
      $("msg").textContent = "";
    }, 2500);
  };
  $("copy").addEventListener("click", () => {
    const j = JSON.stringify(S);
    navigator.clipboard
      .writeText(j)
      .then(() => msg("Layout copied. Paste it to Claude to talk it through."))
      .catch(() => {
        $("paste").value = j;
        $("paste").closest("details").open = true;
        msg("Copy it from the box below.");
      });
  });
  $("load").addEventListener("click", () => {
    try {
      const s = JSON.parse($("paste").value);
      if (
        !s ||
        !Array.isArray(s.pieces) ||
        !s.pieces.every((p) => LIB[p.type] && isFinite(p.x) && isFinite(p.y))
      )
        throw 0;
      change(() => {
        S = s;
        S.next = Math.max(0, ...s.pieces.map((p) => p.id)) + 1;
        sel = null;
      });
      msg("Layout loaded.");
    } catch (e) {
      msg("That isn't a layout from this planner.");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if ((e.metaKey || e.ctrlKey) && e.key === "z") {
      e.preventDefault();
      undo();
      return;
    }
    const p = get(sel);
    if (!p) return;
    const st = e.shiftKey ? 100 : 10,
      mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
    if (mv) {
      e.preventDefault();
      change(() => {
        p.x += mv[0];
        p.y += mv[1];
      });
    } else if (e.key === "[" || e.key === "]") {
      change(() => {
        p.rot = (((p.rot + (e.key === "]" ? 1 : -1)) % 360) + 360) % 360;
      });
    } else if (e.key === "r" || e.key === "R") {
      change(() => {
        p.rot = (((p.rot + (e.shiftKey ? -15 : 15)) % 360) + 360) % 360;
      });
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      change(() => {
        S.pieces = S.pieces.filter((q) => q.id !== sel);
        sel = null;
      });
    }
  });
  const ro = new ResizeObserver(() => render());
  ro.observe(svg);
  render();
  // Test hook: the Node tests set globalThis.__PLANNER_TEST__ = true before loading this file.
  if (globalThis.__PLANNER_TEST__ === true) {
    globalThis.__PLANNER_TEST__ = {
      LIB,
      ROOM,
      preset,
      check,
      verts,
      exportSVG,
      presets: {
        KING,
        CORNER,
        HAVEN,
        STRETCH,
        KOSK,
        QUANT,
        NIMB,
        CL45,
        CLK7,
        CLK8,
        CLKD,
        NIML,
        OPTA,
        OPTB,
        EMPTY,
      },
      load(state) {
        S = state;
        sel = null;
        return check();
      },
      get state() {
        return S;
      },
    };
  }
}
