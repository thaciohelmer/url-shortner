import { db } from "@libs/storage";
import type { FindLongUrlProps } from "@url-shortner/core";

export async function findLongUrl(props: FindLongUrlProps) {
  const query = `
        SELECT long_url FROM url_shortner.url WHERE shortcode = ?
    `;

  const result = await db.execute(query, [props.shortcode], { prepare: true });

  return {
    url: (result.rows[0]?.get("long_url") || null) as string | null,
  };
}
