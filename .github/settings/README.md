# GitHub settings

These files record the repository settings that live on GitHub, not in git. GitHub does not read them. Change a setting on GitHub, then update the file here in the same pull request.

| File                | Setting                                                                                                                                                                                                                                             | Where it lives on GitHub               |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `repo.json`         | Squash merge only, the PR title and body become the commit, branches are deleted after merge, and branch updates are allowed                                                                                                                        | **Settings → General → Pull Requests** |
| `ruleset-main.json` | `main` accepts changes only through a squash-merged pull request and blocks force-pushes and deletion. It requires no approvals and no status checks, and sets `require_extra_approval_for_unattributed_changes`. Repository admins can bypass it. | **Settings → Rules → Rulesets → main** |

## Apply the settings

Applying them needs **admin** access to the repository. A collaborator with write access gets a 403 error. With the GitHub CLI signed in as an admin, run:

```bash
just github-settings
```

To target another repository, pass its name: `just github-settings owner/repo`. The recipe updates the merge settings, then updates the `main` ruleset if the repository has one, or creates it.

## Export the current settings

To refresh these files from GitHub after you change a setting there:

```bash
just github-settings-export
```
