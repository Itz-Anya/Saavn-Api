/// <reference types="@cloudflare/workers-types" />
import { httpServerHandler } from "cloudflare:node";
import { createApp } from "./app";

const PORT = 3000;
createApp().listen(PORT);
const express = httpServerHandler({ port: PORT });

function withCacheHeaders(response: Response): Response {
  const res = new Response(response.body, response);
  const cacheControl = res.headers.get("Cache-Control");
  const ttl = cacheControl?.match(/s-maxage=(\d+)/)?.[1];

  if (!cacheControl) {
    res.headers.set("Cache-Control", "no-store");
  } else if (ttl) {
    const swr = cacheControl.match(/stale-while-revalidate=(\d+)/)?.[1];
    res.headers.set(
      "Cloudflare-CDN-Cache-Control",
      `public, max-age=${ttl}${swr ? `, stale-while-revalidate=${swr}` : ""}`,
    );
    res.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  }
  return res;
}

export default {
  async fetch(request, env, ctx) {
    return withCacheHeaders(await express.fetch!(request, env, ctx));
  },
} satisfies ExportedHandler;
