import { StyleSheet, Text, View } from "react-native";
import FavoriteButton from "../Favorites/FavoriteButton";
import formatDistance from "../../utils/formatDistance";
import { TouchableOpacity } from "react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import formatShopAddress from "../../utils/formatShopAddress";
import { HomeStackParamList } from "../../types/navigation";
import type { User } from "firebase/auth";
import type { CoffeeShop } from "../../types/models";

type ShopHeaderProps = {
  selectedShop: CoffeeShop;
  user: User | null;
  isFavorite: boolean;
  onPressFavoriteButton: () => void;
};

const ShopHeader = ({ selectedShop, user, isFavorite, onPressFavoriteButton }: ShopHeaderProps) => {
  const navigation = useNavigation<NavigationProp<HomeStackParamList>>();
  const onHeaderPress = () => {
    if (selectedShop) {
      navigation.navigate("ShopDetails", {
        shop: selectedShop,
      });
    }
  };

  return (
    <View style={styles.shopHeader}>
      <View style={{ flex: 1, minWidth: 0 }}>
        <TouchableOpacity onPress={onHeaderPress}>
          <Text style={styles.shopName} numberOfLines={2}>
            {selectedShop.properties.name || "Coffee shop"}
          </Text>
          <Text style={styles.shopAddress} numberOfLines={2}>
            {formatShopAddress(selectedShop.properties)}
          </Text>
          <Text style={styles.distance}>{formatDistance(selectedShop.properties.distance)}</Text>
        </TouchableOpacity>
      </View>
      {user && <FavoriteButton onPress={onPressFavoriteButton} isFavorite={isFavorite} />}
    </View>
  );
};

const styles = StyleSheet.create({
  shopHeader: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  shopName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6F3E37",
  },
  shopAddress: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#A87544",
  },
  distance: {
    fontSize: 16,
    color: "#A87544",
  },
});

export default ShopHeader;
