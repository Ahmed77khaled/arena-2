#!/usr/bin/env bash
set -euo pipefail
repo=Ahmed77khaled/arena-2
test "$GITHUB_REPOSITORY" = "$repo"
name=s18-story-clarity-evidence
tag="evidence-s18-story-clarity-${SOURCE_SHA:0:12}-$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT"
scratch=$(mktemp -d)
entry=$(gh api "repos/$repo/actions/runs/$GITHUB_RUN_ID/artifacts" |
  jq -ce --arg name "$name" '.artifacts | map(select(.name == $name and .expired == false)) | max_by(.created_at)')
id=$(jq -r .id <<< "$entry")
file="$scratch/$name.zip"
gh api "repos/$repo/actions/artifacts/$id/zip" > "$file"
size=$(stat -c%s "$file")
sha=$(sha256sum "$file" | cut -d' ' -f1)
test "$size" = "$(jq -r .size_in_bytes <<< "$entry")"
test "sha256:$sha" = "$(jq -r .digest <<< "$entry")"
unzip -tq "$file"
test "$(unzip -p "$file" candidate-sha.txt)" = "$SOURCE_SHA"
test "$(unzip -p "$file" base-sha.txt)" = "$BASE_SHA"
branch=codex/qa-evidence
git fetch --no-tags origin "refs/heads/$branch"
work="$scratch/evidence"
git worktree add --detach "$work" FETCH_HEAD
git -C "$work" config user.name github-actions
git -C "$work" config user.email '41898282+github-actions[bot]@users.noreply.github.com'
path="EVIDENCE/s18-story-clarity/$SOURCE_SHA/$GITHUB_RUN_ID"
mkdir -p "$work/$path"
unzip -p "$file" summary.json > "$work/$path/summary.json"
cp tools/s18-browser.mjs "$work/$path/"
jq -n --arg source "$SOURCE_SHA" --arg hosting "$BASE_SHA" --arg runner "$GITHUB_SHA" --arg tag "$tag" \
  --argjson id "$id" --argjson bytes "$size" --arg sha "$sha" --arg expiry "$(jq -r .expires_at <<< "$entry")" \
  --arg runUrl "https://github.com/$repo/actions/runs/$GITHUB_RUN_ID" --arg release "https://github.com/$repo/releases/tag/$tag" \
  '{sourceSha:$source,baseSha:$hosting,qaWorkflowSha:$runner,runUrl:$runUrl,artifact:{id:$id,bytes:$bytes,sha256:$sha,expiresUtc:$expiry},
    releaseTag:$tag,releaseUrl:$release,qaOnlyWorkflow:true}' > "$work/$path/manifest.json"
git -C "$work" add -- "$path"
git -C "$work" diff --cached --check
git -C "$work" commit -m 'Record S18 story clarity evidence'
evidenceSha=$(git -C "$work" rev-parse HEAD)
git -C "$work" tag "$tag" "$evidenceSha"
git -C "$work" push --atomic origin "$evidenceSha:refs/heads/$branch" "refs/tags/$tag"
test "$(git -C "$work" ls-remote origin "refs/tags/$tag" | cut -f1)" = "$evidenceSha"
printf 'S18 narrative QA for exact source %s. Before and after screenshots, measured reveal ordering and pixel comparisons.\n' "$SOURCE_SHA" > "$scratch/notes.md"
gh release create "$tag" "$file" --repo "$repo" --verify-tag --prerelease --latest=false \
  --title "S18 story clarity QA evidence" --notes-file "$scratch/notes.md"
gh api "repos/$repo/releases/tags/$tag" | jq -e --arg sha "sha256:$sha" --arg name "$name.zip" --argjson size "$size" \
  '.prerelease and (.draft == false) and any(.assets[]; .name == $name and .digest == $sha and .size == $size and .state == "uploaded")'
printf 'Evidence commit %s, artifact %s verified.\n' "$evidenceSha" "$id"
