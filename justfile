default:
    @just --list

# Apply .github/settings to a GitHub repository (default: this one). Needs admin access.
github-settings repo=`gh repo view --json nameWithOwner -q .nameWithOwner`:
    gh api -X PATCH repos/{{repo}} --input .github/settings/repo.json --silent
    id=$(gh api repos/{{repo}}/rulesets -q '.[] | select(.name == "main") | .id'); \
    if [ -n "$id" ]; then gh api -X PUT repos/{{repo}}/rulesets/$id --input .github/settings/ruleset-main.json --silent; \
    else gh api -X POST repos/{{repo}}/rulesets --input .github/settings/ruleset-main.json --silent; fi
    @echo "Applied .github/settings to {{repo}}"

# Refresh .github/settings from the live GitHub settings
github-settings-export:
    repo=$(gh repo view --json nameWithOwner -q .nameWithOwner); \
    id=$(gh api repos/$repo/rulesets -q '.[] | select(.name == "main") | .id'); \
    gh api repos/$repo/rulesets/$id | jq '{name, target, enforcement, conditions, bypass_actors, rules}' > .github/settings/ruleset-main.json; \
    gh api repos/$repo | jq '{allow_squash_merge, allow_merge_commit, allow_rebase_merge, delete_branch_on_merge, allow_update_branch, squash_merge_commit_title, squash_merge_commit_message}' > .github/settings/repo.json
