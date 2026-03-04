import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

const SERVICE_FILES = [
  "wall-ceiling-plastering.html",
  "plaster-repairs.html",
  "insurance-repairs.html",
  "cornice-installation.html",
  "new-construction.html",
  "suspended-ceilings.html",
  "diy-support.html",
];

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const htmlPath = path.join(process.cwd(), "services", slug);

  if (!fs.existsSync(htmlPath)) {
    return new NextResponse("Page not found", { status: 404 });
  }

  let htmlContent = fs.readFileSync(htmlPath, "utf-8");

  // Fix image paths for Next.js preview: ../images/ -> /images/
  htmlContent = htmlContent.replace(/src="\.\.\/images\//g, 'src="/images/');
  // Fix home links: ../index.html -> /
  htmlContent = htmlContent.replace(/href="\.\.\/index\.html/g, 'href="/');
  // Fix sibling service links: href="plaster-repairs.html" -> href="/services/plaster-repairs.html"
  for (const file of SERVICE_FILES) {
    htmlContent = htmlContent.replace(
      new RegExp(`href="${file}"`, "g"),
      `href="/services/${file}"`
    );
  }

  return new NextResponse(htmlContent, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
