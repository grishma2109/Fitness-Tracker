import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useState } from "react";
import AddWorkoutScreen from "./app/(tabs)/AddWorkoutScreen";
import HomeScreen, { Workout } from "./app/(tabs)/HomeScreen";
import ProgressScreen from "./app/(tabs)/ProgressScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home">
          {props => <HomeScreen {...props} workouts={workouts} />}
        </Stack.Screen>

        <Stack.Screen name="AddWorkoutScreen">
          {props => <AddWorkoutScreen {...props} workouts={workouts} setWorkouts={setWorkouts} />}
        </Stack.Screen>

        <Stack.Screen name="ProgressScreen">
          {props => <ProgressScreen {...props} workouts={workouts} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
