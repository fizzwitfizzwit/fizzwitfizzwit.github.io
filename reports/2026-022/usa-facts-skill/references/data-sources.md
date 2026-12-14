# Data sources — access paths, auth, verified status

Compiled 2026-12-11/12 from official pages + 24 live probes (responses saved).
Citations: `src-NN` = saved `research/src-NN-*.txt` (first line = URL);
`api-tests/…` = saved probe response (index `_manifest.tsv`).
Status: ✅ keyless verified · 🔑 free key required · 📄 files only · ⚠️ limitation.
APIs change — re-verify before relying on a path.

## FRED — US/international macro time series
- **Keyless ✅ (2026-12-12):** `fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE` → full-history CSV (monthly UNRATE ≈ 14 KB). Helper `scripts/fetch_fred.py`.
- **REST 🔑:** `api.stlouisfed.org/fred/series/observations?series_id=…&api_key=***&file_type=json`. Free 32-char key: fred.stlouisfed.org/docs/api/api_key.html. No key → 400 (api-tests/fred-nokey.txt).
- **Examples:** UNRATE, CPIAUCSL, GDPC1 (UNRATE CSV verified to 2026-11). **Quirk:** `/series/<id>` HTML unreachable from test network; docs + CSV fine.
- **Src:** src-01, src-02.

## BLS — labor: CPI, jobs, wages, productivity
- **Keyless ✅ (2026-12-12):** v1 GET `api.bls.gov/publicAPI/v1/timeseries/data/{ID}` (≤10 y, ≤25 series/req, 200 verified); v2 POST `…/v2/timeseries/data/` JSON `{seriesid[],startyear,endyear}` — docs say register, but small keyless queries work; keyless caps each request at 10 y with SILENT truncation (helper auto-chunks). Bulk `download.bls.gov/pub/time.series/` → 200 (stage-1 403 transient).
- **Examples:** LNS14000000 unemployment (2026-11 = 4.0%), CES0000000001 nonfarm employment, CUUR0000SA0 CPI-U NSA.
- **Quirks:** footnote 9 = unavailable (value `-`); 1-day publication→API lag; registered ≤20 y, ≤50 series, 500 q/day.
- **Src:** src-03, src-04, src-37.

## BEA — GDP, national & regional accounts, personal income
- **🔑:** ONE URI `apps.bea.gov/api/data?method=…` — `GETDATASETLIST`, `GetData`, `GetParameterList`, `GetParameterValues(Filtered)`. Free 36-char UserID: apps.bea.gov/API/signup/. Verified 2026-12-12: invalid UserID → 200 with `APIErrorCode 1` (api-tests/bea-badkey.txt).
- **Trap:** omitting `UserID` returns an EMPTY 200 — always send it.
- **Example:** `…?UserID=KEY…&method=GetData&datasetname=Regional&TableName=CAINC4&LineCode=30&GeoFIPS=COUNTY&Year=2023`; `datasetname=GDP` national.
- **Quirk:** old user-guide URL 404s; PDF at `apps.bea.gov/api/_pdf/bea_web_service_api_user_guide.pdf` (src-36). **Src:** src-05, src-06, src-36.

## IRS SOI — tax statistics by income class, business, nonprofits
- **📄 No REST API.** Study pages on irs.gov + downloadable Excel/CSV/PDF tables, release calendar. Direct files work: Data Book `irs.gov/pub/irs-pdf/p55b.pdf` (verified 2026-12-12; range request → 206, check `Content-Range`).
- **Quirk:** pages are JS-heavy Drupal — pull file URLs from raw HTML. **Src:** src-07, src-31.

## Census — population, ACS, housing, permits, businesses
- **🔑 key REQUIRED every query (verified 2026-12-12):** `api.census.gov/data/{year}/{dataset}/?get=VARS&for=GEO&key=KEY`. Keyless → redirect to `missing_key.html` (api-tests/census-acs5-keyless.json). Free key: api.census.gov/data/key_signup.html. Helper `scripts/fetch_census.py` (exit 2 + signup instructions w/o key).
- **Examples:** `2023/acs/acs5?get=NAME,B01003_001E&for=state:26`; `2020/dec/dhc`; `2023/pep/population`. **Src:** src-08, src-09, src-30.

## NCHS/CDC — deaths, births, health surveys
- **WONDER API ✅ (verified 2026-12-12, real data):** POST form `request_xml` (file contents) + `accept_datause_restrictions=true` to `wonder.cdc.gov/controller/datarequest/{DB-ID}`. Response ≈120 KB result-form XML; data in `<data-table>` `<r>/<c>` rows. D76 = Underlying Cause of Death, now **1999–2020** (help page stale). National data only via API. **≥15 s between requests or 429.** Docs: wonder.cdc.gov/wonder/help/wonder-api.html.
- **data.cdc.gov Socrata ✅ keyless:** catalog `/api/catalog/v1?q=…`, rows `/resource/{id}.json` (e.g. `muzy-jte6`), metadata `/api/views/{id}.json`. Some entries are deleted-view ghosts.
- **Quirk:** CDC/Akamai 403s some non-browser UAs — send a plain/browser UA. **Src:** src-11, src-26, src-25.

## NCES — schools, NAEP, education finance
- **📄 No general API.** Tools: DataLab, NAEP data tools, Digest of Education Statistics tables, Common Core of Data, school-finance tools — JS apps, but files download directly: Digest table verified 2026-12-12 (`…/digest/d22/tables/dt22_201.10.asp` → 200, ~273 KB HTML). Resolve table URLs from raw HTML. **Src:** src-12.

## USGS — earthquakes, water
- **Earthquakes ✅ (2026-12-12):** `earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=2&starttime=…` → 200 GeoJSON. Fair use.
- **Water ✅ (2026-12-12):** ⚠️ old `waterservices.usgs.gov` decommissions **2027-02-22**. New OGC API Features `api.waterdata.usgs.gov` — `/ogcapi/v1/collections/daily/items?limit=2` → 200; collections `daily`/`latest-continuous`; params `limit`, `datetime`, CQL2; optional free key (`X-Api-Key`) raises limits; publishes `llms.txt` + markdown docs. **Src:** src-13, src-14.

## NOAA — weather/alerts (NWS), climate records (NCEI)
- **NWS ✅ (2026-12-12):** `api.weather.gov` keyless but REQUIRES descriptive User-Agent; retry ~5 s when throttled. `GET /points/{lat},{lon}` → forecast office + gridpoints; then `/gridpoints/{office}/{x},{y}/forecast`. OpenAPI at `/openapi.json`.
- **NCEI CDO v2 🔑:** `ncei.noaa.gov/cdo-web/api/v2/{stations|datasets|data}` with `token` header; no token → 400 (verified). Limits 5 req/s, 10k req/day. Free token from CDO token page. **Src:** src-15, src-16.

## EPA — ambient air quality
- **AQS API 🔑:** base `aqs.epa.gov/data/api/` — `signup`, `metaData`, `list` (states/countiesByState/sitesByCounty), `monitors`, `sampleData` (site/county/state/CBSA/bbox), daily/quarterly/annual summary. Verified 2026-12-12: `metaData/isAvailable` → 200 keyless; `list/states` no key → 400 "variable is missing … email". Free account ([email removed]); `email=`+`key=` params; per-account daily limits.
- **Keyless bulk:** AirData `aqs.epa.gov/aqsweb/airdata/download_files.html`. **Src:** src-28, src-17.

## EIA — electricity, oil, gas, renewables
- **🔑 (verified 2026-12-12):** Open Data API v2 `api.eia.gov/v2/` e.g. `/v2/electricity/retail-sales/data?api_key=***&facets[stateid][]=CO&frequency=monthly`; v1→v2 ID translation `/v2/seriesid/{ID}`. No key → 403 `API_KEY_MISSING` + register URL; fake key → 403 `API_KEY_INVALID` (api-tests/eia-nokey.txt). Free key: eia.gov/opendata/register.php. Browse: eia.gov/opendata/ ("Browse the API").
- **Limits:** ≤5,000 rows/response (300 XML), total-count in header; aggressive scraping auto-suspends the key. **Src:** src-18, src-32.

## data.gov — discover federal datasets
- **⚠️ Catalog UI only:** `catalog.data.gov` (527,356 datasets, 2026-12-11). CKAN API `…/api/3/action/package_search` → 404 (verified, api-tests/datagov-ckan-404.txt); moved off CKAN. `api.data.gov` = GSA registry of 450+ federal APIs (discovery hub, not dataset API).
- **Pattern:** find the dataset on data.gov → fetch from the ORIGINATING agency (entries above). **Src:** src-19, src-29.

## Eurostat — EU country statistics
- **✅ keyless (2026-12-12):** Statistics 1.0 `ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{dataset}?format=JSON&lang=en` (probe `nama_10_gdp?geo=DE&time=2023` → 200). SDMX 2.1 `…/dissemination/sdmx/2.1/` single dataflow → 200; ⚠️ `/dataflow/ESTAT/all` is 35+ MB — query single flows.
- **Limits:** updates twice daily (11:00/23:00 CET); no versioning of past states. **Src:** src-20, src-27.

## OECD — international comparison
- **SDMX metadata ✅ keyless (2026-12-12):** `sdmx.oecd.org/public/rest/` — dataflows (1,557), DSDs, codelists → 200. Example DSD `datastructure/OECD.CFE.EDS/DSD_REG_ECO/2.4` (regional GDP; 8 dims FREQ.TERRITORIAL_LEVEL.REF_AREA.TERRITORIAL_TYPE.MEASURE.ACTIVITY.PRICES.UNIT_MEASURE). Single fetch: `curl -o dsd.xml https://sdmx.oecd.org/public/rest/datastructure/OECD.CFE.EDS/DSD_REG_ECO/2.4`.
- **Data ⚠️:** public-endpoint data queries → 404 NoResultsFound (all flows carry `NonProductionDataflow`; production host unresolvable from test network). Formats `jsondata`, `csvfile`, `csvfilewithlabels` (NOT `csvwithlabels`). Wrong dims → 404, not syntax error. **For data use Data Explorer UI** `data-explorer.oecd.org` (keyless, CSV/Excel). **Src:** src-21, api-tests/oecd-sdmx-dataflow-note.txt.

## USAFacts — consolidated government revenue/spending
- **✅ keyless (2026-12-12):** Data MCP (beta) `data.mcp.usafacts.org/mcp` — MCP over HTTP, POST JSON-RPC only (GET → 405), stateless, SSE responses, no key. Playbook: `list_sources()` → `get_source()` → `get_source_tools()` → `call_source_tool()`.
- **Quirk:** old GitHub repo `usafacts/data` gone (404); `api.usafacts.org` unresolvable — MCP is the only programmatic path. **Src:** src-34, src-33, src-24.
