# South Korea Semiconductor Export → Memory Earnings Live Nowcaster

An evergreen, zero-dependency live econometric dashboard that scrapes **South Korean Government MOTIR (`english.motir.go.kr`)** monthly semiconductor export drops, **Korea Customs Service (KCS)** 10-day and 20-day preliminary chip surges, and **live USD/KRW exchange rates** to predict upcoming quarterly Revenue and Operating Profit for **SK Hynix (000660.KS)** and **Samsung Electronics DS Division (005930.KS)**.

## Quick Start

1. **One-click launch (Windows):** Double-click `start-dashboard.bat` (or run `npm start` in this folder) and open `http://localhost:3847`.
2. **CLI Live Sync (for cron / scheduled automations):**
   ```powershell
   node sync-data.mjs
   ```
   Scrapes official MOTIR press releases (`english.motir.go.kr/eng/article/EATCLdfa319ada`), KCS 10d/20d trade wires, and live USD/KRW spot rates, persisting new drops into `data/store.json`.

## Evergreen Roll-Forward Architecture

- **Automatic Intra-Quarter Nowcasting:** As each 1st-of-the-month MOTIR release drops (e.g., Oct `$56.44B`, Nov `$62.98B`), the dashboard automatically locks in reported months and projects any remaining month(s) of the active target quarter using historical MoM seasonality and KCS 10d/20d run-rates.
- **Multi-Model Econometric Engine (`model-engine.mjs`):**
  1. **Direct USD Customs OLS** ($Y_t = \alpha + \beta \cdot \text{Exp}_{\text{USD}, t}$) with exact Student-$t$ 90% prediction intervals.
  2. **FX-Adjusted KRW Customs OLS** ($Y_t = \alpha_{\text{KRW}} + \beta_{\text{KRW}} \cdot (\text{Exp}_{\text{USD}, t} \times \text{FX}_t / 1000)$), neutralizing USD/KRW currency translation distortion (92.9% directional accuracy on SK Hynix).
  3. **1-Quarter Lead Momentum** ($\text{Exp}_{t-1} \to Y_t$, 100% historical directional accuracy).
  4. **Corporate Structural Wedges:** Interactive calibration for Samsung DS non-memory Foundry/System LSI drag, one-off bonus/inventory provisions, and SK Hynix HBM unit-price mix leverage.
- **Perpetual Quarter Roll-Forward:** Click **✓ Close Quarter & Roll Forward** (or `POST /api/log-earnings`) once SK Hynix and Samsung report actual quarterly results to append them to `data/store.json`, **automatically retrain all regression slopes**, and advance the target quarter (`2026Q4` → `2027Q1` → `2027Q2`...).
