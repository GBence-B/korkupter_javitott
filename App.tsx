import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import Header from './src/components/Header';
import Footer from './src/components/Footer';
import VolumeCalculator from './src/components/VolumeCalculator';

// Fő alkalmazás komponens - Törzs rész
const App: React.FC = () => {
  const [radius, setRadius] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [showResult, setShowResult] = useState<boolean>(false);

  const handleCalculate = () => {
    const r = parseFloat(radius);
    const h = parseFloat(height);

    // Ellenőrzés: pozitív számok
    if (isNaN(r) || isNaN(h) || r <= 0 || h <= 0) {
      Alert.alert('Hiba', 'Kérlek adj meg pozitív számokat sugárnak és magasságnak!');
      return;
    }

    setShowResult(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Fejrész */}
        <Header />

        {/* Törzs - Bemeneti mezők */}
        <View style={styles.body}>
          <Text style={styles.label}>Henger sugara (r) [m]:</Text>
          <TextInput
            style={styles.input}
            value={radius}
            onChangeText={setRadius}
            keyboardType="numeric"
            placeholder="pl. 5.0"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Henger magassága (h) [m]:</Text>
          <TextInput
            style={styles.input}
            value={height}
            onChangeText={setHeight}
            keyboardType="numeric"
            placeholder="pl. 10.0"
            placeholderTextColor="#999"
          />

          <TouchableOpacity style={styles.button} onPress={handleCalculate}>
            <Text style={styles.buttonText}>Térfogat számítás</Text>
          </TouchableOpacity>

          {/* Eredmény megjelenítése */}
          {showResult && (
            <VolumeCalculator radius={parseFloat(radius)} height={parseFloat(height)} />
          )}
        </View>

        {/* Lábrész */}
        <Footer />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
  },
  body: {
    flex: 1,
    padding: 30,
    paddingTop: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
    marginTop: 20,
  },
  input: {
    borderWidth: 2,
    borderColor: '#2196F3',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    backgroundColor: 'white',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default App;

