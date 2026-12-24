// src/services/emptyApi.js
//
// Stands in for the backend until VITE_API_URL is set. Reads answer with the same
// shapes the real endpoints use but carry no records, so every page renders its layout
// empty. Anything that would create, run, export or e-mail something is refused.

export const NOT_CONNECTED = 'No data source connected. Set VITE_API_URL to connect a backend.'

const kpi = (label, unit = '') => ({ label, unit, value: null })

const EMPTY_TRACKER_KPIS = {
  total: 0, healthy: 0, active_alarms: 0, avg_battery: null, avg_tracking_error: null,
  max_motor_current: null, min_battery: null, low_battery: 0, max_tracking_error: null,
  mode_distribution: {},
}

// First match wins. `url` is the request path without its query string.
const READS = [
  [/\/dashboard\/kpis$/, () => ({
    today_energy:      kpi("Today's Energy", 'MWh'),
    current_power:     kpi('Current Power', 'MW'),
    performance_ratio: kpi('Performance Ratio', '%'),
    availability:      kpi('Availability', '%'),
    monthly_energy:    kpi('Monthly Energy', 'MWh'),
    inverters_running: kpi('Inverters Running'),
    grid_frequency:    kpi('Grid Frequency', 'Hz'),
    module_temp:       kpi('Module Temp', '°C'),
  })],
  [/\/dashboard\/alarms$/, () => ({ alarms: [] })],
  [/\/analytics\/overview$/, params => ({
    range: { from: params.from_date || '', to: params.to_date || '' },
    equipment_options: [],
    kpis: {
      today_energy:  kpi('Latest Day Energy', 'MWh'),
      period_energy: kpi('Period Energy', 'MWh'),
      avg_pr:        kpi('Average PR', '%'),
      avg_cuf:       kpi('Average CUF', '%'),
      availability:  kpi('Availability', '%'),
      peak_power:    kpi('Peak Power', 'MW'),
    },
  })],
  [/\/(equipment-types|equipment-list|tags|saved-reports|schedules|runs)$/, () => []],
  [/\/tracker\/ids$/, () => ({ tracker_ids: [], params: [], count: 0 })],
  [/\/isolator\/[^/]+\/status$/, () => ({ timestamp: null, kpis: EMPTY_TRACKER_KPIS, trackers: [] })],
  [/\/scheduled\/config$/, () => ({ recipient: '', smtp_configured: true, missing_vars: [] })],
  [/\/(mail-quota|count|data-window)$/, () => null],
  [/\/forecast\/(status|latest|next-day)$/, () => ({
    available: false,
    weather: { configured: false, reason: 'No data source is connected.' },
  })],
  [/./, () => ({ rows: [], columns: [], data: [], items: [], points: [], devices: [], total: 0 })],
]

// POST endpoints that only read.
const READ_POSTS = /\/(data|summary|merged\/page|tags\/availability)$/

/** axios adapter: resolves reads with empty payloads, rejects everything else. */
export function emptyAdapter(config) {
  const url = String(config.url).split('?')[0].replace(/\/$/, '')
  const isRead = config.method === 'get' || (config.method === 'post' && READ_POSTS.test(url))
  if (!isRead || config.responseType === 'blob') return Promise.reject(new Error(NOT_CONNECTED))

  const [, build] = READS.find(([pattern]) => pattern.test(url))
  return Promise.resolve({
    data: build(config.params || {}), status: 200, statusText: 'OK', headers: {}, config,
  })
}
