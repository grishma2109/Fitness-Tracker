import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { v4 as uuidv4 } from "uuid";
import { Workout } from "./HomeScreen";
import Timer from "./Timer";

type Props = {
  workouts: Workout[];
  setWorkouts: React.Dispatch<React.SetStateAction<Workout[]>>;
};

export default function AddWorkoutScreen({ workouts, setWorkouts }: Props) {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [time, setTime] = useState(0);

  const handleAddWorkout = () => {
    if (!name || !calories) return Alert.alert("Please enter workout and calories");

    const newWorkout: Workout = {
      id: uuidv4(),
      name,
      calories: Number(calories),
      time,
    };

    setWorkouts([...workouts, newWorkout]);
    Alert.alert("Workout Added", `${name} - ${calories} cal - ${time}s`);
    setName("");
    setCalories("");
    setTime(0);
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
        keyboardType="numeric"
        style={styles.input}
      />

      <Timer onTimeUpdate={setTime} />

      <Button title="Add Workout" onPress={handleAddWorkout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
});
