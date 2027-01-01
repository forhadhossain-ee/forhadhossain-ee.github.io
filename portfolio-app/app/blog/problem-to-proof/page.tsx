import type { Metadata } from "next";
import { fieldNote, fieldNoteHref } from "../catalog";
import styles from "../editorial.module.css";
const URL = "https://forhadhossain.me"+fieldNoteHref(fieldNote.slug);
const TITLE = fieldNote.title + " | Forhad Hossain";
const DESCRIPTION = fieldNote.description;
export const metadata: Metadata = {title:TITLE,description:DESCRIPTION,alternates:{canonical:URL},openGraph:{type:"article",title:TITLE,description:DESCRIPTION,url:URL,publishedTime:fieldNote.published,images:["/forhad-master.webp"]},twitter:{card:"summary_large_image",title:TITLE,description:DESCRIPTION,images:["/forhad-master.webp"]}};
export default function ProblemToProof(){
 const schema={"@context":"https://schema.org","@type":"Article","@id":URL+"#article",headline:fieldNote.title,description:DESCRIPTION,url:URL,articleSection:fieldNote.category,about:["Real-world business problems","AI-assisted development","Business process automation"],datePublished:fieldNote.published,dateModified:fieldNote.published,mainEntityOfPage:URL,author:{"@id":"https://forhadhossain.me/#forhad-hossain"},publisher:{"@id":"https://forhadhossain.me/#forhad-hossain"},image:"https://forhadhossain.me/forhad-master.webp"};
 return (
   <main className={styles.page}>
     <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
     <nav aria-label="Field Notes navigation">
       <a href="/blog/">← All field notes</a>
       <a href="/">Founder portfolio ↗</a>
     </nav>
     <article>
       <h1>{fieldNote.title}</h1>
       <p className={styles.byline}><strong>Forhad Hossain</strong> · <time dateTime={fieldNote.published}>{fieldNote.dateLabel}</time> · <span>{fieldNote.category}</span> · AI-assisted editorial preparation</p>
       <p>AI can accelerate the production of a web application, but speed does not establish that the application solves a useful problem. A better starting point is a concrete workflow and a clear acceptance test.</p>
       <h2>1. Understand</h2>
       <p>Write one sentence describing the business problem and who experiences it. For an HVAC service team, for example, an enquiry arriving without an issue description or location may require extra messages. That is a hypothesis to check with the business, not a claim that every company has the problem.</p>
       <h2>2. Design</h2>
       <p>Define the minimum useful workflow. Keep existing channels if they already work. A simple intake form that gathers relevant details and forwards them to the existing phone or email may be enough; avoid assuming that online booking or a full CRM is always necessary.</p>
       <h2>3. Build</h2>
       <p>Use AI-assisted development to translate the requirements into a small prototype. Test with synthetic information first. Provide clear labels, a responsive layout and a safe test environment before collecting real customer data. See the illustrative interactive workflow in the <a href="/#approach">founder portfolio</a>, and the <a href="https://aurvellen.dev/insights/hvac-enquiry-five-fields">AURVELLEN HVAC enquiry guide</a>.</p>
       <h2>4. Verify</h2>
       <p>Use measurable acceptance criteria instead of a polished screenshot alone:</p>
       <ul>
         <li>Can someone complete the workflow on a phone?</li>
         <li>Does submitted test information reach the correct place?</li>
         <li>Are form failures explained without leaking private information?</li>
         <li>Can the owner understand which steps are actually working?</li>
       </ul>
       <p>The example is a design and testing method, not a completed client engagement or a guarantee of results. A useful prototype gives the business owner a concrete way to decide what is worth building next.</p>
     </article>
     <footer>
       <p>Have a process that is worth improving?</p>
       <a href="https://aurvellen.dev/contact?utm_source=founder_portfolio&amp;utm_medium=organic&amp;utm_campaign=founder_inbound&amp;utm_content=field_note_problem_to_proof">Discuss your requirement ↗</a>
     </footer>
   </main>
 );
}
