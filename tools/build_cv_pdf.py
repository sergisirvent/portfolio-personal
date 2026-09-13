from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate

OUT = "docs/pdf/CV-2026-ENG.pdf"
RED = colors.HexColor("#EF3E42")
INK = colors.HexColor("#090A0C")
MUTED = colors.HexColor("#4E5158")
styles = getSampleStyleSheet()
name = ParagraphStyle("name", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=22, leading=24, textColor=INK, spaceAfter=2)
title = ParagraphStyle("title", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=11.5, leading=14, textColor=INK, spaceAfter=3)
contact = ParagraphStyle("contact", parent=styles["Normal"], fontName="Helvetica", fontSize=8.7, leading=11, textColor=INK, spaceAfter=4)
section = ParagraphStyle("section", parent=styles["Heading2"], fontName="Helvetica-Bold", fontSize=11.5, leading=13, textColor=INK, spaceBefore=7, spaceAfter=3)
body = ParagraphStyle("body", parent=styles["BodyText"], fontName="Helvetica", fontSize=8.65, leading=11, textColor=MUTED, spaceAfter=2.5)
body_ink = ParagraphStyle("body_ink", body, textColor=INK)
small = ParagraphStyle("small", body, fontSize=8.35, leading=10.4)
def P(text, style=body):
    return Paragraph(text, style)

story = [
    P("SERGI SIRVENT SEMPERE", name),
    P("Game and Software Developer", title),
    P("Valencia, Spain &nbsp;|&nbsp; (+34) 618 893 972 &nbsp;|&nbsp; <link href='mailto:sergisise@gmail.com'>sergisise@gmail.com</link><br/><link href='https://sergisirvent.github.io/portfolio-personal/'>sergisirvent.github.io/portfolio-personal</link> &nbsp;|&nbsp; <link href='https://www.linkedin.com/in/sergi-sirvent-sempere-a3b633229/'>linkedin.com/in/sergi-sirvent-sempere-a3b633229</link> &nbsp;|&nbsp; <link href='https://github.com/sergisirvent'>github.com/sergisirvent</link> &nbsp;|&nbsp; <link href='https://sergi-sirvent.itch.io/'>sergi-sirvent.itch.io</link>", contact),
    HRFlowable(width="100%", thickness=0.8, color=RED, spaceBefore=1, spaceAfter=1),
    P("Professional Summary", section),
    P("Game and software developer focused on C++, real-time graphics, gameplay systems and cross-platform tools. Experienced with Unreal Engine, OpenGL, Unity, mobile development, Business Intelligence and Agile/Scrum teams. Starting Games Programming Technology at Coventry University in 2026."),
    P("Technical Skills", section),
    P("<b>Languages:</b> C++, C, C#, JavaScript, SQL, Kotlin, Swift, Dart, Lua<br/><b>Game and graphics:</b> Unreal Engine, Unity, OpenGL, OpenGL ES, ImGui, ECS architecture, real-time rendering<br/><b>Tools and platforms:</b> Git, Perforce, Flutter, Android, .NET, Siemens Opcenter, XML, ARM assembly"),
    P("Selected Projects", section),
    P("<b>Mentat Engine</b> &nbsp; <i>C++20, OpenGL, OpenGL ES, Android, Lua, ImGui</i><br/>Cross-platform 3D graphics engine developed from scratch at ESAT. Built an ECS-based runtime, ImGui editor, XML scene workflow, Lua scripting, asynchronous job system, resource streaming and desktop/Android rendering backends. <link href='https://www.youtube.com/watch?v=drM68_Kbt9I'>Engine demo</link>.", small),
    P("<b>Nohmen: Blood Rites</b> &nbsp; <i>Unreal Engine, C++, New Rites Games</i><br/>Steam group project. Contributed to combat system design, parry and defensive mechanics, enemy reactions, dismemberment and combat feedback. <link href='https://store.steampowered.com/app/4522430/Nohmen_Blood_Rites/'>Steam page</link>.", small),
    P("<b>CAU Counter</b> &nbsp; <i>Flutter, Dart, Android, iOS</i><br/>Personal companion app for the CAU card game, including match recording, statistics and QR sharing of results.", small),
    P("Professional Experience", section),
    P("<b>MI Engineer</b> &nbsp; <b>2024-2026</b><br/><i>MAVAL</i><br/>Worked with Business Intelligence and Siemens licensed environments, deploying solutions on client servers for several companies. Handled sensitive configuration and production code where reliability and careful change management were essential."),
    P("<b>Mobile Programming Programme</b> &nbsp; <b>2023-2024</b><br/><i>Hiberus - Heroes and Heroines</i><br/>Four-month practical programme using Android, iOS and Flutter in real mobile programming projects. Worked within Agile methodologies and collaborative delivery processes."),
    P("<b>Data Analyst Intern</b> &nbsp; <b>2022</b><br/><i>Mercanza SL</i><br/>Worked in a Scrum team using Qlik Sense to analyse data patterns and behaviours and communicate findings to the team."),
    P("Education", section),
    P("<b>Games Programming Technology</b> &nbsp; <b>2026-2027</b><br/><i>Coventry University, United Kingdom</i><br/>Postgraduate programme focused on advanced game programming technology."),
    P("<b>Degree in Videogame Programming</b> &nbsp; <b>2023-2026</b><br/><i>ESAT, Valencia</i><br/>Programme focused on engine programming, gameplay and interactive systems."),
    P("<b>Degree in Interactive Digital Content</b> &nbsp; <b>2023</b><br/><i>ENTI-UB, Barcelona - SICUE exchange</i><br/>Applied degree focused on the design and creation of video games, connecting programming and game design profiles."),
    P("<b>Degree in Interactive Technologies</b> &nbsp; <b>2019-2023</b><br/><i>Polytechnic University of Valencia (UPV)</i><br/>Websites, applications, video games and IoT, with team-based Scrum work."),
    P("Languages", section),
    P("Spanish (native) &nbsp;|&nbsp; Valencian/Catalan (native) &nbsp;|&nbsp; English (Cambridge C1 / CAE) &nbsp;|&nbsp; Japanese (learning)", body_ink),
]
doc = SimpleDocTemplate(OUT, pagesize=A4, rightMargin=17*mm, leftMargin=17*mm, topMargin=15*mm, bottomMargin=15*mm, title="Sergi Sirvent - CV 2026", author="Sergi Sirvent")
doc.build(story)
