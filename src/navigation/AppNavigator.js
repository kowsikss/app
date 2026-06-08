import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


import RoleLoginScreen from "../screens/RoleLoginScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import CaptureScreen from "../screens/CaptureScreen";
import AnimalFormScreen from "../screens/AnimalFormScreen";
import AnimalListScreen from "../screens/AnimalListScreen";
import AdminScreen from "../screens/AdminScreen";

import CollectorScreen from "../screens/CollectorScreen";

import VerifierScreen from "../screens/VerifierScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Capture" component={CaptureScreen} />
        <Stack.Screen
  name="RoleLogin"
  component={RoleLoginScreen}
/>
        <Stack.Screen
  name="Admin"
  component={AdminScreen}
/>

<Stack.Screen
  name="Collector"
  component={CollectorScreen}
/>

<Stack.Screen
  name="Verifier"
  component={VerifierScreen}
/>
        <Stack.Screen
  name="AnimalForm"
  component={AnimalFormScreen}
/>
<Stack.Screen
  name="AnimalList"
  component={AnimalListScreen}
/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}