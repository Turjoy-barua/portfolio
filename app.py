import datetime
import os
from pathlib import Path

from PIL import Image
import streamlit as st

st.set_page_config(
    page_title="Turjoy | Colorwave Portfolio",
    page_icon="✨",
    layout="wide",
)

st.markdown(
    """
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&family=Space+Grotesk:wght@400;500;700&display=swap');

    :root {
        --bg-1: #0a0f2b;
        --bg-2: #1e0c3a;
        --card: rgba(255, 255, 255, 0.09);
        --line: rgba(255, 255, 255, 0.2);
        --txt: #ebf3ff;
        --muted: #c3d4f5;
        --cyan: #2de2e6;
        --pink: #ff4da6;
        --yellow: #ffd166;
        --lime: #74ff8f;
        --blue: #6f7dff;
        --shadow: 0 24px 55px rgba(0, 0, 0, 0.35);
    }

    html, body, [data-testid="stAppViewContainer"] {
        font-family: "Space Grotesk", sans-serif;
        color: var(--txt);
        background:
            radial-gradient(900px 520px at 6% -20%, rgba(45,226,230,0.32), transparent 62%),
            radial-gradient(980px 560px at 98% -30%, rgba(255,77,166,0.28), transparent 60%),
            linear-gradient(140deg, var(--bg-1) 0%, var(--bg-2) 55%, #0b1430 100%);
        background-attachment: fixed;
    }

    [data-testid="stHeader"], [data-testid="stToolbar"] { background: transparent; }

    [data-testid="stSidebar"] {
        background: linear-gradient(180deg, rgba(16,22,53,0.96), rgba(23,11,46,0.96));
        border-right: 1px solid var(--line);
    }

    [data-testid="stSidebar"] * {
        color: #e4eeff;
    }

    .hero {
        position: relative;
        overflow: hidden;
        padding: 34px;
        border-radius: 26px;
        border: 1px solid var(--line);
        box-shadow: var(--shadow);
        background:
            linear-gradient(120deg, rgba(45,226,230,0.14), rgba(111,125,255,0.18), rgba(255,77,166,0.13)),
            rgba(255, 255, 255, 0.05);
        animation: glowPulse 7s ease-in-out infinite;
    }

    .hero::before,
    .hero::after {
        content: "";
        position: absolute;
        border-radius: 999px;
        filter: blur(24px);
        z-index: 0;
    }

    .hero::before {
        width: 240px;
        height: 240px;
        background: rgba(45, 226, 230, 0.26);
        top: -90px;
        right: -30px;
        animation: driftA 8s ease-in-out infinite;
    }

    .hero::after {
        width: 220px;
        height: 220px;
        background: rgba(255, 77, 166, 0.28);
        bottom: -100px;
        left: -20px;
        animation: driftB 9s ease-in-out infinite;
    }

    .hero-content {
        position: relative;
        z-index: 1;
    }

    .eyebrow {
        display: inline-block;
        border: 1px solid rgba(255,255,255,0.25);
        border-radius: 999px;
        padding: 6px 12px;
        margin-bottom: 10px;
        color: var(--muted);
        background: rgba(255,255,255,0.06);
        font-size: 0.84rem;
    }

    .title {
        margin: 0;
        font-family: "Outfit", sans-serif;
        font-size: clamp(2rem, 4vw, 3.6rem);
        font-weight: 800;
        line-height: 1.06;
        letter-spacing: 0.2px;
    }

    .gradient {
        background: linear-gradient(100deg, var(--yellow), var(--cyan), var(--pink));
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        background-size: 220% 220%;
        animation: shimmer 6s linear infinite;
    }

    .lead {
        color: var(--muted);
        max-width: 64ch;
        margin-top: 10px;
        margin-bottom: 14px;
    }

    .pill {
        display: inline-block;
        margin-right: 8px;
        margin-bottom: 8px;
        border-radius: 999px;
        border: 1px solid var(--line);
        background: rgba(255,255,255,0.08);
        padding: 6px 11px;
        font-size: 0.85rem;
        color: #e9f4ff;
    }

    .section-title {
        margin-top: 20px;
        margin-bottom: 10px;
        font-family: "Outfit", sans-serif;
        font-size: 1.35rem;
        font-weight: 700;
        letter-spacing: 0.3px;
    }

    .glass {
        border: 1px solid var(--line);
        background: var(--card);
        border-radius: 18px;
        padding: 18px;
        box-shadow: var(--shadow);
    }

    .float {
        animation: floatCard 5s ease-in-out infinite;
    }

    .muted { color: var(--muted); }

    .metric-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        margin-top: 12px;
    }

    .metric {
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 12px;
        padding: 10px;
        background: rgba(255,255,255,0.05);
        text-align: center;
    }

    .metric strong {
        display: block;
        font-family: "Outfit", sans-serif;
        font-size: 1.35rem;
    }

    .project {
        border: 1px solid var(--line);
        border-radius: 16px;
        padding: 14px;
        background: rgba(255,255,255,0.06);
        transition: transform 220ms ease, border-color 220ms ease;
    }

    .project:hover {
        transform: translateY(-4px);
        border-color: rgba(255,255,255,0.35);
    }

    .project-title {
        margin: 0;
        font-family: "Outfit", sans-serif;
        font-size: 1.1rem;
        color: #f8fcff;
    }

    .tag {
        display: inline-block;
        margin-right: 6px;
        margin-top: 8px;
        font-size: 0.78rem;
        border-radius: 999px;
        border: 1px solid rgba(255,255,255,0.2);
        background: rgba(255,255,255,0.08);
        padding: 4px 8px;
        color: #dbe8ff;
    }

    .timeline-item {
        border-left: 3px solid var(--cyan);
        padding: 6px 0 6px 12px;
        margin-bottom: 10px;
    }

    .timeline-item strong {
        color: var(--lime);
    }

    .contact-box {
        border: 1px solid var(--line);
        border-radius: 18px;
        padding: 14px;
        background: rgba(255,255,255,0.05);
    }

    .stButton > button,
    .stFormSubmitButton > button {
        border-radius: 14px;
        border: 1px solid rgba(255,255,255,0.22);
        background: linear-gradient(120deg, #ffd166, #ff8b7a, #ff4da6);
        color: #1d1033;
        font-weight: 800;
        height: 50px;
        box-shadow: var(--shadow);
        transition: transform 170ms ease;
    }

    .stButton > button:hover,
    .stFormSubmitButton > button:hover {
        transform: translateY(-2px) scale(1.01);
    }

    @keyframes shimmer {
        0% { background-position: 0% 50%; }
        100% { background-position: 200% 50%; }
    }

    @keyframes floatCard {
        0%,100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
    }

    @keyframes glowPulse {
        0%,100% { box-shadow: 0 24px 55px rgba(0,0,0,0.35); }
        50% { box-shadow: 0 28px 62px rgba(111,125,255,0.35); }
    }

    @keyframes driftA {
        0%,100% { transform: translate(0px, 0px); }
        50% { transform: translate(-18px, 14px); }
    }

    @keyframes driftB {
        0%,100% { transform: translate(0px, 0px); }
        50% { transform: translate(16px, -14px); }
    }
    </style>
    """,
    unsafe_allow_html=True,
)

PROFILE = {
    "name": "Turjoy",
    "role": "Lycee Student | Python Developer | UNICEF Youth Ambassador",
    "tagline": "Building practical software with clean logic and creative style.",
    "location": "France",
    "nationality": "Bangladeshi",
    "status": "Foreign student (FLE)",
    "languages": "Bengali (native), English (fluent), Hindi (fluent), French (B1)",
}

PROJECTS = [
    {
        "title": "Interactive Study Dashboard",
        "description": "Personal planner with progress stats and weekly targets.",
        "year": 2025,
        "tech": ["Python", "Streamlit"],
        "tags": ["productivity", "student"],
        "link": "https://github.com/yourname/study-dashboard",
    },
    {
        "title": "Data Explorer",
        "description": "Quick visual analytics for small school datasets.",
        "year": 2024,
        "tech": ["Python", "Pandas"],
        "tags": ["data", "visualization"],
        "link": "https://github.com/yourname/data-explorer",
    },
    {
        "title": "NSI Quiz Lab",
        "description": "Logic and algorithm quizzes with instant feedback.",
        "year": 2023,
        "tech": ["Python"],
        "tags": ["education", "nsi"],
        "link": "https://github.com/yourname/nsi-quiz-lab",
    },
]

SKILLS = {
    "Programming": {"Python": 82, "SQL": 55, "HTML/CSS": 63, "JavaScript": 48, "Shell": 36},
    "Data": {"Pandas": 64, "Visualization": 58, "Modeling": 46},
    "Tools": {"Git": 52, "VS Code": 76, "Streamlit": 71},
}

TIMELINE = [
    {"year": 2020, "event": "Started programming with Khan Academy."},
    {"year": 2023, "event": "Joined NSI competition."},
    {"year": 2024, "event": "Admitted to 42 School bootcamp (level 11)."},
    {"year": 2025, "event": "Moved to France and resumed music practice."},
]

with st.sidebar:
    st.markdown("### Customize")
    show_links = st.checkbox("Show project links", value=True)
    photo = st.file_uploader("Upload profile photo", type=["png", "jpg", "jpeg"])
    accent = st.selectbox("Theme vibe", ["Neon Sky", "Sunset Pop", "Mint Pulse"])

    if accent == "Sunset Pop":
        st.markdown(
            """
            <style>
            :root {
                --cyan: #ff8b7a;
                --pink: #ff4da6;
                --yellow: #ffd166;
                --lime: #ffe27a;
                --blue: #ff7b54;
            }
            </style>
            """,
            unsafe_allow_html=True,
        )
    elif accent == "Mint Pulse":
        st.markdown(
            """
            <style>
            :root {
                --cyan: #64ffd5;
                --pink: #7af0ff;
                --yellow: #d8ff6a;
                --lime: #74ff8f;
                --blue: #2de2e6;
            }
            </style>
            """,
            unsafe_allow_html=True,
        )

st.markdown(
    f"""
    <section class="hero">
      <div class="hero-content">
        <div class="eyebrow">{PROFILE['role']}</div>
        <h1 class="title">Hi, I'm {PROFILE['name']}<br><span class="gradient">Colorful code. Real impact.</span></h1>
        <p class="lead">{PROFILE['tagline']}</p>
        <div>
          <span class="pill">{PROFILE['location']}</span>
          <span class="pill">{PROFILE['nationality']}</span>
          <span class="pill">{PROFILE['status']}</span>
          <span class="pill">{PROFILE['languages']}</span>
        </div>
      </div>
    </section>
    """,
    unsafe_allow_html=True,
)

st.markdown('<div class="section-title">About</div>', unsafe_allow_html=True)
left, right = st.columns([1.6, 1], gap="large")

with left:
    st.markdown(
        """
        <div class="glass">
            I am a final-year high school student in France with a strong focus on computer science,
            software logic, and practical problem-solving. I enjoy building useful tools, learning by
            projects, and combining technical work with leadership and community impact.
            <br><br>
            Alongside studies, I volunteer to help people with digital skills and contribute as a
            UNICEF youth ambassador. I also create cinematic content and continue music practice.
        </div>
        """,
        unsafe_allow_html=True,
    )

    st.markdown(
        """
        <div class="metric-grid">
            <div class="metric"><strong>Focused</strong>NSI mindset</div>
            <div class="metric"><strong>Curious</strong>Math learner</div>
            <div class="metric"><strong>Consistent</strong>Daily growth</div>
        </div>
        """,
        unsafe_allow_html=True,
    )

with right:
    st.markdown('<div class="glass float">', unsafe_allow_html=True)
    default_photo = Path(__file__).resolve().parent / "profile.jpg"
    if photo is not None:
        st.image(photo, use_container_width=True)
    elif default_photo.exists():
        try:
            st.image(Image.open(default_photo), use_container_width=True)
        except Exception:
            st.info("Could not read profile photo.")
    else:
        st.info("Upload a profile photo from the sidebar.")
    st.markdown('</div>', unsafe_allow_html=True)

st.markdown('<div class="section-title">Projects</div>', unsafe_allow_html=True)
proj_cols = st.columns(3, gap="medium")

for i, p in enumerate(sorted(PROJECTS, key=lambda x: x["year"], reverse=True)):
    with proj_cols[i % 3]:
        tags = " ".join([f'<span class="tag">{t}</span>' for t in p["tags"]])
        st.markdown(
            f"""
            <div class="project">
                <h3 class="project-title">{p['title']} ({p['year']})</h3>
                <p class="muted">{p['description']}</p>
                <p class="muted">Tech: {', '.join(p['tech'])}</p>
                <div>{tags}</div>
            </div>
            """,
            unsafe_allow_html=True,
        )
        if show_links:
            st.write(p["link"])

st.markdown('<div class="section-title">Skills</div>', unsafe_allow_html=True)
skill_cols = st.columns(3, gap="medium")
for idx, (group, values) in enumerate(SKILLS.items()):
    with skill_cols[idx % 3]:
        st.markdown(f'<div class="glass"><strong>{group}</strong></div>', unsafe_allow_html=True)
        for skill, val in values.items():
            if val >= 70:
                level = "Strong"
            elif val >= 50:
                level = "Growing"
            else:
                level = "Learning"
            st.write(f"{skill} - {level}")
            st.progress(val)

st.markdown('<div class="section-title">Timeline</div>', unsafe_allow_html=True)
for item in TIMELINE:
    st.markdown(
        f"""
        <div class="timeline-item">
            <strong>{item['year']}</strong><br>
            <span class="muted">{item['event']}</span>
        </div>
        """,
        unsafe_allow_html=True,
    )

st.markdown('<div class="section-title">Contact</div>', unsafe_allow_html=True)
with st.form("contact_form"):
    col1, col2 = st.columns(2)
    with col1:
        name = st.text_input("Your name")
    with col2:
        email = st.text_input("Your email")
    message = st.text_area("Message")
    submitted = st.form_submit_button("Send Message")

if submitted:
    if not name or not email or not message:
        st.error("Please fill all fields.")
    else:
        st.success("Thank you. Your message was recorded in this session.")

st.markdown("---")
st.caption(f"Last updated: {datetime.date.today().isoformat()}")
