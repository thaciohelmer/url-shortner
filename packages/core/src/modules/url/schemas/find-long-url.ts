import { z } from "zod";

export const findLongUrlSchema = z.object({
  shortcode: z.string().regex(/^[0-9A-Za-z]+$/),
});

export type FindLongUrlProps = z.infer<typeof findLongUrlSchema>;
