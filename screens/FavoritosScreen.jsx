import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";

import { useEffect, useState } from "react";

import { recetas } from "../data/recetas";

import { obtenerFavoritos } from "../storage/favoritos";

export default function FavoritosScreen({ navigation }) {

  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {

    cargarFavoritos();

  }, []);

  const cargarFavoritos = async () => {

    const favoritosGuardados =
      await obtenerFavoritos();

    const recetasFavoritas = recetas.filter(
      receta =>
        favoritosGuardados.includes(receta.id)
    );

    setFavoritos(recetasFavoritas);

  };

  return (

    <View style={styles.container}>

      {favoritos.length === 0 ? (

        <Text style={styles.empty}>
          No tenés recetas favoritas ❤️
        </Text>

      ) : (

        <FlatList
          data={favoritos}
          keyExtractor={(item) => item.id}

          renderItem={({ item }) => (

            <TouchableOpacity
              style={styles.card}

              onPress={() =>
                navigation.navigate(
                  "Detalle",
                  { receta: item }
                )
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

      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "lightblue",
    padding: 10,
  },

  empty: {
    fontSize: 20,
    textAlign: "center",
    marginTop: 50,
    fontWeight: "bold",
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