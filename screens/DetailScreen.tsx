// Menampilkan informasi lengkap produk, tombol tambah keranjang, dan tombol suka
import { View, Text, TouchableOpacity, Image, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";

export default function DetailScreen({ route }: any) {
  const { product } = route.params;
  const { addToCart, removeFromCart, isInCart, addToLiked, removeFromLiked, isLiked } = useCart();
  
  const alreadyInCart = isInCart(product.id);
  const likedStatus = isLiked(product.id);

  const toggleCart = () => alreadyInCart ? removeFromCart(product.id) : addToCart(product);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.img} />
      <View style={styles.info}>
        <Text style={styles.title}>{product.title}</Text>
        <TouchableOpacity onPress={() => likedStatus ? removeFromLiked(product.id) : addToLiked(product)}>
          <Ionicons name={likedStatus ? "heart" : "heart-outline"} size={30} color="red" />
        </TouchableOpacity>
        <Text style={styles.price}>${product.price}</Text>
        <TouchableOpacity style={[styles.btn, {backgroundColor: alreadyInCart ? '#ef4444' : '#2563eb'}]} onPress={toggleCart}>
          <Text style={{color:'#fff', fontWeight:'bold'}}>{alreadyInCart ? "Tersimpan (Klik untuk Hapus)" : "Tambah ke Keranjang"}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({ container:{flex:1, backgroundColor:'#fff'}, img:{width:'100%', height:300}, info:{padding:20}, title:{fontSize:24, fontWeight:'bold'}, price:{fontSize:20, color:'green', marginVertical:10}, btn:{padding:15, borderRadius:10, alignItems:'center'} });