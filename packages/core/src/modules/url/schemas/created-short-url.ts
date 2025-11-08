import { z } from "zod";

export const createdShortUrlSchema = z.object({
  shortUrl: z.url(),
});

export type CreatedShortUrl = z.infer<typeof createdShortUrlSchema>;
