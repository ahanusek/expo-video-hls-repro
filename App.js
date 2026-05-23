import { useVideoPlayer, VideoView } from "expo-video";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { Button, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const HLS_URL =
  "https://vz-8783a668-834.b-cdn.net/bcdn_token=Jyjg39cMVfOMChuklyM3kAR7tyDlqy005mqHUC5yQCI&expires=1779578302&token_path=%2F9874c261-9675-40d0-9183-fe7ad3d0e08e%2F/9874c261-9675-40d0-9183-fe7ad3d0e08e/playlist.m3u8";

export default function App() {
  const [events, setEvents] = useState([]);
  const source = useMemo(() => HLS_URL, []);
  const player = useVideoPlayer(source, (player) => {
    player.loop = false;
    player.play();
  });

  const addEvent = (message) => {
    const line = `${new Date().toISOString()} ${message}`;
    console.log(line);
    setEvents((current) => [line, ...current].slice(0, 20));
  };

  useEffect(() => {
    const subscription = player.addListener("statusChange", ({ status, oldStatus, error }) => {
      addEvent(`status=${status} oldStatus=${oldStatus ?? "null"} error=${error?.message ?? "null"}`);
    });

    return () => {
      subscription.remove();
    };
  }, [player]);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>expo-video Bunny HLS repro</Text>
        <Text style={styles.subtitle}>SDK 56 / expo-video / iOS HLS playback</Text>

        <VideoView
          style={styles.video}
          player={player}
          nativeControls
          contentFit="contain"
          allowsPictureInPicture
          onFirstFrameRender={() => addEvent("firstFrameRender")}
        />

        <View style={styles.buttons}>
          <Button title="Play" onPress={() => player.play()} />
          <Button title="Pause" onPress={() => player.pause()} />
          <Button
            title="Replay"
            onPress={() => {
              player.currentTime = 0;
              player.play();
            }}
          />
        </View>

        <Text selectable style={styles.url}>
          {source}
        </Text>

        <View style={styles.log}>
          {events.map((event) => (
            <Text selectable key={event} style={styles.logLine}>
              {event}
            </Text>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f7f9",
  },
  content: {
    padding: 16,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 15,
    color: "#4b5563",
  },
  video: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#111827",
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
  },
  url: {
    fontSize: 12,
    color: "#374151",
  },
  log: {
    gap: 8,
    padding: 12,
    backgroundColor: "#111827",
  },
  logLine: {
    fontSize: 12,
    color: "#e5e7eb",
  },
});
