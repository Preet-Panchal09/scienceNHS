# Repository hygiene

The repository should contain source, migrations, documentation, and intentional
public assets. Local analysis, build, and verification output should remain on
each contributor's machine.

## Generated directories

- `graphify-out/` is generated architecture-analysis output. In Codex, run
  `/graphify . --update` from the repository root to refresh an existing graph,
  or `/graphify .` to rebuild it. The report, graph data, cache, HTML, and
  Obsidian export are reproducible and must not be committed.
- `tmp/` contains disposable local render and inspection output, including PDF
  page images.
- `playwright-report/` and `test-results/` are browser-test artifacts.
- `.next/`, `out/`, `build/`, `coverage/`, and `node_modules/` are already
  excluded as framework, test, or dependency output.

The files in these directories may be deleted when they are no longer useful,
but cleanup is intentionally manual so no user-owned local evidence is removed
by a project script.

## Public assets are source files

Files under `public/` are deployed application content, not disposable build
output. Asset optimization may intentionally update them in place. Review those
binary changes and their visual quality before committing them; do not add a
broad image ignore rule.

## Removing previously tracked generated output

Adding a path to `.gitignore` does not untrack files that are already in Git.
After reviewing the exact target, a maintainer can preserve the local files and
remove only their index entries with:

```powershell
git rm -r --cached -- graphify-out
```

Review `git status --short` before committing. The command stages repository
deletions but does not delete the local `graphify-out/` directory.

## Secret and size checks

- Commit `.env.example` with blank or obviously public sample values only.
- Never commit `.env.local`, private keys, service-role keys, webhook secrets,
  Resend keys, or newsletter signing secrets.
- Before a release commit, review the tracked file list for unexpected key or
  credential filenames and inspect the largest tracked files. Large files in
  `public/` can be legitimate, but generated reports and caches are not.
