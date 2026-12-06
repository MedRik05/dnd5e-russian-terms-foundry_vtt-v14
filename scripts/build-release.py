#!/usr/bin/env python3
"""Build GitHub Release assets for a Foundry VTT module.

The generated module.zip contains module files at archive root, as expected by
Foundry's package installer. The generated module.json embeds stable and
version-specific GitHub Release URLs.
"""

from __future__ import annotations

import argparse
import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INCLUDE = ["module.json", "scripts/translation-overrides.js", "README.md", "CHANGELOG.md", "LICENSE"]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--repository", required=True, help="GitHub repository in owner/name form")
    parser.add_argument("--tag", required=True, help="Release tag, e.g. v1.1.2")
    parser.add_argument("--output", default="dist", help="Output directory")
    args = parser.parse_args()

    repository = args.repository.strip("/")
    if repository.count("/") != 1 or any(part in repository for part in ("..", " ")):
        raise SystemExit("--repository must be in owner/repository form")

    manifest_path = ROOT / "module.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    version = str(manifest["version"])
    expected_tag = f"v{version}"
    if args.tag != expected_tag:
        raise SystemExit(f"Tag {args.tag!r} does not match module version {version!r}; expected {expected_tag!r}")

    base = f"https://github.com/{repository}"
    manifest["manifest"] = f"{base}/releases/latest/download/module.json"
    manifest["download"] = f"{base}/releases/download/{args.tag}/module.zip"
    manifest["url"] = base
    manifest["bugs"] = f"{base}/issues"
    manifest["readme"] = f"{base}/blob/main/README.md"
    manifest["changelog"] = f"{base}/blob/main/CHANGELOG.md"
    manifest["license"] = f"{base}/blob/main/LICENSE"

    output = (ROOT / args.output).resolve() if not Path(args.output).is_absolute() else Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    release_manifest = output / "module.json"
    release_manifest.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    archive = output / "module.zip"
    with zipfile.ZipFile(archive, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        zf.writestr("module.json", release_manifest.read_bytes())
        for relative in INCLUDE[1:]:
            path = ROOT / relative
            if not path.is_file():
                raise SystemExit(f"Required release file is missing: {relative}")
            zf.write(path, relative)

    print(f"Built {archive}")
    print(f"Built {release_manifest}")
    print(f"Release version: {version}")
    print(f"Repository: {repository}")


if __name__ == "__main__":
    main()
