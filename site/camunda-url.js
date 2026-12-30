import { HttpsUrl } from "./https-url.js";
import { InvalidUrlError } from "./invalid-url-error.js";

export class CamundaUrl {
  static HOSTS = Object.freeze(["hub.camunda.io", "modeler.camunda.io", "modeler.cloud.camunda.io"]);

  static #SHARE_PATH = /^\/share\/[\w-]+$/;
  static #EMBED_PATH = /^\/embed\/[\w-]+$/;

  #url;

  constructor(value, notHttpsMessage) {
    this.#url = HttpsUrl.parse(value, notHttpsMessage);
    if (!this.#isOnCamunda())
      throw new InvalidUrlError(
        "Only diagrams from Camunda 8 SaaS can be embedded, for example from hub.camunda.io. Links from Cawemo or a self-managed Web Modeler do not work.",
      );
  }

  get isShareLink() {
    return CamundaUrl.#SHARE_PATH.test(this.#url.pathname);
  }

  get isEmbedLink() {
    return CamundaUrl.#EMBED_PATH.test(this.#url.pathname);
  }

  toEmbedUrl() {
    const embedUrl = new URL(this.#url);
    embedUrl.pathname = embedUrl.pathname.replace(/^\/share\//, "/embed/");
    return embedUrl.href;
  }

  #isOnCamunda() {
    const { host, username, password } = this.#url;
    return CamundaUrl.HOSTS.includes(host) && !username && !password;
  }
}
