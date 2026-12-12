import collections, json, math, os, pathlib, time, urllib.request
from playwright.sync_api import sync_playwright

out = pathlib.Path("evidence")
out.mkdir(exist_ok=True)
report = {"source": os.environ["SOURCE_SHA"], "sample": "normal_test.csv",
          "expected_input_rows": 100, "runtime_verified": False}
responses, browser_errors, request_failures = [], [], []
def save():
    (out / "runtime-summary.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
def wait_url(url):
    for _ in range(120):
        try:
            with urllib.request.urlopen(url, timeout=3) as r:
                return r.read()
        except Exception:
            time.sleep(1)
    raise RuntimeError("Service not reachable: " + url)
try:
    health = json.loads(wait_url("http://127.0.0.1:8000/health"))
    report["health"] = {k: health.get(k) for k in ("ready","status","default_model","available_models")}
    assert health["ready"] is True and health["default_model"] == "XGBoost V4 Group-Aware"
    wait_url("http://127.0.0.1:5173/")
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={"width":1440,"height":900},
              record_video_dir=str(out / "recording"), record_video_size={"width":1440,"height":900})
        page = ctx.new_page()
        page.on("pageerror", lambda err: browser_errors.append(type(err).__name__))
        page.on("requestfailed", lambda req: request_failures.append(req.url.split("?")[0].rsplit("/",1)[-1]))
        def on_response(r):
            if r.url.split("?")[0].endswith("/predict"):
                item = {"status": r.status}
                if r.ok:
                    try:
                        b = r.json()
                        item.update(model=b.get("model"), prediction=b.get("prediction"), confidence=b.get("confidence"))
                    except Exception:
                        item["decode_error"] = True
                responses.append(item)
        page.on("response", on_response)
        try:
            page.goto("http://127.0.0.1:5173/", wait_until="networkidle")
            page.get_by_text("API reachable", exact=True).first.wait_for(timeout=60000)
            page.screenshot(path=str(out / "overview-before.png"), full_page=True)
            page.get_by_role("button", name="Traffic Analysis", exact=True).click()
            page.get_by_role("button", name="Load Normal Sample").click()
            page.get_by_text("normal_test.csv", exact=True).first.wait_for()
            run = page.get_by_role("button", name="Run detection", exact=False)
            start = time.monotonic()
            run.click()
            page.wait_for_function("() => !document.querySelector('.progress') && !!document.querySelector('.upload-footer button') && !document.querySelector('.upload-footer button').disabled", timeout=180000)
            elapsed = time.monotonic() - start
            page.wait_for_timeout(600)
            report["elapsed_seconds_ui"] = round(elapsed, 3)
            report["api_response_count"] = len(responses)
            ok = [r for r in responses if r["status"] == 200 and r.get("model") == "xgboost" and isinstance(r.get("prediction"), str) and isinstance(r.get("confidence"), (int,float)) and math.isfinite(r["confidence"]) and 0 <= r["confidence"] <= 1]
            report["valid_predictions"] = len(ok)
            report["predicted_label_counts"] = dict(collections.Counter(r["prediction"] for r in ok))
            report["confidence_range"] = [min(r["confidence"] for r in ok),max(r["confidence"] for r in ok)] if ok else None
            report["http_status_counts"] = dict(collections.Counter(str(r["status"]) for r in responses))
            report["ui_alert_count"] = page.get_by_role("alert").count()
            page.screenshot(path=str(out / "analysis-after.png"), full_page=True)
            assert len(responses) == len(ok) == 100 and report["ui_alert_count"] == 0
            page.get_by_role("button", name="Threat Detection", exact=True).click()
            page.get_by_text("100 records", exact=False).first.wait_for()
            page.screenshot(path=str(out / "threat-detection-after.png"), full_page=True)
            page.get_by_role("button", name="Overview", exact=True).click()
            page.locator(".metric").first.locator("strong").get_by_text("100", exact=True).wait_for()
            page.screenshot(path=str(out / "overview-after.png"), full_page=True)
            page.get_by_role("button", name="Cinematic Mode").click()
            page.get_by_role("button", name="Projector Mode").wait_for()
            page.screenshot(path=str(out / "overview-projector-after.png"), full_page=True)
            assert not browser_errors and not request_failures
            report["runtime_verified"] = True
        finally:
            report["browser_errors"] = browser_errors
            report["request_failures"] = request_failures
            report["api_response_count"] = len(responses)
            ctx.close()
            browser.close()
finally:
    save()
