import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ImageBackground,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Leaderboard from '../components/Leaderboard';

const FONT_FAMILY_BOLD = 'Arial-BoldMT';

export default function Home() {
  const [leaderboard, setLeaderboard] = useState<{ name: string; time: number }[]>([]);
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    const localScores = await AsyncStorage.getItem('scores');
    if (localScores) {
      const scores = JSON.parse(localScores);
  
      const topFiveScores = scores
        .sort((a, b) => a.time - b.time) 
        .slice(0, 5);
      setLeaderboard(topFiveScores);
    }
    // if (isOnline) {
    // }
  };

  const startGame = (mode: 'easy' | 'hard') => {
    router.push({ pathname: '/game', params: { mode } });
  };

  return (
    <ImageBackground
      source={require('../assets/bg.png')} 
      style={styles.background}
      resizeMode="cover">
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Game Title */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>MEMORY</Text>
            <Text style={styles.title}>QUEST</Text>
          </View>

          {/* Game Mode Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => startGame('easy')}
              activeOpacity={0.7}>
              <Text style={styles.buttonText}>Easy</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => startGame('hard')}
              activeOpacity={0.7}>
              <Text style={styles.buttonText}>Hard</Text>
            </TouchableOpacity>
          </View>

          {/* Leaderboard Section */}
          <View style={styles.leaderboardContainer}>
            <Text style={styles.subtitle}>Leaderboard</Text>
            <Leaderboard data={leaderboard} />
          </View>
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
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around', 
    padding: 20,
  },
  titleContainer: {
    alignItems: 'center',
  },
  title: {
    fontFamily: FONT_FAMILY_BOLD,
    fontSize: 52,
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  buttonContainer: {
    width: '80%',
  },
  button: {
    backgroundColor: '#3E2723', 
    paddingVertical: 15,
    paddingHorizontal: 30,
    marginVertical: 10,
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
  leaderboardContainer: {
    width: '90%',
    padding: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 10,
    borderColor: 'rgba(255, 215, 0, 0.5)',
    borderWidth: 1,
    alignItems: 'center',
  },
  subtitle: {
    fontFamily: FONT_FAMILY_BOLD,
    fontSize: 24,
    color: '#FFF',
    fontWeight: '600',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});