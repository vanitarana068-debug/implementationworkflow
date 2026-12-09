import { createFileRoute } from "@tanstack/react-router";
import { AUDIT_URL } from "@/lib/site";
import { PageShell } from "@/components/site/PageShell";
import { breadcrumbLd, faqLd, seoHead, serviceLd } from "@/lib/seo";

const PATH = "/ai-receptionist";
const TITLE = "AI Receptionist for Business Enquiries & Bookings | Auredux";
const DESCRIPTION =
  "An AI receptionist that answers common questions, captures enquiries and supports appointment booking, with handoff to your team. Get a free AI audit.";

const faqs: [string, string][] = [
  ["Can it use our existing tools?", "The options depend on the tools, channels and access available. Share your current setup during the audit so the team can assess the integration."],
  ["Can a person take over an enquiry?", "A workflow can be designed to pass enquiries to your team. Agree the handoff conditions and responsibilities during planning."],
  ["How long does implementation take?", "A single workflow usually takes 1–2 weeks; larger systems 3–6 weeks."],
  ["Do you provide ongoing support?", "Yes, through optional monthly maintenance plans."],
];

export const Route = createFileRoute("/ai-receptionist")({
  head: () =>
    seoHead({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "AI receptionist", path: PATH },
        ]),
        serviceLd({ name: "AI Receptionist", description: DESCRIPTION, path: PATH }),
        faqLd(faqs),
      ],
    }),
  component: AIReceptionist,
});

function AIReceptionist() {
  return (
    <PageShell current="AI receptionist">
      <h1 className="text-4xl font-semibold md:text-6xl">AI receptionist for your business</h1>
      <p className="mt-6 text-lg">Help your team manage customer enquiries and routine follow-ups with an AI receptionist designed around your business.</p>
      <a href={AUDIT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 inline-flex">Get your free AI audit</a>
      <h2 className="mt-16 text-2xl font-semibold">What it can help with</h2>
      <ul className="mt-5 list-disc space-y-3 pl-6">
        <li>Answer calls and customer enquiries 24/7.</li>
        <li>Respond to common questions using information you provide.</li>
        <li>Capture enquiry details for your team to review.</li>
        <li>Support appointment booking and follow-up workflows.</li>
        <li>Route calls and questions that need a person to the appropriate team.</li>
      </ul>
      <h2 className="mt-12 text-2xl font-semibold">An example enquiry workflow</h2>
      <p className="mt-4">A customer asks about an appointment. The receptionist can collect the requested service and contact details, answer an approved common question, and pass the enquiry to your team. Appointment handling and handoff rules depend on the workflow agreed with your business.</p>
      <h2 className="mt-12 text-2xl font-semibold">Typical tools</h2>
      <p className="mt-4">Typical tools include Vapi, Google Calendar and Twilio. The right set depends on the tools, channels and access available in your business.</p>
      <h2 className="mt-12 text-2xl font-semibold">Where it can help</h2>
      <p className="mt-4">Dental clinics, salons and other appointment-based businesses can explore ways to organise enquiries. Real estate teams can consider a similar approach for property enquiries. Each workflow should be tailored to the business and its customers.</p>
      <h2 className="mt-12 text-2xl font-semibold">How we approach implementation</h2>
      <ol className="mt-5 list-decimal space-y-3 pl-6">
        <li>Review your enquiry channels, common questions and handoff needs.</li>
        <li>Design the workflow and identify the information and systems it needs.</li>
        <li>Implement and test the agreed workflow with your team.</li>
        <li>Review performance and make improvements as requirements evolve.</li>
      </ol>
      <p className="mt-4">A single workflow usually takes 1–2 weeks; larger systems 3–6 weeks.</p>
      <h2 className="mt-12 text-2xl font-semibold">Questions about an AI receptionist</h2>
      {faqs.map(([q, a]) => (
        <div key={q}>
          <h3 className="mt-6 text-xl font-semibold">{q}</h3>
          <p className="mt-2">{a}</p>
        </div>
      ))}
      <h2 className="mt-12 text-2xl font-semibold">Explore related services</h2>
      <p className="mt-4"><a className="underline" href="/ai-workflow-automation">AI workflow automation</a> can connect repetitive tasks across your operations. You can also return to <a className="underline" href="/">Auredux AI business automation</a>.</p>
    </PageShell>
  );
}
