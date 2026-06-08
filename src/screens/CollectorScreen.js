import React, {
  useEffect,
  useState
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from "react-native";

import API from "../services/api";

import BackButton from "../../components/ui/back-button";


export default function CollectorScreen({
  navigation
}) {

  // ======================
  // STATES
  // ======================

  const [animals, setAnimals] =
    useState([]);


  // ======================
  // FETCH DATA
  // ======================

  const fetchAnimals = async () => {

    try {

      const res =
        await API.get(
          "/animals/all"
        );

      setAnimals(res.data);

    }

    catch (err) {

      console.log(err);

    }

  };


  useEffect(() => {

    fetchAnimals();

  }, []);


  // ======================
  // STATUS COUNTS
  // ======================

  const totalUploads =
    animals.length;

  const verifiedCount =
    animals.filter(

      (a) =>
        a.status ===
        "verified"

    ).length;

  const pendingCount =
    animals.filter(

      (a) =>
        a.status ===
          "uploaded" ||

        a.status ===
          "pending"

    ).length;

  const deniedCount =
    animals.filter(

      (a) =>
        a.status ===
        "denied"

    ).length;


  // ======================
  // MAIN UI
  // ======================

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <BackButton navigation={navigation} />

      {/* HEADER */}

      <Text style={styles.title}>
        Collector Dashboard
      </Text>

      <Text style={styles.subtitle}>
        AI Powered Animal
        Registration &
        Biometric Collection
      </Text>



      {/* ANALYTICS */}

      <View style={styles.statsContainer}>


        <View style={styles.statCard}>

          <Text style={styles.statNumber}>
            {totalUploads}
          </Text>

          <Text style={styles.statLabel}>
            Uploads
          </Text>

        </View>


        <View style={styles.statCard}>

          <Text style={styles.statNumber}>
            {verifiedCount}
          </Text>

          <Text style={styles.statLabel}>
            Verified
          </Text>

        </View>


        <View style={styles.statCard}>

          <Text style={styles.statNumber}>
            {pendingCount}
          </Text>

          <Text style={styles.statLabel}>
            Pending
          </Text>

        </View>


        <View style={styles.statCard}>

          <Text style={styles.statNumber}>
            {deniedCount}
          </Text>

          <Text style={styles.statLabel}>
            Denied
          </Text>

        </View>

      </View>



      {/* MAIN ACTIONS */}

      <TouchableOpacity

        style={styles.mainCard}

        onPress={() =>
          navigation.navigate(
            "Capture"
          )
        }
      >

        <Text style={styles.mainTitle}>
          📸 Capture Animal
        </Text>

        <Text style={styles.mainDesc}>
          Capture muzzle and body
          biometric images using
          AI-guided validation.
        </Text>

      </TouchableOpacity>



      <TouchableOpacity

        style={styles.mainCard}

        onPress={() =>
          navigation.navigate(
            "AnimalList"
          )
        }
      >

        <Text style={styles.mainTitle}>
          🐄 My Uploads
        </Text>

        <Text style={styles.mainDesc}>
          View uploaded animals,
          images, verification
          status and dataset info.
        </Text>

      </TouchableOpacity>



      {/* FEATURES */}

      <View style={styles.featureBox}>


        <Text style={styles.featureHeading}>
          Platform Features
        </Text>


        <Text style={styles.featureText}>
          ✅ AI Guided Frame Validation
        </Text>

        <Text style={styles.featureText}>
          ✅ Muzzle Biometric Capture
        </Text>

        <Text style={styles.featureText}>
          ✅ Multi-Angle Animal Images
        </Text>

        <Text style={styles.featureText}>
          ✅ GPS Location Tracking
        </Text>

        <Text style={styles.featureText}>
          ✅ Real-time Verification
        </Text>

        <Text style={styles.featureText}>
          ✅ Offline Ready Dataset
        </Text>

      </View>

    </ScrollView>

  );

}


// ======================
// STYLES
// ======================

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#081c15",

    padding: 20

  },

  title: {

    color: "#fff",

    fontSize: 36,

    fontWeight: "bold",

    marginTop: 20

  },

  subtitle: {

    color: "#cce3de",

    fontSize: 16,

    marginTop: 10,

    marginBottom: 30,

    lineHeight: 24

  },

  statsContainer: {

    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",

    marginBottom: 25

  },

  statCard: {

    backgroundColor: "#1b4332",

    width: "48%",

    padding: 20,

    borderRadius: 22,

    marginBottom: 15,

    alignItems: "center"

  },

  statNumber: {

    color: "#00ff99",

    fontSize: 32,

    fontWeight: "bold"

  },

  statLabel: {

    color: "#fff",

    marginTop: 8,

    fontSize: 16

  },

  mainCard: {

    backgroundColor: "#2d6a4f",

    padding: 25,

    borderRadius: 28,

    marginBottom: 20

  },

  mainTitle: {

    color: "#fff",

    fontSize: 26,

    fontWeight: "bold",

    marginBottom: 10

  },

  mainDesc: {

    color: "#d8f3dc",

    fontSize: 16,

    lineHeight: 24

  },

  featureBox: {

    backgroundColor: "#ffffff",

    borderRadius: 28,

    padding: 25,

    marginTop: 10,

    marginBottom: 40

  },

  featureHeading: {

    fontSize: 24,

    fontWeight: "bold",

    marginBottom: 20,

    color: "#1b4332"

  },

  featureText: {

    fontSize: 17,

    marginBottom: 14,

    color: "#333"

  }

});