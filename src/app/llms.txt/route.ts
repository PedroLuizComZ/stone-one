import { buildLlmsTxt } from "@/lib/llms";
import { ORGANIZATION_DESCRIPTION } from "@/lib/seo";
import ptBR from "@/messages/pt-BR.json";

// SOS-017 R4 — static: rebuilt on deploy, which is the only time the route table or the copy
// can change. Not in the sitemap (E4): it is not a page for people.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(ptBR, ORGANIZATION_DESCRIPTION), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
