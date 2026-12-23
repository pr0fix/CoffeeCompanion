const formatShopAddress = (properties) =>
  [properties?.street, properties?.housenumber].filter(Boolean).join(" ") || "Address unavailable.";

export default formatShopAddress;
