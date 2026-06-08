import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from "react-native";

import BackButton from "../../components/ui/back-button";

export default function HomeScreen({
  navigation
}) {

  return (

    <ScrollView style={styles.container}>

      <BackButton navigation={navigation} />

      {/* HEADER */}

      <Text style={styles.heading}>
        Smart Cattle AI
      </Text>


      <Text style={styles.subheading}>
        AI Powered Animal Data Collection Platform
      </Text>



      {/* CAPTURE CARD */}

      <TouchableOpacity
        style={styles.mainCard}
        onPress={() =>
          navigation.navigate("Capture")
        }
      >

        <Text style={styles.cardIcon}>
          📸
        </Text>


        <Text style={styles.cardTitle}>
          Capture Animal
        </Text>


        <Text style={styles.cardText}>
          Capture muzzle biometric images
        </Text>

      </TouchableOpacity>



      {/* VIEW CARD */}

      <TouchableOpacity
        style={styles.mainCard}
        onPress={() =>
          navigation.navigate("AnimalList")
        }
      >

        <Text style={styles.cardIcon}>
          🐄
        </Text>


        <Text style={styles.cardTitle}>
          View Animals
        </Text>


        <Text style={styles.cardText}>
          Browse uploaded animal records
        </Text>

      </TouchableOpacity>



      {/* STATS */}

      <View style={styles.statsContainer}>


        <View style={styles.statCard}>

          <Text style={styles.statNumber}>
            120+
          </Text>

          <Text style={styles.statLabel}>
            Uploads
          </Text>

        </View>



        <View style={styles.statCard}>

          <Text style={styles.statNumber}>
            AI
          </Text>

          <Text style={styles.statLabel}>
            Detection
          </Text>

        </View>

      </View>

    </ScrollView>

  );

}


const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#081c15",

    padding: 20

  },

  heading: {

    color: "#fff",

    fontSize: 34,

    fontWeight: "bold",

    marginTop: 40

  },

  subheading: {

    color: "#b7e4c7",

    marginTop: 10,

    marginBottom: 40,

    fontSize: 16

  },

  mainCard: {

    backgroundColor: "#1b4332",

    padding: 25,

    borderRadius: 25,

    marginBottom: 25,

    elevation: 5

  },

  cardIcon: {

    fontSize: 45,

    marginBottom: 15

  },

  cardTitle: {

    color: "#fff",

    fontSize: 24,

    fontWeight: "bold"

  },

  cardText: {

    color: "#d8f3dc",

    marginTop: 10,

    fontSize: 15

  },

  statsContainer: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 20

  },

  statCard: {

    backgroundColor: "#2d6a4f",

    width: "48%",

    padding: 25,

    borderRadius: 20,

    alignItems: "center"

  },

  statNumber: {

    color: "#fff",

    fontSize: 28,

    fontWeight: "bold"

  },

  statLabel: {

    color: "#d8f3dc",

    marginTop: 10

  }

});