import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import DulcesScreen from "../screens/DulcesScreen";
import SaladasScreen from "../screens/SaladasScreen";
import DetailScreen from "../screens/DetailScreen";
import FavoritosScreen from "../screens/FavoritosScreen";

const Stack = createNativeStackNavigator();

export default function Navigator() {

  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="Dulces"
          component={DulcesScreen}
        />

        <Stack.Screen
          name="Saladas"
          component={SaladasScreen}
        />

        <Stack.Screen
          name="Favoritos"
          component={FavoritosScreen}
        />

        <Stack.Screen
          name="Detalle"
          component={DetailScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>

  );

}