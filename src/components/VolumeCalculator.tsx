import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

// Külön komponens a térfogat számításához
interface VolumeCalculatorProps {
  radius: number;
  height: number;
}

const VolumeCalculator: React.FC<VolumeCalculatorProps> = ({ radius, height }: VolumeCalculatorProps) => {
  // Térfogat képlet: V = π * r² * h
  const pi = Math.PI;
  const volume = pi * Math.pow(radius, 2) * height;

  return (
    <View style={styles.calculatorContainer}>
      <Text style={styles.resultTitle}>Számított térfogat:</Text>
      <Text style={styles.resultText}>{volume.toFixed(2)} m³</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  calculatorContainer: {
    backgroundColor: '#4CAF50',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 20,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default VolumeCalculator;
