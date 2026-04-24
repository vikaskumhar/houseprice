import { Text, TextInput, StyleSheet, ScrollView, Alert, TouchableOpacity } from "react-native";
import { useState } from "react";

import { getApiBaseUrl, predictPrice } from "../../services/api";

export default function HomeScreen() {
  const [form, setForm] = useState({
    MedInc: "",
    HouseAge: "",
    AveRooms: "",
    AveBedrms: "",
    Population: "",
    AveOccup: "",
    Latitude: "",
    Longitude: "",
  });

  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => {
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handlePredict = async () => {
    if (Object.values(form).some((value) => value === "")) {
      Alert.alert("Error", "Fill all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await predictPrice({
        MedInc: Number(form.MedInc),
        HouseAge: Number(form.HouseAge),
        AveRooms: Number(form.AveRooms),
        AveBedrms: Number(form.AveBedrms),
        Population: Number(form.Population),
        AveOccup: Number(form.AveOccup),
        Latitude: Number(form.Latitude),
        Longitude: Number(form.Longitude),
      });

      setPrediction(String(response.prediction));
    } catch (error) {
      console.log("Prediction request failed:", {
        message: error.message,
        baseURL: getApiBaseUrl(),
      });

      Alert.alert(
        "Backend not reachable",
        `App tried ${getApiBaseUrl()}. Make sure your phone and computer are on the same Wi-Fi and the FastAPI server is running with host 0.0.0.0.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>California House Price Predictor</Text>

      <TextInput
        style={styles.input}
        placeholder="Median Income"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={form.MedInc}
        onChangeText={(value) => handleChange("MedInc", value)}
      />

      <TextInput
        style={styles.input}
        placeholder="House Age"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={form.HouseAge}
        onChangeText={(value) => handleChange("HouseAge", value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Average Rooms"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={form.AveRooms}
        onChangeText={(value) => handleChange("AveRooms", value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Average Bedrooms"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={form.AveBedrms}
        onChangeText={(value) => handleChange("AveBedrms", value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Population"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={form.Population}
        onChangeText={(value) => handleChange("Population", value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Average Occupancy"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={form.AveOccup}
        onChangeText={(value) => handleChange("AveOccup", value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Latitude"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={form.Latitude}
        onChangeText={(value) => handleChange("Latitude", value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Longitude"
        placeholderTextColor="#666"
        keyboardType="numeric"
        value={form.Longitude}
        onChangeText={(value) => handleChange("Longitude", value)}
      />

      <TouchableOpacity style={styles.button} onPress={handlePredict} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Predicting..." : "Predict Price"}</Text>
      </TouchableOpacity>

      {prediction ? <Text style={styles.result}>Predicted Price: {prediction}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#222",
  },

  input: {
    borderWidth: 1,
    padding: 14,
    marginBottom: 15,
    backgroundColor: "#ffffff",
    color: "#000",
    borderRadius: 10,
    borderColor: "#ccc",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  result: {
    marginTop: 30,
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#16a34a",
  },
});
