import { app } from "./app";
import { env } from "./libs/env";

app.listen({
  port: env.port,
  host: env.host,
});
