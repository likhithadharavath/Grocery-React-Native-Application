import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/Navigation/AppNavigator";
import { FavoriteProvider } from "./src/context/FavoriteContext";
import { CartProvider } from "./src/context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <FavoriteProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </FavoriteProvider>
    </CartProvider>
  );
}
