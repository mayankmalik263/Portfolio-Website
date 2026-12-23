"""Makes the three resumes. resume-full-stack.tex is Mayank's own code: change the shared parts there.
The two AI resumes are that same file with other projects and other words in the skill lines.
Run: python design/resume/build.py <path to tectonic>"""
import pathlib, subprocess, sys

HERE = pathlib.Path(__file__).parent
PUBLIC = HERE.parent.parent / "public"
base = (HERE / "resume-full-stack.tex").read_text(encoding="utf-8")
P, S, E = "\\section*{Projects}\n", "% Skills\n", "\\end{document}"
head, rest = base.split(P)
projects, skills = rest.split(S)
apix = projects[projects.index("\\textbf{\\href{https://apix"):projects.index("\\textbf{\\href{https://github.com/mayankmalik263/Academic-OS")]


def project(title, url, sub, tools, *items):
    return f"\\textbf{{\\href{{{url}}}{{{title}}} --- {sub}}} \\hfill {tools}\n\n\\begin{{itemize}}\n" + "\n\n".join("    \\item " + i for i in items) + "\n\\end{itemize}\n\n"


def skill_lines(rows):
    return "\\section*{Technical Skills}\n\n" + " \\\\\n".join(f"\\textbf{{{k}:}} {v}" for k, v in rows) + "\n\n" + E + "\n"


samiksha = project("Samiksha", "https://github.com/mayankmalik263/Samiksha", "AI Research Desk for Indian Stocks", "Python, FastAPI, Next.js, RAG, Qwen",
    r"Designed a council of AI agents that reads a company's filings, earnings calls and news, argues the bull and the bear case, and writes one balanced briefing in which every claim cites its source.",
    r"Built the retrieval step with local \textbf{bge-small embeddings} and cosine search in \textbf{NumPy}, so that each agent reads only the excerpts that fit its question.",
    r"Wrote a verification layer in plain Python that keeps a quote only when it is word for word in its source and checks every number; across six saved briefings, \textbf{255 statements passed and 3 were kept out}.")

aqi = project("AQI Classification Engine", "https://github.com/mayankmalik263/ML-Framework-for-Air-Quality-Index-AQI-Classification", "Air Quality in Delhi NCR", "Python, XGBoost, scikit-learn, pandas",
    r"Trained an \textbf{XGBoost} classifier (200 trees, depth 7) that sorts Delhi NCR air into Good, Poor and Bad from pollutant and weather readings; it classified \textbf{98.7\% of 50,845 held-out test readings} correctly.",
    r"Found why a model trained on one public dataset scored only \textbf{57\% on a second one}: each dataset scores the same air on a different AQI scale; merged both into one training set.",
    r"Analysed feature importance and the confusion matrix: PM10, CO and PM2.5 carry about 97\% of the weight, and the test had no Good reading called Bad and no Bad reading called Good.")

parakh = project("Parakh", "https://parakh-xyz.vercel.app", "AI Co-founder for Student Founders", "Python, LangGraph, FastAPI, Next.js, Supabase",
    r"Built a \textbf{LangGraph} pipeline of four AI agents that plan a startup idea in rupees, and a Critic that sends each serious problem back to the agent that owns it.",
    r"Kept arithmetic away from the model: plain Python recomputes runway, break-even and burn, then runs 19 checks on each plan with \textbf{Pydantic} schemas for every part.",
    r"Built an \textbf{evaluation harness} over 12 fixed ideas; against the first version, a plan uses 24\% fewer tokens and 53\% less time, and unfixed math errors went from 0.17 a plan to 0. 110 tests pass.")

fleet = project("Agent Fleet", "https://github.com/mayankmalik263/agent-fleet", "Multi-Agent Orchestration for Claude Code", "Python, FastAPI, MCP, Next.js, SQLite",
    r"Built an orchestrator in which Opus plans a coding task, the user approves the plan, and Sonnet and Haiku agents build it in stages on a new Git branch, in parallel where possible.",
    r"Shipped an \textbf{MCP server with 17 tools} and a live dashboard of every agent, task, message and tool call over \textbf{Server-Sent Events}. 326 tests pass.",
    r"Cut a planned coding run from \textbf{241k to 88k tokens} by removing the model that waited while the agents worked, and added approval gates for Git changes and deletes.")

outreach = project("Outreach Agent", "https://github.com/mayankmalik263/outreach-agent", "AI Email Agent over MCP", "TypeScript, Next.js, Supabase, OAuth 2.1, Gmail API",
    r"Built an agent that Claude drives through \textbf{MCP} tools: it finds founders, verifies their work emails, reads their websites and writes one personal draft for each. Only the signed-in owner can approve and send.",
    r"Secured the connector with \textbf{OAuth 2.1 and PKCE}, checked every quote on the server against its saved source, and marked scraped pages as data to limit prompt injection.",
    r"Designed a \textbf{Postgres} send queue that locks one email at a time, spaces emails 45 to 90 seconds apart and keeps a daily limit.")

FILES = {
    "resume-ai-ml": (aqi + samiksha + apix, [
        ("Languages", r"Python, SQL, TypeScript, JavaScript, C++, C"),
        ("Machine Learning", r"XGBoost, scikit-learn, pandas, NumPy, Matplotlib, Seaborn"),
        (r"LLMs \& Agents", r"RAG, Embeddings (bge-small), LangGraph, LLM Evaluation, MCP, Pydantic"),
        (r"Backend \& Tools", r"FastAPI, SQLite, PostgreSQL, Supabase, Git, GitHub Actions, Render, Playwright, pytest"),
        ("Concepts", r"Data Structures \& Algorithms (C++), OOP, REST API \& Schema Design, Automated Testing")]),
    "resume-applied-ai": (parakh + fleet + outreach, [
        ("Languages", r"Python, TypeScript, JavaScript, SQL, C++, C"),
        ("Applied AI", r"LangGraph, MCP, Claude Code, RAG, Embeddings, LLM Evaluation, Pydantic, Multi-Agent Systems"),
        (r"Backend \& Databases", r"FastAPI, PostgreSQL, Supabase (Auth, Realtime, Edge Functions, RLS), SQLite"),
        (r"Frontend \& Tools", r"React, Next.js (App Router), Tailwind CSS, Git, GitHub Actions, Vercel, Render, Playwright, pytest"),
        ("Concepts", r"Data Structures \& Algorithms (C++), OOP, REST API \& Schema Design, Automated Testing")]),
}
for name, (text, rows) in FILES.items():
    (HERE / f"{name}.tex").write_text(head + P + "\n" + text + S + skill_lines(rows), encoding="utf-8", newline="\n")
for name in [*FILES, "resume-full-stack"]:
    subprocess.run([sys.argv[1], "-X", "compile", "--outdir", str(PUBLIC), str(HERE / f"{name}.tex")], check=True)
