#!/bin/bash
# Blocks Claude from reading/writing/editing .env files —
# either directly or via Bash (cat, echo, cp, sed, etc.)

INPUT=$(cat)
TOOL_NAME=$(echo "$INPUT" | jq -r '.tool_name // empty')

ENV_PATTERN='\.env(\.[a-zA-Z]+)?($|[^a-zA-Z])'

case "$TOOL_NAME" in
  Read|Write|Edit|NotebookEdit)
    FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')
    if echo "$FILE_PATH" | grep -qE "$ENV_PATTERN"; then
      echo "Blocked: .env files are managed by developers only, not accessible to Claude." >&2
      exit 2
    fi
    ;;
  Bash)
    COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // empty')
    if echo "$COMMAND" | grep -qE "$ENV_PATTERN"; then
      echo "Blocked: this command touches a .env file. Ask the developer to handle env vars directly." >&2
      exit 2
    fi
    ;;
esac

exit 0