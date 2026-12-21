// ─────────────────────────────────────────────────────────────────────────────
//  brand.config.js — VGL Group (Vaibhav Global Limited)
//
//  Everything brand-specific that the site shows (name, colours, logo, fonts,
//  socials, contact details) comes from here. Section copy lives next door in
//  src/data/*.js, and fonts are loaded in src/app/layout.js.
//
//  Sources: https://www.vaibhavglobal.com/ (home, VGL at a Glance, VGL
//  Philosophy, Contact Us) and the supplied logo files (vgl_logo.eps,
//  vgl_logo_delivering_joy.ai).
// ─────────────────────────────────────────────────────────────────────────────

const config = {
  // ── Identity ───────────────────────────────────────────────────────────────
  name: 'VGL Group', // shown in the nav, footer, titles and generated wordmark
  kitName: 'VGL Group Brand Kit',
  siteUrl: 'https://brand-kit-template-git-main-mailsabaresh.vercel.app/', // your site's URL: used for metadata, sitemap and robots.txt
  homepage: 'https://www.vaibhavglobal.com', // your main website
  description:
    'The VGL Group brand kit: logos, colours, typography, imagery and downloads for Vaibhav Global Limited and its brands, Shop LC, TJC, Ideal World and Mindful Souls. Delivering Joy.',
  version: 'v1.0',
  handle: '@vglgroup', // your social handle (X and LinkedIn)
  contactEmail: 'deepti.aeron@vglgroup.com',
  // Lines the homepage typewriter cycles through
  taglines: [
    'delivering joy',
    'your purchase feeds...',
    'value leader in jewellery and lifestyle',
    'teamwork · honesty · commitment · passion',
  ],

  // ── Core colours ───────────────────────────────────────────────────────────
  // `accent` is the site's signature colour (links, focus rings, highlights).
  colors: {
    accent: '#F2992A', // VGL Orange (website accent)
    accentInk: '#000000', // text that sits on the accent
    bg: '#01063F', // page background (deep VGL navy)
    charcoal: '#2B2A7C', // website navy
    paper: '#F5F3EE',
    white: '#FFFFFF',
  },

  // ── Logo ───────────────────────────────────────────────────────────────────
  // The real VGL logo as vector paths, taken from vgl_logo_delivering_joy.ai.
  //   mark       the diamond and two swooshes (square use, avatars, favicon)
  //   horizontal the full lockup with “Delivering Joy”
  //   wordmark   the “Delivering Joy” lettering on its own
  // Each path has a colour role: ink = diamond, accent = orange, grey = grey
  // swoosh, text = lettering. Needs the one-time code changes that read
  // `logo.vector` (see the patch notes). Remove `vector` to fall back to the
  // pixel-art `mark` below.
  logo: {
    mark: [
      '.####.#####.####.',
      '#####.#####.#####',
      '######.###.######',
      '#####...#...#####',
      '.#####.....#####.',
      '..#####...#####..',
      '...#####.#####...',
      '....#########....',
      '.....#######.....',
      '......#####......',
      '.......###.......',
      '........#........',
    ],
    vector: {
        mark: {
          w: 1630,
          h: 985,
          layers: [
            {
              role: 'accent',
              d: 'M405.3 984.7C-24.7 979.2 0.3 749.7 0.3 749.7C15.9 463.2 479.8 287 479.8 287C479.8 287 -47.7 645.6 367.4 804.5C367.4 804.5 808.2 953.4 1457.2 626.6C1457.2 626.6 979.1 992 405.3 984.7'
            },
            {
              role: 'grey',
              d: 'M1156.2 86.2C1156.2 86.2 1294.1 97.1 1373.2 171.2C1486.2 276.9 1401.2 537.8 698.5 817.6C698.5 817.6 967.1 792.6 1237.8 654.4C1369.9 587 1514.5 504.3 1604.9 361.4C1666.4 264.1 1646.3 57.6 1156.2 86.2'
            },
            {
              role: 'ink',
              d: 'M982.3 0L936 66.9L1014.3 161.1L814.9 376.8L615.4 161.1L693.7 66.9L647.4 0L563.2 0L450.6 155.5L814.6 588.6L814.6 589.1L814.9 588.8L815.1 589.1L815.1 588.6L1179.1 155.5L1066.5 0ZM738.5 0.6L695.9 66.6L814.9 214.8L934.8 66.9L899 0.6ZM738.5 0.6'
            }
          ]
        },
        horizontal: {
          w: 2601,
          h: 1321,
          layers: [
            {
              role: 'accent',
              d: 'M895 984.7C465 979.2 490 749.7 490 749.7C505.6 463.2 969.5 287 969.5 287C969.5 287 442 645.6 857.1 804.5C857.1 804.5 1297.9 953.4 1946.9 626.6C1946.9 626.6 1468.8 992 895 984.7M2395.1 1183.4C2395 1183.1 2394.9 1182.8 2394.8 1182.6C2389.1 1186.1 2381.6 1189.4 2374.4 1191.6C2373.7 1191.8 2373 1192 2372.4 1192.1C2371.8 1192.3 2371.3 1192.4 2370.7 1192.6C2370.6 1192.6 2370.5 1192.6 2370.3 1192.6C2369.8 1192.8 2369.3 1192.9 2368.8 1193C2368.7 1193 2368.6 1193 2368.5 1193.1C2368.1 1193.2 2367.6 1193.2 2367.1 1193.3C2367 1193.4 2366.9 1193.4 2366.8 1193.4C2366.3 1193.5 2365.8 1193.6 2365.4 1193.6C2365.2 1193.6 2365.1 1193.7 2365 1193.7C2364.6 1193.7 2364.2 1193.8 2363.7 1193.9C2363.7 1193.9 2363.6 1193.9 2363.5 1193.9C2363.1 1193.9 2362.6 1194 2362.1 1194C2362 1194 2361.9 1194 2361.8 1194C2361.4 1194.1 2360.9 1194.1 2360.4 1194.1C2360.4 1194.1 2360.4 1194.1 2360.4 1194.1C2360 1194.1 2359.5 1194.2 2359.1 1194.2C2359 1194.2 2358.9 1194.2 2358.8 1194.2C2358.4 1194.2 2358 1194.1 2357.5 1194.1C2357.5 1194.1 2357.4 1194.1 2357.3 1194.1C2356.9 1194.1 2356.5 1194.1 2356.1 1194C2356 1194 2356 1194 2356 1194C2355.6 1194 2355.2 1193.9 2354.8 1193.9C2354.7 1193.9 2354.6 1193.8 2354.6 1193.8C2354.2 1193.8 2353.8 1193.7 2353.4 1193.6C2353.3 1193.6 2353.3 1193.6 2353.3 1193.6C2352.9 1193.5 2352.5 1193.4 2352.1 1193.3C2352.1 1193.3 2352.1 1193.3 2352.1 1193.3C2351.7 1193.2 2351.4 1193.1 2351 1192.9C2351 1192.9 2350.9 1192.9 2350.9 1192.9C2350.6 1192.8 2350.2 1192.6 2349.9 1192.5C2349.9 1192.5 2349.9 1192.5 2349.8 1192.4C2349.5 1192.3 2349.2 1192.1 2348.9 1192C2347.7 1191.3 2346.7 1190.4 2345.8 1189.5L2345.8 1189.5C2345.8 1189.4 2345.7 1189.4 2345.7 1189.3C2343.9 1187.1 2342.9 1184.3 2342.8 1180.9C2341.7 1181.2 2340.6 1181.7 2339.6 1182.5C2335.9 1185.6 2335.4 1191 2338.4 1194.7C2341.4 1198.4 2346.9 1199 2350.6 1196C2350.7 1195.9 2350.8 1195.8 2350.9 1195.7C2353.3 1196.4 2356 1196.8 2358.9 1196.8C2362.6 1196.8 2366.7 1196.3 2371.1 1195.2L2371.2 1222.7C2371.2 1222.7 2371.2 1222.7 2371.2 1222.7C2371.1 1224.9 2370.9 1226.2 2369.5 1227.3L2278.3 1302.1C2276.2 1303.7 2273.3 1303.4 2271.6 1301.4L2220.8 1239.4C2219.2 1237.4 2219.5 1234.4 2221.5 1232.8L2312.8 1158C2314.2 1156.8 2315.6 1157 2317.8 1157.4C2317.8 1157.4 2317.8 1157.4 2317.8 1157.4L2347.4 1163.4C2347.5 1163.3 2347.5 1163.2 2347.6 1163C2351.1 1155.8 2356.2 1148.4 2361.4 1142.9C2355.7 1139.3 2349.6 1136.2 2342.9 1133.7C2330.8 1129.2 2317.5 1127 2303.1 1127C2288.8 1127 2275.7 1129.2 2263.6 1133.7C2251.5 1138.3 2241.1 1144.7 2232.4 1153C2223.6 1161.4 2216.7 1171.5 2211.8 1183.4C2206.8 1195.3 2204.3 1208.6 2204.3 1223.3C2204.3 1237.8 2206.8 1250.9 2211.8 1262.8C2216.7 1274.7 2223.6 1284.9 2232.4 1293.5C2241.1 1302.1 2251.5 1308.8 2263.6 1313.6C2275.7 1318.4 2288.8 1320.8 2303.1 1320.8C2317.5 1320.8 2330.8 1318.4 2342.9 1313.6C2355.1 1308.8 2365.6 1302.1 2374.4 1293.5C2383.3 1284.9 2390.2 1274.7 2395.1 1262.8C2400.1 1250.9 2402.6 1237.8 2402.6 1223.3C2402.6 1208.6 2400.1 1195.3 2395.1 1183.4M2352.6 1164.4L2366.9 1167.3C2369.5 1167.5 2371.4 1169.9 2371.1 1172.4L2371.1 1184.4C2366.6 1185.7 2362.3 1186.4 2358.7 1186.4C2356.2 1186.4 2354.2 1186 2352.8 1185.3C2352.6 1184.8 2352.2 1184.2 2351.8 1183.8C2350.8 1182.5 2349.4 1181.6 2348 1181.1C2348.1 1183.1 2348.6 1184.8 2349.6 1186C2349.6 1186 2349.6 1186 2349.6 1186.1C2350 1186.5 2350.4 1186.8 2350.8 1187.2C2350.8 1187.2 2350.8 1187.2 2350.8 1187.2C2350.8 1187.2 2350.9 1187.2 2350.9 1187.2C2351.3 1187.5 2351.8 1187.8 2352.4 1188C2352.4 1188 2352.4 1188 2352.4 1188C2352.7 1188.1 2353 1188.2 2353.3 1188.3C2353.3 1188.3 2353.3 1188.4 2353.3 1188.4C2353.6 1188.5 2353.9 1188.5 2354.2 1188.6C2354.3 1188.6 2354.3 1188.6 2354.3 1188.6C2354.6 1188.7 2354.9 1188.7 2355.2 1188.8C2355.3 1188.8 2355.3 1188.8 2355.3 1188.8C2355.6 1188.9 2356 1188.9 2356.3 1188.9C2356.4 1188.9 2356.4 1189 2356.5 1189C2356.8 1189 2357.1 1189 2357.5 1189C2357.5 1189 2357.6 1189 2357.6 1189C2358 1189.1 2358.3 1189.1 2358.7 1189.1C2358.7 1189.1 2358.7 1189.1 2358.7 1189.1C2358.8 1189.1 2358.8 1189.1 2358.8 1189.1C2359 1189.1 2359.3 1189.1 2359.6 1189.1C2359.6 1189.1 2359.7 1189 2359.7 1189C2360 1189 2360.2 1189 2360.4 1189C2360.5 1189 2360.6 1189 2360.7 1189C2360.9 1189 2361.1 1189 2361.3 1189C2361.4 1189 2361.5 1188.9 2361.6 1188.9C2361.8 1188.9 2362 1188.9 2362.2 1188.9C2362.3 1188.9 2362.4 1188.9 2362.4 1188.9C2362.7 1188.8 2362.9 1188.8 2363.1 1188.8C2363.2 1188.8 2363.3 1188.8 2363.3 1188.7C2372.8 1187.5 2384.6 1183 2392.7 1177.9C2388 1168.3 2381.9 1160 2374.4 1153C2371.7 1150.4 2368.8 1148 2365.7 1145.8C2360.9 1150.8 2356 1157.6 2352.6 1164.4'
            },
            {
              role: 'grey',
              d: 'M1645.9 86.2C1645.9 86.2 1783.8 97.1 1862.9 171.2C1975.9 276.9 1890.9 537.8 1188.2 817.6C1188.2 817.6 1456.8 792.6 1727.5 654.4C1859.6 587 2004.2 504.3 2094.6 361.4C2156.1 264.1 2136 57.6 1645.9 86.2'
            },
            {
              role: 'ink',
              d: 'M1472 0L1425.7 66.9L1504 161.1L1304.6 376.8L1105.1 161.1L1183.4 66.9L1137.1 0L1052.9 0L940.3 155.5L1304.3 588.6L1304.3 589.1L1304.6 588.8L1304.8 589.1L1304.8 588.6L1668.8 155.5L1556.2 0ZM1228.2 0.6L1185.6 66.6L1304.6 214.8L1424.5 66.9L1388.7 0.6ZM1228.2 0.6'
            },
            {
              role: 'text',
              d: 'M171.7 1222.1C171.7 1238.2 168.7 1252.1 162.7 1263.8C156.8 1275.5 148.9 1285.1 139.1 1292.6C129.3 1300.2 118.3 1305.7 106 1309.3C93.7 1312.8 81.2 1314.6 68.6 1314.6L0 1314.6L0 1130.7L66.5 1130.7C79.5 1130.7 92.3 1132.2 104.9 1135.3C117.6 1138.3 128.8 1143.3 138.7 1150.3C148.6 1157.3 156.5 1166.7 162.6 1178.5C168.7 1190.3 171.7 1204.8 171.7 1222.1ZM125.5 1222.1C125.5 1211.7 123.8 1203.1 120.4 1196.3C117 1189.4 112.5 1184 106.9 1179.9C101.3 1175.9 94.8 1173 87.7 1171.2C80.5 1169.5 73.1 1168.6 65.5 1168.6L43.4 1168.6L43.4 1276.1L64.4 1276.1C72.4 1276.1 80 1275.2 87.4 1273.4C94.8 1271.6 101.3 1268.6 106.9 1264.5C112.5 1260.3 117 1254.8 120.4 1247.8C123.8 1240.9 125.5 1232.3 125.5 1222.1ZM125.5 1222.1M240 1314.6L240 1130.7L363.6 1130.7L363.6 1168.4L282.8 1168.4L282.8 1202.9L359.2 1202.9L359.2 1238.5L282.8 1238.5L282.8 1276.7L368.3 1276.7L368.3 1314.6ZM240 1314.6M436.6 1314.6L436.6 1130.7L481.3 1130.7L481.3 1275.9L552.4 1275.9L552.4 1314.6ZM436.6 1314.6M612.1 1314.6L612.1 1130.7L656.8 1130.7L656.8 1314.6ZM612.1 1314.6M824.9 1314.6L780.4 1314.6L710.9 1130.7L760.7 1130.7L803.3 1261.1L804.4 1261.1L846.7 1130.7L895.8 1130.7ZM824.9 1314.6M949.8 1314.6L949.8 1130.7L1073.4 1130.7L1073.4 1168.4L992.6 1168.4L992.6 1202.9L1069 1202.9L1069 1238.5L992.6 1238.5L992.6 1276.7L1078.1 1276.7L1078.1 1314.6ZM949.8 1314.6M1244.8 1314.6L1205.1 1241.6L1190 1241.6L1190 1314.6L1146.4 1314.6L1146.4 1130.7L1216.5 1130.7C1225.3 1130.7 1234 1131.6 1242.4 1133.4C1250.7 1135.3 1258.3 1138.3 1264.9 1142.7C1271.6 1147 1276.9 1152.7 1280.9 1159.8C1284.9 1166.9 1286.9 1175.7 1286.9 1186.3C1286.9 1198.8 1283.5 1209.2 1276.8 1217.7C1270 1226.2 1260.7 1232.3 1248.7 1235.9L1296.8 1314.6ZM1243 1187.1C1243 1182.7 1242.1 1179.2 1240.3 1176.6C1238.5 1173.9 1236.1 1171.8 1233.3 1170.3C1230.4 1168.8 1227.2 1167.8 1223.6 1167.3C1220.1 1166.8 1216.7 1166.5 1213.4 1166.5L1189.8 1166.5L1189.8 1209.4L1210.8 1209.4C1214.4 1209.4 1218.2 1209.1 1222 1208.5C1225.8 1207.9 1229.2 1206.8 1232.4 1205.3C1235.5 1203.7 1238 1201.4 1240 1198.5C1242 1195.5 1243 1191.7 1243 1187.1ZM1243 1187.1M1357.5 1314.6L1357.5 1130.7L1402.2 1130.7L1402.2 1314.6ZM1357.5 1314.6M1596 1314.6L1521.9 1194.3L1521.2 1194.3L1522.2 1314.6L1479.1 1314.6L1479.1 1130.7L1529.7 1130.7L1603.5 1250.7L1604.3 1250.7L1603.2 1130.7L1646.3 1130.7L1646.3 1314.6ZM1596 1314.6M1886.6 1303.4C1877.6 1308.1 1867.1 1311.9 1855 1314.8C1843 1317.8 1829.9 1319.3 1815.7 1319.3C1801 1319.3 1787.4 1316.9 1775 1312.3C1762.6 1307.6 1752 1301 1743.1 1292.5C1734.2 1284 1727.2 1273.9 1722.2 1262C1717.2 1250.1 1714.6 1236.9 1714.6 1222.4C1714.6 1207.7 1717.2 1194.3 1722.3 1182.4C1727.4 1170.4 1734.5 1160.3 1743.5 1151.9C1752.5 1143.5 1763 1137 1775.1 1132.5C1787.3 1128 1800.4 1125.8 1814.4 1125.8C1828.9 1125.8 1842.4 1128 1854.9 1132.4C1867.4 1136.8 1877.5 1142.7 1885.3 1150.2L1857.2 1182.1C1852.9 1177.1 1847.2 1173 1840.1 1169.8C1833 1166.6 1824.9 1165 1815.9 1165C1808.1 1165 1800.9 1166.4 1794.4 1169.3C1787.8 1172.1 1782.1 1176.1 1777.2 1181.2C1772.4 1186.3 1768.6 1192.4 1765.9 1199.4C1763.2 1206.4 1761.9 1214.1 1761.9 1222.4C1761.9 1230.9 1763.1 1238.7 1765.5 1245.8C1768 1252.9 1771.6 1259 1776.3 1264.1C1781.1 1269.2 1787 1273.2 1794 1276C1801 1278.9 1809 1280.3 1818 1280.3C1823.2 1280.3 1828.1 1279.9 1832.8 1279.1C1837.5 1278.4 1841.8 1277.1 1845.8 1275.4L1845.8 1241.9L1810.7 1241.9L1810.7 1206L1886.6 1206ZM1886.6 1303.4M2163.2 1251.7C2163.2 1259 2162.3 1266.6 2160.7 1274.6C2159.1 1282.6 2156 1289.9 2151.6 1296.5C2147.2 1303.2 2141.1 1308.7 2133.2 1313C2125.3 1317.4 2115.1 1319.5 2102.7 1319.5C2087.1 1319.5 2074.1 1315.5 2063.7 1307.4C2053.3 1299.4 2046.4 1289.1 2042.9 1276.4L2082.1 1263.2C2083.3 1268 2085.6 1271.9 2088.8 1274.9C2092 1277.8 2095.9 1279.3 2100.6 1279.3C2107.8 1279.3 2112.6 1276.8 2115 1271.7C2117.3 1266.7 2118.5 1260.1 2118.5 1252L2118.5 1130.7L2163.2 1130.7ZM2163.2 1251.7M2529.9 1236.7L2529.9 1314.6L2485.5 1314.6L2485.5 1236.7L2416.4 1130.7L2470.2 1130.7L2509.4 1198.8L2548.6 1130.7L2600.5 1130.7ZM2529.9 1236.7'
            }
          ]
        },
        wordmark: {
          w: 2601,
          h: 195,
          layers: [
            {
              role: 'text',
              d: 'M171.7 96.4C171.7 112.5 168.7 126.3 162.7 138C156.8 149.7 148.9 159.3 139.1 166.9C129.3 174.4 118.3 179.9 106 183.5C93.7 187 81.2 188.8 68.6 188.8L0 188.8L0 4.9L66.5 4.9C79.5 4.9 92.3 6.5 104.9 9.5C117.6 12.5 128.8 17.5 138.7 24.5C148.6 31.6 156.5 40.9 162.6 52.7C168.7 64.5 171.7 79 171.7 96.4ZM125.5 96.4C125.5 86 123.8 77.4 120.4 70.5C117 63.7 112.5 58.2 106.9 54.2C101.3 50.1 94.8 47.2 87.7 45.5C80.5 43.7 73.1 42.8 65.5 42.8L43.4 42.8L43.4 150.4L64.4 150.4C72.4 150.4 80 149.5 87.4 147.7C94.8 145.8 101.3 142.8 106.9 138.7C112.5 134.5 117 129 120.4 122.1C123.8 115.1 125.5 106.6 125.5 96.4ZM125.5 96.4M240 188.8L240 4.9L363.6 4.9L363.6 42.6L282.8 42.6L282.8 77.1L359.2 77.1L359.2 112.7L282.8 112.7L282.8 150.9L368.3 150.9L368.3 188.8ZM240 188.8M436.6 188.8L436.6 4.9L481.3 4.9L481.3 150.1L552.4 150.1L552.4 188.8ZM436.6 188.8M612.1 188.8L612.1 4.9L656.8 4.9L656.8 188.8ZM612.1 188.8M824.9 188.8L780.4 188.8L710.9 4.9L760.7 4.9L803.3 135.3L804.4 135.3L846.7 4.9L895.8 4.9ZM824.9 188.8M949.8 188.8L949.8 4.9L1073.4 4.9L1073.4 42.6L992.6 42.6L992.6 77.1L1069 77.1L1069 112.7L992.6 112.7L992.6 150.9L1078.1 150.9L1078.1 188.8ZM949.8 188.8M1244.8 188.8L1205.1 115.8L1190 115.8L1190 188.8L1146.4 188.8L1146.4 4.9L1216.5 4.9C1225.3 4.9 1234 5.9 1242.4 7.7C1250.7 9.5 1258.3 12.6 1264.9 16.9C1271.6 21.2 1276.9 26.9 1280.9 34C1284.9 41.1 1286.9 50 1286.9 60.5C1286.9 73 1283.5 83.5 1276.8 91.9C1270 100.4 1260.7 106.5 1248.7 110.1L1296.8 188.8ZM1243 61.3C1243 57 1242.1 53.5 1240.3 50.8C1238.5 48.1 1236.1 46 1233.3 44.5C1230.4 43.1 1227.2 42.1 1223.6 41.5C1220.1 41 1216.7 40.8 1213.4 40.8L1189.8 40.8L1189.8 83.6L1210.8 83.6C1214.4 83.6 1218.2 83.3 1222 82.7C1225.8 82.1 1229.2 81 1232.4 79.5C1235.5 77.9 1238 75.7 1240 72.7C1242 69.8 1243 66 1243 61.3ZM1243 61.3M1357.5 188.8L1357.5 4.9L1402.2 4.9L1402.2 188.8ZM1357.5 188.8M1596 188.8L1521.9 68.6L1521.2 68.6L1522.2 188.8L1479.1 188.8L1479.1 4.9L1529.7 4.9L1603.5 124.9L1604.3 124.9L1603.2 4.9L1646.3 4.9L1646.3 188.8ZM1596 188.8M1886.6 177.6C1877.6 182.3 1867.1 186.1 1855 189.1C1843 192 1829.9 193.5 1815.7 193.5C1801 193.5 1787.4 191.1 1775 186.5C1762.6 181.8 1752 175.2 1743.1 166.8C1734.2 158.3 1727.2 148.1 1722.2 136.2C1717.2 124.4 1714.6 111.2 1714.6 96.6C1714.6 81.9 1717.2 68.6 1722.3 56.6C1727.4 44.7 1734.5 34.5 1743.5 26.1C1752.5 17.7 1763 11.2 1775.1 6.8C1787.3 2.2 1800.4 0 1814.4 0C1828.9 0 1842.4 2.2 1854.9 6.6C1867.4 11 1877.5 17 1885.3 24.4L1857.2 56.4C1852.9 51.3 1847.2 47.2 1840.1 44C1833 40.8 1824.9 39.2 1815.9 39.2C1808.1 39.2 1800.9 40.6 1794.4 43.5C1787.8 46.4 1782.1 50.3 1777.2 55.5C1772.4 60.6 1768.6 66.6 1765.9 73.6C1763.2 80.6 1761.9 88.3 1761.9 96.6C1761.9 105.1 1763.1 112.9 1765.5 120C1768 127.1 1771.6 133.2 1776.3 138.3C1781.1 143.4 1787 147.4 1794 150.2C1801 153.1 1809 154.5 1818 154.5C1823.2 154.5 1828.1 154.1 1832.8 153.4C1837.5 152.6 1841.8 151.3 1845.8 149.6L1845.8 116.1L1810.7 116.1L1810.7 80.2L1886.6 80.2ZM1886.6 177.6M2163.2 126C2163.2 133.2 2162.3 140.9 2160.7 148.8C2159.1 156.8 2156 164.1 2151.6 170.8C2147.2 177.4 2141.1 182.9 2133.2 187.3C2125.3 191.6 2115.1 193.8 2102.7 193.8C2087.1 193.8 2074.1 189.7 2063.7 181.7C2053.3 173.6 2046.4 163.3 2042.9 150.6L2082.1 137.4C2083.3 142.2 2085.6 146.1 2088.8 149.1C2092 152 2095.9 153.5 2100.6 153.5C2107.8 153.5 2112.6 151 2115 146C2117.3 140.9 2118.5 134.4 2118.5 126.2L2118.5 4.9L2163.2 4.9ZM2163.2 126M2529.9 110.9L2529.9 188.8L2485.5 188.8L2485.5 110.9L2416.4 4.9L2470.2 4.9L2509.4 73L2548.6 4.9L2600.5 4.9ZM2529.9 110.9'
            },
            {
              role: 'accent',
              d: 'M2395.1 57.6C2395 57.3 2394.9 57.1 2394.8 56.8C2389.1 60.3 2381.6 63.7 2374.4 65.8C2373.7 66 2373 66.2 2372.4 66.4C2371.8 66.5 2371.3 66.7 2370.7 66.8C2370.6 66.8 2370.5 66.8 2370.3 66.9C2369.8 67 2369.3 67.1 2368.8 67.2C2368.7 67.2 2368.6 67.3 2368.5 67.3C2368.1 67.4 2367.6 67.5 2367.1 67.6C2367 67.6 2366.9 67.6 2366.8 67.6C2366.3 67.7 2365.8 67.8 2365.4 67.9C2365.2 67.9 2365.1 67.9 2365 67.9C2364.6 68 2364.2 68 2363.7 68.1C2363.7 68.1 2363.6 68.1 2363.5 68.1C2363.1 68.2 2362.6 68.2 2362.1 68.2C2362 68.3 2361.9 68.3 2361.8 68.3C2361.4 68.3 2360.9 68.3 2360.4 68.4C2360.4 68.4 2360.4 68.4 2360.4 68.4C2360 68.4 2359.5 68.4 2359.1 68.4C2359 68.4 2358.9 68.4 2358.8 68.4C2358.4 68.4 2358 68.4 2357.5 68.4C2357.5 68.3 2357.4 68.3 2357.3 68.3C2356.9 68.3 2356.5 68.3 2356.1 68.2C2356 68.2 2356 68.2 2356 68.2C2355.6 68.2 2355.2 68.1 2354.8 68.1C2354.7 68.1 2354.6 68.1 2354.6 68.1C2354.2 68 2353.8 67.9 2353.4 67.8C2353.3 67.8 2353.3 67.8 2353.3 67.8C2352.9 67.7 2352.5 67.6 2352.1 67.5C2352.1 67.5 2352.1 67.5 2352.1 67.5C2351.7 67.4 2351.4 67.3 2351 67.2C2351 67.1 2350.9 67.1 2350.9 67.1C2350.6 67 2350.2 66.9 2349.9 66.7C2349.9 66.7 2349.9 66.7 2349.8 66.7C2349.5 66.5 2349.2 66.4 2348.9 66.2C2347.7 65.5 2346.7 64.7 2345.8 63.7L2345.8 63.7C2345.8 63.6 2345.7 63.6 2345.7 63.5C2343.9 61.4 2342.9 58.5 2342.8 55.1C2341.7 55.4 2340.6 56 2339.6 56.8C2335.9 59.8 2335.4 65.3 2338.4 69C2341.4 72.7 2346.9 73.2 2350.6 70.2C2350.7 70.1 2350.8 70 2350.9 69.9C2353.3 70.6 2356 71 2358.9 71C2362.6 71 2366.7 70.5 2371.1 69.4L2371.2 97C2371.2 97 2371.2 97 2371.2 97C2371.1 99.1 2370.9 100.4 2369.5 101.6L2278.3 176.3C2276.2 177.9 2273.3 177.6 2271.6 175.6L2220.8 113.6C2219.2 111.6 2219.5 108.6 2221.5 107L2312.8 32.3C2314.2 31.1 2315.6 31.2 2317.8 31.7C2317.8 31.7 2317.8 31.7 2317.8 31.7L2347.4 37.6C2347.5 37.5 2347.5 37.4 2347.6 37.3C2351.1 30 2356.2 22.6 2361.4 17.1C2355.7 13.5 2349.6 10.4 2342.9 8C2330.8 3.5 2317.5 1.2 2303.1 1.2C2288.8 1.2 2275.7 3.5 2263.6 8C2251.5 12.5 2241.1 18.9 2232.4 27.2C2223.6 35.6 2216.7 45.7 2211.8 57.6C2206.8 69.5 2204.3 82.8 2204.3 97.6C2204.3 112 2206.8 125.1 2211.8 137C2216.7 148.9 2223.6 159.2 2232.4 167.8C2241.1 176.4 2251.5 183 2263.6 187.8C2275.7 192.6 2288.8 195 2303.1 195C2317.5 195 2330.8 192.6 2342.9 187.8C2355.1 183 2365.6 176.4 2374.4 167.8C2383.3 159.2 2390.2 148.9 2395.1 137C2400.1 125.1 2402.6 112 2402.6 97.6C2402.6 82.8 2400.1 69.5 2395.1 57.6M2352.6 38.6L2366.9 41.5C2369.5 41.8 2371.4 44.1 2371.1 46.7L2371.1 58.6C2366.6 59.9 2362.3 60.7 2358.7 60.7C2356.2 60.7 2354.2 60.3 2352.8 59.5C2352.6 59 2352.2 58.5 2351.8 58C2350.8 56.7 2349.4 55.8 2348 55.3C2348.1 57.3 2348.6 59 2349.6 60.2C2349.6 60.2 2349.6 60.3 2349.6 60.3C2350 60.7 2350.4 61.1 2350.8 61.4C2350.8 61.4 2350.8 61.4 2350.8 61.4C2350.8 61.4 2350.9 61.4 2350.9 61.4C2351.3 61.7 2351.8 62 2352.4 62.2C2352.4 62.2 2352.4 62.2 2352.4 62.3C2352.7 62.4 2353 62.5 2353.3 62.6C2353.3 62.6 2353.3 62.6 2353.3 62.6C2353.6 62.7 2353.9 62.8 2354.2 62.8C2354.3 62.8 2354.3 62.8 2354.3 62.8C2354.6 62.9 2354.9 63 2355.2 63C2355.3 63 2355.3 63 2355.3 63C2355.6 63.1 2356 63.1 2356.3 63.2C2356.4 63.2 2356.4 63.2 2356.5 63.2C2356.8 63.2 2357.1 63.2 2357.5 63.3C2357.5 63.3 2357.6 63.3 2357.6 63.3C2358 63.3 2358.3 63.3 2358.7 63.3C2358.7 63.3 2358.7 63.3 2358.7 63.3C2358.8 63.3 2358.8 63.3 2358.8 63.3C2359 63.3 2359.3 63.3 2359.6 63.3C2359.6 63.3 2359.7 63.3 2359.7 63.3C2360 63.3 2360.2 63.3 2360.4 63.2C2360.5 63.2 2360.6 63.2 2360.7 63.2C2360.9 63.2 2361.1 63.2 2361.3 63.2C2361.4 63.2 2361.5 63.2 2361.6 63.2C2361.8 63.1 2362 63.1 2362.2 63.1C2362.3 63.1 2362.4 63.1 2362.4 63.1C2362.7 63 2362.9 63 2363.1 63C2363.2 63 2363.3 63 2363.3 63C2372.8 61.8 2384.6 57.2 2392.7 52.1C2388 42.6 2381.9 34.3 2374.4 27.2C2371.7 24.7 2368.8 22.2 2365.7 20C2360.9 25 2356 31.8 2352.6 38.6'
            }
          ]
        }
      },
    // Official colourways. `primary` is the ink on dark backgrounds, `secondary`
    // is the ink on light backgrounds, `face` fills the inside of the mark.
    // `accent` (orange), `grey` and `text` are the same on every background.
    colors: {
      primary: '#FFFFFF',
      secondary: '#020D82',
      face: '#FFFFFF',
      accent: '#E69C44',
      grey: '#9F9F9F',
      text: '#000000',
    },
    // Backgrounds offered in the logo playground, each with the ink that belongs on it
    backgrounds: [
      { id: 'white', label: 'White', bg: '#FFFFFF', tone: 'secondary' },
      { id: 'paper', label: 'Paper', bg: '#F5F3EE', tone: 'secondary' },
      { id: 'navy', label: 'Navy', bg: '#020D82', tone: 'primary' },
      { id: 'ink', label: 'Deep navy', bg: '#01063F', tone: 'primary' },
      { id: 'charcoal', label: 'Charcoal', bg: '#2E2E33', tone: 'primary' },
    ],
    designer: 'VGL Group',
    year: '—',
  },

  // ── Colour palettes ────────────────────────────────────────────────────────
  // Each palette is ONE colour (the 500 shade) expanded into ten shades.
  // Logo colours measured from the supplied logo files.
  palettes: [
    {
      id: 'navy',
      name: 'VGL Navy',
      base: '#020D82',
      tagline: 'Our main colour. It is the diamond in the logo and the colour of our headings and key actions.',
      notes: ['Use the lighter shades for backgrounds, and white text on 500 and darker.'],
    },
    {
      id: 'orange',
      name: 'VGL Orange',
      base: '#E69C44',
      tagline: 'Our supporting colour. It is the orange swoosh and the price tag in “Joy”. Use it for highlights.',
      notes: ['Use black text on orange. Keep it to small accents.'],
    },
    {
      id: 'grey',
      name: 'VGL Grey',
      base: '#9F9F9F',
      tagline: 'The grey swoosh in the logo. Use the shades for text, borders and backgrounds.',
    },
  ],

  // ── Typography ─────────────────────────────────────────────────────────────
  // How the typeface is used, shown on /typography and the home tile. The VGL
  // website is set in Montserrat. The kit loads Montserrat as a self-hosted
  // variable font (src/fonts/montserrat-latin-wght-normal.woff2, SIL OFL).
  // `ff` must match a CSS variable that layout.js loads.
  fonts: [
    {
      id: 'headlines',
      name: 'Montserrat Bold',
      role: 'Headlines',
      job: 'Titles, headings and big statements',
      ff: 'var(--font-inter)',
      weights: [[800, 'ExtraBold'], [700, 'Bold'], [600, 'SemiBold']],
      stack: "'Montserrat', system-ui, sans-serif",
      href: 'https://fonts.google.com/specimen/Montserrat',
      license: 'SIL Open Font License',
      variable: true,
    },
    {
      id: 'body',
      name: 'Montserrat Regular',
      role: 'Body & interface',
      job: 'Paragraphs, buttons, labels and everything else people read',
      ff: 'var(--font-inter)',
      weights: [[500, 'Medium'], [400, 'Regular']],
      stack: "'Montserrat', 'Open Sans', system-ui, sans-serif",
      href: 'https://fonts.google.com/specimen/Montserrat',
      sample: 'Delivering joy: deep value, quality products and a meal for a child with every purchase.',
    },
  ],

  // ── Social profiles ────────────────────────────────────────────────────────
  // `featured: true` puts a profile in “Most active” and on the home tile.
  // `color` is the platform's own colour (optional). `cat` must match a category id.
  socialCategories: [
    { id: 'social', label: 'Social' },
    { id: 'brands', label: 'Group brands' },
  ],
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/vglgroup', note: 'linkedin.com/company/vglgroup', cat: 'social', color: '#0A66C2', featured: true },
    { id: 'x', label: 'X / Twitter', href: 'https://twitter.com/vglgroup', note: 'twitter.com/vglgroup', cat: 'social', color: '#FFFFFF', featured: true },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/VaibhavGlobalLimited/', note: 'facebook.com/VaibhavGlobalLimited', cat: 'social', color: '#1877F2', featured: true },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/vglindia/', note: 'instagram.com/vglindia', cat: 'social', color: '#E4405F', featured: true },
    { id: 'shoplc', label: 'Shop LC (USA)', href: 'https://www.shoplc.com/', note: 'shoplc.com', cat: 'brands', color: '#E69C44', featured: true },
    { id: 'tjc', label: 'TJC (UK)', href: 'https://www.tjc.co.uk/', note: 'tjc.co.uk', cat: 'brands', color: '#E69C44' },
    { id: 'idealworld', label: 'Ideal World (UK)', href: 'https://www.idealworld.tv/', note: 'idealworld.tv', cat: 'brands', color: '#E69C44' },
    { id: 'shoplcde', label: 'Shop LC (Germany)', href: 'https://www.shoplc.de/', note: 'shoplc.de', cat: 'brands', color: '#E69C44' },
    { id: 'mindfulsouls', label: 'Mindful Souls', href: 'https://mindfulsouls.com/', note: 'mindfulsouls.com', cat: 'brands', color: '#9F9F9F' },
    { id: 'sts', label: 'STS Jewels (USA)', href: 'https://www.stsjewels.com/', note: 'stsjewels.com', cat: 'brands', color: '#2B2A7C' },
  ],

  // ── Section colours ────────────────────────────────────────────────────────
  // Each section in src/data/sections.js picks one of these by name. The colour
  // is the page-header background, and lighter or darker shades of it are used
  // for text and for the home tile titles. Orange (`colors.accent` above) is
  // only used for highlights: active tabs, buttons, links and focus rings.
  themes: {
    home: '#020D82',
    overview: '#020D82',
    logo: '#020D82',
    color: '#020D82',
    type: '#020D82',
    imagery: '#020D82',
    social: '#020D82',
    downloads: '#020D82',
  },

  // ── Written content ────────────────────────────────────────────────────────
  // All the text on the Overview, Logo, Typography and Imagery pages. Simple
  // inline HTML (<strong>, <a>) is allowed in intro and notes. Anything you
  // leave out falls back to the template's default text.
  content: {
    // Paragraphs on the Logo > The Story page (one HTML string each)
    logoStory: [
      'The VGL mark is built around a diamond. Vaibhav Global began in 1989 as a gemstone exporter, founded by Mr. Sunil Agrawal and headquartered in Jaipur, India.',
      'Two swooshes, one orange and one grey, wrap around the diamond. The full lockup adds our purpose, <strong>Delivering Joy</strong>, with an orange price tag in the “O” of “Joy”.',
      'The key colour is VGL Navy, #020D82. Orange (#E69C44) and grey (#9F9F9F) support it.',
    ],

    // Overview > Introduction (the interactive blob) and Overview > What We Stand For
    overview: {
      hey: 'Hello 👋',
      quote: 'Delivering Joy',
      cite: { pre: 'our purpose at', name: 'Vaibhav Global', href: 'https://www.vaibhavglobal.com/vgl-philosophy' },
      equation: 'A consistent brand is a recognisable brand, and a recognisable brand earns trust.',
      // Our values, written as brand traits
      verbs: [
        { v: 'Honest', t: 'We say what we mean and keep our promises.' },
        { v: 'Committed', t: 'We follow through for customers, partners and each other.' },
        { v: 'Passionate', t: 'We love jewellery, gemstones and lifestyle products, and it shows.' },
        { v: 'Positive', t: 'We bring warmth and good energy to every interaction.' },
        { v: 'Collaborative', t: 'We win as one team, across every brand and country.' },
      ],
      because: [
        'We serve customers in the US, UK and Germany through Shop LC, TJC, Ideal World and Mindful Souls.',
        'People trust what they recognise.',
        'Our one-for-one promise, your purchase feeds a child, only works if people trust us.',
      ],
      hopes: [
        { k: 'Align', t: 'One home for the brand basics, for every team in every country.' },
        { k: 'Save time', t: 'The right logo, colour or font in a few clicks.' },
        { k: 'Unify', t: 'Everything we make looks and sounds like VGL.' },
      ],
      blurbs: {
        logo: 'The mark, the lockup and the rules.',
        color: 'Navy, orange, grey and every shade.',
        typography: 'Montserrat, and when to use each weight.',
        imagery: 'How we choose, treat and credit images.',
        'social-profiles': 'Where to find, follow and tag VGL Group and our brands.',
        downloads: 'Logo files, colours and the full kit.',
      },
      // Media & Press: common questions
      help: [
        {
          label: 'Using our logo in an article',
          html: '<p>Go ahead. Use the files on the <a href="/downloads">Downloads</a> page as they are, and follow the <a href="/logo#misuse">logo rules</a>.</p>',
        },
        {
          label: 'Interviews and quotes',
          html: '<p>Send media requests through our <a href="https://www.vaibhavglobal.com/media-inquiries" target="_blank" rel="noreferrer">media inquiry form</a>. Our latest news is on the <a href="https://www.vaibhavglobal.com/press-releases" target="_blank" rel="noreferrer">press releases</a> page.</p>',
        },
        {
          label: 'Investor questions',
          html: '<p>Please use the <a href="https://www.vaibhavglobal.com/investor-helpdesk" target="_blank" rel="noreferrer">investor helpdesk</a>.</p>',
        },
        {
          label: 'Partnerships and co-branding',
          html: '<p>Planning to use our logo next to yours? Please email us first. We review all co-branded work before it goes out.</p>',
        },
      ],
    },

    // Imagery > Best Practices, Treatments and Do’s & Don’ts
    imagery: {
      policy: 'Show The Real Product. Show The Real Joy.',
      note: 'Prefer our own product photography and real customer moments over stock. Keep gemstone colours true to the stone, credit every creator, and get consent for any photo of a person.',
      treatments: ['duotone'], // the image lab offers: original + these ('pixel', 'dither', 'duotone')
      dos: [
        'Show the product clearly, in true colour.',
        'Use real people and real moments over stock photos.',
        'Credit the photographer or illustrator whenever one is named.',
        'Leave clear space for the logo in a corner.',
        'Use the palette colours for overlays and backgrounds.',
      ],
      donts: [
        'Filters that change the colour of a gemstone.',
        'Generic stock photos of handshakes and lightbulbs.',
        'Images you do not have the rights to use.',
        'Photos of children without consent.',
        'Text baked into images. It cannot be translated or read by screen readers.',
      ],
    },

    // Page titles, intros and notes, per section (and per child, by id)
    sections: {
      overview: {
        lede: 'Everything you need to use VGL Group well: our logos, colours, type, imagery and downloads. Start here.',
        children: {
          introduction: {
            intro: '<strong>Welcome</strong> to the VGL Group Brand Kit. It is for everyone who makes things with our name on them: teammates, partners, press and customers.',
            notes: ['This is a living document. It changes as our brands do.'],
          },
          mission: {
            intro: 'Our purpose is <strong>Delivering Joy</strong>. Our vision is to be the value leader in electronic retailing of jewellery and lifestyle products.',
            notes: ['Our mission: one million meals for children in need on every school day by FY40, through our one-for-one programme. Your purchase feeds…'],
          },
          contents: {
            intro: 'Logos, colours, type, imagery and where to find us online. Pick a section.',
          },
          press: {
            intro: 'Writing about VGL? This kit is also our <strong>media kit</strong>. Logos, colours and fonts for press use are on the <a href="/downloads">Downloads</a> page.',
          },
        },
      },
      logo: {
        lede: 'One mark, one lockup, a few rules. Use the mark for avatars and icons. Use the full lockup when there is room to say “Delivering Joy”.',
        children: {
          'primary-logo': { intro: 'Preview the mark and the full lockup on each approved background, then export an SVG.' },
          variations: { intro: 'Every official colourway. Click one to download it.' },
          'how-to-use': {
            notes: [
              'Use the white logo on dark backgrounds and the navy logo on light ones.',
              'The orange and grey swooshes never change colour.',
              'On colour backgrounds, avoid bright-on-bright and dark-on-dark pairings.',
              'Not sure? Ask us at <a href="mailto:deepti.aeron@vglgroup.com">deepti.aeron@vglgroup.com</a>.',
            ],
          },
          misuse: { intro: 'Use the logo exactly as drawn. Do not crop, fade, recolour, stretch, add effects to or rotate any part of it.' },
          story: { intro: 'Where the VGL mark comes from and what it stands for.' },
        },
      },
      color: {
        lede: 'Three colours, each in ten shades from light to dark. Click a shade to copy its HEX.',
      },
      typography: {
        lede: 'One typeface, Montserrat, used everywhere: bold for headlines, regular for everything people read.',
      },
      imagery: {
        lede: 'True to the product, warm and honest. How we choose, treat and credit images.',
        children: {
          'best-practices': {
            intro: 'Our image policy in one line: <strong>Show the real product. Show the real joy.</strong>',
            notes: [
              'Always credit the photographer or illustrator.',
              'Colour matters in jewellery. Never edit a gemstone so it looks different from the real stone.',
              'Get consent before showing any person, and especially any child in our meal programme.',
            ],
          },
          treatments: {
            intro: 'Run an image through our house duotone, in VGL navy and orange. Drop in your own image to try it.',
          },
          'dos-and-donts': { intro: 'A quick checklist before you publish.' },
        },
      },
    },
  },
};

export default config;
