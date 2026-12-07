"use client";
import {useEffect} from "react";
import {trackEvent} from "@/lib/analytics";
export default function PageEvent({type,value}:{type:"brand_page_view"|"category_interaction";value:string}){useEffect(()=>{trackEvent(type,type==="brand_page_view"?{brand:value}:{category:value});},[type,value]);return null;}
