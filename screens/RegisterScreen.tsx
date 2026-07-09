// Halaman pembuatan akun baru yang dilengkapi fitur validasi pengisian form
import { View, Text, Alert, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useState } from "react";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

export default function RegisterScreen({ navigation }: any) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const register = () => {
    // Validasi Form
    if (!nama) {
      Alert.alert("Gagal", "Nama tidak boleh kosong");
      return;
    }
    if (!email.includes("@")) {
      Alert.alert("Gagal", "Format email tidak valid");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Gagal", "Password minimal 6 karakter");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Gagal", "Password dan Konfirmasi Password tidak cocok!");
      return;
    }

    // Jika sukses, munculkan pop-up lalu kembali ke Login
    Alert.alert("Sukses", "Akun berhasil didaftarkan! Silakan login.", [
      { text: "OK", onPress: () => navigation.replace("Login") },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3081/3081840.png" }}
          style={styles.logo}
        />
        <Text style={styles.title}>Daftar KampusMarket</Text>
        <Text style={styles.subtitle}>Bergabunglah dengan mahasiswa lainnya</Text>
      </View>

      <CustomInput
        placeholder="Nama Lengkap"
        value={nama}
        onChangeText={setNama}
      />

      <CustomInput
        placeholder="Email Mahasiswa"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <CustomInput
        placeholder="Buat Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <CustomInput
        placeholder="Konfirmasi Password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <View style={styles.buttonWrapper}>
        <CustomButton title="Daftar Sekarang" onPress={register} />
      </View>

      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>Sudah punya akun? </Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.footerLink}>Masuk di sini</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#f8fafc", // Warna background abu-abu sangat muda biar elegan
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    width: 90,
    height: 90,
    marginBottom: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1e293b",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 5,
  },
  buttonWrapper: {
    marginTop: 10,
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },
  footerText: {
    color: "#64748b",
  },
  footerLink: {
    color: "#2563eb",
    fontWeight: "bold",
  },
});