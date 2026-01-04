import { PayloadSDK } from "@payloadcms/sdk";
import type { Config } from "@repo/cms";

const defaultBaseUrl = "http://localhost:3000/api";

export function createCmsSdk() {
	const baseURL = import.meta.env.PUBLIC_CMS_URL ?? defaultBaseUrl;
	return new PayloadSDK<Config>({ baseURL });
}
