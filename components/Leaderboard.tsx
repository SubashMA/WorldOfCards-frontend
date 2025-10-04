import { FlatList, Text } from 'react-native';

interface LeaderboardProps {
  data: { name: string; time: number }[];
}

export default function Leaderboard({ data }: LeaderboardProps) {
  const sorted = [...data].sort((a, b) => a.time - b.time);

  return (
    <FlatList
      data={sorted}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => <Text>{item.name}: {item.time}s</Text>}
    />
  );
}