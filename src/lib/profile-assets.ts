import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile, profilePhotoFallback } from "@/data/profile";

function publicAssetExists(assetPath: string | null): assetPath is string {
  if (!assetPath) return false;
  return existsSync(join(process.cwd(), "public", assetPath.replace(/^\/+/, "")));
}

export function getProfileAssets() {
  return {
    cvHref: publicAssetExists(profile.links.cv) ? profile.links.cv : null,
    portraitSrc: publicAssetExists(profile.links.photo) ? profile.links.photo : profilePhotoFallback,
  };
}
