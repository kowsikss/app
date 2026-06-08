import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
  Image
} from "react-native";

import * as Location from "expo-location";

import API from "../services/api";

import BackButton from "../../components/ui/back-button";

export default function AnimalFormScreen({
  route,
  navigation
}) {

  const { images } = route.params;


  // =========================
  // STATES
  // =========================

  const [cattleId, setCattleId] =
    useState("");

  const [breed, setBreed] =
    useState("");

  const [age, setAge] =
    useState("");

  const [gender, setGender] =
    useState("");

  const [ownerName, setOwnerName] =
    useState("");

  const [ownerPhone, setOwnerPhone] =
    useState("");

  const [state, setState] =
    useState("");

  const [city, setCity] =
    useState("");

  const [pincode, setPincode] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  // =========================
  // UPLOAD FUNCTION
  // =========================

  const uploadData = async () => {

    try {

      setLoading(true);


      // =========================
      // LOCATION
      // =========================

      const permission =
        await Location
          .requestForegroundPermissionsAsync();

      if (
        permission.status !== "granted"
      ) {

        Alert.alert(
          "Location Permission Denied"
        );

        return;

      }


      const location =
        await Location
          .getCurrentPositionAsync({});


      // =========================
      // FORMDATA
      // =========================

      const formData =
        new FormData();


      // =========================
      // TEXT DATA
      // =========================

      formData.append(
        "cattleId",
        cattleId
      );

      formData.append(
        "breed",
        breed
      );

      formData.append(
        "age",
        age
      );

      formData.append(
        "gender",
        gender
      );

      formData.append(
        "ownerName",
        ownerName
      );

      formData.append(
        "ownerPhone",
        ownerPhone
      );

      formData.append(
        "state",
        state
      );

      formData.append(
        "city",
        city
      );

      formData.append(
        "pincode",
        pincode
      );

      formData.append(
        "latitude",
        String(
          location.coords.latitude
        )
      );

      formData.append(
        "longitude",
        String(
          location.coords.longitude
        )
      );


      // =========================
      // IMAGE APPEND
      // =========================

      const appendImage = async (
        field,
        uri
      ) => {

        const response =
          await fetch(uri);

        const blob =
          await response.blob();

        formData.append(

          field,

          blob,

          `${field}.jpg`

        );

      };


      // =========================
      // MULTI IMAGE UPLOAD
      // =========================

      await appendImage(
        "muzzleImage",
        images.muzzle
      );

      await appendImage(
        "leftImage",
        images.left
      );

      await appendImage(
        "rightImage",
        images.right
      );

      await appendImage(
        "frontImage",
        images.front
      );

      await appendImage(
        "rearImage",
        images.rear
      );


      // =========================
      // API CALL
      // =========================

      const res = await API.post(

        "/animals/create",

        formData

      );


      console.log(res.data);


      setLoading(false);


      Alert.alert(

        "Success",

        "Animal Uploaded Successfully"

      );


      navigation.navigate(
        "Collector"
      );

    }

    catch (err) {

      console.log(
        err.response?.data || err
      );

      setLoading(false);

      Alert.alert(
        "Error",
        "Upload Failed"
      );

    }

  };


  // =========================
  // MAIN UI
  // =========================

  return (

    <ScrollView style={styles.container}>


      {/* HEADER */}

      <Text style={styles.heading}>
        Animal Registration
      </Text>



      {/* IMAGE PREVIEW */}

      <ScrollView
        horizontal
        style={styles.imageRow}
        showsHorizontalScrollIndicator={false}
      >

        {
          Object.values(images).map(

            (img, index) => (

              <Image
                key={index}
                source={{ uri: img }}
                style={styles.preview}
              />

            )

          )
        }

      </ScrollView>



      {/* FORM */}

      <View style={styles.formCard}>


        <TextInput
          placeholder="Cattle ID"
          placeholderTextColor="#777"
          value={cattleId}
          onChangeText={setCattleId}
          style={styles.input}
        />


        <TextInput
          placeholder="Breed"
          placeholderTextColor="#777"
          value={breed}
          onChangeText={setBreed}
          style={styles.input}
        />


        <TextInput
          placeholder="Age"
          placeholderTextColor="#777"
          value={age}
          onChangeText={setAge}
          style={styles.input}
        />


        <TextInput
          placeholder="Gender"
          placeholderTextColor="#777"
          value={gender}
          onChangeText={setGender}
          style={styles.input}
        />


        <TextInput
          placeholder="Owner Name"
          placeholderTextColor="#777"
          value={ownerName}
          onChangeText={setOwnerName}
          style={styles.input}
        />


        <TextInput
          placeholder="Owner Phone"
          placeholderTextColor="#777"
          value={ownerPhone}
          onChangeText={setOwnerPhone}
          style={styles.input}
        />


        <TextInput
          placeholder="State"
          placeholderTextColor="#777"
          value={state}
          onChangeText={setState}
          style={styles.input}
        />


        <TextInput
          placeholder="City"
          placeholderTextColor="#777"
          value={city}
          onChangeText={setCity}
          style={styles.input}
        />


        <TextInput
          placeholder="Pincode"
          placeholderTextColor="#777"
          value={pincode}
          onChangeText={setPincode}
          style={styles.input}
        />


        {/* BUTTON */}

        <TouchableOpacity
          style={styles.button}
          onPress={uploadData}
        >

          <Text style={styles.buttonText}>

            {
              loading
                ? "Uploading..."
                : "Upload Animal"
            }

          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>

  );

}


// =========================
// STYLES
// =========================

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#081c15",

    padding: 20

  },

  heading: {

    color: "#fff",

    fontSize: 32,

    fontWeight: "bold",

    marginBottom: 20

  },

  imageRow: {

    marginBottom: 20

  },

  preview: {

    width: 110,

    height: 110,

    borderRadius: 15,

    marginRight: 10,

    borderWidth: 3,

    borderColor: "#00ff99"

  },

  formCard: {

    backgroundColor: "#ffffff",

    borderRadius: 30,

    padding: 20,

    marginBottom: 40

  },

  input: {

    backgroundColor: "#f1f1f1",

    padding: 18,

    borderRadius: 15,

    marginBottom: 15,

    fontSize: 16

  },

  button: {

    backgroundColor: "#2d6a4f",

    padding: 20,

    borderRadius: 20,

    alignItems: "center",

    marginTop: 10

  },

  buttonText: {

    color: "#fff",

    fontSize: 18,

    fontWeight: "bold"

  }

});