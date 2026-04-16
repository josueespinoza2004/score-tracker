import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FAB from './components/FAB';

export default function App() {

  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  const getColor = (team: 'A' | 'B') => {
    if (scoreA === scoreB) return '#48494a';
    return team === 'A'
      ? scoreA > scoreB ? 'green' : 'red'
      : scoreB > scoreA ? 'green' : 'red';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Marcador Deportivo</Text>
      <View style={styles.scoreboard}>
        <View style={styles.teamContainer}>
          <Text style={styles.teamName}>Equipo A</Text>
          <Text style={[styles.score, { color: getColor('A') }]}>{scoreA}</Text>
        </View>
        <Text style={styles.separator}>-</Text>
        <View style={styles.teamContainer}>
          <Text style={styles.teamName}>Equipo B</Text>
          <Text style={[styles.score, { color: getColor('B') }]}>{scoreB}</Text>
        </View>
      </View>

      <StatusBar style="auto" />
      <FAB
        label="+1 A"
        onPress={() => setScoreA(scoreA + 1)}
        position="left"
        bottomOffset={20}
      />
      <FAB
        label="-1 A"
        onPress={() => { if (scoreA > 0) setScoreA(scoreA - 1) }}
        position="left"
        bottomOffset={90}
      />
      <FAB
        label="Reset"
        onPress={() => { setScoreA(0); setScoreB(0); }}
        position="center"
        bottomOffset={20}
      />
      <FAB
        label="+1 B"
        onPress={() => setScoreB(scoreB + 1)}
        position="right"
        bottomOffset={20}
      />
      <FAB
        label="-1 B"
        onPress={() => { if (scoreB > 0) setScoreB(scoreB - 1) }}
        position="right"
        bottomOffset={90}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 30,
    color: '#333',
  },

  scoreboard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },

  teamContainer: {
    alignItems: 'center',
  },

  teamName: {
    fontSize: 22,
    fontWeight: '500',
    marginBottom: 8,
    color: '#555',
  },

  score: {
    fontSize: 120,
    fontWeight: '100',
  },

  separator: {
    fontSize: 60,
    fontWeight: '200',
    color: '#999',
    marginHorizontal: 10,
  },
});
