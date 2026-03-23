import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

// Lábrész komponens
const Footer: React.FC = () => {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>Készítette: Gáspár Bence</Text>
      <Text style={styles.footerText}>Szoft N/2 | 2026.03.22</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#FF9800',
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default Footer;

