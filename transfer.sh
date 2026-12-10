#!/usr/bin/env bash
set -euo pipefail
repo=Ahmed77khaled/arena-2
tag=evidence-e4-b-desktop-integration-eb8bfe145f43
tag_commit=f09750d6fde240b0deb94b06d57a4831552e5faa
candidate=eb8bfe145f438ad5c354c680c26ef7cefd6f7bf9
release=476550144
artifact_id=16396477688
ci_name=desktop-integration-actions.zip
ci_digest=c24443d68ed0d23889c61d2f7fbc2aee483c021b765184691f52b0c1336adf4d
ci_size=161214068

test "$(gh api "repos/$repo/git/ref/tags/$tag" --jq .object.sha)" = "$tag_commit"
gh api "repos/$repo/releases/$release" | jq -e --arg tag "$tag" '.draft and .prerelease and .tag_name == $tag' >/dev/null
gh api "repos/$repo/actions/artifacts/$artifact_id" | jq -e --arg sha "sha256:$ci_digest" \
  '.expired == false and .digest == $sha and .workflow_run.id == 48527332598' >/dev/null

mkdir transfer
cd transfer
gh api "repos/$repo/actions/artifacts/$artifact_id/zip" > "$ci_name"
test "$(stat -c%s "$ci_name")" = "$ci_size"
printf '%s  %s\n' "$ci_digest" "$ci_name" | sha256sum -c
test "$(unzip -p "$ci_name" candidate-sha.txt)" = "$candidate"

if [[ ${1:-} == ci ]]; then
  gh release upload "$tag" --repo "$repo" "$ci_name"
  gh api "repos/$repo/releases/$release/assets?per_page=100" |
    jq -e --arg name "$ci_name" --arg digest "sha256:$ci_digest" --argjson size "$ci_size" \
      'any(.[]; .name == $name and .state == "uploaded" and .size == $size and .digest == $digest)' >/dev/null
  printf 'Verified and attached the exact Actions archive.\n'
  exit 0
fi

gh api "repos/$repo/releases/$release/assets?per_page=100" > assets.json
jq -rc '.[]' ../chunks.json | while IFS= read -r pack; do
  name=$(jq -r .archive <<< "$pack")
  digest=$(jq -r .sha256 <<< "$pack")
  size=$(jq -r .bytes <<< "$pack")
  jq -rc '.chunks[]' <<< "$pack" | while IFS= read -r chunk; do
    part=$(jq -r .name <<< "$chunk")
    part_digest=$(jq -r .sha256 <<< "$chunk")
    part_size=$(jq -r .bytes <<< "$chunk")
    part_id=$(jq -er --arg name "$part" --arg digest "sha256:$part_digest" \
      '.[] | select(.name == $name and .state == "uploaded" and .digest == $digest) | .id' assets.json)
    gh api -H 'Accept: application/octet-stream' "repos/$repo/releases/assets/$part_id" > part.bin
    test "$(stat -c%s part.bin)" = "$part_size"
    printf '%s  part.bin\n' "$part_digest" | sha256sum -c --status
    cat part.bin
  done > "$name"
  test "$(stat -c%s "$name")" = "$size"
  printf '%s  %s\n' "$digest" "$name" | sha256sum -c
done

gh release upload "$tag" --repo "$repo" desktop-integration-windows.zip e4-b-centering-evidence-public.zip
gh api "repos/$repo/releases/$release/assets?per_page=100" > uploaded.json
for name in "$ci_name" desktop-integration-windows.zip e4-b-centering-evidence-public.zip; do
  digest=$(sha256sum "$name" | cut -d' ' -f1)
  size=$(stat -c%s "$name")
  jq -e --arg name "$name" --arg digest "sha256:$digest" --argjson size "$size" \
    'any(.[]; .name == $name and .state == "uploaded" and .size == $size and .digest == $digest)' uploaded.json >/dev/null
done
jq -r '.[].chunks[].name' ../chunks.json | while IFS= read -r part; do
  id=$(jq -er --arg part "$part" '.[] | select(.name == $part) | .id' assets.json)
  gh api -X DELETE "repos/$repo/releases/assets/$id" --silent
done
printf 'Verified and attached all three exact archives to the evidence draft.\n'
