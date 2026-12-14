# Toolbox — the free-software analysis stack

All free software; tested 2026-12-12 (Python 3.12) against live endpoints
(results table at the bottom).

## The stack

| tool | role |
|---|---|
| Python 3 | everything below |
| pandas | load, clean, merge, group, resample |
| duckdb | in-process SQL over CSV/Parquet; big files, joins, windows |
| numpy | arrays, rolling stats behind pandas |
| requests | the fetch helpers' only non-stdlib dependency |
| matplotlib | report-quality PNG/SVG/PDF via `../scripts/chart_style.py` |
| seaborn | statistical themes/palettes on matplotlib |
| plotly | hover/zoom charts, HTML embedding |
| Jupyter | optional exploration only |

Install once, system-wide:

```bash
pip install --break-system-packages pandas matplotlib numpy requests plotly seaborn duckdb
```

## When to use what

**pandas vs DuckDB.** pandas when data fits in memory (a few hundred MB) and the
work is series manipulation: resampling, rolling windows, small merges, pivots.
DuckDB for multi-GB CSV/Parquet, SQL-style work, window functions (lags,
rank-over, running totals) or real multi-table joins — it reads files in place
(`SELECT * FROM read_csv_auto('big.csv')`), spills to disk, 5-50x faster there.
They interoperate: `duckdb.sql("...").df()` → DataFrame; `duckdb.register("df", df)` → SQL.

**matplotlib vs plotly.** matplotlib (via `chart_style.py`) is the default for
PDFs and static reports: deterministic, full control, no browser. plotly for
figures readers *manipulate* (hover/zoom/toggle) and HTML embedding
(`fig.write_html(..., include_plotlyjs="cdn")`). Report → matplotlib;
interactive explainer → plotly.

**Jupyter vs scripts.** Jupyter for exploration only. Deliverables are scripts so
results are reproducible and citable; move a working exploration into a script.
Never let a notebook cell be the only place a number exists.

## Patterns

**Fetch → save raw → never re-fetch for charts.** Every fetch writes a CSV into
the project; charts and reports read the saved file, so output stays reproducible
even if the API changes or disappears. All helpers take `--out FILE`.

**Clean once, at load.** 1) parse dates
(`pd.to_datetime(..., errors="coerce")`), sort; 2) coerce values
(`pd.to_numeric`) — missing codes `.`, `-`, `N.A.`, `(D)` → NaN, never 0;
3) drop/flag footnote rows (BLS footnote 9 = unavailable); 4) check the range
against known bounds (unemployment 0-20%, …) and print `df.describe()`.

**Merge on a canonical key.** Normalize each frame to a common date column and
frequency (`df.resample("MS").mean()`/`.last()`, date as index), then
`pd.merge(..., on="date", how="outer", indicator=True)`. Inspect `_merge` for
left_only/right_only before plotting — a silent inner join dropping a year is the
classic multi-source bug. DuckDB: `FULL OUTER JOIN ... USING (month)`.

**One source of truth per number.** Derived numbers live in one place (a column
or small module) that charts and text both cite — this is what makes
fact-checking possible (chart ↔ CSV ↔ text must agree; see the
`cited-data-charts`/`verify-numbers-pipeline` skills).

**Chart hygiene.** All figures go through `../scripts/chart_style.py`
(`use_style()`, `PALETTE`, `annotate_value()`, `source_note()`,
`save_fig(fig, path, dpi=200)`): one colorblind-safe look, source line on every
figure. Rules: `visualization-guide.md`.

## Helper scripts (tested 2026-12-12, live endpoints)

| script | auth | test result |
|---|---|---|
| `fetch_bls.py IDS... START END --out F` (auto-chunks the ≤10y keyless limit) | none | PASS — LNS14000000 2015-2025 → 131 rows; 2025-10 correctly skipped (footnote 9) |
| `fetch_fred.py SERIES --out F` (keyless full history via fredgraph.csv) | none | PASS — UNRATE → 946 rows 1948-01..2026-11; bad ID → readable 404, exit 1 |
| `fetch_census.py YEAR DATASET --get V --for G --out F` | **free key required** (`CENSUS_API_KEY`) | PASS (graceful) — no key → exit 2 + signup instructions; invalid key → readable error |
| `chart_style.py` (style module: `use_style`, `PALETTE`, `annotate_value`, `source_note`, `save_fig`) | — | PASS — exercised end-to-end by `tests/test.sh` (fetch → chart → PNG) |

All helpers: `--help`, exit 0 on success, readable one-paragraph error message,
descriptive User-Agent, 60-120 s timeouts. OECD needs no helper: SDMX metadata is
a plain GET (`data-sources.md`); data queries 404 from restricted networks.
