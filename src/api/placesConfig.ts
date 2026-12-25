import { PLACES_API_KEY } from "@env";

export const BASE_URL = "https://api.geoapify.com/v2";

export const headers: Record<string, string> = {
  accept: "application/json",
  "x-api-key": `${PLACES_API_KEY}`,
};
