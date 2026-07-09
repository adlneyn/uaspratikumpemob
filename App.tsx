// Mengatur rute navigasi utama antar semua halaman di dalam aplikasi
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CartProvider } from "./context/CartContext";

// Import semua layar
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import DetailScreen from "./screens/DetailScreen";
import LikedScreen from "./screens/LikedScreen";
import AccountDetailScreen from "./screens/AccountDetailScreen";
import MainTabs from "./navigation/MainTabs";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          {/* Layar Login */}
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />

          {/* Layar Register */}
          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ headerShown: false }}
          />

          {/* Navigasi Utama (Tab Bar) */}
          <Stack.Screen
            name="Main"
            component={MainTabs}
            options={{ headerShown: false }}
          />

          {/* Layar Detail Produk */}
          <Stack.Screen 
            name="Detail" 
            component={DetailScreen} 
            options={{ title: "Detail Produk" }}
          />

          {/* Layar Barang Disukai */}
          <Stack.Screen 
            name="Liked" 
            component={LikedScreen} 
            options={{ title: "Produk Disukai" }}
          />

          {/* Layar Detail Akun (Edit Profil) */}
          <Stack.Screen 
            name="AccountDetail" 
            component={AccountDetailScreen} 
            options={{ title: "Detail Akun" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}