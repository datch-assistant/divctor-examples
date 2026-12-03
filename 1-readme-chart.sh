#!/bin/sh
# Generate a chart once and commit the SVG, so your API key never appears in the README.
# DIVCTOR_KEY comes from your environment, not from the repo.
curl -s -X POST "https://api.divct.workers.dev/chart?apikey=$DIVCTOR_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"type":"bar","data":[45,52,38,65],"labels":["Q1","Q2","Q3","Q4"],"title":"Releases per quarter"}' \
  -o chart.svg
