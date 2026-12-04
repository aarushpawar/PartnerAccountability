"""Capture the synthetic demo: python scripts/screenshot.py http://127.0.0.1:PORT"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

origin = sys.argv[1].rstrip("/")
output = Path(__file__).resolve().parents[1] / "docs" / "dashboard.png"
output.parent.mkdir(exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge", headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1100}, device_scale_factor=1)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(origin + "/auth/login")
    page.locator("input").first.fill("AlexDemo")
    page.locator('input[type="password"]').fill("demo-password")
    page.locator('button[type="submit"]').click()
    page.wait_for_url("**/dashboard")
    page.get_by_text("Welcome back, AlexDemo").wait_for()
    page.wait_for_timeout(1500)  # Let chart animations finish before capture.
    page.screenshot(path=str(output), full_page=True)
    # Exercise the account menu and narrow layout after the desktop capture.
    page.get_by_role("button", name="AlexDemo AlexDemo@example.test").click()
    page.get_by_text("Switch Account", exact=True).wait_for()
    page.set_viewport_size({"width": 390, "height": 844})
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "Mobile overflow"
    assert not errors, errors
    print(f"Saved {output}; desktop/mobile checks passed; no browser exceptions.")
    browser.close()
