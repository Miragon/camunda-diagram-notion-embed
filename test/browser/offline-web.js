import { NetlifySite } from "../netlify-site.js";

export class OfflineWeb {
  static PAGE_URL = "https://page.example/";
  static FOREIGN_CONTENT = "Stand-in for a page outside this repository";

  #site = new NetlifySite();

  async connect(context) {
    await context.route("**", (route) => this.#answer(route));
  }

  #answer(route) {
    const url = new URL(route.request().url());
    if (url.origin === new URL(OfflineWeb.PAGE_URL).origin) {
      return route.fulfill({ path: this.#site.fileFor(url.pathname), headers: this.#site.headers });
    }
    return route.fulfill({ contentType: "text/html", body: OfflineWeb.FOREIGN_CONTENT });
  }
}
