import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useFavorites } from "../context/FavoriteContext";
import { useState } from "react";

export default function FavoriteScreen({ navigation }) {
  const { favorites, clearFavorites } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);

  if (favorites.length === 0) {
    return (
      <LinearGradient
        colors={["rgba(222, 255, 188, 0.25)", "rgba(255,241,215,0.95)"]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.emptyContainer}
      >
        <Text style={styles.emptyText}>No favorites added yet ❤️</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={["rgba(222, 255, 188, 0.25)", "rgba(255,241,215,0.95)"]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      {/* HEADER */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>

        <Text style={styles.title}>Favourite</Text>

        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setMenuOpen(true)}
        >
          <Ionicons name="ellipsis-vertical" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{
          paddingHorizontal: 22,
          paddingBottom: 120,
          paddingTop: 10,
        }}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Details", { item })}
          >
            <Image source={item.image} style={styles.image} />

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </TouchableOpacity>
        )}
      />
      {/* SIDE MENU PANEL */}
      {menuOpen && (
        <TouchableOpacity
          style={styles.menuOverlay}
          activeOpacity={1}
          onPress={() => setMenuOpen(false)}
        >
          <TouchableOpacity
            style={styles.menuPanel}
            activeOpacity={1}
            onPress={() => {}} // prevent closing when tapping inside
          >
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                clearFavorites();
                setMenuOpen(false);
              }}
            >
              <Text style={styles.menuText}>Clear Favorites</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  /** EMPTY VIEW */
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#777",
  },
  menuOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },

  menuPanel: {
    width: 200,
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    marginTop: 60,
    elevation: 10,
  },

  menuItem: {
    paddingVertical: 12,
  },

  menuText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
  },

  /** HEADER */
  headerRow: {
    paddingTop: 60,
    paddingBottom: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconBtn: {
    backgroundColor: "#ffffff95",
    borderColor: "#fff",
    borderWidth: 2,
    height: 62,
    width: 50,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000",
  },

  /** CARD GRID */
  card: {
    width: "48%",
    height: 200,
    backgroundColor: "white",
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 18,
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 1, height: 2 },
  },

  image: {
    width: "100%",
    height: 110,
    resizeMode: "contain",
  },

  name: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "800",
    color: "#333",
  },

  price: {
    marginTop: 2,
    fontSize: 15,
    fontWeight: "600",
    color: "#444",
  },
});
