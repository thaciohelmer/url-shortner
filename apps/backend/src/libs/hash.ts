import Hashids from "hashids";
import { env } from "./env";

const ALPHABET =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

export const hashids = new Hashids(env.secretKey, 4, ALPHABET);
