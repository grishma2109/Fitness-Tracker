import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

export type Workout = {
  id: string;
  name: string;
  calories: number;
  time?: number;
};

type Props = { workouts?: Workout[] };

export default function HomeScreen({ workouts = [] }: Props) {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout Log:</Text>

      {workouts.length === 0 ? (
        <Text>No workouts yet!</Text>
      ) : (
        <FlatList
          data={workouts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Text>{`${item.name} - ${item.calories} cal${item.time ? ` - ${item.time}s` : ""}`}</Text>
          )}
        />
      )}

      <Button
        title="Go to Add Workout"
        onPress={() => navigation.navigate("AddWorkoutScreen")}
      />
      <Button
        title="Go to Progress"
        onPress={() => navigation.navigate("ProgressScreen")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 20 },
});
