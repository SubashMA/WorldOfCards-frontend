import { Audio } from 'expo-av';
import { router, useLocalSearchParams } from 'expo-router';
import { shuffle } from 'lodash';
import { useEffect, useState } from 'react';
import { Alert, ImageBackground, Modal, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';
import Card from '../components/Card';

const FONT_FAMILY_BOLD = 'Arial-BoldMT'; 
const CARD_PAIRS = 8; 
const cardImages = [
  require('../assets/cards/card1.png'),
  require('../assets/cards/card2.png'),
  require('../assets/cards/card3.png'),
  require('../assets/cards/card4.png'),
  require('../assets/cards/card5.png'),
  require('../assets/cards/card6.png'),
  require('../assets/cards/card7.png'),
  require('../assets/cards/card8.png'),
];

export default function Game() {
  const { mode } = useLocalSearchParams<{ mode: 'easy' | 'hard' }>();
  const timeLimit = mode === 'easy' ? 40 : 20;

  const [cards, setCards] = useState<{ id: number; image: any; flipped: boolean; matched: boolean }[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [showStartPopup, setShowStartPopup] = useState(true);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  useEffect(() => {
    if (gameStarted) {
      resetGame();
    }
  }, [gameStarted]);

  // Start timer when game begins
  useEffect(() => {
    let timer;
    if (gameStarted && !gameOver && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft <= 0 && !gameOver) {
      handleTimeout();
    }
    return () => clearInterval(timer); // Cleanup on unmount or state change
  }, [gameStarted, gameOver, timeLeft]);

  const resetGame = () => {
    const shuffled = shuffle([...cardImages, ...cardImages]).map((image, index) => ({
      id: index,
      image,
      flipped: false,
      matched: false,
    }));
    setCards(shuffled);
    setSelected([]);
    setMatches(0);
    setTimeLeft(timeLimit);
    setGameOver(false);
    setWon(false);
  };

  // Handle card matching logic
  useEffect(() => {
    if (selected.length === 2 && gameStarted) {
      const [first, second] = selected;
      if (cards[first].image === cards[second].image) {
        setCards((prev) =>
          prev.map((card, i) =>
            i === first || i === second ? { ...card, matched: true } : card
          )
        );
        setMatches((prev) => prev + 1);
        playMatchSound();
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card, i) =>
              i === first || i === second ? { ...card, flipped: false } : card
            )
          );
        }, 1000);
      }
      setSelected([]);
    }
  }, [selected, gameStarted]);

  // Handle win condition
  useEffect(() => {
    if (matches === CARD_PAIRS && gameStarted) {
      setWon(true);
      setGameOver(true);
      router.push({ pathname: '/score', params: { time: (timeLimit - timeLeft).toString(), mode } });
    }
  }, [matches, gameStarted]);

  // Handle timeout
  useEffect(() => {
    if (timeLeft <= 0 && !gameOver) {
      handleTimeout();
    }
  }, [timeLeft, gameOver]);

  const handleFlip = (id: number) => {
    if (gameStarted && selected.length < 2 && !cards[id].flipped && !cards[id].matched) {
      setCards((prev) =>
        prev.map((card, i) => (i === id ? { ...card, flipped: true } : card))
      );
      setSelected((prev) => [...prev, id]);
    }
  };

  const handleTimeout = () => {
    if (gameStarted) {
      setGameOver(true);
      Alert.alert('Time Up!', 'You lost.');
      router.push('/home');
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setShowStartPopup(false);
  };

  const playMatchSound = async () => {
    const { sound } = await Audio.Sound.createAsync(require('../assets/add-408457.mp3'));
    setSound(sound);
    await sound.playAsync();
  };

  const goBack = () => {
    router.push('/home');
  };

  return (
    <ImageBackground
      source={require('../assets/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Header with Mode and Timer */}
          <View style={styles.header}>
            <Text style={styles.title}>{mode.toUpperCase()} MODE</Text>
            {gameStarted && <Text style={styles.statText}>Time: {timeLeft}s</Text>}
          </View>

          {/* Game Grid */}
          {gameStarted && (
            <View style={styles.gridContainer}>
              <View style={styles.grid}>
                {cards.map((card) => (
                  <Card
                    key={card.id}
                    {...card}
                    onFlip={() => handleFlip(card.id)}
                    backImage={require('../assets/cards/back.png')}
                  />
                ))}
              </View>
            </View>
          )}

          {/* Back Button */}
          {gameStarted && (
            <TouchableOpacity style={styles.button} onPress={goBack} activeOpacity={0.7}>
              <Text style={styles.buttonText}>Back to Home</Text>
            </TouchableOpacity>
          )}

          {/* Start Popup */}
          <Modal transparent={true} visible={showStartPopup} animationType="fade">
            <View style={styles.popupOverlay}>
              <View style={styles.popupContent}>
                <Text style={styles.popupText}>Get Ready for {mode.toUpperCase()} Mode!</Text>
                <TouchableOpacity
                  style={styles.startButton}
                  onPress={startGame}
                  activeOpacity={0.7}
                >
                  <Text style={styles.startButtonText}>Start</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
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
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  header: {
    alignItems: 'center',
    marginBottom: 10,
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
  },
  statText: {
    fontFamily: FONT_FAMILY_BOLD,
    fontSize: 18,
    color: '#FFD700',
    fontWeight: 'bold',
    marginTop: 5,
  },
  gridContainer: {
    flex: 0,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    maxWidth: 360,
  },
  card: {
    width: 80,
    height: 110,
    margin: 5,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#FFD700',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  button: {
    backgroundColor: '#3E2723',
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
  popupOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  popupContent: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 20,
    borderRadius: 10,
    borderColor: 'rgba(255, 215, 0, 0.5)',
    borderWidth: 1,
    alignItems: 'center',
  },
  popupText: {
    fontFamily: FONT_FAMILY_BOLD,
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  startButton: {
    backgroundColor: '#3E2723',
    paddingVertical: 15,
    paddingHorizontal: 30,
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
  startButtonText: {
    fontFamily: FONT_FAMILY_BOLD,
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});