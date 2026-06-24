from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from datetime import datetime, timezone
from xml.sax.saxutils import escape


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "Deadline_Guardian_AI_Project_Description.docx"


sections = [
    (
        "Problem Statement Selected",
        [
            "Students, professionals, and teams often miss important deadlines because their tasks are scattered, poorly prioritized, and not actively adjusted when plans change.",
            "Traditional todo apps depend on users to manually break down work, estimate effort, plan schedules, and recover after missed tasks. The selected problem is to build an AI-powered productivity companion that proactively helps users complete tasks before deadlines are missed.",
        ],
    ),
    (
        "Solution Overview",
        [
            "Deadline Guardian AI is an AI-powered productivity web application that behaves like an autonomous AI Chief of Staff. It monitors deadlines, analyzes workload, breaks large tasks into actionable subtasks, recommends priorities, creates daily schedules, and helps users recover when work is missed.",
            "The system combines a premium React dashboard with an Express backend, Firebase Authentication, Firestore persistence, and Google Gemini-powered agents. The result is not just a task tracker, but a deadline management system that continuously supports planning, execution, and recovery.",
        ],
    ),
    (
        "Key Features",
        [
            "Task Breakdown Agent: Converts vague tasks such as “Finish DSA assignment” into ordered subtasks with estimated effort and suggested execution flow.",
            "Priority Agent: Analyzes deadline, importance, and workload to classify tasks as Critical, High, Medium, or Low.",
            "Smart Scheduler: Uses the user calendar, task list, and available hours to generate a practical daily schedule.",
            "Recovery Agent: Detects missed or overdue tasks, automatically proposes rescheduling, reprioritizes active work, and updates the productivity plan.",
            "AI Assistant: Provides Gemini-powered productivity coaching, study plans, task recommendations, and deadline management support through a chat interface.",
            "Dashboard and Analytics: Shows productivity score, tasks due today, upcoming deadlines, focus hours, completion rate, weekly activity, missed tasks, and success rate.",
            "Calendar and Task Management: Supports task creation, editing, deletion, completion tracking, priority badges, due dates, progress, notes, calendar overlays, and drag-and-drop scheduling.",
            "Notifications and Settings: Includes upcoming deadline alerts, overdue alerts, AI-generated reminders, smart scheduling reminders, theme preferences, and profile management.",
        ],
    ),
    (
        "Technologies Used",
        [
            "Frontend: React 19, Vite, React Router, Tailwind CSS, Framer Motion, Lucide React, and Recharts.",
            "Backend: Node.js and Express.js with a clean route, controller, service, middleware, and validation structure.",
            "Database: Cloud Firestore collections for users, tasks, schedules, analytics, chatHistory, and notifications.",
            "Authentication: Firebase Authentication with protected routes and user profile support.",
            "AI: Google Gemini API for task breakdown, priority analysis, smart scheduling, recovery planning, and assistant chat.",
            "Deployment Targets: Vercel for the frontend and Render for the backend.",
        ],
    ),
    (
        "Google Technologies Utilized",
        [
            "Google Gemini API: Powers the AI assistant and specialized agents, including Task Breakdown Agent, Priority Agent, Smart Scheduler, and Recovery Agent.",
            "Firebase Authentication: Provides secure email signup, login, logout, protected routes, and user identity management.",
            "Cloud Firestore: Stores user tasks, schedules, analytics, chat history, notifications, and profile-related data.",
            "Firebase Admin SDK: Enables backend authentication verification and secure server-side Firestore access.",
        ],
    ),
]


def p(text, style="Normal"):
    return f"""
    <w:p>
      <w:pPr><w:pStyle w:val="{style}"/></w:pPr>
      <w:r><w:t xml:space="preserve">{escape(text)}</w:t></w:r>
    </w:p>"""


def document_xml():
    body = [
        """
    <w:p>
      <w:pPr><w:pStyle w:val="DocTitle"/></w:pPr>
      <w:r><w:t>Deadline Guardian AI</w:t></w:r>
    </w:p>""",
        p("Project Description for Hackathon Submission", "Subtitle"),
    ]
    for heading, paragraphs in sections:
        body.append(p(heading, "Heading1"))
        body.extend(p(item) for item in paragraphs)
    body.append(
        """
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/>
    </w:sectPr>"""
    )
    return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>{''.join(body)}
  </w:body>
</w:document>"""


styles_xml = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="22"/></w:rPr></w:rPrDefault>
    <w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="22"/><w:color w:val="000000"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="DocTitle">
    <w:name w:val="Doc Title"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="52"/><w:color w:val="000000"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Subtitle">
    <w:name w:val="Subtitle"/>
    <w:qFormat/>
    <w:pPr><w:spacing w:after="160"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="24"/><w:color w:val="555555"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="Heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:next w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:spacing w:before="400" w:after="120"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="40"/><w:color w:val="000000"/></w:rPr>
  </w:style>
</w:styles>"""


content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>"""

rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>"""

doc_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>"""

timestamp = datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
core = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>Deadline Guardian AI Project Description</dc:title>
  <dc:creator>Deadline Guardian AI Team</dc:creator>
  <cp:lastModifiedBy>Deadline Guardian AI Team</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">{timestamp}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">{timestamp}</dcterms:modified>
</cp:coreProperties>"""

app = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>Codex</Application>
</Properties>"""


def main():
    with ZipFile(OUT, "w", ZIP_DEFLATED) as docx:
        docx.writestr("[Content_Types].xml", content_types)
        docx.writestr("_rels/.rels", rels)
        docx.writestr("word/_rels/document.xml.rels", doc_rels)
        docx.writestr("word/document.xml", document_xml())
        docx.writestr("word/styles.xml", styles_xml)
        docx.writestr("docProps/core.xml", core)
        docx.writestr("docProps/app.xml", app)
    print(OUT)


if __name__ == "__main__":
    main()
