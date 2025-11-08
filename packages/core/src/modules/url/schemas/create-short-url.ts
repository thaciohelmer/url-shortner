import { z } from "zod";

export const createShortUrlSchema = z.object({
  url: z.url("Informe uma url válida."),
});

export type CreateShortUrlProps = z.infer<typeof createShortUrlSchema>;
