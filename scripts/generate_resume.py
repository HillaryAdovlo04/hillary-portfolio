from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem, Table, TableStyle, HRFlowable
from reportlab.lib import colors

file_path = 'public/resume.pdf'

doc = SimpleDocTemplate(file_path, pagesize=letter,
                        rightMargin=54, leftMargin=54,
                        topMargin=54, bottomMargin=54)

background_color = colors.HexColor('#fff9fb')
accent_fill = colors.HexColor('#fce6ef')
line_color = colors.HexColor('#f4d3e0')

def draw_background(canvas, doc):
    canvas.saveState()
    page_width, page_height = letter
    canvas.setFillColor(background_color)
    canvas.rect(0, 0, page_width, page_height, stroke=0, fill=1)
    canvas.setFillColor(accent_fill)
    canvas.setFillAlpha(0.12)
    canvas.circle(page_width - 120, page_height - 120, 80, stroke=0, fill=1)
    canvas.circle(80, 90, 50, stroke=0, fill=1)
    canvas.setFillAlpha(1)
    canvas.setStrokeColor(line_color)
    canvas.setLineWidth(0.8)
    margin = 32
    canvas.roundRect(margin, margin, page_width - 2 * margin, page_height - 2 * margin, 22, stroke=1, fill=0)
    canvas.restoreState()

accent = colors.HexColor('#d17da7')
accent_hex = '#d17da7'
accent_dark = colors.HexColor('#8b3e64')
section_bg = colors.HexColor('#fde8f5')
text = colors.HexColor('#3a2030')
subtext = colors.HexColor('#5f3e52')

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='ResumeTitle', fontSize=30, leading=34, spaceAfter=6, fontName='Helvetica-Bold', textColor=accent_dark))
styles.add(ParagraphStyle(name='ResumeSubtitle', fontSize=12, leading=15, spaceAfter=18, fontName='Helvetica', textColor=subtext))
styles.add(ParagraphStyle(name='ResumeSectionTitle', fontSize=14, leading=18, spaceBefore=20, spaceAfter=12, fontName='Helvetica-Bold', textColor=accent_dark))
styles.add(ParagraphStyle(name='ResumeHeading', fontSize=11.5, leading=14, spaceBefore=10, spaceAfter=4, fontName='Helvetica-Bold', textColor=text))
styles.add(ParagraphStyle(name='ResumeBody', fontSize=10.4, leading=14, spaceAfter=8, fontName='Helvetica', textColor=subtext))
styles.add(ParagraphStyle(name='ResumeBullet', fontSize=10.0, leading=14, leftIndent=16, bulletIndent=8, spaceAfter=4, fontName='Helvetica', textColor=subtext))
styles.add(ParagraphStyle(name='ResumeContact', fontSize=9.8, leading=12, spaceAfter=4, fontName='Helvetica', textColor=subtext))
styles.add(ParagraphStyle(name='ResumeMiniHeading', fontSize=10.4, leading=12, spaceBefore=8, spaceAfter=4, fontName='Helvetica-Bold', textColor=accent_dark))
section_line = colors.HexColor('#f4d3e0')

def section_header(text):
    tbl = Table([[Paragraph(f'<font color="%s">•</font> <b>{text}</b>' % accent_hex, styles['ResumeSectionTitle'])]], colWidths=[doc.width])
    tbl.setStyle(TableStyle([
        ('LINEBELOW', (0, 0), (-1, -1), 1, section_line),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
    ]))
    return tbl

story = []

header = Table([
    [Paragraph('<b>HILLARY ADOVLO</b>', styles['ResumeTitle'])],
    [Paragraph('Software Engineer | Computer Science Student', styles['ResumeSubtitle'])]
], colWidths=[doc.width])
header.setStyle(TableStyle([
    ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
    ('LEFTPADDING', (0, 0), (-1, -1), 0),
    ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ('TOPPADDING', (0, 0), (-1, -1), 0),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
]))
story.append(header)
story.append(Spacer(1, 14))

story.append(Paragraph('• 402-706-2197', styles['ResumeContact']))
story.append(Paragraph('• hillaryadovlo@gmail.com', styles['ResumeContact']))
story.append(Paragraph('• hillary-portfolio-pearl.vercel.app', styles['ResumeContact']))
story.append(Paragraph('• linkedin.com/in/hillary-adovlo-468047284', styles['ResumeContact']))
story.append(Paragraph('• github.com/HillaryAdovlo04', styles['ResumeContact']))
story.append(Spacer(1, 14))

story.append(Paragraph('Profile', styles['ResumeSectionTitle']))
story.append(Paragraph(
    'Computer Science student and aspiring software engineer with experience building web applications, Java tools, and user-focused solutions. I enjoy translating complex problems into clean, accessible software.',
    styles['ResumeBody']))
story.append(Spacer(1, 12))

story.append(Paragraph('Technical Skills', styles['ResumeSectionTitle']))
skill_text = 'Java · JavaScript · Python · C · React · HTML · CSS · Git · GitHub · Maven · JUnit · VS Code · OOP · Algorithms · Agile Development'
story.append(Paragraph(skill_text, styles['ResumeBody']))
story.append(Spacer(1, 18))

story.append(section_header('Experience'))
experiences = [
    ('Technology Intern | First National Bank of Omaha (FNBO)', 'May 2026 – August 2026', [
        'Designed and developed a Savings Goal Tracker feature for FNBO’s banking application, allowing customers to create and manage personalized savings goals.',
        'Implemented support for multiple savings accounts and multiple savings goals within a single interface.',
        'Developed dynamic progress bars and real-time percentage calculations for goal tracking.',
        'Built business logic that capped completion at 100% once goals were reached.',
        'Collaborated with developers, mentors, and business stakeholders during development and testing.',
    ]),
    ('UNO Ambassador | University of Nebraska at Omaha', 'March 2026 – Present', [
        'Welcomed prospective students and families during campus visits and admissions events.',
        'Led campus tours while sharing information about academics, student life, and university resources.',
        'Supported admissions staff by providing a welcoming and informative visitor experience.',
    ]),
    ('Associate | Walmart', 'June 2022 – May 2026', [
        'Delivered excellent customer service in a fast-paced retail environment.',
        'Assisted customers with questions, product locations, and issue resolution.',
        'Strengthened communication, teamwork, multitasking, and problem-solving skills.',
    ]),
]
for title, dates, bullets in experiences:
    story.append(Paragraph(title, styles['ResumeHeading']))
    story.append(Paragraph(dates, styles['ResumeBody']))
    story.append(ListFlowable([ListItem(Paragraph(bullet, styles['ResumeBullet']), bulletColor=accent) for bullet in bullets], bulletType='bullet'))

story.append(section_header('Projects'))
projects = [
    ('Personal Portfolio Website | React, JavaScript', [
        'Built a responsive portfolio website using React and Vite to showcase projects, skills, and contact information.',
        'Implemented smooth scrolling, polished animations, and responsive layouts.',
        'Hosted on Vercel with GitHub integration and downloadable resume support.',
    ]),
    ('Pizza Ordering System | Java', [
        'Created an object-oriented pizza ordering system using interfaces, generics, and collections.',
        'Added pricing logic, menu management, and unit testing with JUnit.',
        'Managed dependencies and build automation with Maven.',
    ]),
    ('JavaFX Contact Application | JavaFX', [
        'Developed a desktop contact manager with a clean JavaFX GUI and event handling.',
        'Applied object-oriented design principles for data storage and display.',
        'Published the source code on GitHub for review.',
    ]),
]
for title, bullets in projects:
    story.append(Paragraph(title, styles['ResumeHeading']))
    story.append(ListFlowable([ListItem(Paragraph(bullet, styles['ResumeBullet']), bulletColor=accent) for bullet in bullets], bulletType='bullet'))

story.append(section_header('Leadership & Involvement'))
story.append(Paragraph('African Student Association (ASA)', styles['ResumeHeading']))
story.append(ListFlowable([ListItem(Paragraph(item, styles['ResumeBullet']), bulletColor=accent) for item in [
    'Active member contributing to cultural, educational, and community engagement initiatives.',
    'Support events promoting inclusion, leadership development, and student involvement on campus.',
]], bulletType='bullet'))

story.append(Spacer(1, 20))

doc.build(story, onFirstPage=draw_background, onLaterPages=draw_background)
print('Generated', file_path)
