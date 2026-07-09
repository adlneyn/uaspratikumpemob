import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useState } from "react";

export default function AccountDetailScreen() {
  const [name, setName] = useState("Adelia");
  const [user, setUser] = useState("adelia22");
  const [pass, setPass] = useState("123456");
  const [isEdit, setEdit] = useState(false);

  const handleSave = () => {
    if (!/^[a-zA-Z0-9]+$/.test(user)) {
      Alert.alert("Error", "Username hanya boleh huruf & angka!");
      return;
    }
    setEdit(false);
    Alert.alert("Sukses", "Data berhasil diperbarui");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Nama:</Text>
        <TextInput 
          value={name} onChangeText={setName} 
          style={[styles.input, !isEdit && styles.disabledInput]} 
          editable={isEdit} 
        />

        <Text style={styles.label}>Username:</Text>
        <TextInput 
          value={user} onChangeText={setUser} 
          style={[styles.input, !isEdit && styles.disabledInput]} 
          editable={isEdit} 
        />

        <Text style={styles.label}>Password:</Text>
        <TextInput 
          value={pass} onChangeText={setPass} 
          style={[styles.input, !isEdit && styles.disabledInput]} 
          editable={isEdit} secureTextEntry={!isEdit}
        />

        <TouchableOpacity style={styles.editBtn} onPress={() => isEdit ? handleSave() : setEdit(true)}>
          <Text style={styles.btnText}>{isEdit ? "Simpan" : "Edit Profil"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  card: { backgroundColor: "#f9f9f9", padding: 25, borderRadius: 15, elevation: 2 },
  label: { fontSize: 14, color: "#666", marginBottom: 5, marginTop: 10 },
  input: { backgroundColor: "#fff", padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#ddd" },
  disabledInput: { backgroundColor: "#eee", color: "#999" },
  editBtn: { marginTop: 25, backgroundColor: "#2563eb", padding: 15, borderRadius: 10, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold" }
});