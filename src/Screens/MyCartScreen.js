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
import { useCart } from "../context/CartContext";
import { Alert } from "react-native";
import { useState, useRef } from "react";
import { TextInput, Animated } from "react-native";

export default function MyCartScreen({ navigation }) {
  const { cart, increaseQty, decreaseQty, clearCart } = useCart();
  // const clearCart = () => setCart([]);
const [searchOpen, setSearchOpen] = useState(false);
const [searchText, setSearchText] = useState("");
const [results, setResults] = useState([]);
const [recentSearches, setRecentSearches] = useState([]);

const slideY = useRef(new Animated.Value(-300)).current; // hidden above

  const toggleSearch = () => {
  const toValue = searchOpen ? -300 : 0;

  Animated.timing(slideY, {
    toValue,
    duration: 250,
    useNativeDriver: false,
  }).start();

  if (searchOpen) {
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

  const filtered = cart.filter((it) =>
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


  const total = cart.reduce(
    (sum, item) =>
      sum + item.quantity * Number(item.price.replace(/[^0-9]/g, "")),
    0
  );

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

        <Text style={styles.title}>My Cart</Text>

        <TouchableOpacity style={styles.iconBtn} onPress={toggleSearch}>
  <Ionicons name="search" size={22} color="#000" />
</TouchableOpacity>

      </View>
      {/* SEARCH TAB */}
<Animated.View style={[styles.searchTab, { top: slideY }]}>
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


      {/* LIST */}
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 200 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Details", { item })}
          >
            <Image source={item.image} style={styles.image} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>Fresh & Organic</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>

            {/* + - qty box */}
            <View style={styles.qtyBox}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => decreaseQty(item.id)}
              >
                <Text style={styles.qtyBtnText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.qtyValue}>{item.quantity}</Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => increaseQty(item.id)}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* BOTTOM FULL YELLOW CONTAINER */}
      <View style={styles.bottomBar}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalPrice}>Rs {total}.00</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.bookBtn,
            {
              backgroundColor: total === 0 ? "#ccc" : "#E8C43B",
            },
          ]}
          disabled={total === 0}
          onPress={() => {
            clearCart();
            Alert.alert(
              "Order Confirmed",
              "Your order has been placed successfully!"
            );
          }}
        >
          <Text
            style={[styles.bookText, { color: total === 0 ? "#777" : "#000" }]}
          >
            Book Now ➤➤
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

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
    borderColor: "white",
    borderWidth: 2,
    height: 62,
    width: 50,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    alignContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#000",
  },
  searchTab: { position: "absolute",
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

resultItem: { padding: 10 },

resultText: { fontSize: 16, color: "#000" },

noResult: {
  marginTop: 12,
  textAlign: "center",
  color: "#555",
  fontSize: 16,
},

recentBox: { marginTop: 10 },

recentTitle: {
  fontSize: 16,
  fontWeight: "700",
  marginBottom: 6,
  color: "#000",
},

recentItem: {
  fontSize: 15,
  paddingVertical: 3,
  color: "#444",
},


  /** CART CARD */
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 0,
    marginBottom: 18,
    padding: 15,
    elevation: 5,
  },

  image: {
    width: 90,
    height: 90,
    resizeMode: "contain",
    marginRight: 12,
  },

  name: { fontSize: 25, fontWeight: "600", color: "#000" },
  sub: { fontSize: 16, color: "#000", marginTop: 2 },
  price: { fontSize: 22, fontWeight: "800", marginTop: 6, color: "#000" },

  /** QTY BOX */
  qtyBox: {
    width: 45,
    height: 78,
    borderWidth: 1,
    borderColor: "#f2f1f1ff",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },

  qtyBtn: {
    backgroundColor: "#fff",
    width: 25,
    height: 25,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  qtyBtnText: {
    fontSize: 18,
    fontWeight: "900",
    color: "#000",
  },

  qtyValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#000",
  },

  /** BOTTOM BAR - FULL PROTOTYPE */
  bottomBar: {
    // position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 25,
    paddingHorizontal: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF1D7F2",
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFC928",
    paddingVertical: 25,
    paddingHorizontal: 25,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    elevation: 15,
  },

  bottomBar: {
    paddingHorizontal: 25,
    paddingVertical: 20,
    backgroundColor: "transparent",
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    paddingHorizontal: 5,
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: "600",
    color: "#000",
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: "800",
    color: "#000",
  },
  bookBtn: {
    backgroundColor: "#E8C43B",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    width: "92%",
    alignSelf: "center",
  },
  bookText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#000",
  },
});
