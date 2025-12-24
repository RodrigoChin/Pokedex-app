import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Modal,
  TouchableOpacity,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Pokemon } from '../types/pokemon';
import PokemonDetail from './PokemonDetail';
import PokemonCard from './PokemonCard';
// Definir constante de Orvito con datos completos
const ORVITO_DATA: Pokemon = {
  id: 0,
  name: 'orvito',
  sprites: {
    front_default: require('../assets/img/orvito.png'),
    other: {
      'official-artwork': {
        front_default: require('../assets/img/orvito.png'),
      },
    },
  },
  types: [
    { type: { name: 'grass' } },
    { type: { name: 'legendary' } },
  ],
  height: 20,
  weight: 60,
  base_experience: 999,
  stats: [
    { stat: { name: 'hp' }, base_stat: 150 },
    { stat: { name: 'attack' }, base_stat: 150 },
    { stat: { name: 'defense' }, base_stat: 150 },
    { stat: { name: 'special-attack' }, base_stat: 150 },
    { stat: { name: 'special-defense' }, base_stat: 150 },
    { stat: { name: 'speed' }, base_stat: 150 },
  ],
  abilities: [
    { ability: { name: 'overgrow' }, is_hidden: false },
    { ability: { name: 'chlorophyll' }, is_hidden: true },
  ],
  moves: [
    { move: { name: 'unknown-move-01' } },
    { move: { name: 'unknown-move-02' } },
    { move: { name: 'unknown-move-03' } },
    { move: { name: 'unknown-move-04' } },
    { move: { name: 'unknown-move-05' } },
    { move: { name: 'unknown-move-06' } },
  ],
  forms: [
    { name: 'orvito' },
    { name: 'orvito-supreme' },
  ],
};

export default function PokemonList() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentGen, setCurrentGen] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Generaciones de Pokémon con sus rangos
  const generations: { [key: number]: { start: number; count: number } } = {
    1: { start: 1, count: 151 },    // Gen 1: Kanto
    2: { start: 152, count: 100 },  // Gen 2: Johto
    3: { start: 252, count: 135 },  // Gen 3: Hoenn
    4: { start: 387, count: 107 },  // Gen 4: Sinnoh
    5: { start: 494, count: 156 },  // Gen 5: Unova
    6: { start: 650, count: 72 },   // Gen 6: Kalos
    7: { start: 722, count: 81 },   // Gen 7: Alola
    8: { start: 803, count: 89 },   // Gen 8: Galar
    9: { start: 892, count: 105 },  // Gen 9: Paldea
  };

  useEffect(() => {
    fetchPokemonsByGeneration(1);
  }, []);

  const fetchPokemonsByGeneration = async (gen: number, isLoadMore: boolean = false) => {
    try {
      if (isLoadMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const genData = generations[gen];
      if (!genData) {
        setHasMore(false);
        if (isLoadMore) {
          setLoadingMore(false);
        }
        return;
      }

      // Cargar la generación especificada con offset
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${genData.count}&offset=${genData.start - 1}`
      );
      const data = await response.json();

      // Fetch detalles de cada Pokémon
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          try {
            const res = await fetch(pokemon.url);
            const pokemonData = await res.json();
            
            return {
              ...pokemonData,
              height: pokemonData.height || 0,
              weight: pokemonData.weight || 0,
              base_experience: pokemonData.base_experience || 0,
              types: pokemonData.types || [],
              stats: pokemonData.stats || [],
              abilities: pokemonData.abilities || [],
              moves: pokemonData.moves || [],
              forms: pokemonData.forms || [],
            };
          } catch (error) {
            console.error(`Error fetching pokemon ${pokemon.name}:`, error);
            return null;
          }
        })
      );

      const validPokemons = detailedPokemons.filter((p) => p !== null);

      if (isLoadMore) {
        setPokemons((prevPokemons) => [...prevPokemons, ...validPokemons]);
        setCurrentGen(gen);
        setLoadingMore(false);
      } else {
        const orvitoData = ORVITO_DATA;
        setPokemons([orvitoData, ...validPokemons]);
        setCurrentGen(gen);
        setLoading(false);
      }

      // Verificar si hay más generaciones
      if (gen >= 9) {
        setHasMore(false);
      }
    } catch (err) {
      console.error('Error loading generation:', err);
      if (isLoadMore) {
        setLoadingMore(false);
      } else {
        setLoading(false);
      }
    }
  };



  const renderPokemon = ({ item }: { item: Pokemon }) => (
    <PokemonCard
      pokemon={item}
      onPress={() => {
        setSelectedPokemon(item);
        setModalVisible(true);
      }}
    />
  );

  // Renderizado para web (ScrollView + View)
  if (Platform.OS === 'web') {
    return (
      <>
        <View style={styles.pokedexPanelRight}>
          <View style={styles.viewScreen}>
            <Text style={styles.viewScreenTitle}>POKÉDEX SCANNER</Text>
          </View>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FFDE00" />
              <Text style={styles.loadingText}>Cargando pokémons</Text>
            </View>
          ) : (
            <ScrollView
              style={styles.pokemonListWeb}
              contentContainerStyle={styles.pokemonListContainerWeb}
              showsVerticalScrollIndicator={true}
            >
              <View style={styles.pokemonGridWeb}>
                {pokemons.map((pokemon) => (
                  <View
                    key={pokemon.id}
                    style={styles.pokemonItemWeb}
                  >
                    <PokemonCard
                      pokemon={pokemon}
                      onPress={() => {
                        setSelectedPokemon(pokemon);
                        setModalVisible(true);
                      }}
                    />
                  </View>
                ))}
              </View>

              {/* Footer para web */}
              <View style={styles.footerContainer}>
                {loadingMore ? (
                  <View style={styles.footerLoadingContainer}>
                    <ActivityIndicator size="small" color="#FFDE00" />
                    <Text style={styles.footerLoadingText}>
                      Cargando Generación {currentGen + 1}...
                    </Text>
                  </View>
                ) : !hasMore ? (
                  <View style={styles.footerContainer}>
                    <Text style={styles.allLoadedText}>
                      ¡Todas las generaciones cargadas!
                    </Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.loadMoreButton}
                    onPress={() => fetchPokemonsByGeneration(currentGen + 1, true)}
                  >
                    <Ionicons name="cloud-download" size={20} color="#FFF" />
                    <Text style={styles.loadMoreButtonText}>
                      Siguiente Generación ({currentGen + 1})
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </ScrollView>
          )}
        </View>

        {/* Modal de detalle */}
        <Modal
          visible={modalVisible}
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          {selectedPokemon && (
            <PokemonDetail
              pokemon={selectedPokemon}
              onClose={() => {
                setModalVisible(false);
                setSelectedPokemon(null);
              }}
            />
          )}
        </Modal>
      </>
    );
  }

  // Renderizado para móvil (FlatList)

  return (
    <>
      <View style={styles.pokedexPanelRight}>
        <View style={styles.viewScreen}>
          <Text style={styles.viewScreenTitle}>POKÉDEX SCANNER</Text>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FFDE00" />
            <Text style={styles.loadingText}>Cargando pokémons</Text>
          </View>
        ) : (
          <FlatList
            data={pokemons}
            renderItem={renderPokemon}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.pokemonRow}
            contentContainerStyle={styles.pokemonListContainer}
            scrollEnabled={false}
            nestedScrollEnabled={true}
            ListFooterComponent={
              <View style={styles.footerContainer}>
                {loadingMore ? (
                  <View style={styles.footerLoadingContainer}>
                    <ActivityIndicator size="small" color="#FFDE00" />
                    <Text style={styles.footerLoadingText}>
                      Cargando Generación {currentGen + 1}...
                    </Text>
                  </View>
                ) : !hasMore ? (
                  <View style={styles.footerContainer}>
                    <Text style={styles.allLoadedText}>
                      ¡Todas las generaciones cargadas!
                    </Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.loadMoreButton}
                    onPress={() => fetchPokemonsByGeneration(currentGen + 1, true)}
                  >
                    <Ionicons name="cloud-download" size={20} color="#FFF" />
                    <Text style={styles.loadMoreButtonText}>
                      Siguiente Generación ({currentGen + 1})
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            }
          />
        )}
      </View>

      {/* Modal de detalle */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        {selectedPokemon && (
          <PokemonDetail
            pokemon={selectedPokemon}
            onClose={() => {
              setModalVisible(false);
              setSelectedPokemon(null);
            }}
          />
        )}
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  pokedexPanelRight: {
    backgroundColor: '#CC0000',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderWidth: 4,
    borderColor: '#333',
    minHeight: 500,
    shadowColor: '#000',
    shadowOffset: { width: -8, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  viewScreen: {
    backgroundColor: '#87CEEB',
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#222',
  },
  viewScreenTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
    fontFamily: 'Courier New',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 300,
  },
  loadingText: {
    color: '#FFF',
    fontSize: 12,
    marginTop: 10,
    fontFamily: 'Courier New',
  },
  pokemonListContainer: {
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  pokemonListWeb: {
    flex: 1,
    maxHeight: 600,
  },
  pokemonListContainerWeb: {
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  pokemonGridWeb: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  pokemonItemWeb: {
    width: '45%',
    minWidth: 150,
  },
  pokemonRow: {
    justifyContent: 'center',
    marginBottom: 15,
    gap: 10,
  },
  footerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerLoadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    flexDirection: 'row',
    gap: 10,
  },
  footerLoadingText: {
    color: '#FFF',
    fontSize: 11,
    fontFamily: 'Courier New',
  },
  loadMoreButton: {
    backgroundColor: '#DC143C',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  loadMoreButtonText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
    fontFamily: 'Courier New',
  },
  allLoadedText: {
    color: '#FFDE00',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Courier New',
  },
});
