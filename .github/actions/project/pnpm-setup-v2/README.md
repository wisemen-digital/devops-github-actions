# pnpm/setup v2 compatibility patch

This distribution is built from [pnpm/setup v2.1.0](https://github.com/pnpm/setup/tree/703c52620218391530e48b9e8870d5c0082e1b9b). The source change is in [read-only-prune.patch](read-only-prune.patch). It skips `pnpm store prune` when the caller opts in with `skip-read-only-pnpm-prune` and a `pull_request` job has the effective GitHub Actions cache mode `read`. The upstream installer, verification cache, store keys, restoration order and save logic are identical. The checked-in bundle lets the runner use it directly.

To reproduce the bundle from this directory, run the following in a shell with Git and pnpm installed.

```sh
action_dir=$PWD
source_dir=$(mktemp -d)
git clone https://github.com/pnpm/setup.git "$source_dir"
git -C "$source_dir" checkout --detach 703c52620218391530e48b9e8870d5c0082e1b9b
git -C "$source_dir" apply "$action_dir/read-only-prune.patch"
pnpm --dir "$source_dir" install --frozen-lockfile
pnpm --dir "$source_dir" run build
cmp "$source_dir/dist/index.js" "$action_dir/dist/index.js"
```

The upstream v3 `save-cache` input supports restore-only jobs, but v3 uses a different store key format. A migration would need a matching warmer and a separate performance comparison.
