import { hashids } from "@libs/hash";
import { cache } from "@libs/storage";

export async function generateShortCode() {
  const counter = await cache.incr("url_counter");

  const shortcode = hashids.encode(counter);

  return shortcode;
}
