import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Workout } from "./HomeScreen";

type Props = { workouts: Workout[] };

export default function ProgressScreen({ workouts }: Props) {
  const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);
  const totalTime = workouts.reduce((sum, w) => sum + (w.time || 0), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Progress</Text>
      <Text>Total Workouts: {workouts.length}</Text>
      <Text>Total Calories Burned: {totalCalories}</Text>
      <Text>Total Time Spent: {totalTime}s</Text>

      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>{`${item.name} - ${item.calories} cal - ${item.time || 0}s`}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 20 },
});
