import { Text, View, StyleSheet, Image } from "react-native";
import { useRoute, type RouteProp } from "@react-navigation/native";
import DEFAULT_IMAGE from "../../../assets/coffee-placeholder.jpg";
import type { HomeStackParamList } from "../../types/navigation";

const ShopDetails = () => {
  const route = useRoute<RouteProp<HomeStackParamList, "ShopDetails">>();
  const shop = route.params?.shop;

  if (!shop) return <Text>404 no coffee shop found...</Text>;

  const photoUrl = shop.photos?.[0]?.url;

  return (
    <View style={styles.detailsContainer}>
      <Image style={styles.photo} source={photoUrl ? { uri: photoUrl } : DEFAULT_IMAGE} />
      <Text>{shop.properties?.name || "Cafe"}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  detailsContainer: {
    flex: 1,
    backgroundColor: "#F4ECE3",
  },
  photo: {
    width: "100%",
    height: 300,
    marginVertical: 5,
  },
});

export default ShopDetails;
