// Halaman khusus untuk melihat daftar semua barang di keranjang belanja
import { View, FlatList, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function WishlistScreen({ navigation }: any) {
  const { cart } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Keranjang Saya</Text>
      <FlatList 
        data={cart}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <TouchableOpacity 
            onPress={() => navigation.navigate("Detail", { product: item })}
            style={styles.cardContainer}
          >

            <ProductCard item={item} onPress={() => navigation.navigate("Detail", { product: item })} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({ 
  container: { flex: 1, paddingTop: 50, backgroundColor: '#fff' }, 
  title: { fontSize: 22, fontWeight: 'bold', padding: 20 },
  cardContainer: { marginHorizontal: 10 }
});