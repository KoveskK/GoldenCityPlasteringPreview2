import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  const htmlPath = path.join(process.cwd(), "index.html");
  const htmlContent = fs.readFileSync(htmlPath, "utf-8");

  // Fix image paths: in index.html they use relative "images/" but in Next.js they're served from "/images/" via the public folder
  let adjustedHtml = htmlContent.replace(/src="images\//g, 'src="/images/');
  // Fix service links for Next.js routing
  adjustedHtml = adjustedHtml.replace(/href="services\//g, 'href="/services/');

  return new NextResponse(adjustedHtml, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
