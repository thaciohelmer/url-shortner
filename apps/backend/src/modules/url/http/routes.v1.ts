import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { NotFoundError } from "http-errors-enhanced";
import { createShortUrl, findLongUrl } from "../functions";
import {
  createdShortUrlSchema,
  createShortUrlSchema,
  findLongUrlSchema,
} from "@url-shortner/core";

export async function urlRoutesV1(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "POST",
    url: "/shorten",
    schema: {
      body: createShortUrlSchema,
    },
    async handler(req, reply) {
      const { body } = req;

      const result = await createShortUrl(body);

      return reply.send(result).status(201);
    },
  });

  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/:shortcode",
    schema: {
      params: findLongUrlSchema,
    },
    async handler(req, reply) {
      const { params } = req;
      const result = await findLongUrl(params);

      if (!result || !result.url) {
        throw new NotFoundError("Não foi possível encontrar a URL original.");
      }

      return reply
        .status(302)
        .header("Cache-Control", "no-cache, no-store, must-revalidate")
        .redirect(result.url);
    },
  });
}
