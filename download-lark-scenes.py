#!/usr/bin/env python3
"""Download the confirmed document frames from a trusted Mac terminal."""

import argparse
import json
import shutil
import subprocess
import tempfile
from pathlib import Path

DOCUMENT_URL = "https://bytedance.larkoffice.com/wiki/GeNfw6usaiskeqkmhjlc1fDcnIh"
DOCUMENT_ID = "XzHAdM8xVoRhbQxwKeVckApRnCd"
DOCUMENT_REVISION = 1679
PROJECT = Path(__file__).resolve().parent
ASSETS = PROJECT / "src" / "assets"

# Match locations by name where possible, preserving the current world order.
# Baker Street and the rest of the London world are intentionally excluded.
SCENES = {
    "qing": [
        ("太和殿前", "CF3yb6zmgoTGg5xHj45c1gaLnzg"),
        ("红墙宫道", "ExGabBHmPoZFgfxqcjycUwCYnNe"),
        ("御花园", "RSc1b44zXoRIYyxwvEDcgidcnSe"),
    ],
    "shanhai": [
        ("仙踪问道", "X6z1bR3RdogyWJxJzEPc9U4Fnlc"),
        ("秘境寻仙", "BckgbKLtOo6SMnxOdLschMq2n4d"),
        ("御剑凌云", "LlL3bSVQ5oVtomx6qtAcIAsQn5b"),
    ],
    "fantasy": [
        ("白石王城", "E4icbjzKOoViiHxhocPcRUB7njd"),
        ("精灵森林", "Grn7b1Varo9ywpx6YDncBk3gnnb"),
        ("龙栖谷地", "W4TubnTjWowWjyxCG0ocjNVjnoc"),
    ],
    "palace": [
        ("冰封墓门", "MTW3bX5CuoqJWoxzosicILu4nfg"),
        ("机关甬道", "WrDFbVF9Goi2vlxmnnTc3KQhntU"),
        ("青铜主墓室", "PdFobB8dQoNs7Nx2h0pc1CHrnJe"),
    ],
    "apocalypse": [
        ("废墟商业街", "LookbRGARoGBpTxQJflc2Q2Gnie"),
        ("七号避难所", "DPXYbZ2YDotBRox3p6KcuuRFnNb"),
        ("废弃地铁站", "T3fbb0rzIoQBUJxnXWVcxLUJnUh"),
    ],
    "extreme": [
        ("海岸追风", "XEawbofv8ok3AMx5AB3cZKsznWe"),
        ("雪域速降", "ULjibnOEAo1SBIxPeUmcgVZNnN3"),
        ("浮空竞速", "AYAobPITyowSFyx7OyGcZr21nef"),
    ],
    "wild": [
        ("侏罗纪世界", "AY2wbLwpaoiwzwxnu8QcvUjYng0"),
        ("冰河冒险", "SLPEbkSZIoV1pSxEa5Mcb5Wznpb"),
        ("深海遗城", "Uc8ibU551obT55xQIeycfyPrnif"),
    ],
    "space": [
        ("异星遗迹", "QfjAbbvgzoehGCxqUmCckryrnYd"),
        ("火星荒原", "E0IWbIE5too6PDxHENncezOdn7f"),
        ("时间之隙", "U2UvbKT1PoZs5GxvWpHcVOdznyc"),
    ],
    "shanhe": [
        ("天山牧野", "IKIdbFHtOogEjXxbMmzcwlP8ncc"),
        ("川藏越野", "Tbhcb3PknoDvDDxhRn7cDm3Bnxg"),
        ("迷失张家界", "JPe3beYwyoWfmVxNgaMchfZgn0c"),
    ],
    "art": [
        ("印象花田", "SSoCbHoT8oGVnMxFGtvcn796noh"),
        ("无尽阶梯", "GPqzba6W3oaCxCxJDLtcgnAonEg"),
        ("雅典学院", "WjIobhyCCotRw2xCbQncqJCmn8c"),
    ],
    "fairytale": [
        ("黏土小镇", "RVikb4BBQoKr6jxWNVAcJSTensh"),
        ("毛毡牧场", "YIpdbAYtcoOSmpxfZxwcQy8Engf"),
        ("纸雕山河", "LFiRbFjtUoUZ9RxFZcHc8VjPn1g"),
    ],
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--list", action="store_true", help="List scenes without downloading")
    args = parser.parse_args()
    if args.list:
        for world, scenes in SCENES.items():
            print(f"{world}: " + " → ".join(name for name, _ in scenes))
        return 0

    branch = subprocess.run(
        ["git", "branch", "--show-current"], cwd=PROJECT,
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    if branch != "amnis":
        parser.error(f"当前分支是 {branch}，请切回 amnis 后运行。")

    from PIL import Image

    cli = shutil.which("lark-cli")
    if not cli:
        parser.error("找不到 lark-cli，请在已配置飞书 CLI 的 Mac 终端运行。")
    ASSETS.mkdir(parents=True, exist_ok=True)
    work = Path(tempfile.mkdtemp(prefix=".amnis-lark-scenes-", dir=ASSETS))
    provenance_path = ASSETS / "lark-scene-sources.json"
    previous = json.loads(provenance_path.read_text()) if provenance_path.exists() else {}
    cached = {
        entry["file_token"]: ASSETS / entry["file"]
        for scenes in previous.get("scenes", {}).values()
        for entry in scenes
        if (ASSETS / entry["file"]).is_file()
    }
    # Stage every cached token before changing filenames or downloading anything.
    # The old manifest may have a different world grouping and scene order.
    for world, scenes in SCENES.items():
        for index, (_, token) in enumerate(scenes, start=1):
            if token in cached:
                destination = work / f"lark-{world}-map-{index:02}.webp"
                with Image.open(cached[token]) as image:
                    image.verify()
                shutil.copy2(cached[token], destination)
    manifest = {}
    total = sum(len(scenes) for scenes in SCENES.values())
    completed = 0
    for world, scenes in SCENES.items():
        manifest[world] = []
        for index, (name, token) in enumerate(scenes, start=1):
            filename = f"lark-{world}-map-{index:02}.webp"
            destination = work / filename
            if destination.exists():
                with Image.open(destination) as image:
                    image.verify()
            else:
                raw = work / f"{world}-{index:02}.png"
                result = subprocess.run(
                    [
                        cli, "docs", "+media-download", "--as", "user",
                        "--token", token, "--output", f"./{raw.name}",
                    ],
                    cwd=work,
                    capture_output=True,
                    text=True,
                    timeout=120,
                )
                log = work / f"{world}-{index:02}.log"
                log.write_text(result.stdout + result.stderr)
                if result.returncode != 0:
                    print(f"下载失败：{name}\n{result.stdout}{result.stderr}")
                    print(f"完整日志：{log}")
                    return result.returncode
                if not raw.is_file():
                    print(f"下载没有产生预期文件，完整日志：{log}")
                    return 1
                with Image.open(raw) as image:
                    image.convert("RGB").save(
                        destination, format="WEBP", quality=92, method=6
                    )
            with Image.open(destination) as image:
                width, height = image.size
            manifest[world].append({
                "name": name, "file_token": token, "file": filename,
                "width": width, "height": height,
            })
            completed += 1
            print(f"[{completed}/{total}] {name} → {filename}", flush=True)

    provenance = {
        "document_url": DOCUMENT_URL,
        "document_id": DOCUMENT_ID,
        "document_revision": DOCUMENT_REVISION,
        "scenes": manifest,
    }
    staged_provenance = work / "lark-scene-sources.json"
    staged_provenance.write_text(
        json.dumps(provenance, ensure_ascii=False, indent=2) + "\n"
    )
    # Publish only after all 33 downloads and image checks have succeeded.
    for scenes in manifest.values():
        for entry in scenes:
            (work / entry["file"]).replace(ASSETS / entry["file"])
    staged_provenance.replace(provenance_path)
    shutil.rmtree(work)
    print(f"{total} 张 Amnis 场景素材已就绪，刷新页面即可加载。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
