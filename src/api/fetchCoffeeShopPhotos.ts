import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BASE_URL, headers } from "./placesConfig";
import { CachedPhotos, ShopPhoto } from "../types/models";

// Constants
const CACHE_PREFIX = "photos_";
const CACHE_EXPIRATION_TIME = 24 * 60 * 60 * 1000;
const PHOTO_SIZE = "original";
const CLASSIFICATIONS = "outdoor,food";

interface RawPhoto {
  id: string;
  prefix: string;
  suffix: string;
  created_at: string;
}

// Helper function to get cached photos for a coffee shop
const getCachedPhotos = async (shopId: string): Promise<ShopPhoto[] | null> => {
  try {
    const cachedData = await AsyncStorage.getItem(`${CACHE_PREFIX}${shopId}`);
    if (cachedData != null) {
      const { photos, timestamp }: CachedPhotos = JSON.parse(cachedData);
      if (Date.now() - timestamp < CACHE_EXPIRATION_TIME) {
        return photos;
      } else {
        await AsyncStorage.removeItem(`${CACHE_PREFIX}${shopId}`);
      }
    }
    return null;
  } catch (error) {
    console.error(`Error fetching cached photos for shopId ${shopId}:`, error);
    return null;
  }
};

// Helper function to cache photos for a coffee shop
const cachePhotos = async (shopId: string, photos: ShopPhoto[]): Promise<void> => {
  try {
    const entry: CachedPhotos = { photos, timestamp: Date.now() };
    await AsyncStorage.setItem(`${CACHE_PREFIX}${shopId}`, JSON.stringify(entry));
  } catch (error) {
    console.error(`Error caching photos for shopId ${shopId}:`, error);
  }
};

// Fetch coffee shops from Foursquare Places API
const fetchCoffeeShopPhotos = async (shopId: string): Promise<ShopPhoto[]> => {
  try {
    const cachedPhotos = await getCachedPhotos(shopId);
    if (cachedPhotos) {
      return cachedPhotos;
    }

    // Fetch photos from Foursquare API
    const response = await axios.get<RawPhoto[]>(`${BASE_URL}/${shopId}/photos`, {
      headers,
      params: { classifications: CLASSIFICATIONS },
    });

    const photos: ShopPhoto[] = Array.isArray(response.data)
      ? response.data.map((photo) => ({
          id: photo.id,
          url: `${photo.prefix}${PHOTO_SIZE}${photo.suffix}`,
          createdAt: photo.created_at,
        }))
      : [];

    await cachePhotos(shopId, photos);
    return photos;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      await cachePhotos(shopId, []);
    } else {
      console.warn(`Error fetching photos for shopId: ${shopId}`, error);
    }
    return [];
  }
};

export default fetchCoffeeShopPhotos;
