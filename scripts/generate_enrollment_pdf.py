import fitz # PyMuPDF
import os

pdf_path = r'D:\Sun Public School\Sun Scroll\public\documents\enrollment-strength-2026-27.pdf'
doc = fitz.open()
page = doc.new_page(width=595.3, height=841.9) # A4 size

# Colors
NAVY = (15/255, 41/255, 74/255)
GOLD = (217/255, 119/255, 6/255)
LIGHT_BG = (248/255, 250/255, 252/255)
HEADER_BG = (235/255, 243/255, 250/255)
BORDER_COLOR = (203/255, 213/255, 225/255)
TEXT_DARK = (15/255, 23/255, 42/255)
TEXT_MUTED = (100/255, 116/255, 139/255)

# Outer decorative border
page.draw_rect(fitz.Rect(25, 25, 570.3, 816.9), color=NAVY, width=1.5)
page.draw_rect(fitz.Rect(28, 28, 567.3, 813.9), color=GOLD, width=0.75)

# Draw Logo if exists
logo_path = r'D:\Sun Public School\Sun Scroll\public\assets\images\logo_small.png'
if os.path.exists(logo_path):
    page.insert_image(fitz.Rect(45, 40, 95, 90), filename=logo_path)

# Header Text
page.insert_text(fitz.Point(105, 55), "SUN PUBLIC SCHOOL", fontsize=20, fontname="helv", fontfile=None, color=NAVY)
page.insert_text(fitz.Point(105, 70), "LAKE VIEW ROAD, CHANDKHURI, DURG, CHHATTISGARH — 491001", fontsize=8.5, fontname="helv", color=TEXT_MUTED)
page.insert_text(fitz.Point(105, 82), "Affiliated to CBSE, New Delhi | Affiliation No.: 3330215 | School Code: 15250", fontsize=8.5, fontname="helv", color=GOLD)

# Divider line
page.draw_line(fitz.Point(35, 98), fitz.Point(560, 98), color=NAVY, width=1)

# Document Title Box
title_rect = fitz.Rect(35, 108, 560, 150)
page.draw_rect(title_rect, color=GOLD, fill=HEADER_BG, width=1)
page.insert_text(fitz.Point(170, 126), "STUDENT ENROLLMENT STRENGTH", fontsize=14, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(210, 142), "ACADEMIC SESSION 2026 – 2027", fontsize=11, fontname="helv", color=GOLD)

# Table setup
table_top = 165
row_height = 24.5
col_x = [45, 230, 340, 450, 550] # 4 columns: Class, Boys, Girls, Total

# Table Header
hdr_rect = fitz.Rect(col_x[0], table_top, col_x[4], table_top + row_height)
page.draw_rect(hdr_rect, color=NAVY, fill=NAVY, width=1)
page.insert_text(fitz.Point(col_x[0] + 15, table_top + 16), "CLASS / GRADE", fontsize=10, fontname="helv", color=(1, 1, 1))
page.insert_text(fitz.Point(col_x[1] + 25, table_top + 16), "BOYS", fontsize=10, fontname="helv", color=(1, 1, 1))
page.insert_text(fitz.Point(col_x[2] + 25, table_top + 16), "GIRLS", fontsize=10, fontname="helv", color=(1, 1, 1))
page.insert_text(fitz.Point(col_x[3] + 25, table_top + 16), "TOTAL", fontsize=10, fontname="helv", color=(1, 1, 1))

rows = [
    ("Nursery", "08", "15", "23"),
    ("KG - 1", "25", "19", "44"),
    ("KG - 2", "14", "20", "34"),
    ("Class I", "28", "26", "54"),
    ("Class II", "27", "19", "46"),
    ("Class III", "22", "23", "45"),
    ("Class IV", "16", "22", "38"),
    ("Class V", "19", "17", "36"),
    ("Class VI", "30", "20", "50"),
    ("Class VII", "23", "18", "41"),
    ("Class VIII", "15", "11", "26"),
    ("Class IX", "14", "19", "33"),
    ("Class X", "14", "14", "28"),
    ("Class XI (Science)", "09", "04", "13"),
    ("Class XI (Commerce)", "02", "11", "13"),
    ("Class XII (Science)", "04", "06", "10"),
    ("Class XII (Commerce)", "02", "05", "07"),
]

cur_y = table_top + row_height
for i, (cls_name, boys, girls, tot) in enumerate(rows):
    bg = LIGHT_BG if i % 2 == 1 else (1, 1, 1)
    r_rect = fitz.Rect(col_x[0], cur_y, col_x[4], cur_y + row_height)
    page.draw_rect(r_rect, color=BORDER_COLOR, fill=bg, width=0.5)
    
    # Text
    page.insert_text(fitz.Point(col_x[0] + 15, cur_y + 16), cls_name, fontsize=9.5, fontname="helv", color=TEXT_DARK)
    page.insert_text(fitz.Point(col_x[1] + 35, cur_y + 16), boys, fontsize=9.5, fontname="helv", color=TEXT_DARK)
    page.insert_text(fitz.Point(col_x[2] + 35, cur_y + 16), girls, fontsize=9.5, fontname="helv", color=TEXT_DARK)
    page.insert_text(fitz.Point(col_x[3] + 35, cur_y + 16), tot, fontsize=9.5, fontname="helv", color=NAVY)
    
    # Vertical grid lines
    for cx in col_x[1:4]:
        page.draw_line(fitz.Point(cx, cur_y), fitz.Point(cx, cur_y + row_height), color=BORDER_COLOR, width=0.5)
        
    cur_y += row_height

# Total Row
tot_rect = fitz.Rect(col_x[0], cur_y, col_x[4], cur_y + row_height + 4)
page.draw_rect(tot_rect, color=GOLD, fill=(254/255, 243/255, 199/255), width=1)
page.insert_text(fitz.Point(col_x[0] + 15, cur_y + 18), "TOTAL ENROLLMENT", fontsize=11, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(col_x[1] + 32, cur_y + 18), "251", fontsize=11, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(col_x[2] + 32, cur_y + 18), "290", fontsize=11, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(col_x[3] + 30, cur_y + 18), "541", fontsize=11, fontname="helv", color=GOLD)

# Vertical grid lines for total row
for cx in col_x[1:4]:
    page.draw_line(fitz.Point(cx, cur_y), fitz.Point(cx, cur_y + row_height + 4), color=GOLD, width=0.5)

cur_y += row_height + 18

# Statutory summary cards
summary_rect = fitz.Rect(col_x[0], cur_y, col_x[4], cur_y + 44)
page.draw_rect(summary_rect, color=BORDER_COLOR, fill=LIGHT_BG, width=0.8)
page.insert_text(fitz.Point(col_x[0] + 15, cur_y + 18), "Total Boys: 251 (46.4%)   |   Total Girls: 290 (53.6%)   |   Gross Strength: 541 Students", fontsize=9.5, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(col_x[0] + 15, cur_y + 34), "Inclusive Education Norms Compliant | Mandatory CBSE Disclosure (Appendix-IX Reference)", fontsize=8, fontname="helv", color=TEXT_MUTED)

# Signature block
sig_y = cur_y + 80
page.draw_line(fitz.Point(50, sig_y), fitz.Point(190, sig_y), color=TEXT_MUTED, width=0.5)
page.insert_text(fitz.Point(50, sig_y + 14), "Checked By: Admin Desk", fontsize=8.5, fontname="helv", color=TEXT_MUTED)
page.insert_text(fitz.Point(50, sig_y + 26), "Sun Public School, Durg", fontsize=8, fontname="helv", color=TEXT_MUTED)

page.draw_line(fitz.Point(390, sig_y), fitz.Point(540, sig_y), color=NAVY, width=0.8)
page.insert_text(fitz.Point(390, sig_y + 14), "Principal / Manager", fontsize=9, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(390, sig_y + 26), "Sun Public School, Chandkhuri", fontsize=8, fontname="helv", color=TEXT_MUTED)
page.insert_text(fitz.Point(390, sig_y + 38), "CBSE Affiliation No.: 3330215", fontsize=8, fontname="helv", color=GOLD)

# Footer stamp & verified note
page.insert_text(fitz.Point(col_x[0], 802), "Statutory CBSE Mandatory Disclosure • Session 2026-27 • Verified Official Record", fontsize=7.5, fontname="helv", color=TEXT_MUTED)

doc.save(pdf_path)
print(f"Successfully generated {pdf_path} (size: {os.path.getsize(pdf_path)} bytes)")
