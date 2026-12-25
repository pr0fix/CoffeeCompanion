import axios from "axios";
import { BASE_URL, headers } from "./placesConfig";
import { CoffeeShop, GeoapifyFeature, GeoapifyPlacesResponse } from "../types/models";

// Constants
const CATEGORIES = "catering.cafe";

const hasName = (feature: GeoapifyFeature): feature is CoffeeShop =>
  typeof feature.properties.name == "string" && feature.properties.name.trim().length > 0;

// Fetch coffee shops
const fetchCoffeeShops = async (latitude: number, longitude: number): Promise<CoffeeShop[]> => {
  try {
    const response = await axios.get<GeoapifyPlacesResponse>(`${BASE_URL}/places`, {
      headers,
      params: {
        categories: CATEGORIES,
        filter: `circle:${longitude},${latitude},2000`,
        bias: `proximity:${longitude},${latitude}`,
        limit: 50,
      },
    });
    return response.data.features.filter(hasName);
  } catch (error) {
    console.error("Error fetching coffee shops:", error);
    return [];
  }
};

export default fetchCoffeeShops;
