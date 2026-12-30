import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "smol-toml";

export class NetlifySite {
  static #REPOSITORY = resolve(import.meta.dirname, "..");

  #config = parse(readFileSync(resolve(NetlifySite.#REPOSITORY, "netlify.toml"), "utf8"));

  get headers() {
    return this.#config.headers.find((rule) => rule.for === "/*").values;
  }

  fileFor(pathname) {
    return resolve(NetlifySite.#REPOSITORY, this.#config.build.publish, pathname.slice(1) || "index.html");
  }
}
