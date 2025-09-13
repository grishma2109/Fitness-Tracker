import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function AddWorkoutScreen() {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");

  const handleAddWorkout = () => {
    if (!name || !calories) return Alert.alert("Please enter workout and calories");
    Alert.alert("Workout Added", `${name} - ${calories} cal`);
    setName("");
    setCalories("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Workout</Text>
      <TextInput
        placeholder="Workout Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Calories Burned"
        value={calories}
        onChangeText={setCalories}
        style={styles.input}
        keyboardType="numeric"
      />
      <Button title="Add Workout" onPress={handleAddWorkout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10, borderRadius: 5 },
});
