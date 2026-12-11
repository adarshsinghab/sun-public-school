import time
from playwright.sync_api import sync_playwright

def test_visuals():
    p = sync_playwright().start()
    browser = p.chromium.launch(headless=True)

    # 1. Test Mobile (375x667 - iPhone SE / standard small phone)
    page = browser.new_page(viewport={'width': 375, 'height': 667})
    page.goto('http://localhost:5173/', wait_until='networkidle')
    page.wait_for_timeout(1000)

    # Click hamburger button
    menu_btn = page.locator('button[aria-label="Toggle Navigation Menu"]')
    menu_btn.click()
    page.wait_for_timeout(500)
    page.screenshot(path='mobile_menu_open.png')

    # Try mouse wheel scroll on the mobile menu
    menu_drawer = page.locator('.overflow-y-auto')
    if menu_drawer.count() > 0:
        box = menu_drawer.first.bounding_box()
        if box:
            page.mouse.move(box['x'] + box['width']/2, box['y'] + box['height']/2)
            page.mouse.wheel(0, 400)
            page.wait_for_timeout(500)
    page.screenshot(path='mobile_menu_scrolled.png')

    # 2. Test Tablet (768x1024 - iPad portrait)
    page_tab = browser.new_page(viewport={'width': 768, 'height': 1024})
    page_tab.goto('http://localhost:5173/', wait_until='networkidle')
    page_tab.wait_for_timeout(1000)
    tab_btn = page_tab.locator('button[aria-label="Toggle Navigation Menu"]')
    if tab_btn.is_visible():
        tab_btn.click()
        page_tab.wait_for_timeout(500)
        page_tab.screenshot(path='tablet_menu_open.png')

        # Try scrolling tablet menu
        page_tab.mouse.wheel(0, 400)
        page_tab.wait_for_timeout(500)
        page_tab.screenshot(path='tablet_menu_scrolled.png')

    browser.close()
    p.stop()
    print("Visual test complete! Screenshots saved.")

if __name__ == '__main__':
    test_visuals()

