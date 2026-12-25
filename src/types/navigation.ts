import type { NavigatorScreenParams } from "@react-navigation/native";
import type { CoffeeShop } from "./models";

export type AuthStackParamList = {
  "Sign In": undefined;
  "Sign Up": undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  ShopDetails: { shop: CoffeeShop };
};

export type AppTabParamList = {
  HomeStack: NavigatorScreenParams<HomeStackParamList> | undefined;
  ProfileStack: NavigatorScreenParams<ProfileStackParamList> | undefined;
};
