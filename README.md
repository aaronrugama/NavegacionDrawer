# Navegación Drawer en React Native (Expo SDK 54)

## Autor

**Aaron López**  
Licenciatura en Desarrollo y Gestión de Software  
Universidad Tecnológica de Panamá (UTP)

📧 Correo: aaron.lopez2@utp.ac.pa

---

# Descripción del Proyecto

Este proyecto demuestra la implementación de la navegación tipo **Drawer** (menú lateral deslizable) utilizando React Native y React Navigation dentro de un proyecto creado con Expo SDK 54.

La navegación Drawer permite organizar múltiples pantallas dentro de una aplicación móvil mediante un menú lateral accesible desde un botón de menú (☰) o mediante gestos de deslizamiento.

---

# Herramientas Utilizadas

- Node.js
- npm
- Expo SDK 54
- React Native
- React Navigation
- Drawer Navigator
- Visual Studio Code
- Expo Go

---

# Conceptos Fundamentales

## ¿Qué es React Navigation?

React Navigation es una biblioteca que permite implementar sistemas de navegación en aplicaciones React Native.

Proporciona diferentes tipos de navegación como:

- Stack Navigation
- Tab Navigation
- Drawer Navigation

---

## ¿Qué es Drawer Navigation?

Drawer Navigation es un patrón de navegación que muestra un menú lateral oculto que puede abrirse deslizando el dedo desde el borde de la pantalla o presionando el botón de menú.

### Características

- Acceso rápido a múltiples pantallas.
- Menú lateral intuitivo.
- Animaciones integradas.
- Compatible con Android, iOS y Web.
- Facilita la organización de aplicaciones grandes.

---

## ¿Qué es NavigationContainer?

Es el componente principal de React Navigation.

Se encarga de:

- Administrar el estado de navegación.
- Gestionar las rutas.
- Controlar las transiciones entre pantallas.

---

## ¿Qué es Drawer.Navigator?

Es el componente encargado de definir el menú lateral de navegación.

Dentro de él se registran todas las pantallas disponibles.

---

## ¿Qué es Drawer.Screen?

Representa una pantalla individual dentro del Drawer.

Ejemplo:

```javascript
<Drawer.Screen
  name="Inicio"
  component={Inicio}
/>
```

---

# Creación del Proyecto

```bash
npx create-expo-app@latest NavegacionDrawer --template blank
```

Seleccionando:

```text
Expo SDK 54
```

---

# Instalación de Dependencias

## React Navigation

```bash
npm install @react-navigation/native
```

## Dependencias requeridas

```bash
npx expo install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated react-native-worklets
```

## Drawer Navigator

```bash
npm install @react-navigation/drawer
```

## Gesture Handler

```bash
npx expo install react-native-gesture-handler
```

---

# Estructura del Proyecto

```text
NavegacionDrawer
│
├── App.js
│
├── screens
│   ├── Inicio.js
│   ├── Perfil.js
│   └── Configuracion.js
│
├── package.json
├── package-lock.json
├── app.json
├── babel.config.js
└── node_modules
```

---

# Código Principal

## App.js

```javascript
import 'react-native-gesture-handler';

import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Inicio from './screens/Inicio';
import Perfil from './screens/Perfil';
import Configuracion from './screens/Configuracion';

const Drawer = createDrawerNavigator();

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
```

---

# Flujo de Navegación

```text
Usuario abre la aplicación
          │
          ▼
NavigationContainer inicia
          │
          ▼
Drawer.Navigator carga
          │
          ▼
Se muestra la pantalla Inicio
          │
          ▼
Usuario abre el menú lateral
          │
          ▼
Selecciona una opción
          │
          ▼
React Navigation cambia de pantalla
```

---

# Ejecución del Proyecto

## Iniciar Expo

```bash
npx expo start
```

o

```bash
npm start
```

---

## Ejecutar en Android

```bash
npm run android
```

---

## Ejecutar en iOS

```bash
npm run ios
```

---

## Ejecutar en Web

```bash
npm run web
```

---

# Clonar y Ejecutar el Proyecto

## 1. Clonar el repositorio

```bash
git clone https://github.com/aaronrugama/NavegacionDrawer.git
```

## 2. Ingresar al proyecto

```bash
cd NavegacionDrawer
```

## 3. Instalar dependencias

```bash
npm install
```

## 4. Ejecutar la aplicación

```bash
npx expo start
```

---

# Resultado Esperado

La aplicación debe mostrar:

- Un menú lateral Drawer.
- Tres pantallas navegables.
- Un encabezado superior automático.
- Un botón de menú (☰) generado por React Navigation.
- Navegación fluida entre pantallas.

---

# Conclusión

La implementación de Drawer Navigation permitió comprender el funcionamiento de uno de los patrones de navegación más utilizados en aplicaciones móviles modernas. Mediante React Navigation fue posible crear un menú lateral funcional con múltiples pantallas, aprovechando componentes reutilizables y una arquitectura organizada. Esta práctica refuerza los conceptos fundamentales de navegación en React Native y constituye una base sólida para el desarrollo de aplicaciones móviles más complejas.