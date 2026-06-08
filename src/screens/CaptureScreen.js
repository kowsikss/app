import React, {
  useEffect,
  useRef,
  useState
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image
} from "react-native";

import BackButton from "../../components/ui/back-button";

import {
  CameraView,
  useCameraPermissions
} from "expo-camera";

import * as ImagePicker from
"expo-image-picker";


export default function CaptureScreen({
  navigation
}) {

  // =========================
  // STATES
  // =========================

  const [permission,
    requestPermission]
    = useCameraPermissions();

  const cameraRef =
    useRef(null);


  // STEP CONTROL

  const [step, setStep] =
    useState(0);


  // IMAGES

  const [images, setImages] =
    useState({

      muzzle: null,

      left: null,

      right: null,

      front: null,

      rear: null

    });


  // =========================
  // PERMISSION
  // =========================

  useEffect(() => {

    requestPermission();

  }, []);


  // =========================
  // STEP DATA
  // =========================

  const captureSteps = [

    {
      key: "muzzle",
      title: "Capture Muzzle Image",
      success: "Muzzle Added Successfully"
    },

    {
      key: "left",
      title: "Capture Left Side",
      success: "Left Side Added Successfully"
    },

    {
      key: "right",
      title: "Capture Right Side",
      success: "Right Side Added Successfully"
    },

    {
      key: "front",
      title: "Capture Front View",
      success: "Front View Added Successfully"
    },

    {
      key: "rear",
      title: "Capture Rear View",
      success: "Rear View Added Successfully"
    }

  ];


  // =========================
  // TAKE PHOTO
  // =========================

  const takePhoto = async () => {

    try {

      const result =
        await cameraRef.current
          .takePictureAsync();


      const currentStep =
        captureSteps[step];


      // SAVE IMAGE

      const updatedImages = {

        ...images,

        [currentStep.key]:
          result.uri

      };


      setImages(updatedImages);


      Alert.alert(
        "Success",
        currentStep.success
      );


      // NEXT STEP

      if (
        step <
        captureSteps.length - 1
      ) {

        setStep(step + 1);

      }

      else {

        Alert.alert(
          "Completed",
          "All Images Captured"
        );


        navigation.navigate(

          "AnimalForm",

          {
            images:
              updatedImages
          }

        );

      }

    }

    catch (err) {

      console.log(err);

      Alert.alert(
        "Error",
        "Capture Failed"
      );

    }

  };


  // =========================
  // GALLERY PICKER
  // =========================

  const pickImage = async () => {

    try {

      const result =
        await ImagePicker
          .launchImageLibraryAsync({

            mediaTypes:
              ImagePicker.MediaTypeOptions.Images,

            quality: 1

          });


      if (!result.canceled) {

        const uri =
          result.assets[0].uri;


        const currentStep =
          captureSteps[step];


        const updatedImages = {

          ...images,

          [currentStep.key]:
            uri

        };


        setImages(updatedImages);


        Alert.alert(
          "Success",
          currentStep.success
        );


        // NEXT STEP

        if (
          step <
          captureSteps.length - 1
        ) {

          setStep(step + 1);

        }

        else {

          Alert.alert(
            "Completed",
            "All Images Uploaded"
          );


          navigation.navigate(

            "AnimalForm",

            {
              images:
                updatedImages
            }

          );

        }

      }

    }

    catch (err) {

      console.log(err);

      Alert.alert(
        "Error",
        "Gallery Upload Failed"
      );

    }

  };


  // =========================
  // NO PERMISSION
  // =========================

  if (!permission?.granted) {

    return (

      <View style={styles.center}>

        <Text>
          Camera Permission Required
        </Text>

      </View>

    );

  }


  // CURRENT STEP

  const current =
    captureSteps[step];


  // =========================
  // MAIN UI
  // =========================

  return (

    <View style={styles.container}>

      <BackButton navigation={navigation} />


      <CameraView
        ref={cameraRef}
        style={styles.camera}
      >


        {/* OVERLAY */}

        <View style={styles.overlay}>


          {/* STEP */}

          <Text style={styles.stepText}>

            Step {step + 1} / 5

          </Text>


          {/* FRAME */}

          <View style={styles.frame} />


          {/* TITLE */}

          <Text style={styles.title}>
            {current.title}
          </Text>


          <Text style={styles.subtitle}>
            Ensure full visibility and alignment
          </Text>



          {/* BUTTONS */}

          <View style={styles.buttonContainer}>


            {/* CAPTURE */}

            <TouchableOpacity
              style={styles.captureButton}
              onPress={takePhoto}
            >

              <Text style={styles.buttonText}>
                Capture
              </Text>

            </TouchableOpacity>



            {/* GALLERY */}

            <TouchableOpacity
              style={styles.galleryButton}
              onPress={pickImage}
            >

              <Text style={styles.buttonText}>
                Upload from Gallery
              </Text>

            </TouchableOpacity>

          </View>



          {/* PREVIEW */}

          <View style={styles.previewRow}>


            {
              Object.values(images).map(

                (img, index) => (

                  img && (

                    <Image
                      key={index}
                      source={{
                        uri: img
                      }}
                      style={styles.preview}
                    />

                  )

                )

              )
            }

          </View>

        </View>

      </CameraView>

    </View>

  );

}


// =========================
// STYLES
// =========================

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#000"

  },

  camera: {

    flex: 1

  },

  overlay: {

    flex: 1,

    backgroundColor:
      "rgba(0,0,0,0.3)",

    justifyContent: "center",

    alignItems: "center",

    padding: 20

  },

  stepText: {

    color: "#00ff99",

    fontSize: 22,

    fontWeight: "bold",

    marginBottom: 20

  },

  frame: {

    width: 220,

    height: 220,

    borderWidth: 4,

    borderColor: "#00ff99",

    borderRadius: 25,

    marginBottom: 30

  },

  title: {

    color: "#fff",

    fontSize: 32,

    fontWeight: "bold",

    textAlign: "center",

    marginBottom: 10

  },

  subtitle: {

    color: "#ffcc00",

    fontSize: 18,

    textAlign: "center",

    marginBottom: 40

  },

  buttonContainer: {

    width: "85%"

  },

  captureButton: {

    backgroundColor: "#2d6a4f",

    padding: 20,

    borderRadius: 20,

    alignItems: "center",

    marginBottom: 20

  },

  galleryButton: {

    backgroundColor: "#1d3557",

    padding: 20,

    borderRadius: 20,

    alignItems: "center"

  },

  buttonText: {

    color: "#fff",

    fontSize: 18,

    fontWeight: "bold"

  },

  previewRow: {

    flexDirection: "row",

    marginTop: 30

  },

  preview: {

    width: 55,

    height: 55,

    borderRadius: 10,

    marginHorizontal: 5,

    borderWidth: 2,

    borderColor: "#00ff99"

  },

  center: {

    flex: 1,

    justifyContent: "center",

    alignItems: "center"

  }

});