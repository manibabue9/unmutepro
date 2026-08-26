import type { Metadata } from "next";
import BlogArticle from "@/components/BlogArticle";

export const metadata: Metadata = {
  title: "How B.Tech Students Can Explain a Project Clearly",
  description: "Use the P-R-C-D-I framework to explain a technical project clearly in interviews and presentations without unnecessary jargon.",
  keywords: ["BTech project explanation interview", "technical project presentation", "engineering interview communication", "project explanation framework"],
  alternates: { canonical: "/blog/btech-project-explanation-framework" },
  openGraph: { title: "How B.Tech Students Can Explain a Project Clearly", description: "A five-part framework for explaining technical work, decisions and impact.", type: "article", url: "https://www.unmutepro.com/blog/btech-project-explanation-framework" },
};

export default function Page() {
  return <BlogArticle
    title="How B.Tech Students Can Explain a Project Clearly"
    description="Interviewers need to understand the problem, your decisions and your contribution. Listing technologies is rarely enough."
    category="B.Tech Career Communication"
    published="August 26, 2026"
    publishedIso="2026-08-26"
    readingTime="7 min read"
    takeaway="A strong technical answer makes your reasoning and contribution visible-not just your technology list."
    download={{href:"/resources/unmute-pro-student-level-check-pamphlet.pdf",title:"Student Communication Level Check Pamphlet",description:"See how technical career communication fits into the wider readiness assessment.",label:"Download pamphlet"}}
    sections={[
      {heading:"Use the P-R-C-D-I structure",numbered:["Problem: What user, business or system issue did the project address?","Role: What were you personally responsible for?","Choices: Which approach or technology did you choose, and why?","Difficulties: What failed, changed or required a trade-off?","Impact: What worked, improved or was learned?"]},
      {heading:"Begin with context-not the technology list",paragraphs:["Start with one or two plain-language sentences explaining who needed the solution and why. This gives the listener a reason to care before you introduce architecture, tools or implementation details."]},
      {heading:"Make your own contribution clear",paragraphs:["Team projects are valuable, but the interviewer still needs to understand your work. Use 'we' for the project goal and 'I' for the tasks, decisions and problem-solving you personally handled."],bullets:["The module or feature you owned","A decision you researched or recommended","A defect you diagnosed","A test, integration or improvement you completed","How you coordinated with teammates"]},
      {heading:"Translate before you deepen",paragraphs:["Explain the idea in plain language first. Add technical detail when it proves a decision or when the interviewer asks for depth. This demonstrates both technical knowledge and audience awareness."]},
      {heading:"Discuss trade-offs honestly",paragraphs:["Good engineers do not pretend every choice was perfect. Explain the constraints, the alternatives you considered and why the selected option was reasonable at the time."],bullets:["Speed versus maintainability","Cost versus scalability","Accuracy versus latency","User experience versus implementation effort","Security versus convenience"]},
      {heading:"Prepare for follow-up questions",bullets:["What alternative approach did you consider?","How did you test the solution?","What was the most difficult defect?","How did the team divide responsibilities?","What are the current limitations?","What would you change in the next version?"]},
      {heading:"Practise three versions",numbered:["A 30-second summary for the opening question.","A two-minute structured explanation using P-R-C-D-I.","A deeper version for technical follow-up questions."]},
    ]}
  />;
}

