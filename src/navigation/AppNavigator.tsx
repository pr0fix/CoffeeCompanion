import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import Icon from "react-native-vector-icons/Ionicons";
import { useUser } from "../contexts/UserContext";
import type {
  AppTabParamList,
  AuthStackParamList,
  HomeStackParamList,
  ProfileStackParamList,
} from "../types/navigation";
import SignInForm from "../components/Auth/SignInForm";
import SignUpForm from "../components/Auth/SignUpForm";
import Map from "../components/Map/Map";
import UserProfile from "../components/Profile/UserProfile";
import EditProfile from "../components/Profile/EditProfile";
import ShopDetails from "../components/Shops/ShopDetails";

const Tab = createBottomTabNavigator<AppTabParamList, undefined>();
const ProfileStackNav = createStackNavigator<ProfileStackParamList, undefined>();
const AuthStackNav = createStackNavigator<AuthStackParamList, undefined>();
const HomeStackNav = createStackNavigator<HomeStackParamList, undefined>();

const ProfileStack = () => (
  <ProfileStackNav.Navigator
    id={undefined}
    initialRouteName="Profile"
    screenOptions={{
      headerStyle: { backgroundColor: "#F4ECE3" },
      headerTintColor: "#6F3E37",
      headerTitleStyle: { fontWeight: "bold" },
    }}
  >
    <ProfileStackNav.Screen name="Profile" component={UserProfile} options={{ title: "Profile" }} />
    <ProfileStackNav.Screen
      name="EditProfile"
      component={EditProfile}
      options={{ title: "Edit Profile" }}
    />
  </ProfileStackNav.Navigator>
);

const AuthStack = () => (
  <AuthStackNav.Navigator
    id={undefined}
    initialRouteName="Sign In"
    screenOptions={{ headerShown: false }}
  >
    <AuthStackNav.Screen name="Sign In" component={SignInForm} />
    <AuthStackNav.Screen name="Sign Up" component={SignUpForm} />
  </AuthStackNav.Navigator>
);

const HomeStack = () => (
  <HomeStackNav.Navigator
    id={undefined}
    initialRouteName="Home"
    screenOptions={{
      headerStyle: { backgroundColor: "#F4ECE3" },
      headerTintColor: "#6F3E37",
      headerTitleStyle: { fontWeight: "bold" },
    }}
  >
    <HomeStackNav.Screen name="Home" component={Map} options={{ title: "Home" }} />
    <HomeStackNav.Screen
      name="ShopDetails"
      component={ShopDetails}
      options={{ title: "Shop Details" }}
    />
  </HomeStackNav.Navigator>
);

const AppTabs = () => (
  <Tab.Navigator
    id={undefined}
    initialRouteName="HomeStack"
    screenOptions={({ route }) => ({
      tabBarIcon: ({ color, size }) => {
        const iconName = route.name === "HomeStack" ? "home-outline" : "person-outline";

        return <Icon name={iconName} color={color} size={size} />;
      },
      tabBarActiveTintColor: "#6F3E37",
      tabBarInactiveTintColor: "#B3A394",
      tabBarStyle: {
        backgroundColor: "#F4ECE3",
        height: 60,
        paddingBottom: 10,
        paddingTop: 5,
        borderTopWidth: 0,
      },
      headerStyle: { backgroundColor: "#F4ECE3" },
      headerTintColor: "#6F3E37",
      headerTitleStyle: { fontWeight: "bold" },
    })}
  >
    <Tab.Screen
      name="HomeStack"
      component={HomeStack}
      options={{ title: "Home", headerShown: false }}
    />
    <Tab.Screen
      name="ProfileStack"
      component={ProfileStack}
      options={{ title: "Profile", headerShown: false }}
    />
  </Tab.Navigator>
);

const AppNavigator = () => {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return <NavigationContainer>{user ? <AppTabs /> : <AuthStack />}</NavigationContainer>;
};

export default AppNavigator;
