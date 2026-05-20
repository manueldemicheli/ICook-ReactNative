import { ScrollView, Text, StyleSheet, Image, View, TouchableOpacity, } from "react-native";
import { useEffect, useState } from "react";
import { guardarFavoritos, obtenerFavoritos,} from "../storage/favoritos";

export default function DetailScreen({ route }) {

  const { receta } = route.params;

  // CHECKBOX INGREDIENTES
  const [ingredientesChecked, setIngredientesChecked] = useState([]);

  // FAVORITOS
  const [esFavorito, setEsFavorito] = useState(false);

  // VERIFICAR FAVORITOS AL ABRIR
  useEffect(() => {

    verificarFavorito();

  }, []);

  // VERIFICAR SI YA ES FAVORITO
  const verificarFavorito = async () => {

    const favoritos = await obtenerFavoritos();

    const existe = favoritos.includes(receta.id);

    setEsFavorito(existe);

  };

  // AGREGAR / QUITAR FAVORITO
  const toggleFavorito = async () => {

    const favoritos = await obtenerFavoritos();

    let nuevosFavoritos = [];

    if (favoritos.includes(receta.id)) {

      nuevosFavoritos = favoritos.filter(
        id => id !== receta.id
      );

      setEsFavorito(false);

    } else {

      nuevosFavoritos = [
        ...favoritos,
        receta.id
      ];

      setEsFavorito(true);

    }

    await guardarFavoritos(nuevosFavoritos);

  };

  // CHECKBOX INGREDIENTES
  const toggleIngrediente = (ingrediente) => {

    if (ingredientesChecked.includes(ingrediente)) {

      setIngredientesChecked(
        ingredientesChecked.filter(
          item => item !== ingrediente
        )
      );

    } else {

      setIngredientesChecked([
        ...ingredientesChecked,
        ingrediente
      ]);

    }

  };

  return (

    <ScrollView style={styles.container}>

      <Image
        source={receta.imagen}
        style={styles.image}
      />

      <Text style={styles.title}>
        {receta.nombre}
      </Text>

      <Text
        style={styles.favorito}
        onPress={toggleFavorito}
      >
        {esFavorito
          ? "❤️ Quitar de favoritos"
          : "🤍 Agregar a favoritos"}
      </Text>

      <View style={styles.infoContainer}>

        <Text style={styles.info}>
          ⏱ {receta.tiempo}
        </Text>

        <Text style={styles.info}>
          🔥 {receta.dificultad}
        </Text>

        <Text style={styles.info}>
          🍽 {receta.porciones}
        </Text>

      </View>

      <Text style={styles.subtitle}>
        Ingredientes
      </Text>

      {receta.ingredientes.map((ingrediente, index) => {

        const checked =
          ingredientesChecked.includes(ingrediente);

        return (

          <TouchableOpacity
            key={index}
            onPress={() =>
              toggleIngrediente(ingrediente)
            }
          >

            <Text
              style={[
                styles.text,

                ingrediente.endsWith(":") && {
                  fontWeight: "bold",
                  fontSize: 18,
                },

              ]}
            >

              {ingrediente.endsWith(":")
                ? ingrediente
                : `${checked ? "☑" : "☐"} ${ingrediente}`
              }

            </Text>

          </TouchableOpacity>

        );

      })}

      <Text style={styles.subtitle}>
        Preparación
      </Text>

      {receta.preparacion.map((paso, index) => (
        <Text key={index} style={styles.text}>
          {index + 1}. {paso}
        </Text>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "lightblue",
    padding: 15,
  },

  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },

  favorito: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },

  infoContainer: {
    marginBottom: 20,
  },

  info: {
    fontSize: 16,
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },

  text: {
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 24,
  },

});