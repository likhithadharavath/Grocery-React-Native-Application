import React, { useState, useRef, useMemo, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { fruits, vegetables, dairy } from "../data/products";
import { Dimensions } from "react-native";
import { useFavorites } from "../context/FavoriteContext";
import { useCart } from "../context/CartContext";

export default function DetailsScreen({ route, navigation }) {
  const { item } = route.params;
  const [showMore, setShowMore] = useState(false);
  const images = [item.image, item.image, item.image]; // 3 same images for now
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);
  const { width } = Dimensions.get("window");
  const { toggleFavorite, isFavorite } = useFavorites();
  const { cart, addToCart, increaseQty, decreaseQty,setQty } = useCart();
  const [msg, setMsg] = useState("");

  const cartItem = cart.find((c) => c.id === item.id);

  const [quantity, setQuantity] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (msg !== "") {
      const timer = setTimeout(() => setMsg(""), 1500);
      return () => clearTimeout(timer);
    }
  }, [msg]);
  // Sync quantity changes instantly to cart
  // AUTO SYNC QUANTITY TO CART

  // useEffect(() => {
  //   if (!isAdded) return;

  //   if (quantity <= 0) {
  //     addToCart({ ...item, quantity: 0 });
  //     return;
  //   }

  //   addToCart({ ...item, quantity });
  // }, [quantity]);

  // const isInCart = cart.some((c) => c.id === item.id);

  // Check if product already exists in cart
  // const cartItem = cart.find((c) => c.id === item.id);

  useEffect(() => {
    const existing = cart.find((c) => c.id === item.id);

    if (!existing) {
      setIsAdded(false);
      setQuantity(0);
    } else {
      setIsAdded(true);
      setQuantity(existing.quantity);
    }
  }, [cart]);

  // Detect category and fetch related items
  const getCategoryList = () => {
    if (fruits.some((f) => f.id === item.id)) return fruits;
    if (vegetables.some((v) => v.id === item.id)) return vegetables;
    if (dairy.some((d) => d.id === item.id)) return dairy;
    return [];
  };

  const fullList = getCategoryList();

  // Filter out the current item
  const relatedList = fullList.filter((p) => p.id !== item.id);

  // Pick random 4 related items
  const relatedRandom = useMemo(() => {
    return relatedList.sort(() => 0.5 - Math.random()).slice(0, 4);
  }, []);

  return (
    <LinearGradient
      colors={["rgba(222, 255, 188, 0.25)", "rgba(255,241,215,0.95)"]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <Ionicons name="chevron-back" size={28} color="#000" />
          </TouchableOpacity>

          <Text style={styles.detailsTitle}>Details</Text>

          <TouchableOpacity
            style={styles.heartBtn}
            onPress={() => toggleFavorite(item)}
          >
            <Ionicons
              name={isFavorite(item.id) ? "heart" : "heart-outline"}
              size={26}
              color="#FF5A5A"
            />
          </TouchableOpacity>
        </View>

        {/* Product Image */}
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const index = Math.round(
              e.nativeEvent.contentOffset.x /
                e.nativeEvent.layoutMeasurement.width
            );
            setCurrentIndex(index);
          }}
          scrollEventThrottle={16}
        >
          {images.map((img, index) => (
            <View key={index} style={styles.imageWrapper}>
              <Image source={img} style={styles.productImage} />
            </View>
          ))}
        </ScrollView>

        {/* Indicator dots */}
        <View style={styles.dotsRow}>
          {images.map((_, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                setCurrentIndex(index);
                scrollRef.current.scrollTo({
                  x: index * width,
                  animated: true,
                });
              }}
              style={currentIndex === index ? styles.dotActive : styles.dot}
            />
          ))}
        </View>

        {/* Product Name + Weight */}
        <View style={styles.titleRow}>
          <View>
            <Text style={styles.productName}>Fresh {item.name}</Text>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={18} color="#FFD700" />
              <Ionicons name="star" size={18} color="#FFD700" />
              <Ionicons name="star" size={18} color="#FFD700" />
              <Ionicons name="star" size={18} color="#FFD700" />
              <Ionicons name="star" size={18} color="#FFD700" />
            </View>
          </View>

          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQty(item.id, quantity - 1)}
            >
              <Text style={styles.qtyText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qtyValue}>
              {quantity} {item.weightUnit}
            </Text>

            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQty(item.id, quantity + 1, item)}
            >
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>Description</Text>
        <View>
          <Text style={styles.descriptionText}>
            {showMore
              ? item.description ||
                `${item.name} is a very good fruit for body health and extra vitamin and extra energy for body, this increases strength for all age groups...`
              : (
                  item.description ||
                  `${item.name} is a very good fruit for body health and extra vitamin and extra energy for body...`
                ).slice(0, 120)}

            <Text
              style={styles.seeMoreText}
              onPress={() => setShowMore(!showMore)}
            >
              {showMore ? " See Less" : " See More"}
            </Text>
          </Text>
        </View>

        {/* Related Items */}
        <Text style={styles.sectionTitle}>Related Items</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.relatedScroll}
        >
          {relatedRandom.map((prod) => (
            <TouchableOpacity
              key={prod.id}
              style={styles.relatedCard}
              onPress={() => navigation.push("Details", { item: prod })}
            >
              <Image source={prod.image} style={styles.relatedImage} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>

      {/* BOTTOM BAR */}
      {msg !== "" && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{msg}</Text>
        </View>
      )}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>{item.price}</Text>
        </View>

        {/* <TouchableOpacity
          style={styles.cartBtn}
          onPress={() => {
  if (quantity === 0) return; // prevent adding empty qty
  addToCart({ ...item, quantity }); 
}}

        >
          <Text style={styles.cartText}>Add to Cart</Text>
        </TouchableOpacity> */}

        <TouchableOpacity
          style={[styles.cartBtn, isAdded && { backgroundColor: "#E8C43B" }]}
          onPress={() => {
            if (!isAdded) {
              setQty(item.id, 1, item); // always add 1
              return;
            }

            navigation.navigate("Main", { screen: "MyCart" });
          }}
        >
          <Text style={[styles.cartText, isAdded && { color: "#000" }]}>
            {isAdded ? "View Cart ➤" : "Add to Cart"}
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 7,
    padding: 18,
  },
  backBtn: {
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
  heartBtn: {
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

  detailsTitle: {
    fontSize: 30,
    fontWeight: "800",
    fontStyle: "Bold",
    color: "black",
    shadowRadius: 1,
    shadowColor: "#000",
  },

  imageWrapper: {
    width: Dimensions.get("window").width, // FULL SCREEN WIDTH
    alignItems: "center",
    justifyContent: "center",
  },
  productImage: {
    width: 260,
    height: 260,
    resizeMode: "contain",
  },

  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 12,
  },

  dot: {
    height: 10,
    width: 10,
    backgroundColor: "#fee180ff",
    borderRadius: 50,
    marginHorizontal: 2,
    marginTop: 3,
  },

  dotActive: {
    height: 15,
    width: 15,
    backgroundColor: "#FFD54F",
    borderRadius: 50,
    marginHorizontal: 7,
  },

  titleRow: {
    paddingHorizontal: 20,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  productName: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 5,
  },

  ratingRow: {
    flexDirection: "row",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },

  qtyBtn: {
    width: 40,
    height: 40,
    backgroundColor: "#E8C43B",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },

  qtyText: {
    fontSize: 28,
    fontWeight: "800",
    color: "#000",
    marginBottom: 3,
  },

  qtyValue: {
    fontSize: 22,
    fontWeight: "700",
    marginHorizontal: 10,
    color: "#000",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginTop: 18,
    marginBottom: 6,
    paddingHorizontal: 20,
  },
  descriptionText: {
    paddingHorizontal: 20,
    fontSize: 18,
    lineHeight: 24,
    color: "#000",
  },
  seeMoreText: {
    fontSize: 18,
    fontWeight: 600,
  },
  relatedScroll: {
    marginTop: 10,
    paddingLeft: 18,
  },
  relatedImage: {
    width: 75,
    height: 80,
    marginRight: 1,
    borderRadius: 12,
    backgroundColor: "#FFF",
    resizeMode: "contain",
  },
  relatedCard: {
    width: 75,
    height: 83,
    marginBottom: 8,
    backgroundColor: "#fff",
    borderRadius: 15,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    //   padding:5,
  },
  toast: {
    position: "absolute",
    bottom: 90,
    left: 20,
    right: 20,
    backgroundColor: "#000000dd",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    zIndex: 999,
  },

  toastText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: "#FFE5A4",
    // borderTopLeftRadius: 25,
    // borderTopRightRadius: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  priceLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#000",
  },

  priceValue: {
    fontSize: 25,
    fontWeight: "800",
    color: "#000",
  },

  cartBtn: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 70,
    borderRadius: 30,
  },

  cartText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFE5A4",
  },
});
