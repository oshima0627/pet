import site from "@/content/site.json";

export const AMAZON_ASSOCIATE_TAG = site.affiliate.amazonAssociateTag;
export const AMAZON_TAG_ENABLED = site.affiliate.amazonTagEnabled;

export function buildAmazonSearchUrl(keyword: string): string {
  const params = new URLSearchParams({ k: keyword });
  if (AMAZON_TAG_ENABLED && AMAZON_ASSOCIATE_TAG) {
    params.set("tag", AMAZON_ASSOCIATE_TAG);
  }
  return `https://www.amazon.co.jp/s?${params.toString()}`;
}

export function buildOfficialOrAspUrl(officialUrl: string): string {
  // ASP提携後に商品別トラッキングURLへ差し替える一元窓口
  return officialUrl;
}
