import { Image, StyleSheet, TouchableOpacity } from 'react-native';

interface CardProps {
  id: number;
  image: any;
  flipped: boolean;
  matched: boolean;
  onFlip: () => void;
  backImage: any;
}

export default function Card({ flipped, matched, onFlip, image, backImage }: CardProps) {
  if (matched) return null; 

  return (
    <TouchableOpacity onPress={onFlip} style={styles.card}>
      <Image source={flipped ? image : backImage} style={styles.image} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 65,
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
  image: {
    width: '100%',
    height: '100%',
  },
});