import { Client as CassandraClient } from "cassandra-driver";
import { Redis } from "ioredis";
import { name } from "../../package.json";
import { env } from "./env";

export const db = new CassandraClient({
  applicationName: name,
  contactPoints: [`${env.db.host}:${env.db.port}`],
  localDataCenter: env.db.datacenter,
});

export const cache = new Redis({
  host: env.cache.host,
  port: env.cache.port,
  password: env.cache.password,
});

await db.execute(`
  CREATE KEYSPACE IF NOT EXISTS url_shortner
  WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
`);

await db.execute(`
  CREATE TABLE IF NOT EXISTS url_shortner.url (
    shortcode TEXT PRIMARY KEY,
    long_url TEXT,
    created_at TIMESTAMP
  );
`);
