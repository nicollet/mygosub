+++
title = 'Querying Parquet vs Prometheus TSDB Through Thanos'
date = 2026-12-11T12:00:00Z
draft = false
tags = ['prometheus', 'parquet', 'thanos', 'benchmark']
+++

The [first post](parquet-thanos) compares storage size when moving from a Prometheus
TSDB to Parquet files. What about the impact on queries?

We build a small local benchmark with three query paths over the same data:

```text
Prometheus :9090 ── sidecar :10901 ──────────────────── Thanos Querier :10912
Prometheus :9090 ── thanos-promql-connector :8081 ───── Thanos Querier :10962
parquet/         ── thanos-parquet-gateway :9001 ────── Thanos Querier :10922
```

| Name in results | Path |
|---|---|
| `querier-tsdb` | Thanos Querier → Thanos sidecar → Prometheus |
| `querier-promql-connector` | Thanos Querier (distributed) → thanos-promql-connector → Prometheus HTTP API |
| `querier-parquet` | Thanos Querier (distributed) → thanos-parquet-gateway gRPC |

The connector and Parquet Queriers both run with `--query.mode=distributed`, so
they push subqueries into a leaf QueryAPI implementation instead of pulling
every series into the Querier.

Everything runs locally with podman host networking. The Parquet files are read
from the local filesystem for now; MinIO/S3 is a later step.

There is a GitHub repository if anyone wants to reproduce locally. I tried this on a
10-year-old Debian Linux laptop. Feel free to check it out.

## Setup

- 12 hours of natural-traffic synthetic data: 25,000 concurrent series,
  36,000,000 nominal samples, 28,489 distinct series after pod churn.
- Time window: **2026-11-27 12:00 → 2026-11-28 00:00 UTC**
  (`1795780800 → 1795824000`), step `30s`; instant queries run at
  2026-11-27 18:00 UTC (`1795800000`).
- Prometheus `3.16.0`.
- Thanos `v0.39.0`.
- `thanos-parquet-gateway` at commit `7f86e0e`, with the local
  `--convert.allow-partial-days` patch so the 12-hour window is not dropped.
- `thanos-promql-connector` at commit `ff7bd8b`.

## Queries and method

The benchmark runs 2 warm-up requests and 10 measured requests per path and
query, sequentially, against a warm OS cache. We report p50 and p95 latency.

| Query | Type | Expression |
|---|---|---|
| `count` | instant | `count(api_requests_total)` |
| `one-series` | instant | `api_requests_total{pod="pod-10002"}` |
| `one-series-range` | 12h range | `api_requests_total{pod="pod-10002"}` |
| `sum-rate` | 12h range | `sum(rate(api_requests_total[5m]))` |
| `by-service` | 12h range | `sum by (service) (rate(api_requests_total[5m]))` |

`pod-10002` is a series present across the whole window.

## Results

### Instant queries

| Query | TSDB p50 | p95 | Connector p50 | p95 | Parquet p50 | p95 |
|---|---:|---:|---:|---:|---:|---:|
| `count` | 398 ms | 414 ms | **187 ms** | 243 ms | 224 ms | 236 ms |
| `one-series` | **0.89 ms** | 1.25 ms | 1.26 ms | 1.53 ms | 5.47 ms | 6.32 ms |

### Range queries

| Query | TSDB p50 | p95 | Connector p50 | p95 | Parquet p50 | p95 |
|---|---:|---:|---:|---:|---:|---:|
| `one-series-range` | **2.56 ms** | 3.77 ms | 6.23 ms | 7.10 ms | 9.64 ms | 10.85 ms |
| `sum-rate` | 10.565 s | 10.722 s | 11.673 s | 12.415 s | **4.561 s** | 4.859 s |
| `by-service` | 11.239 s | 11.356 s | 11.267 s | 11.589 s | **4.852 s** | 5.188 s |

## Correctness

Same queries, same data, same result (ish).
The small TSDB differences come from where PromQL is evaluated, but nothing that
would make it diverge from a production Prometheus setup.

## Conclusions

### 1. Distributed mode is what enables pushdown

Parquet Queriers use `--query.mode=distributed`.
In distributed mode the Querier sends subqueries to a leaf QueryAPI endpoint:

- the connector forwards them to Prometheus over HTTP;
- the Parquet gateway evaluates them against Parquet files.

### 2. Simple and instant queries still favor Prometheus

For a single series, the TSDB path is fastest, but we are still in the same sub-second range.

| Query | TSDB | Connector | Parquet |
|---|---:|---:|---:|
| `one-series` | **0.89 ms** | 1.26 ms | 5.47 ms |
| `one-series-range` | **2.56 ms** | 6.23 ms | 9.64 ms |

`count(api_requests_total)` is the exception:

| Path | p50 | p95 |
|---|---:|---:|
| Connector | **187 ms** | 243 ms |
| Parquet | 224 ms | 236 ms |
| TSDB | 398 ms | 414 ms |

The connector pushes `count` into Prometheus, which does the counting
internally. The TSDB Querier path has to enumerate the matching series through
StoreAPI, which is more expensive than returning a single number.

But we are still within the sub-second range.

### 3. Full-range aggregations are where Parquet shines

Scanning 12 hours and 25k series:

| Query | TSDB | Connector | Parquet |
|---|---:|---:|---:|
| `sum-rate` | 10.565 s | 11.673 s | **4.561 s** |
| `by-service` | 11.239 s | 11.267 s | **4.852 s** |

The distributed Parquet Querier is **2.3× faster than the TSDB path**.

### 4. Summary

**Parquet is the clear win for full-range scans, TSDB still
wins selective queries, and the PromQL connector is a useful pushdown bridge for
operations that benefit from doing work inside Prometheus**.

Parquet is then really useful for historical data, which will naturally see
long-range and aggregated queries, leaving the short term to the Prometheus
servers.

Based on those results, I would seriously consider enabling Parquet with Thanos in
production.

## What's next

This is a warm-cache, local-filesystem benchmark. Those follow-ups can be tried:

- repeat it against MinIO/S3,
- measure cold-cache and concurrent queries,
- add more selective and label-heavy queries,
- and test with a larger, noisier dataset.

We could also investigate other ways of compressing the values, the timestamps,
and the labels. Stay tuned for the next experiments!
