import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

import BackButton from "../../components/ui/back-button";

export default function AdminScreen({
  navigation
}) {

  return (

    <View style={styles.container}>

      <BackButton navigation={navigation} />


      <Text style={styles.title}>
        Admin Dashboard
      </Text>


      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate(
            "AnimalList"
          )
        }
      >

        <Text style={styles.cardText}>
          View All Animals
        </Text>

      </TouchableOpacity>


      <TouchableOpacity
        style={styles.card}
      >

        <Text style={styles.cardText}>
          Manage Users
        </Text>

      </TouchableOpacity>


      <TouchableOpacity
        style={styles.card}
      >

        <Text style={styles.cardText}>
          Analytics Dashboard
        </Text>

      </TouchableOpacity>

    </View>

  );

}


const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#081c15",

    padding: 20,

    justifyContent: "center"

  },

  title: {

    color: "#fff",

    fontSize: 34,

    fontWeight: "bold",

    marginBottom: 40,

    textAlign: "center"

  },

  card: {

    backgroundColor: "#1b4332",

    padding: 25,

    borderRadius: 20,

    marginBottom: 20

  },

  cardText: {

    color: "#fff",

    fontSize: 20,

    fontWeight: "bold"

  }

});