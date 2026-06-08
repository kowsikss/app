import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar
} from "react-native";


export default function LoginScreen({
  navigation
}) {

  return (

    <ScrollView style={styles.container}>


      <StatusBar
        barStyle="light-content"
      />


      {/* HERO */}

      <View style={styles.heroSection}>


        <Image
          source={{
            uri:
              "https://cdn-icons-png.flaticon.com/512/1998/1998610.png"
          }}
          style={styles.logo}
        />


        <Text style={styles.title}>
          Smart Cattle AI
        </Text>


        <Text style={styles.subtitle}>
          AI Powered Livestock Dataset Collection Platform
        </Text>

      </View>



      {/* ABOUT */}

      <View style={styles.infoCard}>


        <Text style={styles.sectionTitle}>
          About Platform
        </Text>


        <Text style={styles.infoText}>

          Smart Cattle AI is an enterprise-grade
          livestock biometric collection platform
          for cattle identification, AI training,
          and dataset analytics.

        </Text>

      </View>



      {/* FEATURES */}

      <View style={styles.infoCard}>


        <Text style={styles.sectionTitle}>
          Features
        </Text>


        <Text style={styles.feature}>
          📸 AI Guided Muzzle Capture
        </Text>

        <Text style={styles.feature}>
          🐄 Multiple Body Image Collection
        </Text>

        <Text style={styles.feature}>
          🌍 GPS Tracking
        </Text>

        <Text style={styles.feature}>
          📶 Offline Dataset Collection
        </Text>

        <Text style={styles.feature}>
          🤖 AI Dataset Validation
        </Text>

        <Text style={styles.feature}>
          🔒 Secure Role-Based Access
        </Text>

      </View>



      {/* LOGIN SECTION */}

      <Text style={styles.loginTitle}>
        Select Login Role
      </Text>



      {/* ADMIN */}

      <TouchableOpacity
        style={styles.roleCard}
        onPress={() =>
          navigation.navigate(
            "RoleLogin",
            {
              role: "admin"
            }
          )
        }
      >

        <Text style={styles.roleIcon}>
          👑
        </Text>

        <View>

          <Text style={styles.roleTitle}>
            Admin Login
          </Text>

          <Text style={styles.roleDesc}>
            Manage users and analytics
          </Text>

        </View>

      </TouchableOpacity>



      {/* COLLECTOR */}

      <TouchableOpacity
        style={styles.roleCard}
        onPress={() =>
          navigation.navigate(
            "RoleLogin",
            {
              role: "collector"
            }
          )
        }
      >

        <Text style={styles.roleIcon}>
          📸
        </Text>

        <View>

          <Text style={styles.roleTitle}>
            Collector Login
          </Text>

          <Text style={styles.roleDesc}>
            Capture animal datasets
          </Text>

        </View>

      </TouchableOpacity>



      {/* VERIFIER */}

      <TouchableOpacity
        style={styles.roleCard}
        onPress={() =>
          navigation.navigate(
            "RoleLogin",
            {
              role: "verifier"
            }
          )
        }
      >

        <Text style={styles.roleIcon}>
          ✅
        </Text>

        <View>

          <Text style={styles.roleTitle}>
            Verifier Login
          </Text>

          <Text style={styles.roleDesc}>
            Verify dataset quality
          </Text>

        </View>

      </TouchableOpacity>



      <Text style={styles.footer}>
        Smart Cattle AI © 2026
      </Text>

    </ScrollView>

  );

}


const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#081c15",

    padding: 20

  },

  heroSection: {

    alignItems: "center",

    marginTop: 40,

    marginBottom: 40

  },

  logo: {

    width: 120,

    height: 120,

    marginBottom: 20

  },

  title: {

    color: "#fff",

    fontSize: 36,

    fontWeight: "bold"

  },

  subtitle: {

    color: "#d8f3dc",

    marginTop: 10,

    textAlign: "center",

    fontSize: 16

  },

  infoCard: {

    backgroundColor: "#1b4332",

    padding: 25,

    borderRadius: 25,

    marginBottom: 25

  },

  sectionTitle: {

    color: "#fff",

    fontSize: 24,

    fontWeight: "bold",

    marginBottom: 15

  },

  infoText: {

    color: "#d8f3dc",

    lineHeight: 24,

    fontSize: 16

  },

  feature: {

    color: "#d8f3dc",

    marginBottom: 12,

    fontSize: 16

  },

  loginTitle: {

    color: "#fff",

    fontSize: 28,

    fontWeight: "bold",

    marginBottom: 20

  },

  roleCard: {

    backgroundColor: "#fff",

    padding: 22,

    borderRadius: 20,

    marginBottom: 20,

    flexDirection: "row",

    alignItems: "center"

  },

  roleIcon: {

    fontSize: 40,

    marginRight: 20

  },

  roleTitle: {

    fontSize: 22,

    fontWeight: "bold",

    color: "#081c15"

  },

  roleDesc: {

    color: "#555",

    marginTop: 5

  },

  footer: {

    color: "#95d5b2",

    textAlign: "center",

    marginVertical: 30

  }

});