import type { Metadata } from "next";
import BlogArticle from "@/components/BlogArticle";

export const metadata: Metadata = {
  title: "How to Write Professional Emails That Get Clear Responses",
  description: "Learn a simple structure for professional requests, updates and follow-up emails with practical examples for students and job seekers.",
  alternates: { canonical: "/blog/professional-email-writing-students" },
};

export default function Page() {
  return <BlogArticle
    title="How to Write Professional Emails That Get Clear Responses"
    description="Professional email is not about difficult vocabulary. It is about helping the reader understand the purpose, required action and deadline quickly."
    category="Workplace Communication"
    published="August 27, 2026"
    readingTime="8 min read"
    takeaway="Use Subject - Context - Purpose - Action - Close. Make the requested action specific, include a realistic deadline and review the message before sending."
    sections={[
      { heading: "Start with the reader's need", paragraphs: ["Before writing, decide what the reader must know and what you want them to do. One email should usually have one primary purpose.", "A clear email respects the reader's time and reduces unnecessary follow-up."] },
      { heading: "Use a five-part structure", numbered: ["Subject: State the topic and action clearly.", "Context: Give only the background the reader needs.", "Purpose: Explain why you are writing.", "Action: Ask for a specific response, document or decision.", "Close: Thank the reader and include your name and relevant details."] },
      { heading: "Example: requesting information", paragraphs: ["Subject: Request for campus interview schedule - MBA 2026", "Dear Placement Team, I am writing to confirm the reporting time for the campus interview scheduled on 2 September. Could you please share the final schedule and any documents students should carry? Thank you for your guidance. Regards, Ananya Rao, MBA - Finance."] },
      { heading: "Example: sending an update", paragraphs: ["Subject: Project presentation draft submitted for review", "Dear Professor, I have attached the revised project presentation with the changes discussed yesterday. The market analysis and recommendation slides have been updated. Please let me know if any further changes are required before Friday. Regards, Kiran."] },
      { heading: "Write useful subject lines", bullets: ["Action required: Review project abstract by 30 August", "Request: Bonafide certificate for internship", "Update: Placement training attendance - CSE third year", "Follow-up: Marketing internship application"] },
      { heading: "Avoid common mistakes", bullets: ["Writing Hi without the recipient's name when the name is known", "Using urgent in every subject line", "Sending attachments without mentioning them", "Writing one long paragraph", "Using informal abbreviations", "Requesting a response without saying when it is needed"] },
      { heading: "Follow up professionally", paragraphs: ["Allow a reasonable response time. In a follow-up, refer to the earlier message, repeat the requested action briefly and remain courteous.", "Example: I am following up on my email below regarding the interview schedule. Could you please confirm the reporting time when convenient?"] },
      { heading: "Final checklist", bullets: ["Is the purpose clear in the first two lines?", "Is the requested action specific?", "Are names, dates and attachments correct?", "Is the tone respectful and concise?", "Did you proofread before sending?"] },
    ]}
  />;
}

