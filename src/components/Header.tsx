import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

// Fejrész komponens
const Header: React.FC = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Köralapú Henger Térfogat Kalkulátor</Text>
      <Text style={styles.subtitle}>Gáspár Bence - Szoft N/2 2026.03.22</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#2196F3',
    padding: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
});

export default Header;

