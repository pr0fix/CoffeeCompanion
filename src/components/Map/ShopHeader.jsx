import { StyleSheet, Text, View } from "react-native";
import FavoriteButton from "../Favorites/FavoriteButton";
import formatDistance from "../../utils/formatDistance";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Renders the header for bottom sheet with shop name, address, distance and favorite button.
const ShopHeader = ({ selectedShop, user, isFavorite, onPressFavoriteButton }) => {
  const navigation = useNavigation();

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
            {selectedShop.properties.address_line2 ||
              selectedShop.properties.street ||
              "No address available."}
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
