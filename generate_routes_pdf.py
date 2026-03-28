from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT

OUTPUT = "C:/pfep/EventHub_Routes.pdf"

# ── Colours ──────────────────────────────────────────────────────────────────
DARK_BG    = colors.HexColor("#1a1a2e")
ACCENT     = colors.HexColor("#5c6bc0")
ACCENT2    = colors.HexColor("#7986cb")
PARTICIPANT= colors.HexColor("#26a69a")
ORGANIZER  = colors.HexColor("#5c6bc0")
ADMIN_COL  = colors.HexColor("#ef5350")
PUBLIC_COL = colors.HexColor("#78909c")
WHITE      = colors.white
LIGHT_BG   = colors.HexColor("#f0f2ff")
ROW_ALT    = colors.HexColor("#e8eaf6")
TEXT_DARK  = colors.HexColor("#1a1a2e")
TEXT_MID   = colors.HexColor("#37474f")
PILL_TEXT  = colors.white

# ── Document ─────────────────────────────────────────────────────────────────
doc = SimpleDocTemplate(
    OUTPUT, pagesize=A4,
    leftMargin=18*mm, rightMargin=18*mm,
    topMargin=14*mm, bottomMargin=14*mm
)
W, H = A4
story = []

# ── Styles ───────────────────────────────────────────────────────────────────
ss = getSampleStyleSheet()

def style(name, **kw):
    base = kw.pop("parent", ss["Normal"])
    return ParagraphStyle(name, parent=base, **kw)

title_style = style("Title",
    fontSize=26, leading=32, textColor=WHITE,
    alignment=TA_CENTER, fontName="Helvetica-Bold")

subtitle_style = style("Subtitle",
    fontSize=11, leading=16, textColor=colors.HexColor("#c5cae9"),
    alignment=TA_CENTER)

badge_style = style("Badge",
    fontSize=9, leading=12, textColor=WHITE,
    alignment=TA_CENTER, fontName="Helvetica-Bold")

section_title = style("SectionTitle",
    fontSize=15, leading=20, textColor=WHITE,
    fontName="Helvetica-Bold", alignment=TA_LEFT)

route_style = style("Route",
    fontSize=10, leading=14, textColor=colors.HexColor("#1565c0"),
    fontName="Helvetica-Bold")

desc_style = style("Desc",
    fontSize=9.5, leading=13, textColor=TEXT_MID)

method_style = style("Method",
    fontSize=8.5, leading=12, textColor=WHITE,
    fontName="Helvetica-Bold", alignment=TA_CENTER)

guard_style = style("Guard",
    fontSize=8, leading=11, textColor=WHITE,
    fontName="Helvetica", alignment=TA_CENTER)

heading_style = style("Heading",
    fontSize=11, leading=15, textColor=TEXT_DARK,
    fontName="Helvetica-Bold")

note_style = style("Note",
    fontSize=8.5, leading=12, textColor=colors.HexColor("#546e7a"),
    leftIndent=6)

footer_style = style("Footer",
    fontSize=8, leading=11, textColor=colors.HexColor("#90a4ae"),
    alignment=TA_CENTER)

# ── Helper: header banner ─────────────────────────────────────────────────────
def header_banner():
    data = [[Paragraph("EventHub", title_style)]]
    t = Table(data, colWidths=[W - 36*mm])
    t.setStyle(TableStyle([
        ("BACKGROUND",  (0,0), (-1,-1), DARK_BG),
        ("TOPPADDING",  (0,0), (-1,-1), 18),
        ("BOTTOMPADDING",(0,0),(-1,-1), 6),
        ("LEFTPADDING",  (0,0),(-1,-1), 10),
        ("RIGHTPADDING", (0,0),(-1,-1), 10),
        ("ROUNDEDCORNERS", (0,0), (-1,-1), 10),
    ]))
    story.append(t)

    data2 = [[Paragraph("Event Management &amp; Ticketing System — Frontend Route Reference", subtitle_style)]]
    t2 = Table(data2, colWidths=[W - 36*mm])
    t2.setStyle(TableStyle([
        ("BACKGROUND",  (0,0), (-1,-1), ACCENT),
        ("TOPPADDING",  (0,0), (-1,-1), 8),
        ("BOTTOMPADDING",(0,0),(-1,-1), 8),
    ]))
    story.append(t2)

    # tech badges
    badges = ["Angular 21", "TypeScript", "Angular Material", "JWT Auth", "Role Guards"]
    badge_cells = [[Paragraph(b, badge_style) for b in badges]]
    badge_widths = [(W - 36*mm) / len(badges)] * len(badges)
    tb = Table(badge_cells, colWidths=badge_widths)
    tb.setStyle(TableStyle([
        ("BACKGROUND",  (0,0), (-1,-1), colors.HexColor("#283593")),
        ("TOPPADDING",  (0,0), (-1,-1), 5),
        ("BOTTOMPADDING",(0,0),(-1,-1), 5),
        ("LINEAFTER",   (0,0), (-2,-1), 0.5, colors.HexColor("#3949ab")),
    ]))
    story.append(tb)
    story.append(Spacer(1, 12))

# ── Helper: section header ────────────────────────────────────────────────────
def section_header(label, color, icon_char=""):
    text = f"{icon_char}  {label}" if icon_char else label
    data = [[Paragraph(text, section_title)]]
    t = Table(data, colWidths=[W - 36*mm])
    t.setStyle(TableStyle([
        ("BACKGROUND",   (0,0),(-1,-1), color),
        ("TOPPADDING",   (0,0),(-1,-1), 10),
        ("BOTTOMPADDING",(0,0),(-1,-1), 10),
        ("LEFTPADDING",  (0,0),(-1,-1), 14),
        ("RIGHTPADDING", (0,0),(-1,-1), 14),
        ("ROUNDEDCORNERS",(0,0),(-1,-1), 6),
    ]))
    story.append(t)
    story.append(Spacer(1, 6))

# ── Helper: route table ───────────────────────────────────────────────────────
def route_table(rows, accent):
    """rows = list of (url, description, guard_label, notes)"""
    col_url   = 72*mm
    col_desc  = (W - 36*mm) - col_url - 30*mm
    col_guard = 30*mm

    header = [
        Paragraph("Route / URL", style("H", parent=ss["Normal"],
            fontSize=9, fontName="Helvetica-Bold", textColor=WHITE, alignment=TA_CENTER)),
        Paragraph("Description", style("H2", parent=ss["Normal"],
            fontSize=9, fontName="Helvetica-Bold", textColor=WHITE, alignment=TA_CENTER)),
        Paragraph("Guard", style("H3", parent=ss["Normal"],
            fontSize=9, fontName="Helvetica-Bold", textColor=WHITE, alignment=TA_CENTER)),
    ]

    table_data = [header]
    for i, (url, desc, guard, notes) in enumerate(rows):
        url_cell = Paragraph(url, route_style)
        desc_cell_content = f"<b>{desc.split('—')[0].strip()}</b>"
        if "—" in desc:
            desc_cell_content += f"<br/><font size='8.5' color='#546e7a'>{desc.split('—',1)[1].strip()}</font>"
        if notes:
            desc_cell_content += f"<br/><font size='7.5' color='#90a4ae'><i>{notes}</i></font>"
        desc_cell = Paragraph(desc_cell_content, desc_style)
        guard_cell = Paragraph(guard, guard_style)
        table_data.append([url_cell, desc_cell, guard_cell])

    t = Table(table_data, colWidths=[col_url, col_desc, col_guard])
    style_cmds = [
        # Header
        ("BACKGROUND",    (0,0), (-1,0), accent),
        ("TEXTCOLOR",     (0,0), (-1,0), WHITE),
        ("FONTNAME",      (0,0), (-1,0), "Helvetica-Bold"),
        ("FONTSIZE",      (0,0), (-1,0), 9),
        ("ALIGN",         (0,0), (-1,0), "CENTER"),
        ("TOPPADDING",    (0,0), (-1,0), 8),
        ("BOTTOMPADDING", (0,0), (-1,0), 8),
        # Data rows
        ("TOPPADDING",    (0,1), (-1,-1), 7),
        ("BOTTOMPADDING", (0,1), (-1,-1), 7),
        ("LEFTPADDING",   (0,0), (-1,-1), 8),
        ("RIGHTPADDING",  (0,0), (-1,-1), 8),
        ("VALIGN",        (0,0), (-1,-1), "MIDDLE"),
        ("ALIGN",         (2,1), (2,-1), "CENTER"),
        # Grid
        ("GRID",          (0,0), (-1,-1), 0.4, colors.HexColor("#dde2ff")),
        ("LINEBELOW",     (0,0), (-1,0), 1.5, colors.white),
        # Alternating rows
        *[("BACKGROUND", (0,i), (-1,i), ROW_ALT if i % 2 == 0 else colors.white)
          for i in range(1, len(table_data))],
        # Guard column background tint
        *[("BACKGROUND", (2,i), (2,i),
           colors.HexColor("#e8f5e9") if table_data[i][2].text != "Public"
           else colors.HexColor("#fce4ec"))
          for i in range(1, len(table_data))],
    ]
    t.setStyle(TableStyle(style_cmds))
    story.append(t)
    story.append(Spacer(1, 14))

# ── Helper: pill label ────────────────────────────────────────────────────────
def guard_pill(label, color):
    return Paragraph(f'<font color="white"><b>{label}</b></font>', guard_style)


# ══════════════════════════════════════════════════════════════════════════════
# BUILD DOCUMENT
# ══════════════════════════════════════════════════════════════════════════════
header_banner()

# ── Overview box ──────────────────────────────────────────────────────────────
overview_text = (
    "This document lists every frontend route currently implemented in the EventHub Angular application. "
    "Routes are grouped by role. Guards enforce access control: <b>authGuard</b> checks for a valid JWT token, "
    "while <b>roleGuard</b> additionally verifies the user's assigned role. "
    "The base URL during development is <b>http://localhost:4200</b>."
)
data = [[Paragraph(overview_text, style("Ov", parent=ss["Normal"],
    fontSize=9.5, leading=14, textColor=TEXT_DARK))]]
t = Table(data, colWidths=[W - 36*mm])
t.setStyle(TableStyle([
    ("BACKGROUND",   (0,0),(-1,-1), LIGHT_BG),
    ("TOPPADDING",   (0,0),(-1,-1), 10),
    ("BOTTOMPADDING",(0,0),(-1,-1), 10),
    ("LEFTPADDING",  (0,0),(-1,-1), 14),
    ("RIGHTPADDING", (0,0),(-1,-1), 14),
    ("LINEAFTER",    (0,0),(0,-1), 3, ACCENT),
]))
story.append(t)
story.append(Spacer(1, 16))

# ── Summary stats row ─────────────────────────────────────────────────────────
stats = [
    ("2", "Public Routes", PUBLIC_COL),
    ("3", "Participant Routes", PARTICIPANT),
    ("4", "Organizer Routes", ORGANIZER),
    ("4", "Admin Routes", ADMIN_COL),
    ("13", "Total Routes", DARK_BG),
]
stat_cells = []
for num, lbl, col in stats:
    cell = Paragraph(
        f'<font size="20" color="white"><b>{num}</b></font><br/>'
        f'<font size="7.5" color="#c5cae9">{lbl}</font>',
        style("Stat", parent=ss["Normal"], alignment=TA_CENTER, leading=22)
    )
    stat_cells.append(cell)

st = Table([stat_cells], colWidths=[(W - 36*mm)/len(stats)]*len(stats))
st.setStyle(TableStyle([
    *[("BACKGROUND", (i,0),(i,0), stats[i][2]) for i in range(len(stats))],
    ("TOPPADDING",   (0,0),(-1,-1), 12),
    ("BOTTOMPADDING",(0,0),(-1,-1), 12),
    ("LINEAFTER",    (0,0),(-2,-1), 0.5, colors.HexColor("#ffffff40")),
    ("ROUNDEDCORNERS",(0,0),(-1,-1), 6),
]))
story.append(st)
story.append(Spacer(1, 20))

# ══════════════════════════════════════════════════════════════════════════════
# 1. PUBLIC ROUTES
# ══════════════════════════════════════════════════════════════════════════════
section_header("Public Routes  —  No authentication required", PUBLIC_COL)

route_table([
    ("/auth/login",
     "Login Page — Split-screen sign-in form with JWT authentication",
     "Public",
     "Redirects to role dashboard on success"),
    ("/auth/register",
     "Register Page — Account creation with role selector (Participant / Organizer)",
     "Public",
     "Role selected at sign-up; redirects to correct dashboard"),
], PUBLIC_COL)

# ══════════════════════════════════════════════════════════════════════════════
# 2. PARTICIPANT ROUTES
# ══════════════════════════════════════════════════════════════════════════════
section_header("Participant Routes  —  Role: PARTICIPANT", PARTICIPANT)

route_table([
    ("/participant/events",
     "Events Browser — Grid of all published events with search & category filters",
     "authGuard\nroleGuard",
     "Default landing page for participants after login"),
    ("/participant/events/:id",
     "Event Detail — Full event info, ticket availability, reserve/cancel actions",
     "authGuard\nroleGuard",
     "Dynamic route — :id is the event UUID"),
    ("/participant/my-tickets",
     "My Tickets — Personal ticket list with embedded QR codes and status badges",
     "authGuard\nroleGuard",
     "QR code generated by ZXing on the backend"),
], PARTICIPANT)

# ══════════════════════════════════════════════════════════════════════════════
# 3. ORGANIZER ROUTES
# ══════════════════════════════════════════════════════════════════════════════
section_header("Organizer Routes  —  Role: ORGANIZER", ORGANIZER)

route_table([
    ("/organizer/my-events",
     "My Events — Table of all events created by the organizer with status & actions",
     "authGuard\nroleGuard",
     "Default landing page for organizers after login"),
    ("/organizer/create-event",
     "Create Event — Full form: title, description, date, location, capacity, category",
     "authGuard\nroleGuard",
     "Sends POST /api/events to backend"),
    ("/organizer/scan-qr",
     "QR Scanner — Camera-based QR code scanner for validating attendee tickets at entry",
     "authGuard\nroleGuard",
     "Real-time duplicate detection; marks ticket as USED"),
    ("/organizer/analytics",
     "Analytics Dashboard — Attendance charts, registration trends, per-event statistics",
     "authGuard\nroleGuard",
     "Visual charts with exportable statistics"),
], ORGANIZER)

# ══════════════════════════════════════════════════════════════════════════════
# 4. ADMIN ROUTES
# ══════════════════════════════════════════════════════════════════════════════
section_header("Admin Routes  —  Role: ADMIN", ADMIN_COL)

route_table([
    ("/admin/stats",
     "Platform Statistics — Global KPIs: total users, events, tickets issued, attendance rate",
     "authGuard\nroleGuard",
     "Default landing page for admins after login"),
    ("/admin/users",
     "User Management — Full user list with role assignment, activation & deletion controls",
     "authGuard\nroleGuard",
     "Admin can promote users to ORGANIZER"),
    ("/admin/events",
     "Event Oversight — All platform events with ability to publish, archive or remove",
     "authGuard\nroleGuard",
     "Full CRUD access across all organizers"),
    ("/admin/activity",
     "Activity Log — Chronological feed of all system actions and security events",
     "authGuard\nroleGuard",
     "Audit trail for monitoring platform activity"),
], ADMIN_COL)

# ══════════════════════════════════════════════════════════════════════════════
# Guard Legend
# ══════════════════════════════════════════════════════════════════════════════
story.append(Spacer(1, 4))
story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#c5cae9")))
story.append(Spacer(1, 8))

legend_items = [
    ("authGuard", ACCENT, "Checks that a valid, non-expired JWT token exists in localStorage."),
    ("roleGuard", colors.HexColor("#43a047"), "Additionally verifies the decoded token role matches the required role for the route."),
    ("Public", PUBLIC_COL, "No guard — accessible to all visitors including unauthenticated users."),
]

story.append(Paragraph("Guard Reference", heading_style))
story.append(Spacer(1, 6))

for guard_name, col, explanation in legend_items:
    row_data = [[
        Paragraph(guard_name, style("GL", parent=ss["Normal"],
            fontSize=8.5, fontName="Helvetica-Bold", textColor=WHITE, alignment=TA_CENTER)),
        Paragraph(explanation, note_style),
    ]]
    lt = Table(row_data, colWidths=[28*mm, W - 36*mm - 28*mm])
    lt.setStyle(TableStyle([
        ("BACKGROUND",   (0,0),(0,-1), col),
        ("BACKGROUND",   (1,0),(1,-1), colors.HexColor("#f5f7ff")),
        ("TOPPADDING",   (0,0),(-1,-1), 7),
        ("BOTTOMPADDING",(0,0),(-1,-1), 7),
        ("LEFTPADDING",  (0,0),(-1,-1), 8),
        ("RIGHTPADDING", (0,0),(-1,-1), 8),
        ("VALIGN",       (0,0),(-1,-1), "MIDDLE"),
        ("LINEBELOW",    (0,0),(-1,-1), 0.3, colors.HexColor("#dde2ff")),
    ]))
    story.append(lt)

story.append(Spacer(1, 14))

# ── Route Flow note ───────────────────────────────────────────────────────────
flow_text = (
    "<b>Login Flow:</b>  User submits credentials  →  Backend issues JWT  →  "
    "Token stored in <i>localStorage</i>  →  authInterceptor attaches <i>Authorization: Bearer &lt;token&gt;</i> "
    "to every HTTP request  →  roleGuard reads decoded role  →  Redirects to correct dashboard."
)
data = [[Paragraph(flow_text, style("Flow", parent=ss["Normal"],
    fontSize=8.5, leading=13, textColor=TEXT_DARK))]]
ft = Table(data, colWidths=[W - 36*mm])
ft.setStyle(TableStyle([
    ("BACKGROUND",   (0,0),(-1,-1), colors.HexColor("#e8eaf6")),
    ("TOPPADDING",   (0,0),(-1,-1), 10),
    ("BOTTOMPADDING",(0,0),(-1,-1), 10),
    ("LEFTPADDING",  (0,0),(-1,-1), 14),
    ("RIGHTPADDING", (0,0),(-1,-1), 14),
    ("LINEAFTER",    (0,0),(0,-1), 3, ACCENT),
]))
story.append(ft)
story.append(Spacer(1, 16))

# ── Footer ────────────────────────────────────────────────────────────────────
data = [[Paragraph(
    "EventHub  ·  Event Management &amp; Ticketing System  ·  PFE 2025–2026  ·  "
    "Frontend: Angular 21 + Angular Material  ·  http://localhost:4200",
    footer_style)]]
t = Table(data, colWidths=[W - 36*mm])
t.setStyle(TableStyle([
    ("BACKGROUND",   (0,0),(-1,-1), DARK_BG),
    ("TOPPADDING",   (0,0),(-1,-1), 8),
    ("BOTTOMPADDING",(0,0),(-1,-1), 8),
]))
story.append(t)

# ── Build ─────────────────────────────────────────────────────────────────────
doc.build(story)
print(f"PDF saved to {OUTPUT}")
