import { NextRequest, NextResponse } from "next/server";

type Resource = { title: string; subtitle: string; sections: { heading: string; lines: string[] }[] };

const resources: Record<string, Resource> = {
  "7-day-confidence-challenge": {
    title: "7-Day Confidence Challenge",
    subtitle: "One practical speaking activity every day",
    sections: [
      { heading: "Day 1 - Introduce Yourself", lines: ["Speak for 60 seconds about your name, background, work or studies.", "Record your voice and listen once without judging yourself."] },
      { heading: "Day 2 - Describe Your Day", lines: ["Explain your morning, afternoon and evening using complete sentences."] },
      { heading: "Day 3 - Share an Opinion", lines: ["Choose a simple topic and explain what you think and why."] },
      { heading: "Day 4 - Ask Better Questions", lines: ["Practise five useful questions for work, college or daily life."] },
      { heading: "Day 5 - Tell a Short Story", lines: ["Describe a memorable event using beginning, middle and ending."] },
      { heading: "Day 6 - Interview Practice", lines: ["Answer: Tell me about yourself and Why should we hire you?"] },
      { heading: "Day 7 - Confidence Review", lines: ["Record a two-minute talk and compare it with Day 1.", "Write three improvements and one next goal."] },
    ],
  },
  "50-daily-use-sentences": {
    title: "50 Daily-Use English Sentences",
    subtitle: "Useful sentences for home, work and everyday conversations",
    sections: [
      { heading: "Starting Conversations", lines: ["How are you doing today?", "Could you please help me?", "What do you think about this?", "Let me explain it clearly.", "Can we discuss this for a minute?"] },
      { heading: "Workplace English", lines: ["I will complete it by today.", "Could you please confirm the deadline?", "Let us schedule a quick meeting.", "I need a little more information.", "Thank you for your feedback."] },
      { heading: "Clarifying", lines: ["Could you repeat that, please?", "Do you mean this option?", "Let me make sure I understood.", "Could you give me an example?", "I will check and get back to you."] },
      { heading: "Confidence Phrases", lines: ["I can explain my idea.", "I am improving every day.", "It is okay to make mistakes.", "I will speak slowly and clearly.", "I am ready to try again."] },
      { heading: "Practice", lines: Array.from({ length: 30 }, (_, i) => `${i + 21}. Write and practise one useful sentence of your own.`) },
    ],
  },
  "self-introduction-guide": {
    title: "Confident Self-Introduction Guide",
    subtitle: "A simple structure for interviews and professional meetings",
    sections: [
      { heading: "Use Present - Past - Future", lines: ["Present: Who you are now.", "Past: Relevant experience, education or achievements.", "Future: What opportunity you are looking for."] },
      { heading: "Sample Structure", lines: ["My name is...", "I currently work/study as...", "I have experience in...", "My strengths include...", "I am now looking for..."] },
      { heading: "Avoid", lines: ["Long family details", "Reading your resume word for word", "Speaking too fast", "Memorising every sentence", "Using unrelated information"] },
      { heading: "Practice Checklist", lines: ["Keep it between 60 and 90 seconds.", "Use simple professional language.", "Record yourself three times.", "Improve clarity, not accent.", "Finish with confidence."] },
    ],
  },
  "25-hr-interview-questions": {
    title: "25 HR Interview Questions Workbook",
    subtitle: "Prepare clear and confident answers",
    sections: [
      { heading: "Questions 1-10", lines: ["1. Tell me about yourself.", "2. Why do you want this role?", "3. What are your strengths?", "4. What is one weakness you are improving?", "5. Why should we hire you?", "6. Why are you leaving your current job?", "7. What motivates you?", "8. Describe a challenge you handled.", "9. How do you manage pressure?", "10. Where do you see yourself in five years?"] },
      { heading: "Questions 11-20", lines: ["11. Tell me about a conflict at work.", "12. Describe your leadership style.", "13. How do you prioritize tasks?", "14. What achievement are you proud of?", "15. How do you receive feedback?", "16. What do you know about our company?", "17. What salary are you expecting?", "18. Are you willing to relocate?", "19. How do you work in a team?", "20. Describe a mistake and what you learned."] },
      { heading: "Questions 21-25", lines: ["21. What does success mean to you?", "22. How do you learn new skills?", "23. What would your manager say about you?", "24. When can you join?", "25. Do you have any questions for us?"] },
      { heading: "Answer Method", lines: ["Use Situation - Action - Result for experience questions.", "Keep answers relevant and specific.", "Add one example wherever possible.", "Practise aloud, not only in writing."] },
    ],
  },
  "vocabulary-builder-tracker": {
    title: "Vocabulary Builder and Tracker",
    subtitle: "Learn useful words through context and repetition",
    sections: [
      { heading: "How to Learn a Word", lines: ["Write the word.", "Write a simple meaning.", "Create one sentence.", "Say it aloud three times.", "Use it in a real conversation."] },
      { heading: "Starter Words", lines: ["confident - feeling sure of yourself", "clarify - make something easier to understand", "contribute - give or add something useful", "reliable - able to be trusted", "adapt - change successfully for a new situation", "initiative - acting without waiting to be told", "collaborate - work together", "priority - something more important than other tasks", "improve - make something better", "opportunity - a useful chance"] },
      { heading: "Weekly Tracker", lines: Array.from({ length: 20 }, (_, i) => `${i + 1}. Word: __________ Meaning: __________ Sentence: ______________________________`) },
    ],
  },
  "weekly-speaking-practice-planner": {
    title: "Weekly Speaking Practice Planner",
    subtitle: "Five short sessions to build visible communication progress",
    sections: [
      { heading: "Set Your Weekly Goal", lines: ["This week I want to improve: ______________________________", "My most important real-world situation is: ______________________________", "I will practise for ______ minutes on ______ days."] },
      { heading: "Session 1 - Baseline", lines: ["Record a 60-second response without restarting.", "Topic: Introduce yourself and explain your current goal.", "Notice: starting speed, repeated words, idea completion and voice energy."] },
      { heading: "Session 2 - Structure", lines: ["Answer one question using Point - Reason - Example - Close.", "Question: ________________________________________________", "One improvement I noticed: ________________________________________________"] },
      { heading: "Session 3 - Professional Situation", lines: ["Practise asking for clarification, giving an update or disagreeing respectfully.", "Situation: ________________________________________________", "Useful phrase I used: ________________________________________________"] },
      { heading: "Session 4 - Career Practice", lines: ["Choose an interview, group discussion or presentation task.", "Record two attempts. Change only one behaviour in the second attempt.", "Behaviour changed: ________________________________________________"] },
      { heading: "Session 5 - Review", lines: ["Compare your final recording with Session 1.", "Score 1-5: Confidence ___ Clarity ___ Structure ___ Completion ___", "What improved: ________________________________________________", "Next week's priority: ________________________________________________"] },
    ],
  },
  "group-discussion-phrase-bank": {
    title: "Group Discussion Phrase Bank",
    subtitle: "Enter, contribute, disagree and summarise with confidence",
    sections: [
      { heading: "Enter the Discussion", lines: ["I would like to add one point.", "Building on that idea, I think...", "A useful way to look at this is...", "May I bring another perspective to the discussion?"] },
      { heading: "Explain Your Point", lines: ["My main point is...", "The reason this matters is...", "For example...", "So, the practical implication is..."] },
      { heading: "Agree and Build", lines: ["I agree with that point, especially because...", "That is useful, and I would add...", "Your example connects with another issue..."] },
      { heading: "Disagree Respectfully", lines: ["I understand that view, but I see it differently.", "That may be true in some cases; however...", "Could we also consider...", "I agree with the goal, though I suggest a different approach."] },
      { heading: "Clarify and Include Others", lines: ["Could you explain what you mean by...?", "May we hear another perspective?", "We have discussed the benefits; should we consider the risks?", "Let us connect these two ideas."] },
      { heading: "Summarise", lines: ["We seem to agree on three main points...", "The discussion has highlighted both benefits and concerns.", "A balanced conclusion would be...", "Our practical recommendation is..."] },
      { heading: "Practice Rule", lines: ["Use the phrases to support real ideas, not to sound memorised.", "Aim for two or three relevant contributions.", "Listen, take a short note and connect your point to the discussion."] },
    ],
  },
  "project-presentation-planner": {
    title: "Project Presentation Planner",
    subtitle: "Explain your academic or technical work as a clear professional story",
    sections: [
      { heading: "1. Problem", lines: ["What problem did the project address?", "Who experienced the problem?", "Why was it worth solving?"] },
      { heading: "2. Approach", lines: ["What solution or method did the team choose?", "Why was this approach selected?", "Which tools, data or frameworks were used?"] },
      { heading: "3. Your Contribution", lines: ["What exactly did you own or complete?", "Which decision did you influence?", "How did you collaborate with the team?"] },
      { heading: "4. Challenge and Response", lines: ["What difficulty occurred?", "How did you investigate or respond?", "What changed after your action?"] },
      { heading: "5. Result", lines: ["What worked?", "What evidence or output can you show?", "Avoid invented numbers; describe the result accurately."] },
      { heading: "6. Learning and Next Step", lines: ["What did you learn technically and professionally?", "What would you improve in the next version?", "How is this experience relevant to the role or audience?"] },
      { heading: "90-Second Practice", lines: ["Problem: 15 seconds", "Approach: 20 seconds", "Your contribution: 25 seconds", "Result and learning: 20 seconds", "Close: 10 seconds", "Record, review and remove unnecessary jargon."] },
    ],
  },
};

function escapePdf(text: string) {
  return text.replace(/[^\x20-\x7E]/g, "-").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrap(text: string, max = 84) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > max) { lines.push(line); line = word; }
    else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

type PdfRow = { kind: "heading" | "line" | "space"; text: string; height: number };

function makePdf(resource: Resource) {
  const rows: PdfRow[] = [];
  for (const section of resource.sections) {
    rows.push({ kind: "heading", text: section.heading, height: 34 });
    for (const item of section.lines) {
      const wrapped = wrap(item);
      wrapped.forEach((line, index) => rows.push({ kind: "line", text: line, height: index === wrapped.length - 1 ? 22 : 16 }));
      if (item.includes("___")) rows.push({ kind: "space", text: "", height: 12 });
      else if (item.endsWith("?")) rows.push({ kind: "space", text: "", height: 26 });
    }
    rows.push({ kind: "space", text: "", height: 10 });
  }

  const pages: PdfRow[][] = [[]];
  let used = 0;
  const available = 555;
  for (const row of rows) {
    if (used + row.height > available && pages.at(-1)!.length) {
      pages.push([]);
      used = 0;
    }
    pages.at(-1)!.push(row);
    used += row.height;
  }

  const objects: string[] = [];
  const pagesId = 2;
  const regularFontId = 3;
  const boldFontId = 4;
  const pageIds: number[] = [];
  const contentIds: number[] = [];
  pages.forEach((_, index) => {
    pageIds.push(5 + index * 2);
    contentIds.push(6 + index * 2);
  });
  objects.push(
    "<< /Type /Catalog /Pages 2 0 R >>",
    "",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  );
  pages.forEach(() => objects.push("", ""));

  const text = (font: "F1" | "F2", size: number, color: string, x: number, y: number, value: string) =>
    `BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${escapePdf(value)}) Tj ET`;

  pages.forEach((pageRows, index) => {
    const pageId = pageIds[index];
    const contentId = contentIds[index];
    const commands = [
      "q 0.024 0.169 0.361 rg 0 724 595 118 re f Q",
      "q 0 0.851 0.494 rg 0 716 595 8 re f Q",
      text("F2", 22, "1 1 1", 45, 802, "Unmute"),
      text("F2", 22, "0 0.851 0.494", 128, 802, "Pro"),
      text("F1", 8.5, "0.77 0.86 0.95", 45, 786, "COMMUNICATION  |  CONFIDENCE  |  CAREER READINESS"),
      text("F2", 19, "1 1 1", 45, 757, resource.title),
      text("F1", 10, "0.84 0.91 0.98", 45, 738, resource.subtitle),
    ];
    let y = 686;
    for (const row of pageRows) {
      if (row.kind === "heading") {
        commands.push(`q 0.925 0.984 0.957 rg 40 ${y - 8} 515 27 re f Q`);
        commands.push(`q 0 0.663 0.4 rg 40 ${y - 8} 5 27 re f Q`);
        commands.push(text("F2", 12, "0.024 0.169 0.361", 55, y, row.text));
      } else if (row.kind === "line") {
        commands.push("q 0 0.663 0.4 rg 50 " + (y + 2) + " 4 4 re f Q");
        commands.push(text("F1", 10, "0.20 0.25 0.32", 63, y, row.text));
        if (row.text.includes("___")) commands.push(`q 0.75 0.79 0.84 RG 63 ${y - 5} m 540 ${y - 5} l S Q`);
      } else if (row.height >= 20) {
        commands.push(`q 0.82 0.85 0.89 RG 63 ${y - 4} m 540 ${y - 4} l S 63 ${y - 16} m 540 ${y - 16} l S Q`);
      }
      y -= row.height;
    }
    commands.push("q 0.024 0.169 0.361 RG 40 52 m 555 52 l S Q");
    commands.push(text("F2", 8.5, "0.024 0.169 0.361", 40, 35, "UNMUTE PRO"));
    commands.push(text("F1", 8, "0.32 0.38 0.46", 122, 35, "www.unmutepro.com  |  +91 93922 09162  |  unmuteproofficial@gmail.com"));
    commands.push(text("F2", 8.5, "0 0.663 0.4", 520, 35, `${index + 1}/${pages.length}`));
    const stream = commands.join("\n");
    objects[pageId - 1] = `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${regularFontId} 0 R /F2 ${boldFontId} 0 R >> >> /Contents ${contentId} 0 R >>`;
    objects[contentId - 1] = `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`;
  });
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj, i) => { offsets.push(Buffer.byteLength(pdf)); pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`; });
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => { pdf += `${String(offset).padStart(10, "0")} 00000 n \n`; });
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf);
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = resources[slug];
  if (!resource) return NextResponse.json({ error: "Resource not found" }, { status: 404 });
  return new NextResponse(makePdf(resource), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="unmute-pro-${slug}.pdf"`,
      "Cache-Control": "public, max-age=86400",
    },
  });
}

