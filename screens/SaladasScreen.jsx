import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, } from "react-native";
import { recetas } from "../data/recetas";

export default function SaladasScreen({ navigation }) {

  const recetasSaladas = recetas.filter(
    receta => receta.categoria === "salada"
  );

  return (
    <View style={styles.container}>

      <FlatList
        data={recetasSaladas}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (
      <TouchableOpacity style={styles.card}
       onPress={() =>
      navigation.navigate("Detalle", {
      receta: item,
    })
  }
>

            <Image
              source={item.imagen}
              style={styles.image}
            />

            <Text style={styles.nombre}>
              {item.nombre}
            </Text>

          </TouchableOpacity>
        )}

      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "lightblue",
    padding: 10,
  },

  card: {
    backgroundColor: "#FFF3E0",
    marginBottom: 15,
    borderRadius: 10,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 150,
  },

  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    padding: 10,
  },
});