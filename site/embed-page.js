import { EmbedView } from "./embed-view.js";
import { InvalidUrlError } from "./invalid-url-error.js";
import { NotionEmbedLink } from "./notion-embed-link.js";
import { ShareForm } from "./share-form.js";

export class EmbedPage {
  #notionEmbedLink;

  constructor(pageLocation) {
    this.#notionEmbedLink = new NotionEmbedLink(pageLocation);
  }

  open() {
    if (this.#notionEmbedLink.requestsEmbed) this.#showRequestedEmbed();
    else new ShareForm(this.#notionEmbedLink);
  }

  #showRequestedEmbed() {
    try {
      new EmbedView().show(this.#notionEmbedLink.requestedEmbedUrl);
    } catch (error) {
      if (!(error instanceof InvalidUrlError)) throw error;
      new ShareForm(this.#notionEmbedLink).showError(error.message);
    }
  }
}
