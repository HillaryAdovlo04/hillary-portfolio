from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether
from reportlab.lib import colors

file_path = 'public/resume.pdf'
doc = SimpleDocTemplate(
    file_path,
    pagesize=letter,
    rightMargin=40,
    leftMargin=40,
    topMargin=34,
    bottomMargin=34,
)

ink = colors.HexColor('#1f2933')
muted = colors.HexColor('#4b5563')
line = colors.HexColor('#9aa4ae')
navy = colors.HexColor('#183b56')

styles = {
    'name': ParagraphStyle('Name', fontName='Helvetica-Bold', fontSize=19, leading=21, textColor=ink, alignment=TA_CENTER, spaceAfter=3),
    'contact': ParagraphStyle('Contact', fontName='Helvetica', fontSize=8.4, leading=10, textColor=muted, alignment=TA_CENTER),
    'section': ParagraphStyle('Section', fontName='Helvetica-Bold', fontSize=10.2, leading=12, textColor=navy, spaceBefore=7, spaceAfter=4),
    'entry': ParagraphStyle('Entry', fontName='Helvetica-Bold', fontSize=9.1, leading=11, textColor=ink),
    'meta': ParagraphStyle('Meta', fontName='Helvetica', fontSize=8.3, leading=10, textColor=muted),
    'body': ParagraphStyle('Body', fontName='Helvetica', fontSize=8.25, leading=10.2, textColor=ink),
    'bullet': ParagraphStyle('Bullet', fontName='Helvetica', fontSize=8.15, leading=10.1, leftIndent=10, firstLineIndent=-7, textColor=ink, spaceAfter=1.5),
}

def section(title):
    table = Table([[Paragraph(title.upper(), styles['section'])]], colWidths=[doc.width])
    table.setStyle(TableStyle([
        ('LINEBELOW', (0, 0), (-1, -1), 0.75, line),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ]))
    return table

def heading(left, right):
    table = Table([[Paragraph(left, styles['entry']), Paragraph(right, styles['meta'])]], colWidths=[doc.width * 0.72, doc.width * 0.28])
    table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('ALIGN', (1, 0), (1, 0), 'RIGHT'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 1),
    ]))
    return table

def bullet(text):
    return Paragraph(f'• {text}', styles['bullet'])

story = [
    Paragraph('HILLARY ADOVLO', styles['name']),
    Paragraph('Omaha, NE  •  402-706-2197  •  hillaryadovlo@gmail.com', styles['contact']),
    Paragraph('LinkedIn  •  github.com/HillaryAdovlo04  •  Portfolio', styles['contact']),
]

story += [section('Education')]
story.append(heading('University of Nebraska at Omaha', 'Expected Dec 2027'))
story.append(Paragraph('B.S. in Computer Science, Concentration in Artificial Intelligence', styles['body']))

story += [section('Technical Skills')]
story.append(Paragraph('<b>Languages & Web:</b> Python, Java, JavaScript, C, SQL, HTML, CSS', styles['body']))
story.append(Paragraph('<b>Frameworks & Backend:</b> React, Vite, Node.js, Express.js, JavaFX, REST APIs', styles['body']))
story.append(Paragraph('<b>Databases & Tools:</b> SQLite, Git, GitHub, Vitest, JUnit, Maven, Vercel', styles['body']))
story.append(Paragraph('<b>Concepts:</b> Object-Oriented Programming, Data Structures, Algorithms, Agile/Scrum', styles['body']))

story += [section('Technical Experience')]
story.append(heading('First National Bank of Omaha (FNBO) — Technology Intern', 'May 2026 – Aug 2026'))
story += [
    bullet('Designed and developed a savings goal tracking feature for a banking application, enabling users to manage multiple personalized goals across multiple savings accounts.'),
    bullet('Implemented dynamic progress bars and percentage calculations with business logic that capped goal completion at 100%.'),
    bullet('Contributed to a debt consolidation web application using React and Vite with a Python backend and chatbot functionality.'),
    bullet('Collaborated with developers and business stakeholders to refine and test features.'),
]

story += [section('Technical Projects')]
story.append(heading('PlaceBack — Physical Object Management', 'Fall 2026'))
story.append(Paragraph('<b>React, Node.js, Express.js, SQLite, REST APIs, Vitest</b>', styles['meta']))
story += [
    bullet('Led a six-member Agile software engineering team as Project Manager and Scrum Master while contributing to backend integration and reminder functionality.'),
    bullet('Integrated frontend requests with REST API endpoints to store and retrieve object information and associate reminders with saved objects in SQLite.'),
    bullet('Wrote Vitest unit tests for reminder creation, deletion, completion, read status, and validation logic.'),
]

story.append(heading('Course Scheduling with Graph Coloring', 'Fall 2026'))
story.append(Paragraph('<b>Python, Graph Algorithms, Data Structures</b>', styles['meta']))
story += [
    bullet('Developed a conflict graph using adjacency sets to represent courses that cannot share a time slot, including conflicts from shared instructors.'),
    bullet('Implemented greedy coloring, DSatur, and exact backtracking to assign time slots and find the minimum number of colors for a conflict graph.'),
    bullet('Validated algorithm implementations with automated checks for duplicate conflicts, empty graphs, and triangle graphs.'),
]

story.append(heading('Personal Portfolio Website', ''))
story.append(Paragraph('<b>React, Vite, Vercel</b>', styles['meta']))
story.append(bullet('Built and deployed a responsive portfolio website with project showcases and downloadable resume support using GitHub and Vercel.'))

story += [section('Additional Experience')]
story.append(heading('UNO Ambassador — University of Nebraska at Omaha', 'Mar 2026 – Present'))
story.append(bullet('Lead campus tours and support admissions events for prospective students and families.'))
story.append(heading('Walmart Associate', 'Jun 2022 – May 2026'))
story.append(bullet('Assisted customers with product inquiries and issue resolution in a fast-paced retail environment.'))


def no_page_decoration(canvas, document):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor('#d8dde2'))
    canvas.setLineWidth(0.5)
    canvas.line(40, 28, letter[0] - 40, 28)
    canvas.restoreState()


doc.build(story, onFirstPage=no_page_decoration, onLaterPages=no_page_decoration)
print('Generated', file_path)
