import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITOS_KEY = "@favoritos";


// GUARDAR ARRAY COMPLETO
export const guardarFavoritos = async (favoritos) => {

  try {

    const jsonValue = JSON.stringify(favoritos);

    await AsyncStorage.setItem(
      FAVORITOS_KEY,
      jsonValue
    );

  } catch (error) {

    console.log("Error guardando favoritos", error);

  }

};


// OBTENER FAVORITOS
export const obtenerFavoritos = async () => {

  try {

    const jsonValue = await AsyncStorage.getItem(
      FAVORITOS_KEY
    );

    return jsonValue != null
      ? JSON.parse(jsonValue)
      : [];

  } catch (error) {

    console.log("Error obteniendo favoritos", error);

    return [];

  }

};