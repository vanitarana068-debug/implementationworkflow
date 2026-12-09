import { createFileRoute } from "@tanstack/react-router";
import { AUDIT_URL } from "@/lib/site";
import { PageShell } from "@/components/site/PageShell";
import { articleLd, breadcrumbLd, seoHead } from "@/lib/seo";

const PATH = "/how-to-choose-workflow-automation";
const TITLE = "How to Choose a Workflow to Automate: 4-Step Guide | Auredux";
const DESCRIPTION =
  "A practical guide to choosing your first workflow to automate: list repetitive work, map the process, check feasibility, then test and measure results.";

export const Route = createFileRoute("/how-to-choose-workflow-automation")({
  head: () =>
    seoHead({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      type: "article",
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "How to choose a workflow to automate", path: PATH },
        ]),
        articleLd({ headline: "How to choose a workflow to automate", description: DESCRIPTION, path: PATH }),
      ],
    }),
  component: WorkflowGuide,
});

function WorkflowGuide() {
  return (
    <PageShell current="How to choose a workflow to automate">
      <h1 className="text-4xl font-semibold md:text-6xl">How to choose a workflow to automate</h1>
      <p className="mt-6 text-lg">A good starting point is a repeatable task with a clear trigger, a defined outcome and a person who can review exceptions.</p>
      <h2 className="mt-12 text-2xl font-semibold">1. List the repetitive work</h2>
      <p className="mt-4">Ask the people doing the work which tasks recur, how often they happen, and which tools they use. Examples include recording enquiries, assigning leads and sending follow-up reminders.</p>
      <h2 className="mt-12 text-2xl font-semibold">2. Map the current process</h2>
      <p className="mt-4">Write down what starts the process, the information required, each action, and the expected outcome. Include approvals, exceptions and the person responsible for resolving them.</p>
      <h2 className="mt-12 text-2xl font-semibold">3. Check feasibility</h2>
      <p className="mt-4">Review whether the tools provide the needed connections and whether the team has appropriate access. Decide what data is necessary and which decisions should stay with a person.</p>
      <h2 className="mt-12 text-2xl font-semibold">4. Test and measure</h2>
      <p className="mt-4">Agree on a small test and record a baseline, such as time spent per enquiry or the number awaiting follow-up. Review errors and handoffs with the team before expanding the workflow.</p>
      <p className="mt-4">As a guide, a single workflow usually takes 1–2 weeks to implement; larger systems 3–6 weeks.</p>
      <h2 className="mt-12 text-2xl font-semibold">Explore the next step</h2>
      <p className="mt-4">Learn about <a className="underline" href="/ai-workflow-automation">AI workflow automation services</a> or explore an <a className="underline" href="/ai-receptionist">AI receptionist</a> for customer enquiries. You can also return to <a className="underline" href="/">Auredux AI business automation</a>.</p>
      <a href={AUDIT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 inline-flex">Get your free AI audit</a>
    </PageShell>
  );
}
