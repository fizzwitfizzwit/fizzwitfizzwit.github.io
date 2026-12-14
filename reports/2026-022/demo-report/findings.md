# Findings — US unemployment since 2000, and US vs EU-27

Computed by `analysis.py` on 2026-12-12 from the saved CSVs in `data/`. Every number below is rounded to 1 decimal (percent); the report states these exact values.

## Data provenance
- BLS LNS14000000 (monthly unemployment rate; identical to FRED UNRATE in every overlapping month), 2000-01..2026-11, 322 monthly observations (2025-10 unavailable at source — BLS footnote 9: 'Data unavailable due to the 2025 lapse in appropriations'; FRED shows the month blank) — `data/unrate_bls.csv` (fetched 2026-12-12 via skill `fetch_bls.py`, v2 API keyless).
- FRED UNRATE (mirror of the same BLS series), 322 overlapping months — `data/unrate_fred.csv` (fetched 2026-12-12 via skill `fetch_fred.py`, keyless CSV path). Cross-check: max |BLS − FRED| = 0.0 pp (identical).
- FRED USREC (NBER recession months) — `data/usrec_fred.csv` (fetched 2026-12-12).
- Eurostat une_rt_m, EU-27 aggregate (geo EU27_2020), total, seasonally adjusted, % of labour force, 2000-01..2026-10, 322 months — `data/eurostat_unrate_eu27.csv` (fetched 2026-12-12, dataset updated 2026-12-02).

## Q1 — US unemployment since 2000 and across recessions
- Latest reading: **4.0%** (2026-11).
- 2000-2026 average: **5.6%**; range 3.4% (2023-04) to 14.8% (2020-04).
- Three recessions since 2000 (NBER months via FRED USREC):
  1. **2001-04 .. 2001-11** (8 months): pre-recession level 4.2% -> peak **6.3%** (2003-06); back to/below pre-recession level by 2017-10 (172 months after the peak).
  2. **2008-01 .. 2009-06** (18 months): pre-recession level 4.8% -> peak **10.0%** (2009-10); back to/below pre-recession level by 2016-01 (75 months after the peak).
  3. **2020-03 .. 2020-04** (2 months): pre-recession level 3.6% -> peak **14.8%** (2020-04); back to/below pre-recession level by 2022-07 (27 months after the peak).
- Peak deepened each cycle: 6.3% (2001) -> 10.0% (2007-09) -> 14.8% (2020).
- The 2020 shock was the shortest (2 recession months) and the deepest (peak 14.8% vs 10.0% in 2007-09).
- US rate exceeded the EU-27 rate in only 11 of 321 months: 2009-05 (9.4% vs 9.2%), 2009-06 (9.5% vs 9.3%), 2009-09 (9.8% vs 9.7%), 2009-10 (10.0% vs 9.7%), 2009-11 (9.9% vs 9.8%), 2020-04 (14.8% vs 6.8%), 2020-05 (13.2% vs 7.0%), 2020-06 (11.0% vs 7.4%), 2020-07 (10.2% vs 7.7%), 2020-08 (8.4% vs 7.8%), 2020-09 (7.8% vs 7.7%).

## Q2 — US vs EU-27
- Latest readings: US **4.0%** (2026-11) vs EU-27 **6.2%** (2026-10). Latest same-month gap (2026-10): US 4.1% vs EU-27 6.2% = -2.1 pp.
- 321 overlapping months (2000-01..2026-10): US average 5.6%, EU-27 average 8.6%, mean gap -3.0 pp.
- US below EU-27 in 307 months, above in 11, tied in 3.
- EU-27 range: 5.8% (2024-10) to 11.7% (2013-01).
- 2020 shock: US peak 14.8% (2020-04) vs EU-27 peak 7.8% (2020-08); pre-2020 level US 3.6% / EU 6.7%; US back to pre-2020 level by 2022-07, EU-27 by 2021-10.

## Notes for fact-check
- All rates are percent, seasonally adjusted (Eurostat series per its metadata), 1 decimal place.
- 2025-10 is absent from the US series at source (BLS footnote 9: 'Data unavailable due to the 2025 lapse in appropriations'); means, peaks and comparisons use the 322 available months.
- 'Back to pre-recession level' = first month at or below the mean of the 3 months before the NBER start.
- Recessions listed are those with USREC=1 months since 2000; USREC marks recession months, not NBER peak/trough dates exactly.
- Eurostat EU-27 aggregate is computed by Eurostat from national data; vintage per dataset 'updated' field (2026-12-02).
