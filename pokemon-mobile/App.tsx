import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Dimensions,
  LogBox,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Counter from './components/Counter';
import PokemonList from './components/PokemonList';

// Desactivar todos los logs de warning/debug en pantalla
LogBox.ignoreAllLogs();

export default function App(): React.ReactElement {
  const windowWidth = Dimensions.get('window').width;
  const isTwoColumns = windowWidth > 1024;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#0d1520" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.appHeader}>
          <Text style={styles.title}>POKÉDEX</Text>
          <View style={styles.headerDecoration}>
            <View style={[styles.decorationBall, styles.ballRed]} />
            <View style={[styles.decorationBall, styles.ballYellow]} />
            <View style={[styles.decorationBall, styles.ballGreen]} />
            <View style={[styles.decorationBall, styles.ballBlue]} />
          </View>
        </View>

        {/* POKEDEX CONTAINER */}
        <View style={[
          styles.pokedexContainer,
          isTwoColumns && styles.pokedexContainerHorizontal
        ]}>
          <View style={styles.pokedexPanelLeft}>
            <Counter />
          </View>
          <View style={styles.pokedexPanelRight}>
            <PokemonList />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1520',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 12,
    paddingVertical: 20,
    paddingBottom: 40,
  },
  appHeader: {
    textAlign: 'center',
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 44,
    fontWeight: '900',
    color: '#FFDE00',
    textShadowColor: '#2A75BB',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 0,
    fontFamily: 'Courier New',
    letterSpacing: 2,
    marginBottom: 10,
  },
  headerDecoration: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginTop: 10,
  },
  decorationBall: {
    width: 20,
    height: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 5,
  },
  ballRed: {
    backgroundColor: '#FF0000',
  },
  ballYellow: {
    backgroundColor: '#FFFF00',
  },
  ballGreen: {
    backgroundColor: '#00AA00',
  },
  ballBlue: {
    backgroundColor: '#0066FF',
  },
  pokedexContainer: {
    flexDirection: 'column',
    gap: 20,
  },
  pokedexContainerHorizontal: {
    flexDirection: 'row',
  },
  pokedexPanelLeft: {
    flex: 1,
  },
  pokedexPanelRight: {
    flex: 1,
  },
});
