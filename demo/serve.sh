#!/usr/bin/env bash
# Run from project root so ../data/ paths resolve for the demo.
cd "$(dirname "$0")/.." || exit 1
echo "Open http://localhost:8080/demo/"
python3 -m http.server 8080
