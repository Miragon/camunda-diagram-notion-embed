import { InvalidUrlError } from "./invalid-url-error.js";

export class HttpsUrl {
  static parse(value, errorMessage) {
    const url = URL.canParse(value) ? new URL(value) : null;
    if (url?.protocol !== "https:") throw new InvalidUrlError(errorMessage);
    return url;
  }
}
