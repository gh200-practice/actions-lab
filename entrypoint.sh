#!/bin/sh -l
keyword="$1"
max="$2"
case "$max" in
  ''|*[!0-9]*) echo "::error::max-count must be a number"; exit 1 ;;
esac
matches=$(grep -rnF -e "$keyword" .)
if [ $? -gt 1 ]; then
  echo "::error::grep failed"
  exit 1
fi
kept=$(printf '%s\n' "$matches" | grep -v -e '^\./\.git/' -e '^\./node_modules/')
if [ $? -gt 1 ]; then
  echo "::error::grep failed"
  exit 1
fi
count=$(printf '%s\n' "$kept" | grep -c .)
if [ $? -gt 1 ]; then
  echo "::error::grep failed"
  exit 1
fi
echo "count=$count" >> "$GITHUB_OUTPUT"
if [ "$count" -gt "$max" ]; then
  echo "::error title=Too many matches::Found $count lines, allowed $max"
  exit 1
fi
echo "::notice::Found $count matching lines (allowed $max)"
