import axios from "axios";
import { BASE_URL, headers } from "./placesConfig";

// Constants
const CATEGORIES = "catering.cafe";

// Fetch coffee shops
const fetchCoffeeShops = async (latitude, longitude) => {
  try {
    const response = await axios.get(`${BASE_URL}/places`, {
      headers,
      params: {
        categories: CATEGORIES,
        filter: `circle:${longitude},${latitude},2000`,
        bias: `proximity:${longitude},${latitude}`,
        limit: 50,
      },
    });
    return response.data.features.filter(
      ({ properties }) => typeof properties.name === "string" && properties.name.trim().length > 0,
    );
  } catch (error) {
    console.error("Error fetching coffee shops:", error);
    return [];
  }
};

export default fetchCoffeeShops;
