// Menampilkan profil pengguna, menu detail akun, dan tombol log out
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: "https://cdn-icons-png.flaticon.com/512/149/149071.png" }} style={styles.photo} />
        <View><Text style={styles.name}>Adelia</Text><Text>adelia22</Text></View>
      </View>
      <TouchableOpacity style={styles.row} onPress={() => navigation.navigate("AccountDetail")}>
        <Ionicons name="key-outline" size={24} /><Text style={styles.txt}>Detail Akun</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.row} onPress={() => navigation.navigate("Liked")}>
        <Ionicons name="heart-outline" size={24} /><Text style={styles.txt}>Disukai</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.logout} onPress={() => navigation.replace("Login")}><Text style={{color:'white'}}>Log Out</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding:20, paddingTop:60 }, header: { flexDirection:'row', alignItems:'center', marginBottom:30 }, photo: { width:70, height:70, borderRadius:35, marginRight:20 }, name: { fontSize:22, fontWeight:'bold' }, row: { flexDirection:'row', padding:20, borderBottomWidth:1, borderColor:'#eee' }, txt: { marginLeft:20, fontSize:18 }, logout: { marginTop:40, backgroundColor:'red', padding:15, alignItems:'center', borderRadius:10 } });