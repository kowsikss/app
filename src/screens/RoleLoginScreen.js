import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet
} from "react-native";

import AsyncStorage from
"@react-native-async-storage/async-storage";

import BackButton from "../../components/ui/back-button";

import API from "../services/api";


export default function RoleLoginScreen({
  route,
  navigation
}) {

  const { role } = route.params;

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");


  const login = async () => {

    try {

      const res = await API.post(

        "/auth/login",

        {
          email,
          password
        }

      );

      const user = res.data.user;


      // ROLE CHECK

      if (user.role !== role) {

        Alert.alert(
          "Access Denied",
          `This account is not ${role}`
        );

        return;
      }


      await AsyncStorage.setItem(

        "user",

        JSON.stringify(user)

      );


      Alert.alert(
        "Success",
        `${role} Login Successful`
      );


      if (role === "admin") {

        navigation.replace(
          "Admin"
        );

      }

      else if (
        role === "collector"
      ) {

        navigation.replace(
          "Collector"
        );

      }

      else {

        navigation.replace(
          "Verifier"
        );

      }

    } catch (err) {

      console.log(err);

      Alert.alert(
        "Error",
        "Invalid Credentials"
      );

    }

  };


  return (

    <View style={styles.container}>

      <BackButton navigation={navigation} />

      <Text style={styles.heading}>

        {
          role.toUpperCase()
        } Login

      </Text>


      <TextInput
        placeholder="Email"
        placeholderTextColor="#777"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />


      <TextInput
        placeholder="Password"
        placeholderTextColor="#777"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />


      <TouchableOpacity
        style={styles.button}
        onPress={login}
      >

        <Text style={styles.buttonText}>
          LOGIN
        </Text>

      </TouchableOpacity>

    </View>

  );

}


const styles = StyleSheet.create({

  container: {

    flex: 1,

    justifyContent: "center",

    backgroundColor: "#081c15",

    padding: 25

  },

  heading: {

    color: "#fff",

    fontSize: 34,

    fontWeight: "bold",

    marginBottom: 40,

    textAlign: "center"

  },

  input: {

    backgroundColor: "#fff",

    padding: 18,

    borderRadius: 15,

    marginBottom: 20,

    fontSize: 16

  },

  button: {

    backgroundColor: "#2d6a4f",

    padding: 20,

    borderRadius: 18,

    alignItems: "center"

  },

  buttonText: {

    color: "#fff",

    fontSize: 18,

    fontWeight: "bold"

  }

});