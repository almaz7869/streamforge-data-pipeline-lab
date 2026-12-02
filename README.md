# StreamForge — Data Pipeline Lab

StreamForge is a small portfolio project showing an end-to-end retail event data pipeline. The live page includes a pipeline run simulation, data quality checks, channel aggregation, a warehouse table preview, and CSV export.

## Pipeline design

```text
JSONL event files → schema and business validation → quarantine invalid rows
                  → UTC normalization → event_id deduplication → Parquet warehouse table
                  → analytics.fact_retail_events (partitioned by event_date)
```

The dashboard uses deterministic sample records in the browser. It is a demonstrator of pipeline concepts, not a connection to a live cloud warehouse or production data source.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static file server.

## Deploy

This is a static site and can be hosted on GitHub Pages. The repository includes a GitHub Actions workflow to publish the project from the `main` branch.

## Skills demonstrated

- Batch ingestion and pipeline stage orchestration
- Schema and business-rule validation with quarantine counts
- Event key deduplication and timestamp normalization
- Warehouse-oriented output, date partitioning, and analytics aggregation
- CSV export and a responsive operational dashboard
