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
  ScrollView,
  ActivityIndicator,
  RefreshControl
} from "react-native";

import BackButton from "../../components/ui/back-button";

import API from "../services/api";


// ======================
// BACKEND URL
// ======================

const BASE_URL =
  "http://10.167.236.109:5000";


export default function AnimalListScreen({ navigation }) {

  const [animals, setAnimals] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);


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
  // IMAGE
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



        {/* REMARK */}

        {
          item.verifierRemark ? (

            <View style={styles.remarkCard}>

              <Text style={styles.remarkTitle}>
                Verifier Remark
              </Text>

              <Text style={styles.remarkText}>
                {item.verifierRemark}
              </Text>

            </View>

          ) : null
        }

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
        My Uploads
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

    alignItems: "center"

  },

  heading: {

    fontSize: 34,

    fontWeight: "bold",

    marginBottom: 20,

    color: "#fff",

    textAlign: "center"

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

    marginBottom: 20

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

    marginTop: 5,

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

  remarkCard: {

    backgroundColor: "#ffe5e5",

    padding: 15,

    borderRadius: 15,

    marginTop: 15

  },

  remarkTitle: {

    fontWeight: "bold",

    color: "#d62828",

    marginBottom: 8

  },

  remarkText: {

    color: "#333",

    fontSize: 16

  }

});