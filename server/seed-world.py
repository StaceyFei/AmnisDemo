"""JSON bridge to the provider SDK. Credentials only come from the environment."""
import contextlib
import json
import os
import sys


def run(request):
    try:
        from volcenginesdkarkruntime import Ark
    except ImportError:
        return {"error": "Seed World Python SDK 尚未安装", "status": 503}
    with contextlib.redirect_stdout(sys.stderr):
        client = Ark(api_key=os.environ.get("ARK_API_KEY", "probe-only"), timeout=20, max_retries=0)
        try:
            seed = getattr(client, "seed_world", None)
            if seed is None:
                return {"error": "当前方舟 Python SDK 不包含 seed_world，请安装服务方提供的版本", "status": 503}
            if request["action"] == "probe":
                return {"available": True}
            if not os.environ.get("ARK_API_KEY"):
                return {"error": "Seed World 服务尚未配置 ARK_API_KEY", "status": 503}
            world = seed.worlds.get(world_id=request["world_id"])
            if world.status != "succeeded":
                return {"error": "世界尚未生成完成或已经失效，请在 Seed World 控制台确认", "status": 409}
            session = seed.sessions.create(
                world_id=request["world_id"], max_duration=request["max_duration"]
            )
            return {"connection": session.to_client_connection().to_dict()}
        finally:
            client.close()


try:
    result = run(json.load(sys.stdin))
except Exception:
    # Provider exceptions may contain request headers, credentials or signed URLs.
    result = {"error": "Seed World 服务请求失败，请检查 SDK 版本、世界有效期和方舟权限", "status": 502}
sys.stdout.write(json.dumps(result, ensure_ascii=False))
