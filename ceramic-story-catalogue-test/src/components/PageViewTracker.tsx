"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {trackEvent} from "@/lib/analytics";
export default function PageViewTracker(){const path=usePathname();useEffect(()=>{trackEvent("page_view",{page_path:path});},[path]);return null;}
