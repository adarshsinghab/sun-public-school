import fitz  # PyMuPDF
import os
import textwrap

pdf_path = r'public/documents/self-certification-proforma.pdf'
doc = fitz.open()
page = doc.new_page(width=595.3, height=841.9)  # Standard A4 size

# Institutional Color Palette
NAVY = (15/255, 41/255, 74/255)
GOLD = (217/255, 119/255, 6/255)
LIGHT_BG = (248/255, 250/255, 252/255)
HEADER_BG = (235/255, 243/255, 250/255)
BORDER_COLOR = (203/255, 213/255, 225/255)
TEXT_DARK = (15/255, 23/255, 42/255)
TEXT_MUTED = (100/255, 116/255, 139/255)

# Outer double borders
page.draw_rect(fitz.Rect(25, 25, 570.3, 816.9), color=NAVY, width=1.5)
page.draw_rect(fitz.Rect(28, 28, 567.3, 813.9), color=GOLD, width=0.75)

# Logo
logo_path = r'public/assets/images/logo_small.png'
if not os.path.exists(logo_path):
    logo_path = r'public/LOGO.webp'

if os.path.exists(logo_path):
    page.insert_image(fitz.Rect(40, 38, 90, 88), filename=logo_path)

# Header Text
page.insert_text(fitz.Point(100, 52), "SUN PUBLIC SCHOOL", fontsize=18, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(100, 66), "LAKE VIEW ROAD, CHANDKHURI, DURG, CHHATTISGARH — 491001", fontsize=8, fontname="helv", color=TEXT_MUTED)
page.insert_text(fitz.Point(100, 78), "Affiliated to CBSE, New Delhi | Affiliation No.: 3330215 | School Code: 15250", fontsize=8, fontname="helv", color=GOLD)

# Divider line
page.draw_line(fitz.Point(35, 94), fitz.Point(560, 94), color=NAVY, width=1)

# Document Title Box
title_rect = fitz.Rect(35, 102, 560, 142)
page.draw_rect(title_rect, color=GOLD, fill=HEADER_BG, width=1)
page.insert_text(fitz.Point(85, 118), "SELF-CERTIFICATION PROFORMA (CBSE APPENDIX-IX COMPLIANCE)", fontsize=11.5, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(145, 134), "Category of Application: Extension of General Affiliation (Senior Secondary Level)", fontsize=8.5, fontname="helv", color=GOLD)

# Principal Preamble
intro_y = 158
page.insert_text(fitz.Point(38, intro_y), "I, FARHINA QAZI, Principal of SUN PUBLIC SCHOOL, Chandkhuri, Durg certify that:", fontsize=9, fontname="helv", color=TEXT_DARK)
page.insert_text(fitz.Point(38, intro_y + 14), "1. The following uploaded regulatory certificates & statutory NOCs are genuine, valid, and authentic:", fontsize=8.5, fontname="helv", color=NAVY)

# Table layout
table_top = intro_y + 24
row_h = 29
# Optimized Column widths:
c0 = 36
c1 = 58
c2 = 205
c3 = 398
c4 = 559

# Header Row
hdr_rect = fitz.Rect(c0, table_top, c4, table_top + 20)
page.draw_rect(hdr_rect, color=NAVY, fill=NAVY, width=1)
page.insert_text(fitz.Point(c0 + 4, table_top + 13), "#", fontsize=8.5, fontname="helv", color=(1, 1, 1))
page.insert_text(fitz.Point(c1 + 6, table_top + 13), "DOCUMENT / CERTIFICATE", fontsize=8.5, fontname="helv", color=(1, 1, 1))
page.insert_text(fitz.Point(c2 + 6, table_top + 13), "CERTIFICATE / REF NO. & DATES", fontsize=8.5, fontname="helv", color=(1, 1, 1))
page.insert_text(fitz.Point(c3 + 6, table_top + 13), "ISSUING AUTHORITY & VALIDITY", fontsize=8.5, fontname="helv", color=(1, 1, 1))

items = [
    ("I", "State Government NOC", "F6-23/2013/20-3 (Dt. 29/06/2013)", "Permanent State Clearance", "School Education Dept, Raipur, CG"),
    ("II", "Society Registration", "Reg: 13053 (Dt. 25/08/2007)", "Active Perpetual Registration", "Registrar Firms & Societies, CG"),
    ("III", "RTE Recognition Certificate", "103/205/03 (Dt. 01.04.2026)", "Valid: 01.04.2026 to 31.03.2029", "District Education Officer (DEO), Durg"),
    ("IV", "Fire Safety Renewal 2026", "00/726/fireservice/2020/durg-A/2026", "Renewed: 29.09.2026 (Valid 2026–27)", "CG Fire & Emergency Services, Nava Raipur"),
    ("V", "Building Safety Certificate", "SPS/4065/2026-27 (Annexure-D)", "Issued: 21.05.2026 (Valid to 31.03.2027)", "Executive Engineer, PWD Div-Durg (CG)"),
    ("VI", "Certificate of Land", "Annexure-B (Khasra 1268, 1276)", "9,930 Sq. Mtrs Perpetual Possession", "Atirikt Tehsildar, Durg (Shama Yadu)"),
    ("VII", "Water, Health & Sanitation", "Issue: 469Lab / TC 7502 (ULR-TC7502)", "Tested Sept 2026 (Valid 2026–27)", "District Testing Lab, PHED Div-Durg"),
    ("VIII", "Non-Proprietary Affidavit", "AFF/NP/HF/2026 (Notarized)", "Non-Commercial Educational Society", "First Class Executive Magistrate, Durg"),
]

cur_y = table_top + 20
for idx, (sno, name, ref, val, auth) in enumerate(items):
    bg = LIGHT_BG if idx % 2 == 1 else (1, 1, 1)
    r_rect = fitz.Rect(c0, cur_y, c4, cur_y + row_h)
    page.draw_rect(r_rect, color=BORDER_COLOR, fill=bg, width=0.5)
    
    # Text
    page.insert_text(fitz.Point(c0 + 4, cur_y + 17), sno, fontsize=8, fontname="helv", color=TEXT_DARK)
    page.insert_text(fitz.Point(c1 + 6, cur_y + 12), name, fontsize=8, fontname="helv", color=NAVY)
    page.insert_text(fitz.Point(c1 + 6, cur_y + 23), "CBSE Mandatory Appendix IX", fontsize=6.5, fontname="helv", color=TEXT_MUTED)
    
    page.insert_text(fitz.Point(c2 + 6, cur_y + 12), ref, fontsize=7.5, fontname="helv", color=TEXT_DARK)
    page.insert_text(fitz.Point(c2 + 6, cur_y + 23), val, fontsize=7, fontname="helv", color=GOLD)
    
    page.insert_text(fitz.Point(c3 + 6, cur_y + 12), auth, fontsize=7.5, fontname="helv", color=TEXT_DARK)
    page.insert_text(fitz.Point(c3 + 6, cur_y + 23), "Verified Stamped Official Record", fontsize=6.5, fontname="helv", color=TEXT_MUTED)
    
    # Vertical grid lines
    for cx in [c1, c2, c3]:
        page.draw_line(fitz.Point(cx, cur_y), fitz.Point(cx, cur_y + row_h), color=BORDER_COLOR, width=0.5)
        
    cur_y += row_h

cur_y += 14

# Undertaking bullet points with word wrapping
points = [
    "2. That the mandatory public disclosure has been prominently displayed on the official school website and the active direct link has been submitted in Part A of the CBSE SARAS portal.",
    "3. That as per CBSE Affiliation Byelaws, sufficient well-ventilated classrooms (50 sq.m each) and fully equipped laboratories for Physics, Chemistry, Biology, Mathematics, and Computer Science are operational.",
    "4. That all uploaded documents and institutional declarations are genuine, untampered, and self-attested by school authorities.",
    "5. Submission of fraudulent data or deliberate misrepresentation may result in summary rejection of affiliation and penal action as per CBSE Byelaws."
]

for p in points:
    lines = textwrap.wrap(p, width=110)
    for i, line in enumerate(lines):
        indent = 38 if i == 0 else 50
        page.insert_text(fitz.Point(indent, cur_y), line, fontsize=7.5, fontname="helv", color=TEXT_DARK)
        cur_y += 11
    cur_y += 3

# Signatures Block
sig_y = cur_y + 35
# Left: Principal
page.draw_line(fitz.Point(45, sig_y), fitz.Point(210, sig_y), color=NAVY, width=0.8)
page.insert_text(fitz.Point(45, sig_y + 13), "FARHINA QAZI (Principal)", fontsize=8.5, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(45, sig_y + 23), "Sun Public School, Chandkhuri, Durg", fontsize=7.5, fontname="helv", color=TEXT_MUTED)
page.insert_text(fitz.Point(45, sig_y + 33), "CBSE Affiliation No.: 3330215 | Code: 15250", fontsize=7.5, fontname="helv", color=GOLD)

# Right: Authorized Signatory
page.draw_line(fitz.Point(375, sig_y), fitz.Point(545, sig_y), color=NAVY, width=0.8)
page.insert_text(fitz.Point(375, sig_y + 13), "AUTHORIZED SIGNATORY", fontsize=8.5, fontname="helv", color=NAVY)
page.insert_text(fitz.Point(375, sig_y + 23), "Holistic Foundation, Bhilai", fontsize=7.5, fontname="helv", color=TEXT_MUTED)
page.insert_text(fitz.Point(375, sig_y + 33), "Reg. No. 13053 / Durg, Chhattisgarh", fontsize=7.5, fontname="helv", color=GOLD)

# Footer note
page.insert_text(fitz.Point(38, 804), "Statutory CBSE Appendix-IX Mandatory Undertaking • Academic Session 2026–27 • Official Self-Certification", fontsize=7, fontname="helv", color=TEXT_MUTED)

doc.save(pdf_path)
print(f"Generated {pdf_path}, size: {os.path.getsize(pdf_path)} bytes")
