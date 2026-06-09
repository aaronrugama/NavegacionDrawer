import 'react-native-gesture-handler';

import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Inicio from './screens/Inicio';
import Perfil from './screens/Perfil';
import Configuracion from './screens/Configuracion';

//Crea el objeto que administrará el menú lateral.
const Drawer = createDrawerNavigator();

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

//<NavigationContainer> Es el contenedor principal de toda la navegación.
// <Drawer.Navigator> Contiene todas las pantallas del menú lateral.
//initialRouteName="Inicio" Indica qué pantalla aparece primero al abrir la aplicación.
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Inicio"
      >
        <Drawer.Screen
          name="Inicio"
          component={Inicio}
        />
        <Drawer.Screen
          name="Perfil"
          component={Perfil}
        />
        <Drawer.Screen
          name="Configuracion"
          component={Configuracion}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}