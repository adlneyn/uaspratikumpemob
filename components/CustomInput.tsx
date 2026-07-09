// Komponen input teks kustom yang bisa dipakai di berbagai halaman
import { TextInput, StyleSheet } from "react-native";

export default function CustomInput(props: any) {
  return (
    <TextInput
      {...props}
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginVertical: 10,
    borderRadius: 8,
  },
});