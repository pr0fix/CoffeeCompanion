import type { GeoapifyPlaceProperties } from "../types/models";

type AddressParts = Pick<GeoapifyPlaceProperties, "street" | "housenumber">;

const formatShopAddress = (properties?: AddressParts): string =>
  [properties?.street, properties?.housenumber].filter(Boolean).join(" ") || "Address unavailable.";

export default formatShopAddress;
