// Cetakan khusus untuk menampilkan foto, nama, dan harga suatu barang
import { TouchableOpacity, View, Text, Image, StyleSheet } from "react-native";

type Props = {
  item: any;
  onPress: () => void;
};

export default function ProductCard({
  item,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <Image
        source={{ uri: item.thumbnail }}
        style={styles.image}
      />

      <Text style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.price}>
        ${item.price}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 10,
    margin: 10,
    borderRadius: 10,
  },

  image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },

  title: {
    fontWeight: "bold",
    marginTop: 10,
  },

  price: {
    color: "green",
    marginTop: 5,
  },
});