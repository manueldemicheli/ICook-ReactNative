import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

export default function HomeScreen({ navigation }) {

  return (

    <View style={styles.container}>

      {/* LOGO */}
      <Image
        source={require("../assets/sombrerochef.webp")}
        style={styles.logo}
      />

      <Text style={styles.title}>
        ICook
      </Text>

      <Text style={styles.subtitle}>
        Bienvenido a tu APP de Recetas
      </Text>

      {/* DULCES */}
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate("Dulces")
        }
      >

        <Text style={styles.text}>
          Dulces
        </Text>

      </TouchableOpacity>

      {/* SALADAS */}
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate("Saladas")
        }
      >

        <Text style={styles.text}>
          Saladas
        </Text>

      </TouchableOpacity>

      {/* FAVORITOS */}
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate("Favoritos")
        }
      >

        <Text style={styles.text}>
          Favoritos ❤️
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "lightblue",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "black",
  },

  subtitle: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 30,
    color: "#555",
  },

  card: {
    backgroundColor: "#FFF3E0",
    padding: 20,
    marginTop: 15,
    width: 200,
    borderRadius: 10,
    alignItems: "center",
  },

  text: {
    fontSize: 18,
    fontWeight: "bold",
  },

  logo: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },

});