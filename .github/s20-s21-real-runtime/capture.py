import collections, csv, hashlib, json, math, os, pathlib, tempfile, time, urllib.request
from playwright.sync_api import sync_playwright

out = pathlib.Path("evidence")
out.mkdir(exist_ok=True)
report = {"source": os.environ["SOURCE_SHA"], "sample": "mixed_50_from_attack_test.csv",
          "expected_input_rows": 50, "runtime_verified": False}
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
def make_sample():
    source = pathlib.Path("actual/tests/test_data/attack_test.csv")
    schema = json.loads(pathlib.Path("actual/dataset/processed/feature_engineering/inference_schema.json").read_text())
    with source.open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.reader(f))
    header, data = rows[0], rows[1:]
    assert header == schema["feature_columns"] and len(header) == len(set(header)) == 88
    assert len(data) == 1000 and all(len(row) == 88 for row in data)
    indices = [i * len(data) // 50 for i in range(50)]
    target = pathlib.Path(tempfile.mkdtemp(prefix="xids-mixed-")) / report["sample"]
    with target.open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(header)
        writer.writerows(data[i] for i in indices)
    report["sample_provenance"] = {"source_file": "attack_test.csv", "source_rows": len(data), "headers": len(header), "exact_schema": True, "source_sha256": hashlib.sha256(source.read_bytes()).hexdigest(), "subset_sha256": hashlib.sha256(target.read_bytes()).hexdigest(), "zero_based_indices": indices, "selection": "evenly spaced; independent of predicted labels", "has_ground_truth_label": False}
    return target

def settled_capture(page, name):
    page.wait_for_timeout(1600)
    page.evaluate("() => document.fonts.ready")
    page.screenshot(path=str(out / (name + ".png")), full_page=True)
    page.screenshot(path=str(out / (name + "-viewport.png")), full_page=False)

try:
    sample_path = make_sample()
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
            settled_capture(page, "overview-before")
            page.get_by_role("button", name="Traffic Analysis", exact=True).click()
            page.locator('input[type="file"]').set_input_files(str(sample_path))
            page.get_by_text(report["sample"], exact=True).first.wait_for()
            run = page.get_by_role("button", name="Run detection", exact=False)
            start = time.monotonic()
            run.click()
            page.wait_for_function("() => !document.querySelector('.progress') && !!document.querySelector('.upload-footer button') && !document.querySelector('.upload-footer button').disabled", timeout=180000)
            elapsed = time.monotonic() - start
            page.wait_for_timeout(1600)
            report["elapsed_seconds_ui"] = round(elapsed, 3)
            report["api_response_count"] = len(responses)
            ok = [r for r in responses if r["status"] == 200 and r.get("model") == "xgboost" and isinstance(r.get("prediction"), str) and isinstance(r.get("confidence"), (int,float)) and math.isfinite(r["confidence"]) and 0 <= r["confidence"] <= 1]
            report["valid_predictions"] = len(ok)
            report["predicted_label_counts"] = dict(collections.Counter(r["prediction"] for r in ok))
            report["confidence_range"] = [min(r["confidence"] for r in ok),max(r["confidence"] for r in ok)] if ok else None
            report["http_status_counts"] = dict(collections.Counter(str(r["status"]) for r in responses))
            report["ui_alert_count"] = page.get_by_role("alert").count()
            settled_capture(page, "analysis-after")
            assert len(responses) == len(ok) == 50 and report["ui_alert_count"] == 0
            page.get_by_role("button", name="Threat Detection", exact=True).click()
            page.get_by_text("50 records", exact=False).first.wait_for()
            settled_capture(page, "threat-detection-after")
            page.get_by_role("button", name="Overview", exact=True).click()
            page.locator(".metric").first.locator("strong").get_by_text("50", exact=True).wait_for()
            settled_capture(page, "overview-after")
            report["overview_metric_values"] = page.locator(".metric strong").all_text_contents()
            assert len(report["overview_metric_values"]) >= 4
            actual_benign = report["predicted_label_counts"].get("BENIGN", 0)
            assert [int(v.replace(",", "")) for v in report["overview_metric_values"][:3]] == [50, actual_benign, 50 - actual_benign]
            page.get_by_role("button", name="Cinematic Mode").click()
            page.get_by_role("button", name="Projector Mode").wait_for()
            settled_capture(page, "overview-projector-after")
            report["projector_metric_values"] = page.locator(".metric strong").all_text_contents()
            assert report["projector_metric_values"] == report["overview_metric_values"]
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
