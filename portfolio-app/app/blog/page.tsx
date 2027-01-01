import type { Metadata } from "next";
import { fieldNotes, fieldNoteHref } from "./catalog";
import styles from "./editorial.module.css";
const URL = "https://forhadhossain.me/blog/";
const TITLE = "Field Notes | Forhad Hossain";
const DESCRIPTION = "Practical notes on real-world AI, engineering thinking and building useful digital systems.";
export const metadata: Metadata = {title:TITLE,description:DESCRIPTION,alternates:{canonical:URL},openGraph:{type:"website",title:TITLE,description:DESCRIPTION,url:URL,images:["/forhad-master.webp"]},twitter:{card:"summary_large_image",title:TITLE,description:DESCRIPTION,images:["/forhad-master.webp"]}};
export default function FieldNotes(){
 const schema={"@context":"https://schema.org","@type":"CollectionPage","@id":URL+"#collection",url:URL,name:TITLE,description:DESCRIPTION,isPartOf:{"@id":"https://forhadhossain.me/#website"},mainEntity:{"@type":"ItemList",itemListElement:fieldNotes.map((note,i)=>({"@type":"ListItem",position:i+1,url:"https://forhadhossain.me"+fieldNoteHref(note.slug)}))}};
 return (
   <main className={styles.page}>
     <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\u003c")}}/>
     <header className={styles.masthead}>
       <nav aria-label="Field Notes navigation">
         <a href="/">← Forhad Hossain</a>
         <a href="/#contact">Get in touch ↗</a>
       </nav>
       <div className={styles.intro}>
         <h1>Field Notes<span>.</span></h1>
         <p>Practical thinking about real-world AI, engineering and business systems. Start with a problem, then show evidence that the solution works.</p>
       </div>
     </header>
     {fieldNotes.map(note => (
       <section className={styles.entry} key={note.slug}>
         <p>{note.category} · <time dateTime={note.published}>{note.dateLabel}</time></p>
         <div>
           <h2><a href={fieldNoteHref(note.slug)}>{note.title}</a></h2>
           <p>{note.summary}</p>
           <a href={fieldNoteHref(note.slug)}>Read the field note →</a>
         </div>
       </section>
     ))}
     <section className={`${styles.entry} ${styles.resource}`}>
       <p>Agency resources</p>
       <div>
         <h2>Five enquiry fields for Qatar HVAC teams</h2>
         <p>AURVELLEN's existing practical guide to structured customer intake and follow-up. Its example is illustrative, not a claim of client results.</p>
         <a href="https://aurvellen.dev/insights/hvac-enquiry-five-fields">Read the agency guide ↗</a>
       </div>
     </section>
     <footer>
       <p>For a business requirement, use the existing AURVELLEN enquiry form.</p>
       <a href="https://aurvellen.dev/contact?utm_source=founder_portfolio&amp;utm_medium=organic&amp;utm_campaign=founder_inbound&amp;utm_content=blog_index">Discuss a problem ↗</a>
     </footer>
   </main>
 );
}
