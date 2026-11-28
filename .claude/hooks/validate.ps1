# validate.ps1 — Windows version of the reel's validate-bash.sh hook.
# Wired up in .claude/settings.json as a PreToolUse hook for Bash and PowerShell.
# It reads the tool input from stdin as JSON and blocks destructive commands.
# Keep it simple: exit 0 to allow, exit non-zero / output JSON to block.
$hookInput = [Console]::In.ReadToEnd()
if ($hookInput -match 'rm -rf\s+/' -or $hookInput -match 'git push (-f|--force)' -or
    $hookInput -match '\b(Remove-Item|rm|ri|del)\b(?=.*-Recurse\b)(?=.*-Force\b)') {
  Write-Output '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"Blocked: destructive command"}}'
  exit 0
}
exit 0
