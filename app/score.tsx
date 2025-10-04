import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import * as Network from 'expo-network';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ImageBackground,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
// Reuse the same font as Home, Game, and Timer screens
const FONT_FAMILY_BOLD = 'Arial-BoldMT'; // Replace with your custom font if available

export default function Score() {
  const { time, mode } = useLocalSearchParams<{ time: string; mode: 'easy' | 'hard' }>();
  const [name, setName] = useState('');
  const [remark, setRemark] = useState(''); // New state for remark

  const saveScore = async () => {
    const score = { name, time: parseInt(time), mode, remark }; // Include mode and remark
    let scores = JSON.parse(await AsyncStorage.getItem('score') || '[]');
    scores.push(score);
    await AsyncStorage.setItem('scores', JSON.stringify(scores));

    const networkState = await Network.getNetworkStateAsync();
    if (networkState.isConnected) {
      try {
        await axios.post('http://127.0.0.1:8000/api/scores', score); // Laravel API endpoint
      } catch (error) {
        console.error('Backend save failed:', error);
        // Optionally notify user or log for offline retry
      }
    }

    router.replace('/home');
  };

  return (
    <ImageBackground
      source={require('../assets/bg.png')} // Same background as Home and Game
      style={styles.background}
      resizeMode="cover">
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.title}>Congrats!</Text>
          <Text style={styles.text}>Time: {time}s</Text>
          <Text style={styles.text}>Mode: {mode === 'easy' ? 'Easy' : 'Hard'}</Text>
          <TextInput
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
          <TouchableOpacity style={styles.button} onPress={saveScore} activeOpacity={0.7}>
            <Text style={styles.buttonText}>Save Score</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Same dark overlay as Home and Game
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center', // Center content vertically
    paddingTop: 80,
  },
  title: {
    fontFamily: FONT_FAMILY_BOLD,
    fontSize: 36,
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginBottom: 20,
  },
  text: {
    fontFamily: FONT_FAMILY_BOLD,
    fontSize: 20,
    color: '#FFD700', // Gold text
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    marginVertical: 5,
  },
  input: {
    borderWidth: 2,
    borderColor: '#FFD700', // Gold border
    borderRadius: 8,
    padding: 10,
    marginVertical: 15,
    width: '80%',
    color: '#FFFFFF',
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Semi-transparent black
    fontFamily: FONT_FAMILY_BOLD,
    fontSize: 18,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#3E2723', // Same as Home and Game buttons
    paddingVertical: 15,
    paddingHorizontal: 30,
    marginVertical: 20,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#FFD700',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  buttonText: {
    fontFamily: FONT_FAMILY_BOLD,
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});