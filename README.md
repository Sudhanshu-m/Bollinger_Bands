# BandsChart — Bollinger Bands (KLineCharts)

This repository contains a **client–server** implementation of a Bollinger Bands indicator using **KLineCharts**. It was built for the **FindScan Frontend Intern Assignment** and follows the assignment’s Inputs/Style requirements.

> KLineCharts version: **^10.0.0-alpha5** · React: **^18.3.1** · TypeScript: **5.6.3** · TailwindCSS: **^3.4.17** · Vite: **^5.4.19**

---

## ✨ Features

- Candlestick chart rendered with **KLineCharts**.
- **Bollinger Bands overlay** with a TradingView-like settings panel (Inputs & Style).
- Live recomputation on every setting change (no page refresh).
- Tooltip/crosshair shows **Basis / Upper / Lower** for the hovered candle.
- Sensible defaults optimized for dark UI.
- Works smoothly on 200+ candles (demo data included).

---

## 🧩 Project Structure

```
.
├── client/                       # Vite + React + TS + Tailwind app (UI)
│   ├── index.html
│   └── src/
│       ├── App.tsx
│       ├── index.css
│       ├── main.tsx
│       ├── components/
│       │   └── chart/
│       │       ├── ChartContainer.tsx   # KLineCharts init + updates + indicator
│       │       ├── SettingsModal.tsx    # Inputs & Style UI
│       │       └── Sidebar.tsx          # Price/BB quick view
│       ├── data/
│       │   └── demoData.ts              # ~200 OHLCV candles (synthetic)
│       ├── hooks/                       
│       ├── lib/
│       │   ├── bollingerBands.ts        # compute Bollinger Bands
│       │   ├── chartUtils.ts            # formatting helpers
│       │   └── utils.ts
│       ├── pages/
│       │   └── chart.tsx                # page wiring + defaults
│       └── types/
│           └── chart.ts                 # OHLCV & indicator types
│
├── server/                      # Express server (dev: Vite middleware; prod: static)
│   ├── index.ts                 # bootstraps server; sets up Vite/Static based on env
│   ├── routes.ts                # (placeholder) mount /api routes here
│   ├── storage.ts               # simple in-memory storage stub
│   └── vite.ts                  # Vite dev server integration & static serving
│
├── shared/
│   └── schema.ts                # Drizzle ORM demo schema (users table)
│
├── package.json                 # scripts build both client + server
├── vite.config.ts               # client Vite config
├── tailwind.config.ts
├── tsconfig.json
└── drizzle.config.ts
```

---

## ⚙️ Setup & Run

> Requires **Node 18+**.

```bash
# 1) Install deps
npm install

# 2) Run in development
npm run dev
# The Express server will start (default PORT 5000) and mount Vite in middleware.
# Open http://localhost:5000

# 3) Production build
npm run build
# - Builds client with Vite
# - Bundles server with esbuild to dist/

# 4) Start production server
npm start
# Serves dist/ and the built client on PORT (default 5000).
```

Environment:

- `PORT` – optional, defaults to **5000**. The server binds to `0.0.0.0`.

---

## 🔧 Indicator Settings

**Inputs (defaults):**

- **Length**: `20`
- **Basic MA Type**: `SMA` (the calculator also supports `EMA` and `WMA`; default is SMA)
- **Source**: `close`
- **StdDev (multiplier)**: `2.0`
- **Offset**: `0` (positive shifts forward)

**Style (defaults):**

- **Basic/Middle (Basis)**: visible, color `#a855f7`, width `2`, line style `solid`
- **Upper**: visible, color `#3b82f6`, width `2`, line style `solid`
- **Lower**: visible, color `#ec4899`, width `2`, line style `solid`
- **Background fill**: visible, base color `#a855f7`, **opacity `10`** (0–100)

> The settings UI is implemented in `client/src/components/chart/SettingsModal.tsx`. Changes propagate immediately to the chart.

---

## 📐 Calculations

Formulas implemented in `client/src/lib/bollingerBands.ts`:

- **Basis (middle band)** = `SMA(source, length)` (default). The calculator includes `EMA` and `WMA` as optional extras.
- **StdDev**: **population** variant over the last `length` values:  
  `sqrt( sum( (x - mean)^2 ) / length )`
- **Upper** = `Basis + (StdDevMultiplier × StdDev)`
- **Lower** = `Basis - (StdDevMultiplier × StdDev)`
- **Offset**: All three series are shifted by `offset` bars (forward for positive values).

The chart registers a custom indicator (name: **CUSTOM_BB**) with KLineCharts and draws **upper / basis / lower** lines; tooltip/crosshair values are derived from the hovered candle and BB at that index.

---

## 🧪 Data

- `client/src/data/demoData.ts` generates ~**200** synthetic OHLCV candles (hourly) to demonstrate the indicator.
- You can replace it with your own dataset; just keep the `OHLCV` shape from `types/chart.ts`.

---

## 📸 Screenshots / Demo

Add screenshots or a short GIF to `client/public/` and reference them here:

- `![Chart with Bollinger Bands](client/public/screenshot-chart.png)`
- `![Settings Modal](client/public/screenshot-settings.png)`

(Optional) Deploy to Vercel/Netlify:
```bash
npm run build
# then deploy the output: server uses dist/ + client build
```

---

## 📦 Scripts (from package.json)

- `npm run dev` – **development**: starts Express and mounts Vite middleware.
- `npm run build` – builds **client** (Vite) and **server** (esbuild to `dist/`).
- `npm start` – **production** server from `dist/`.
- `npm run check` – TypeScript check.
- `npm run db:push` – Drizzle (example; not required for the assignment).

---

## ✅ Acceptance Criteria Mapping

- **Correctness**: Basis tracks MA; Upper/Lower expand/contract with volatility; Offset shifts all bands.
- **UI/UX**: TradingView-inspired settings modal with visibility, color, width, line style, background opacity.
- **Performance**: Smooth on 200+ candles; updates feel instantaneous.
- **Code quality**: Type-safe, modular (see `bollingerBands.ts`), components isolated.
- **KLineCharts Only**: Uses `klinecharts@^10.0.0-alpha5` for both candles and indicator.

---

## 📝 Notes

- Built and tested against **KLineCharts ^10.0.0-alpha5** (v10 alpha). Minor API differences may exist from stable docs.
- The `server/routes.ts` is a placeholder for `/api/*` if needed; the assignment runs fully client-side.
- If you change the indicator colors or defaults, update `defaultSettings` / `defaultStyle` in `client/src/pages/chart.tsx`.

---

## 📄 License

MIT (or update if your project uses a different license).
