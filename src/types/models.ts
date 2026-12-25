export interface GeoapifyPlaceProperties {
  place_id: string;
  name?: string;
  formatted?: string;
  address_line1?: string;
  address_line2?: string;
  street?: string;
  housenumber?: string;
  postcode?: string;
  city?: string;
  country?: string;
  lat: number;
  lon: number;
  distance?: number; // meters from the bias point
  categories: string[];
  opening_hours?: string;
  website?: string;
}

export interface GeoapifyFeature {
  type: "Feature";
  properties: GeoapifyPlaceProperties;
  geometry: {
    type: "Point";
    coordinates: [longitude: number, latitude: number];
  };
}

export interface GeoapifyPlacesResponse {
  type: "FeatureCollection";
  features: GeoapifyFeature[];
}

// What fetchCoffeeShops returns: features with a non-empty name
export type CoffeeShop = GeoapifyFeature & {
  properties: GeoapifyPlaceProperties & { name: string };
  photos?: ShopPhoto[]; // Added by the app, not returned by Geoapify
};

export interface ShopPhoto {
  id: string;
  url: string;
  createdAt: string;
}

export interface CachedPhotos {
  photos: ShopPhoto[];
  timestamp: number;
}

export interface ReviewRecord {
  userId: string;
  username?: string | null; // Firebase omits it if displayName was null
  shopId: string;
  shopName: string;
  address: string;
  text: string;
  createdAt: string; // ISO 8601
}

export interface Review extends ReviewRecord {
  id: string;
}

// As stored at users/{userId}/favorites/{shopId}
export interface FavoriteRecord {
  shopName: string;
  address: string;
}

export interface Favorite extends FavoriteRecord {
  id: string; // shopId
}

export type NotificationType = "info" | "success" | "error" | "warning";

export interface AppNotification {
  message: string;
  type: NotificationType;
}
