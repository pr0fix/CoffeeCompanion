import { useEffect, useMemo, useRef, useState, type ComponentRef } from "react";
import { Dimensions, LayoutAnimation, StyleSheet, View } from "react-native";
import { Marker } from "react-native-maps";
import MapView from "react-native-map-clustering";
import * as Location from "expo-location";
import Icon from "@expo/vector-icons/FontAwesome";
import type BottomSheet from "@expo/ui/community/bottom-sheet";
import fetchCoffeeShops from "../../api/fetchCoffeeShops";
import CoffeeShopBottomSheet from "./CoffeeShopBottomSheet";
import { useNotification } from "../../contexts/NotificationContext";
import { getUserLocation, requestLocationPermission } from "../../utils/getUserLocation";
import type { CoffeeShop } from "../../types/models";

// Removes any default POIs and markings that come with Google Maps
const customMapStyle = [
  { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "transit", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
];

const zoom = { latitudeDelta: 0.0322, longitudeDelta: 0.0221 };

// Initial region for the map
const initialRegion = { latitude: 60.170675, longitude: 24.941488, ...zoom };

const clusterDefaults = {
  clusteringEnabled: true,
  spiralEnabled: true,
  animationEnabled: true,
  preserveClusterPressBehavior: false,
  layoutAnimationConf: LayoutAnimation.Presets.spring,
  tracksViewChanges: false,
  radius: Dimensions.get("window").width * 0.06,
  maxZoom: 20,
  minZoom: 1,
  minPoints: 2,
  extent: 512,
  nodeSize: 64,
  edgePadding: { top: 50, left: 50, right: 50, bottom: 50 },
  clusterColor: "#A87544",
  clusterTextColor: "#FFFFFF",
  spiderLineColor: "#FF0000",
  mapRef: () => {},
  onClusterPress: () => {},
  onMarkersChange: () => {},
  onRegionChangeComplete: () => {},
};

// Fetch coffee shops from Geoapify, with an empty photo list for each
const getCoffeeShopsWithPhotos = async (
  latitude: number,
  longitude: number,
): Promise<CoffeeShop[]> => {
  const shops = await fetchCoffeeShops(latitude, longitude);
  return shops.map((shop) => ({ ...shop, photos: [] }));
};

// Map component
const Map = () => {
  const { addNotification } = useNotification();
  const [region, setRegion] = useState(initialRegion);
  const [coffeeShops, setCoffeeShops] = useState<CoffeeShop[]>([]);
  const [selectedShop, setSelectedShop] = useState<CoffeeShop | null>(null);
  const bottomSheetRef = useRef<ComponentRef<typeof BottomSheet>>(null);
  const superClusterRef = useRef<any>(null);
  const snapPoints = useMemo(() => ["25%", "50%", "75%"], []);

  // Fetch user location and coffee shops on component mount
  useEffect(() => {
    let locationSubscription: Location.LocationSubscription | undefined;
    let cancelled = false;

    const fetchData = async () => {
      try {
        const hasPermission = await requestLocationPermission();
        if (!hasPermission) return;

        const userLocation = await getUserLocation();
        setRegion({ ...userLocation, ...zoom });
        setCoffeeShops(
          await getCoffeeShopsWithPhotos(userLocation.latitude, userLocation.longitude),
        );

        const subscription = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.High, distanceInterval: 10 },
          async (newLocation) => {
            const { latitude, longitude } = newLocation.coords;
            setRegion({ latitude, longitude, ...zoom });
            setCoffeeShops(await getCoffeeShopsWithPhotos(latitude, longitude));
          },
        );

        // The component may have unmounted while we were waiting
        if (cancelled) subscription.remove();
        else locationSubscription = subscription;
      } catch (err: unknown) {
        console.error("Error fetching location or coffee shops", err);
        addNotification("Error fetching location or coffee shops", "error");
      }
    };

    fetchData();

    // Clean up location subscription on unmount
    return () => {
      cancelled = true;
      locationSubscription?.remove();
    };
  }, []);

  // Handle marker press to show the bottom sheet
  const handleMarkerPress = (shop: CoffeeShop) => {
    setSelectedShop(shop);
    bottomSheetRef.current?.snapToIndex(0);
  };

  // Create markers for each coffee shop
  const coffeeShopMarkers = coffeeShops.map((shop) => (
    <Marker
      key={shop.properties.place_id}
      coordinate={{ latitude: shop.properties.lat, longitude: shop.properties.lon }}
      onPress={() => handleMarkerPress(shop)}
      tracksViewChanges={false}
    >
      <View style={styles.markerContainer}>
        <Icon name="coffee" style={styles.markerIcon} size={15} color="#FFFFFF" />
      </View>
    </Marker>
  ));

  // Render the map with coffee shop markers and the bottom sheet
  return (
    <View>
      <View>
        <MapView
          {...clusterDefaults}
          superClusterRef={superClusterRef}
          style={styles.map}
          customMapStyle={customMapStyle}
          provider={undefined}
          loadingEnabled
          region={region}
          showsUserLocation
          toolbarEnabled={false}
          clusterColor="#A87544"
        >
          {coffeeShopMarkers}
        </MapView>
      </View>
      <CoffeeShopBottomSheet
        selectedShop={selectedShop}
        bottomSheetRef={bottomSheetRef}
        snapPoints={snapPoints}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  map: {
    height: "100%",
    width: "100%",
  },
  markerContainer: {
    backgroundColor: "#6F3E37",
    padding: 8,
    borderRadius: 25,
  },
  markerIcon: {
    alignSelf: "center",
  },
});

export default Map;
