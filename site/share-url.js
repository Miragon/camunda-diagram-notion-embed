import { CamundaUrl } from "./camunda-url.js";
import { InvalidUrlError } from "./invalid-url-error.js";

export class ShareUrl {
  #url;

  constructor(value) {
    if (!value) throw new InvalidUrlError("Please paste a share URL.");
    this.#url = new CamundaUrl(value, "The URL must be a valid https:// link.");
    if (!this.#url.isShareLink && !this.#url.isEmbedLink)
      throw new InvalidUrlError("This is not a share link. In Camunda, use Share, then Create link and Copy.");
  }

  toEmbedUrl() {
    return this.#url.toEmbedUrl();
  }
}
