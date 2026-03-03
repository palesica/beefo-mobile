import { config } from "const";

export const getAssetUrl = (path: string) => {
  return `${config.apiDomain}${path}`;
};

export const getAvatarUrl = (path: string) => {
  return path ? `${getAssetUrl(path)}?t=${Date.now()}` : "";
};