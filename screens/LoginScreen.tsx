// Halaman masuk aplikasi dengan fitur validasi email dan password sederhana
import { View, Text, Alert, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { useState } from "react";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (!email.includes("@")) {
      Alert.alert("Gagal", "Email tidak valid");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Gagal", "Password minimal 6 karakter");
      return;
    }

    if (password !== "123456") {
      Alert.alert("Gagal", "Password salah! (Hint: coba 123456)");
      return;
    }

    navigation.replace("Main");
  };

  return (
    // Gunakan ScrollView agar layar bisa digeser saat keyboard muncul
    <ScrollView 
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.logoContainer}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3081/3081840.png" }}
          style={styles.logo}
        />
        <Text style={styles.title}>KampusMarket</Text>
        <Text style={styles.subtitle}>Situs Jual Beli Barang Mahasiswa</Text>
      </View>

      <CustomInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <CustomInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.buttonWrapper}>
        <CustomButton title="Login" onPress={login} />
      </View>

      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>Belum punya akun? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.footerLink}>Daftar di sini</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingTop: 80,
    paddingHorizontal: 25,
    backgroundColor: "#f8fafc",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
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