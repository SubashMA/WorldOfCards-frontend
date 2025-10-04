import { useEffect } from 'react';
import { Text } from 'react-native';

interface TimerProps {
  timeLeft: number;
  setTimeLeft: (time: number) => void;
  onTimeout: () => void;
  active: boolean;
}

export default function Timer({ timeLeft, setTimeLeft, onTimeout, active }: TimerProps) {
  useEffect(() => {
    if (!active) return;
    if (timeLeft <= 0) {
      onTimeout();
      return;
    }
    const interval = setInterval(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearInterval(interval);
  }, [timeLeft, active]);

  return <Text>Time Left: {timeLeft}s</Text>;
}