import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { POKEDEX_COLORS, PANEL_SHADOW, PANEL_BORDER } from '../constants/theme';

export default function Counter(): React.ReactElement {
  const [count, setCount] = useState<number>(0);

  const increment = (): void => {
    setCount(count + 1);
  };

  const reset = (): void => {
    setCount(0);
  };

  return (
    <View style={styles.pokedexPanelLeft}>
      <View style={styles.counterScreen}>
        <Text style={styles.counterScreenTitle}>POKÉDEX COUNTER</Text>
        <Text style={styles.countDisplay}>
          {count.toString().padStart(3, '0')}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.incrementBtn}
        onPress={increment}
        activeOpacity={0.7}
      >
        <View style={styles.pokeballTop} />
        <View style={styles.pokeballBottom} />
        <View style={styles.pokeballCenter} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.resetBtn} onPress={reset}>
        <Text style={styles.resetBtnText}>RESET</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  pokedexPanelLeft: {
    backgroundColor: POKEDEX_COLORS.primary,
    borderRadius: PANEL_BORDER.borderRadius,
    padding: 30,
    borderWidth: PANEL_BORDER.borderWidth,
    borderColor: PANEL_BORDER.borderColor,
    alignItems: 'center',
    ...PANEL_SHADOW,
    minHeight: 500,
  },
  counterScreen: {
    width: '100%',
    backgroundColor: POKEDEX_COLORS.panelGreen,
    borderRadius: 15,
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderWidth: 4,
    borderColor: '#222',
    marginBottom: 30,
    alignItems: 'center',
    maxWidth: 400,
  },
  counterScreenTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 20,
    fontFamily: 'Courier New',
  },
  countDisplay: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#222',
    fontFamily: 'Courier New',
    backgroundColor: 'rgba(0,0,0,0.1)',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#222',
    minWidth: 150,
    textAlign: 'center',
  },
  incrementBtn: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  pokeballTop: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    backgroundColor: '#FF0000',
    top: 0,
  },
  pokeballBottom: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    backgroundColor: '#FFF',
    bottom: 0,
  },
  pokeballCenter: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#333',
    borderWidth: 3,
    borderColor: '#222',
    zIndex: 10,
  },
  resetBtn: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    backgroundColor: POKEDEX_COLORS.counterYellow,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#333',
    marginTop: 10,
  },
  resetBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    fontFamily: 'Courier New',
  },
});
