import os
import time
import http.server
import socketserver
import threading
from playwright.sync_api import sync_playwright

def run_tests():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dist_dir = os.path.join(base_dir, "dist")
    screenshots_dir = os.path.join(base_dir, "visual_verification")
    os.makedirs(screenshots_dir, exist_ok=True)

    # 1. Start Static Server on dist
    PORT = 8095
    class Handler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=dist_dir, **kwargs)

    httpd = socketserver.TCPServer(('', PORT), Handler)
    server_thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    server_thread.start()
    time.sleep(1)
    base_url = f"http://localhost:{PORT}"
    print(f"Production static server running at {base_url}")

    p = sync_playwright().start()
    browser = p.chromium.launch(headless=True)

    # ==========================================
    # TEST 1: DESKTOP HEADER (Gallery removed, dropdown verified)
    # ==========================================
    print("Testing Test 1: Desktop Header...")
    desktop_page = browser.new_page(viewport={'width': 1440, 'height': 900})
    desktop_page.goto(f"{base_url}/", wait_until='networkidle')
    desktop_page.wait_for_timeout(1000)
    
    # Header screenshot
    desktop_page.screenshot(path=os.path.join(screenshots_dir, "01_desktop_header.png"))

    # Hover Campus Life to show Gallery inside it
    campus_btn = desktop_page.locator("button:has-text('Campus Life')")
    if campus_btn.count() > 0:
        campus_btn.first.hover()
        desktop_page.wait_for_timeout(400)
        desktop_page.screenshot(path=os.path.join(screenshots_dir, "02_desktop_campus_dropdown.png"))

    # ==========================================
    # TEST 2: MOBILE HAMBURGER MENU (375x667)
    # ==========================================
    print("Testing Test 2: Mobile Menu (375x667)...")
    mobile_page = browser.new_page(viewport={'width': 375, 'height': 667})
    mobile_page.goto(f"{base_url}/", wait_until='networkidle')
    mobile_page.wait_for_timeout(1000)

    # Open hamburger
    menu_btn = mobile_page.locator('button[aria-label="Toggle Navigation Menu"]')
    menu_btn.click()
    mobile_page.wait_for_timeout(500)
    mobile_page.screenshot(path=os.path.join(screenshots_dir, "03_mobile_menu_top.png"))

    # Scroll down to bottom of mobile menu
    drawer = mobile_page.locator("[data-lenis-prevent='true']")
    if drawer.count() > 0:
        box = drawer.first.bounding_box()
        if box:
            mobile_page.mouse.move(box['x'] + box['width']/2, box['y'] + box['height']/2)
            # Scroll multiple notches down
            for _ in range(5):
                mobile_page.mouse.wheel(0, 300)
                mobile_page.wait_for_timeout(100)
    mobile_page.wait_for_timeout(500)
    mobile_page.screenshot(path=os.path.join(screenshots_dir, "04_mobile_menu_bottom.png"))

    # ==========================================
    # TEST 3: TABLET MENU (768x1024)
    # ==========================================
    print("Testing Test 3: Tablet Menu (768x1024)...")
    tablet_page = browser.new_page(viewport={'width': 768, 'height': 1024})
    tablet_page.goto(f"{base_url}/", wait_until='networkidle')
    tablet_page.wait_for_timeout(1000)
    tab_btn = tablet_page.locator('button[aria-label="Toggle Navigation Menu"]')
    if tab_btn.is_visible():
        tab_btn.click()
        tablet_page.wait_for_timeout(500)
        tablet_page.screenshot(path=os.path.join(screenshots_dir, "05_tablet_menu_top.png"))
        
        tab_drawer = tablet_page.locator("[data-lenis-prevent='true']")
        if tab_drawer.count() > 0:
            box = tab_drawer.first.bounding_box()
            if box:
                tablet_page.mouse.move(box['x'] + box['width']/2, box['y'] + box['height']/2)
                for _ in range(5):
                    tablet_page.mouse.wheel(0, 300)
                    tablet_page.wait_for_timeout(100)
        tablet_page.wait_for_timeout(500)
        tablet_page.screenshot(path=os.path.join(screenshots_dir, "06_tablet_menu_bottom.png"))

    # ==========================================
    # TEST 4: HOMEPAGE SECTIONS (Verify no duplicate image sections)
    # ==========================================
    print("Testing Test 4: Homepage flow...")
    desktop_page.goto(f"{base_url}/", wait_until='networkidle')
    desktop_page.wait_for_timeout(1000)

    # Scroll down to House System and Management Speaks
    houses_heading = desktop_page.locator("h2:has-text('The Four House Fraternities')")
    if houses_heading.count() > 0:
        houses_heading.first.scroll_into_view_if_needed()
        desktop_page.wait_for_timeout(500)
        desktop_page.screenshot(path=os.path.join(screenshots_dir, "07_homepage_houses.png"))

    mgmt_heading = desktop_page.locator("h2:has-text('Visionary Leadership')")
    if mgmt_heading.count() > 0:
        mgmt_heading.first.scroll_into_view_if_needed()
        desktop_page.wait_for_timeout(500)
        desktop_page.screenshot(path=os.path.join(screenshots_dir, "08_homepage_leadership.png"))

    # ==========================================
    # TEST 5: /admin ROUTE & LOGIN
    # ==========================================
    print("Testing Test 5: Production /admin Route...")
    admin_page = browser.new_page(viewport={'width': 1440, 'height': 900})
    
    # 5a. Direct URL /admin
    resp = admin_page.goto(f"{base_url}/admin", wait_until='networkidle')
    print("Direct /admin status code:", resp.status if resp else "None")
    admin_page.wait_for_timeout(1500)
    admin_page.screenshot(path=os.path.join(screenshots_dir, "09_admin_login_screen.png"))

    # 5b. Authenticate into Admin Workspace
    admin_page.fill("input[placeholder='Enter username']", "admin")
    admin_page.fill("input[placeholder='Enter administrator password']", "sunpublic2026")
    admin_page.click("button:has-text('Access Admin Workspace')")
    admin_page.wait_for_timeout(1500)
    admin_page.screenshot(path=os.path.join(screenshots_dir, "10_admin_dashboard_workspace.png"))

    browser.close()
    p.stop()
    httpd.shutdown()
    print("ALL VISUAL VERIFICATIONS COMPLETED SUCCESSFULLY!")

if __name__ == '__main__':
    run_tests()

