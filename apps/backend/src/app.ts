import fastifyCors from "@fastify/cors";
import { urlRoutesV1 } from "@url/http";
import { fastify } from "fastify";
import fastifyHttpErrorsEnhanced from "fastify-http-errors-enhanced";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";

export const app = fastify({ logger: true });

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifyHttpErrorsEnhanced);

app.register(fastifyCors, {
  origin: "http://localhost:5173",
  allowedHeaders: "*",
  methods: "*",
});

const V1_PATH_PREFIX = "/api/v1/";

app.route({
  method: "GET",
  url: "/health",
  handler(_, reply) {
    return reply.send("OK").status(200);
  },
});

app.register(urlRoutesV1, {
  prefix: V1_PATH_PREFIX,
});
