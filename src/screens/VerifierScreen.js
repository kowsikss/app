import React, {
  useEffect,
  useState
} from "react";

import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Alert,
  TextInput
} from "react-native";

import BackButton from "../../components/ui/back-button";

import API from "../services/api";


// ======================
// BASE URL
// ======================

const BASE_URL =
  "http://10.167.236.109:5000";


export default function VerifierScreen({ navigation }) {

  // ======================
  // STATES
  // ======================

  const [animals, setAnimals] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [remarks, setRemarks] =
    useState({});


  // ======================
  // FETCH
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

    finally {

      setLoading(false);

      setRefreshing(false);

    }

  };


  useEffect(() => {

    fetchAnimals();

  }, []);


  // ======================
  // REFRESH
  // ======================

  const onRefresh = () => {

    setRefreshing(true);

    fetchAnimals();

  };


  // ======================
  // IMAGE URL
  // ======================

  const getImageUrl = (path) => {

    if (!path) return null;

    const fixedPath =
      path.replace(/\\/g, "/");

    return `${BASE_URL}/${fixedPath}`;

  };


  // ======================
  // UPDATE STATUS
  // ======================

  const updateStatus = async (

    id,

    status,

    remark = ""

  ) => {

    try {

      await API.put(

        `/animals/status/${id}`,

        {

          status,

          remark

        }

      );

      fetchAnimals();

    }

    catch (err) {

      console.log(err);

      Alert.alert(
        "Status Update Failed"
      );

    }

  };


  // ======================
  // IMAGE BLOCK
  // ======================

  const renderImage = (
    label,
    imagePath
  ) => {

    if (!imagePath) return null;

    return (

      <View style={styles.imageBox}>

        <Image

          source={{
            uri:
              getImageUrl(
                imagePath
              )
          }}

          style={styles.image}

        />

        <Text style={styles.imageLabel}>
          {label}
        </Text>

      </View>

    );

  };


  // ======================
  // CARD
  // ======================

  const renderItem = ({ item }) => {

    return (

      <View style={styles.card}>


        {/* TITLE */}

        <Text style={styles.title}>
          🐄 {item.cattleId}
        </Text>



        {/* IMAGES */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.imageRow}
        >

          {
            renderImage(
              "Muzzle",
              item.muzzleImage
            )
          }

          {
            renderImage(
              "Left",
              item.bodyImages?.left
            )
          }

          {
            renderImage(
              "Right",
              item.bodyImages?.right
            )
          }

          {
            renderImage(
              "Front",
              item.bodyImages?.front
            )
          }

          {
            renderImage(
              "Rear",
              item.bodyImages?.rear
            )
          }

        </ScrollView>



        {/* DETAILS */}

        <Text style={styles.text}>
          Breed: {item.breed}
        </Text>

        <Text style={styles.text}>
          Age: {item.age}
        </Text>

        <Text style={styles.text}>
          Gender: {item.gender}
        </Text>

        <Text style={styles.text}>
          Owner: {item.ownerName}
        </Text>

        <Text style={styles.text}>
          Phone: {item.ownerPhone}
        </Text>

        <Text style={styles.text}>
          State: {item.state}
        </Text>

        <Text style={styles.text}>
          City: {item.city}
        </Text>

        <Text style={styles.text}>
          Pincode: {item.pincode}
        </Text>



        {/* STATUS */}

        <View
          style={[

            styles.statusBox,

            item.status ===
            "verified"

              ? styles.verified

              : item.status ===
                "denied"

              ? styles.denied

              : styles.pending

          ]}
        >

          <Text style={styles.statusText}>
            Status:
            {" "}
            {item.status}
          </Text>

        </View>



        {/* REMARK INPUT */}

        <TextInput

          placeholder="Enter denial reason"

          value={
            remarks[item._id] || ""
          }

          onChangeText={(text) =>

            setRemarks({

              ...remarks,

              [item._id]: text

            })

          }

          style={styles.input}

        />



        {/* BUTTONS */}

        <View style={styles.buttonRow}>


          {/* VERIFY */}

          <TouchableOpacity

            style={styles.verifyBtn}

            onPress={() =>

              updateStatus(

                item._id,

                "verified",

                ""

              )

            }
          >

            <Text style={styles.btnText}>
              VERIFY
            </Text>

          </TouchableOpacity>



          {/* DENY */}

          <TouchableOpacity

            style={styles.denyBtn}

            onPress={() => {

              if (
                !remarks[item._id]
              ) {

                Alert.alert(
                  "Please enter denial reason"
                );

                return;

              }

              updateStatus(

                item._id,

                "denied",

                remarks[item._id]

              );

            }}
          >

            <Text style={styles.btnText}>
              DENY
            </Text>

          </TouchableOpacity>

        </View>

      </View>

    );

  };


  // ======================
  // LOADING
  // ======================

  if (loading) {

    return (

      <View style={styles.loader}>

        <ActivityIndicator
          size="large"
          color="#00ff99"
        />

      </View>

    );

  }


  // ======================
  // MAIN
  // ======================

  return (

    <View style={styles.container}>

      <BackButton navigation={navigation} />

      <Text style={styles.heading}>
        Verifier Dashboard
      </Text>


      <FlatList

        data={animals}

        keyExtractor={(item) =>
          item._id
        }

        renderItem={renderItem}

        refreshControl={

          <RefreshControl

            refreshing={refreshing}

            onRefresh={onRefresh}

          />

        }

      />

    </View>

  );

}


// ======================
// STYLES
// ======================

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#081c15",

    padding: 15

  },

  loader: {

    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: "#081c15"

  },

  heading: {

    color: "#fff",

    fontSize: 34,

    fontWeight: "bold",

    textAlign: "center",

    marginBottom: 20

  },

  card: {

    backgroundColor: "#fff",

    borderRadius: 25,

    padding: 20,

    marginBottom: 25

  },

  title: {

    fontSize: 28,

    fontWeight: "bold",

    marginBottom: 15

  },

  imageRow: {

    marginBottom: 15

  },

  imageBox: {

    alignItems: "center",

    marginRight: 10

  },

  image: {

    width: 120,

    height: 120,

    borderRadius: 18,

    borderWidth: 3,

    borderColor: "#00aa66"

  },

  imageLabel: {

    marginTop: 6,

    fontWeight: "bold"

  },

  text: {

    fontSize: 17,

    marginBottom: 8

  },

  statusBox: {

    padding: 14,

    borderRadius: 18,

    marginTop: 15,

    alignItems: "center"

  },

  statusText: {

    color: "#fff",

    fontSize: 18,

    fontWeight: "bold"

  },

  verified: {

    backgroundColor: "#2d6a4f"

  },

  pending: {

    backgroundColor: "#f4a261"

  },

  denied: {

    backgroundColor: "#d62828"

  },

  input: {

    backgroundColor: "#f1f1f1",

    padding: 15,

    borderRadius: 15,

    marginTop: 20

  },

  buttonRow: {

    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: 20

  },

  verifyBtn: {

    backgroundColor: "#2d6a4f",

    flex: 1,

    padding: 15,

    borderRadius: 18,

    marginRight: 10,

    alignItems: "center"

  },

  denyBtn: {

    backgroundColor: "#d62828",

    flex: 1,

    padding: 15,

    borderRadius: 18,

    alignItems: "center"

  },

  btnText: {

    color: "#fff",

    fontSize: 16,

    fontWeight: "bold"

  }

});