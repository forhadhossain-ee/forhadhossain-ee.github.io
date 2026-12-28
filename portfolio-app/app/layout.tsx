import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Forhad Hossain | Founder, AURVELLEN",description:"Real problems. Practical digital solutions. Forhad Hossain, founder of AURVELLEN.",metadataBase:new URL("https://forhadhossain.me"),alternates:{canonical:"https://forhadhossain.me"},robots:{index:true,follow:true},openGraph:{title:"Forhad Hossain | Founder, AURVELLEN",description:"Engineering thinking. AI-assisted execution. Business-first solutions.",images:["/forhad-master.webp"]},icons:{icon:"/forhad-master.webp"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
