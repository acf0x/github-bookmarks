import type { Message } from "./messages";
import { LocalizedError, dictionaries, type Key, type Params } from "./i18n";

export async function send<T = unknown>(message: Message): Promise<T> {
  const response = (await chrome.runtime.sendMessage(message)) as {
    ok: boolean;
    data?: T;
    error?: string;
    errorKey?: string;
    errorParams?: Params;
  };
  if (!response?.ok) {
    if (response?.errorKey && response.errorKey in dictionaries.en)
      throw new LocalizedError(response.errorKey as Key, response.errorParams);
    throw new Error(response?.error ?? "Extension unavailable");
  }
  return response.data as T;
}
