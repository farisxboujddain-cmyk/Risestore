from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        # Get the absolute path to the index.html file
        file_path = os.path.abspath('index.html')
        page.goto(f'file://{file_path}')

        # Locate the "Join AXIOMTECH Developer Team" section
        join_section = page.locator('//h2[contains(text(), "Join AXIOMTECH Developer Team")]')

        # Scroll to the section
        join_section.scroll_into_view_if_needed()

        # Wait for the section to be stable
        page.wait_for_timeout(1000) # Wait for 1 second for layout to settle

        # Take a screenshot of the section
        page.screenshot(path="jules-scratch/verification/verification.png")

        browser.close()

if __name__ == "__main__":
    run()