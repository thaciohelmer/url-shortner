import { get } from "env-var";

export const env = {
  port: get("PORT").default(3000).asPortNumber(),
  host: get("HOST").default("0.0.0.0").asString(),
  baseUrl: get("BASE_URL").default("http://localhost:3000").asString(),

  secretKey: get("SECRET_KEY").required().asString(),

  db: {
    host: get("CASSANDRA_HOST").default("localhost").asString(),
    port: get("CASSANDRA_PORT").default(9042).asPortNumber(),
    datacenter: get("CASSANDRA_DATACENTER").default("dc1").asString(),
    username: get("CASSANDRA_USERNAME").default("").asString(),
    password: get("CASSANDRA_PASSWORD").default("").asString(),
  },

  cache: {
    host: get("REDIS_HOST").default("localhost").asString(),
    port: get("REDIS_PORT").default(6379).asPortNumber(),
    password: get("REDIS_PASSWORD").default("").asString(),
  },
};
