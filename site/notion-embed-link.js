import { CamundaUrl } from "./camunda-url.js";
import { InvalidUrlError } from "./invalid-url-error.js";

export class NotionEmbedLink {
  static #EMBED_URL_PARAM = "u";

  #pageLocation;

  constructor(pageLocation) {
    this.#pageLocation = pageLocation;
  }

  create(embedUrl) {
    const link = new URL(this.#pageLocation.pathname, this.#pageLocation.origin);
    link.searchParams.set(NotionEmbedLink.#EMBED_URL_PARAM, embedUrl);
    return link.href;
  }

  get requestsEmbed() {
    return this.#searchParams().has(NotionEmbedLink.#EMBED_URL_PARAM);
  }

  get requestedEmbedUrl() {
    const value = this.#searchParams().get(NotionEmbedLink.#EMBED_URL_PARAM);
    const url = new CamundaUrl(value, "This embed link isn't a valid https:// URL.");
    if (!url.isEmbedLink)
      throw new InvalidUrlError("This is not a Camunda embed link. Paste your share URL to create a new one.");
    return url.toEmbedUrl();
  }

  #searchParams() {
    return new URLSearchParams(this.#pageLocation.search);
  }
}
