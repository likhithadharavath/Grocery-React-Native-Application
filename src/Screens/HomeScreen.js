import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  TextInput,
  Animated,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";

import { fruits, vegetables, dairy } from "../data/products";

export default function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState("Fruits");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);
  const [results, setResults] = useState([]);

  const allItems = [...fruits, ...vegetables, ...dairy];

  // Slide animation for search tab
  const slideY = useRef(new Animated.Value(-350)).current;

  const toggleSearch = () => {
  const toValue = searchOpen ? -350 : 0;

  Animated.timing(slideY, {
    toValue,
    duration: 250,
    useNativeDriver: false,
  }).start();

  if (searchOpen) {
    // when closing
    setSearchText("");
    setResults([]);
  }

  setSearchOpen(!searchOpen);
};

  const handleSearch = (text) => {
    setSearchText(text);

    if (text.trim() === "") {
      setResults([]);
      return;
    }

    const filtered = allItems.filter((it) =>
      it.name.toLowerCase().includes(text.toLowerCase())
    );

    setResults(filtered);
  };

  const saveRecent = (term) => {
    if (!term.trim()) return;

    let updated = [term, ...recentSearches.filter((t) => t !== term)];

    if (updated.length > 3) updated = updated.slice(0, 3);

    setRecentSearches(updated);
  };

  const categoryMap = {
    Fruits: fruits,
    Vegetables: vegetables,
    Dairy: dairy,
  };

  const data = categoryMap[selectedCategory];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Details", { item })}
    >
      <Image source={item.image} style={styles.image} />
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={["rgba(222, 255, 188, 0.25)", "rgba(255,241,215,0.95)"]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      {/* SEARCH TAB */}
      <Animated.View style={[styles.searchTab, { top: slideY },]}>
        <TextInput
          placeholder="Search items..."
          placeholderTextColor="#777"
          style={styles.searchInput}
          value={searchText}
          onChangeText={handleSearch}
        />

        {/* RESULTS */}
        {searchText.length > 0 && results.length > 0 && (
          <View style={styles.searchResults}>
            {results.map((prod) => (
              <TouchableOpacity
                key={prod.id}
                style={styles.resultItem}
                onPress={() => {
                  saveRecent(searchText);
                  toggleSearch();
                  navigation.navigate("Details", { item: prod });
                }}
              >
                <Text style={styles.resultText}>{prod.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* NO RESULTS */}
        {searchText.length > 0 && results.length === 0 && (
          <Text style={styles.noResult}>No items found</Text>
        )}

        {/* RECENT SEARCHES */}
        {searchText.length === 0 && recentSearches.length > 0 && (
          <View style={styles.recentBox}>
            <Text style={styles.recentTitle}>Recent Searches</Text>
            {recentSearches.map((term, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={() => {
                  setSearchText(term);
                  handleSearch(term);
                }}
              >
                <Text style={styles.recentItem}>• {term}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </Animated.View>

      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.bigText}>Daily</Text>
            <Text style={styles.bigText}>Grocery Food</Text>
          </View>

          {/* SEARCH BUTTON */}
          <TouchableOpacity style={styles.searchBtn} onPress={toggleSearch}>
            <Ionicons name="search" size={24} color="#777" />
          </TouchableOpacity>
        </View>

        {/* CATEGORY ROW */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 25, paddingLeft: 20 }}
        >
          <View style={{ flexDirection: "row", marginBottom: 35, marginTop: 15 }}>
            {["Fruits", "Vegetables", "Dairy"].map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryBtn,
                  selectedCategory === cat && styles.categorySelected,
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === cat && styles.categoryTextSelected,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* PRODUCT GRID */}
        <ScrollView showsVerticalScrollIndicator={false}>
          <View>
            <Text style={styles.subTitle}>Found more</Text>
            <Text style={styles.subTitle2}>
              {selectedCategory.toLowerCase()}!
            </Text>
          </View>

          <View style={{ padding: 18 }}>
            <FlatList
              data={data}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              renderItem={renderItem}
              scrollEnabled={false}
              columnWrapperStyle={{ justifyContent: "space-between" }}
            />
          </View>
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

/* ------------------ STYLES ------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  /* SEARCH TAB */
  searchTab: {
    position: "absolute",
    left: 18,
    right: 0,
    backgroundColor: "#fff",
    padding: 15,
    marginTop:55,
    borderRadius: 20,
    elevation: 10,
    zIndex: 999,
    width:"75%",
  },

  searchInput: {
    backgroundColor: "rgba(222, 255, 188, 0.25)",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
    color: "#000",
  },

  searchResults: {
    marginTop: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
    paddingVertical: 5,
  },

  resultItem: {
    padding: 10,
  },

  resultText: {
    fontSize: 16,
    color: "#000",
  },

  noResult: {
    marginTop: 12,
    textAlign: "center",
    color: "#555",
    fontSize: 16,
  },

  recentBox: {
    marginTop: 10,
  },

  recentTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
    marginBottom: 6,
  },

  recentItem: {
    fontSize: 15,
    paddingVertical: 3,
    color: "#444",
  },

  /* HEADER */
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 7,
    padding: 18,
  },

  bigText: {
    fontSize: 30,
    fontWeight: "800",
    color: "black",
  },

  searchBtn: {
    backgroundColor: "#ffffff95",
    borderColor: "white",
    borderWidth: 2,
    height: 62,
    width: 50,
    padding: 12,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },

  /* CATEGORY BUTTONS */
  categoryBtn: {
    paddingVertical: 8,
    paddingHorizontal: 35,
    backgroundColor: "rgba(200,200,200,0.35)",
    borderRadius: 25,
    marginRight: 15,
    height: 45,
    minWidth: 110,
    justifyContent: "center",
    alignItems: "center",
  },

  categorySelected: {
    backgroundColor: "#FBE226",
  },

  categoryText: {
    fontSize: 20,
    fontWeight: "900",
    color: "#fff",
  },

  categoryTextSelected: {
    color: "#fff",
  },

  /* Product Card */
  subTitle: {
    marginTop: 10,
    fontSize: 25,
    fontWeight: "800",
    color: "#333",
    paddingLeft: 25,
  },

  subTitle2: {
    marginBottom: 15,
    fontSize: 25,
    fontWeight: "800",
    color: "#333",
    paddingLeft: 25,
  },

  card: {
    width: "48%",
    backgroundColor: "white",
    paddingVertical: 15,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
    padding: 15,
  },

  image: {
    width: 140,
    height: 140,
    resizeMode: "contain",
  },

  cardTitle: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
  },

  price: {
    marginTop: 4,
    fontSize: 15,
    color: "#000",
  },
});
