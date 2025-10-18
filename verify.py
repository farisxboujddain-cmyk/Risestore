import asyncio
from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto(f"file:///app/index.html")

        # Scroll to the new section's heading
        careers_heading = page.get_by_role("heading", name="Join AXIOMTECH Developer Team 🚀")
        careers_heading.scroll_into_view_if_needed()

        page.screenshot(path="new_section_screenshot.png")
        browser.close()

if __name__ == "__main__":
    run()