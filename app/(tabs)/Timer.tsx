import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

type TimerProps = {
  initialSeconds?: number;
  onTimeUpdate?: (time: number) => void; // callback to send time to parent
};

export default function Timer({ initialSeconds = 60, onTimeUpdate }: TimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (onTimeUpdate) {
      onTimeUpdate(seconds); // call parent callback
    }
  }, [seconds, onTimeUpdate]); // include onTimeUpdate to avoid eslint warning

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (running && seconds > 0) {
      interval = setInterval(() => setSeconds(prev => prev - 1), 1000);
    } else if (seconds === 0) {
      setRunning(false);
    }
    return () => clearInterval(interval);
  }, [running, seconds]);

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{seconds}s</Text>
      <Button title={running ? "Pause" : "Start"} onPress={() => setRunning(!running)} />
      <Button title="Reset" onPress={() => setSeconds(initialSeconds)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", justifyContent: "space-around", marginTop: 20 },
  timer: { fontSize: 32, marginRight: 20 },
});
