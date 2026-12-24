# REPORT_AUTOMATION_TEMP2

Empty report-automation layout for a solar plant: every page, table, chart and filter is
in place, with no plant data. React 18, Vite, Tailwind CSS and Recharts.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Connect data

Without a backend, `src/services/emptyApi.js` answers every read with an empty result, and
actions such as export, save and e-mail report that no data source is connected.

To connect one, copy `.env.example` to `.env`, set `VITE_API_URL`, and restart. The
endpoints the pages call are listed in `src/services/api.js`.

## Where to change things

| What | File |
|---|---|
| Title in the header | `src/components/Header/Header.jsx` |
| Logo | `public/trinity-touch-logo.png` |
| Menu items (`hidden: true` hides one) | `src/components/Sidebar/Sidebar.jsx` |
| Pages and routes | `src/pages/`, `src/routes/AppRoutes.jsx` |
| Project name in exported reports | `PLANT_NAME` in `Analytics.jsx`; `PLANT_NAME`, `COMPANY_TITLE` in `DGRReports.jsx` |
| Colours | `tailwind.config.js` |
