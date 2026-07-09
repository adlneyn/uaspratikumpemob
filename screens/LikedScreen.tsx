// Menampilkan daftar barang favorit dengan fitur hapus barang pilihan Anda
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useState, useLayoutEffect } from "react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import { Ionicons } from "@expo/vector-icons";

export default function LikedScreen({ navigation }: any) {
  const { liked, setLiked } = useCart();
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => setIsSelectionMode(!isSelectionMode)}>
          <Text style={{ color: "blue", fontSize: 16 }}>{isSelectionMode ? "Batal" : "Pilih"}</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, isSelectionMode]);

  return (
    <View style={styles.container}>
      <FlatList 
        data={liked} 
        renderItem={({ item }) => {
          const handlePress = () => {
            if (isSelectionMode) {
              setSelectedIds((prev) => (prev.includes(item.id) ? prev.filter((i) => i !== item.id) : [...prev, item.id]));
            } else {
              navigation.navigate("Detail", { product: item });
            }
          };

          return (
            <TouchableOpacity onPress={handlePress}>
              <ProductCard item={item} onPress={handlePress} />
              {isSelectionMode && <Ionicons name={selectedIds.includes(item.id) ? "checkbox" : "square-outline"} size={24} color="blue" style={styles.checkIcon} />}
            </TouchableOpacity>
          );
        }} 
      />
      {isSelectionMode && selectedIds.length > 0 && (
        <TouchableOpacity style={styles.delBtn} onPress={() => { setLiked(liked.filter((i:any) => !selectedIds.includes(i.id))); setSelectedIds([]); setIsSelectionMode(false); }}>
          <Text style={{color:'#fff', fontWeight:'bold'}}>Hapus</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#fff' }, delBtn: { backgroundColor:'blue', padding:15, alignItems:'center' }, checkIcon: { position:'absolute', right:20, top:20 } });