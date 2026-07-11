#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP_DIR="$(mktemp -d "$ROOT/.smoke.XXXXXX")"
PROJECT_DIR="$TMP_DIR/project"
COOKIE_JAR="$TMP_DIR/cookies.txt"
SESSION_DIR=""

cleanup() {
  if [[ -n "$SESSION_DIR" && -d "$SESSION_DIR" ]]; then
    "$ROOT/scripts/stop-server.sh" "$SESSION_DIR" >/dev/null 2>&1 || true
  fi
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

mkdir -p "$PROJECT_DIR"
START_JSON="$($ROOT/scripts/start-server.sh --project-dir "$PROJECT_DIR" --idle-timeout-minutes 1 --background)"

mapfile -t INFO < <(node -e '
  const info = JSON.parse(process.argv[1]);
  if (info.error) throw new Error(info.error);
  console.log(info.port);
  console.log(info.url);
  console.log(info.screen_dir);
  console.log(info.state_dir);
' "$START_JSON")

PORT="${INFO[0]}"
URL="${INFO[1]}"
SCREEN_DIR="${INFO[2]}"
STATE_DIR="${INFO[3]}"
SESSION_DIR="$(dirname "$STATE_DIR")"

[[ "$URL" == *"?key="* ]]
[[ -f "$STATE_DIR/server-info" ]]
[[ ! -f "$STATE_DIR/server-stopped" ]]

BARE_STATUS="$(curl --silent --output /dev/null --write-out '%{http_code}' "http://localhost:$PORT/")"
[[ "$BARE_STATUS" == "403" ]]

curl --silent --show-error --cookie-jar "$COOKIE_JAR" "$URL" >/dev/null
printf '<h2 id="smoke-screen">Smoke screen</h2>\n' > "$SCREEN_DIR/smoke.html"

for _ in {1..30}; do
  PAGE="$(curl --silent --show-error --cookie "$COOKIE_JAR" "http://localhost:$PORT/")"
  if [[ "$PAGE" == *"Smoke screen"* ]]; then
    break
  fi
  sleep 0.1
done

[[ "$PAGE" == *"Smoke screen"* ]]
[[ "$PAGE" == *"Brainstorming v1.0.0"* ]]
[[ "$PAGE" != *"primeradiant"* ]]
[[ "$PAGE" != *"Superpowers"* ]]

STOP_JSON="$($ROOT/scripts/stop-server.sh "$SESSION_DIR")"
[[ "$STOP_JSON" == *'"status": "stopped"'* ]]
[[ -f "$STATE_DIR/server-stopped" ]]
[[ ! -f "$STATE_DIR/server-info" ]]

SESSION_DIR=""
printf 'smoke test passed\n'
