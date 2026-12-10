#!/usr/bin/env bash

wait_for_preview() {
  local url=$1
  for attempt in {1..50}; do
    if curl --silent --fail --output /dev/null "$url"; then return 0; fi
    sleep 0.2
  done
  printf 'Preview failed at %s\n' "$url" >&2
  return 1
}
