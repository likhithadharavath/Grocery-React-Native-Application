import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { View, Text, StyleSheet } from "react-native";
import FavoriteScreen from "../Screens/FavoriteScreen";
import MyCartScreen from "../Screens/MyCartScreen";

import HomeScreen from "../Screens/HomeScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          height: 65,
          backgroundColor: "#edcc98ff",
        },

        // Increase label size
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "700",
          marginBottom: 8,
        },

        // Custom Icon + Indicator Bar
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Favourite") {
            iconName = focused ? "heart" : "heart-outline";
          } else if (route.name === "MyCart") {
            iconName = focused ? "cart" : "cart-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return (
            <View style={styles.iconWrapper}>
              {/* Top indicator bar */}
              {focused && <View style={styles.activeBar} />}

              <Ionicons
                name={iconName}
                size={26}
                color={focused ? "#FF6262" : "#000"}
                style={{ marginTop: 4 }}
              />
            </View>
          );
        },

        tabBarActiveTintColor: "#FF6262",
        tabBarInactiveTintColor: "#000",
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Favourite" component={FavoriteScreen} />
      <Tab.Screen name="MyCart" component={MyCartScreen} />
      <Tab.Screen name="Profile" component={() => null} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    width: 60,
  },
  activeBar: {
    height: 4,
    width: 28,
    backgroundColor: "#FF6262",
    borderRadius: 10,
    position: "absolute",
    top: -6, // bar above icon
  },
});
