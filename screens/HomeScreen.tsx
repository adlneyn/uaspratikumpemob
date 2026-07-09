// Menampilkan katalog produk dari internet dan fitur tambah barang baru
import {View, Text, FlatList, TextInput, ActivityIndicator, StyleSheet, TouchableOpacity, Modal, 
        ScrollView, Alert, Image } from "react-native";
import { useState, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";

import ProductCard from "../components/ProductCard";
import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInput";

export default function HomeScreen({ navigation }: any) {
  const [products, setProducts] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // --- STATE UNTUK MODAL TAMBAH PRODUK ---
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newImage, setNewImage] = useState(
    "https://cdn-icons-png.flaticon.com/512/1170/1170628.png"
  );

  // Ambil Data dari API DummyJSON
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setFiltered(data.products);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  // Fitur Pencarian
  useEffect(() => {
    const result = products.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, products]);

  // Fungsi untuk menyimpan produk baru
  const handleAddProduct = () => {
    if (!newTitle || !newPrice) {
      Alert.alert("Gagal", "Nama dan Harga produk wajib diisi!");
      return;
    }

    const newProduct = {
      id: Math.random().toString(),
      title: newTitle,
      price: parseFloat(newPrice),
      description: newDesc,
      thumbnail: newImage,
    };

    // Masukkan produk baru ke urutan paling atas di state
    const updatedProducts = [newProduct, ...products];
    setProducts(updatedProducts);

    // Bersihkan form & Tutup modal
    setNewTitle("");
    setNewPrice("");
    setNewDesc("");
    setModalVisible(false);
    Alert.alert("Sukses", "Produk berhasil ditambahkan!");
  };

  // Simulasi klik kamera/galeri
  const handlePilihFoto = (sumber: string) => {
    Alert.alert(
      "Simulasi " + sumber,
      "Untuk ujian ini, sistem menggunakan foto default. Di aplikasi nyata, ini akan membuka " + sumber + "."
    );
    // Mengubah gambar agar terlihat ada respon saat ditekan
    setNewImage("https://cdn-icons-png.flaticon.com/512/3135/3135715.png"); 
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER: Judul & Tombol Tambah (+) */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Katalog Produk</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* SEARCH BAR (Tampilan Kotak Pencarian Jelas) */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Mau cari barang apa?"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* DAFTAR PRODUK */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() => navigation.navigate("Detail", { product: item })}
          />
        )}
      />

      {/* MODAL POP-UP TAMBAH PRODUK */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Tambahkan Barang Baru</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Bagian Foto */}
              <View style={styles.imagePickerContainer}>
                <Image source={{ uri: newImage }} style={styles.previewImage} />
                <View style={styles.imageButtons}>
                  <TouchableOpacity
                    style={styles.imgBtn}
                    onPress={() => handlePilihFoto("Kamera")}
                  >
                    <Ionicons name="camera" size={18} color="#fff" />
                    <Text style={styles.imgBtnText}>Kamera</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.imgBtn}
                    onPress={() => handlePilihFoto("Galeri")}
                  >
                    <Ionicons name="image" size={18} color="#fff" />
                    <Text style={styles.imgBtnText}>Galeri</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Form Input */}
              <CustomInput
                placeholder="Nama Produk"
                value={newTitle}
                onChangeText={setNewTitle}
              />
              <CustomInput
                placeholder="Harga (Misal: 50)"
                value={newPrice}
                onChangeText={setNewPrice}
                keyboardType="numeric"
              />
              <CustomInput
                placeholder="Deskripsi Barang..."
                value={newDesc}
                onChangeText={setNewDesc}
                multiline
              />

              {/* Tombol Aksi */}
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.cancelBtnText}>Batal</Text>
                </TouchableOpacity>

                <View style={styles.saveBtnWrapper}>
                  {/* Memakai komponen bawaanmu agar warnanya sama dengan Login */}
                  <CustomButton title="Simpan" onPress={handleAddProduct} />
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  
  // Gaya Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50, // Memberi jarak dari jam/sinyal HP
    paddingBottom: 15,
    backgroundColor: "#fff",
  },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#1e293b" },
  addButton: {
    backgroundColor: "#2563eb",
    width: 40,
    height: 40,
    borderRadius: 20, // Membulatkan jadi lingkaran
    justifyContent: "center",
    alignItems: "center",
  },

  // Gaya Pencarian
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    height: 50,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16 },

  // Gaya Modal (Pop-up)
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)", // Latar belakang gelap transparan
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    maxHeight: "85%",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  
  // Gaya Pemilih Gambar
  imagePickerContainer: { alignItems: "center", marginBottom: 15 },
  previewImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#f1f5f9",
  },
  imageButtons: { flexDirection: "row", gap: 10 },
  imgBtn: {
    flexDirection: "row",
    backgroundColor: "#64748b",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: "center",
    gap: 5,
  },
  imgBtnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },

  // Gaya Aksi Bawah
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  cancelBtn: { padding: 12 },
  cancelBtnText: { color: "#ef4444", fontWeight: "bold", fontSize: 16 },
  saveBtnWrapper: { flex: 1, marginLeft: 20 },
});