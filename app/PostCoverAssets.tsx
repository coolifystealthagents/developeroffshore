"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function PostCoverAssets(){
 const path=usePathname()||"";
 return /^\/(blog|research)(\/|$)/.test(path) ? <Script src="/post-covers-v1/covers-e8a0b6df617c.js" strategy="afterInteractive" /> : null;
}
