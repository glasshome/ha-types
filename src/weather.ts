// ============================================
// WEATHER FORECAST TYPES
// ============================================
/** One row of a `weather/subscribe_forecast` push, as `_convert_forecast` in Home Assistant 2026.10.2 `weather/__init__.py` sends it. */
export interface HassForecast {
  datetime: string;
  condition?: string | null;
  /** The day's high when the row also has `templow`, else the row's own temperature (an NWS twice-daily night row). */
  temperature?: number | null;
  /** The day's low. */
  templow?: number | null;
  apparent_temperature?: number | null;
  dew_point?: number | null;
  humidity?: number | null;
  precipitation?: number | null;
  precipitation_probability?: number | null;
  pressure?: number | null;
  wind_bearing?: number | string | null;
  wind_speed?: number | null;
  wind_gust_speed?: number | null;
  cloud_coverage?: number | null;
  uv_index?: number | null;
  /** Set on twice-daily rows only. */
  is_daytime?: boolean | null;
}
