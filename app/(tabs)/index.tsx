import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput } from 'react-native';

export default function HomeScreen() {
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);

  const greetings = () => {
    if (name.trim() === "") {
      Alert.alert("Error", "Please enter your name");
    } else {
      Alert.alert("Greetings", `Hello, ${name}!`);
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#FFD1DC', dark: '#FFD1DC' }}
      headerImage={
        <Image
          source={require('@/assets/images/ryomen-sukuna.avif')}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Greetings</ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <TextInput
          placeholder="Enter Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <Pressable style={styles.button} onPress={greetings}>
          <Text style={styles.buttonText}>Submit</Text>
        </Pressable>
      </ThemedView>

      <ThemedView style={styles.counterContainer}>
        <Text style={styles.counterText}>Counter: {count}</Text>

        <Pressable
          style={[styles.button, styles.counterButton]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>Increment</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.counterButton]}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonText}>Decrement</Text>
        </Pressable>
      </ThemedView>
    </ParallaxScrollView>
  );
}
const styles = StyleSheet.create({
  titleContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  stepContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  reactLogo: {
    height: 200,
    width: '100%',
    resizeMode: 'cover',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#FF69B4',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  counterContainer: {
    paddingHorizontal: 20,
    marginVertical: 20,
    alignItems: 'center',
  },
  counterText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  counterButton: {
    width: '50%',
  },
});