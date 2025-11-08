import { generateShortCode } from "@libs/utils";
import type { CreatedShortUrl, CreateShortUrlProps } from "@url-shortner/core";
import { db } from "@libs/storage";
import { env } from "@libs/env";

export async function createShortUrl(
  props: CreateShortUrlProps
): Promise<CreatedShortUrl> {
  const shortcode = await generateShortCode();

  const query = `
    INSERT INTO url_shortner.url (shortcode, long_url, created_at) 
    VALUES (?, ?, ?)
  `;

  await db.execute(query, [shortcode, props.url, new Date()], {
    prepare: true,
  });

  return {
    shortUrl: `${env.baseUrl}/${shortcode}`,
  };
}
