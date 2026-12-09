import type {Metadata} from "next";
import "./globals.css";
import {site} from "@/data/site";
import {Header,Footer,FloatingActions} from "@/components/Site";
import Analytics from "@/components/Analytics";
import PageViewTracker from "@/components/PageViewTracker";
export const metadata:Metadata={metadataBase:new URL(site.url),alternates:{canonical:"/"},title:{default:"CERAMIC STORY | Premium Tiles & Bathware Showroom in Baner, Pune",template:"%s | CERAMIC STORY"},description:site.description,openGraph:{type:"website",siteName:site.name,title:site.tagline,description:site.description,images:["/images/og/ceramic-story.png"]},twitter:{card:"summary_large_image",title:site.name,description:site.description,images:["/images/og/ceramic-story.png"]},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){const localBusiness={"@context":"https://schema.org","@type":"HomeGoodsStore",name:site.name,url:site.url,email:site.email,telephone:site.contacts.map(c=>c.phone),address:{"@type":"PostalAddress",streetAddress:"Pavilion Apartment, Radha Chowk, Before Orchid Hotel, NH4, Baner",addressLocality:"Pune",addressRegion:"Maharashtra",postalCode:"411045",addressCountry:"IN"}};return <html lang="en"><body><Analytics/><PageViewTracker/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(localBusiness)}}/><Header/><main>{children}</main><Footer/><FloatingActions/></body></html>}
