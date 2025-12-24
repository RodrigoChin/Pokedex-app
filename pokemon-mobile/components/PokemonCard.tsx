import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { Pokemon } from '../types/pokemon';
import TypeBadge from './TypeBadge';

interface PokemonCardProps {
  pokemon: Pokemon;
  onPress: () => void;
}

export default function PokemonCard({
  pokemon,
  onPress,
}: PokemonCardProps): React.ReactElement {
  const imageSource: ImageSourcePropType =
    typeof pokemon.sprites.front_default === 'string'
      ? { uri: pokemon.sprites.front_default }
      : pokemon.sprites.front_default;

  const height = pokemon.height ? (pokemon.height / 10).toFixed(1) : '0.0';
  const weight = pokemon.weight ? (pokemon.weight / 10).toFixed(1) : '0.0';

  return (
    <TouchableOpacity
      style={styles.pokemonCard}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View
        style={styles.gradientBackground}
      >
        {/* Header con ID y fondo decorativo */}
        <View style={styles.cardHeader}>
          <View style={styles.headerDecoration} />
          <Text style={styles.pokemonId}>
            #{pokemon.id.toString().padStart(3, '0')}
          </Text>
        </View>

        {/* Contenido principal */}
        <View style={styles.cardContent}>
          {/* Contenedor de imagen con efecto de profundidad */}
          <View style={styles.imageWrapper}>
            <View style={styles.imageShadow} />
            <View style={styles.pokemonImageContainer}>
              <View style={styles.imageBg} />
              <Image source={imageSource} style={styles.pokemonImage} />
            </View>
          </View>

          {/* Nombre del Pokémon */}
          <Text style={styles.pokemonName}>{pokemon.name}</Text>

          {/* Estadísticas */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>H</Text>
              <Text style={styles.statValue}>{height}m</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>W</Text>
              <Text style={styles.statValue}>{weight}kg</Text>
            </View>
          </View>

          {/* Tipos de Pokémon */}
          <View style={styles.pokemonTypes}>
            {pokemon.types && pokemon.types.length > 0 ? (
              pokemon.types.map((type, idx) => (
                <TypeBadge key={idx} type={type.type.name} size="small" />
              ))
            ) : (
              <TypeBadge type="unknown" size="small" />
            )}
          </View>
        </View>

        {/* Footer decorativo */}
        <View style={styles.cardFooter} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pokemonCard: {
    height: 320,
    minHeight: 320,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#FFF',
    elevation: 12,
    flex: 1,
    minWidth: 0,
    maxWidth: 280,
    margin: 8,
  },
  gradientBackground: {
    flex: 1,
    backgroundColor: '#F8F9FF',
    justifyContent: 'space-between',
  },
  cardHeader: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 2,
    alignItems: 'center',
    position: 'relative',
  },
  headerDecoration: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(123, 104, 238, 0.3)',
  },
  cardContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  imageWrapper: {
    position: 'relative',
    marginBottom: 8,
  },
  imageShadow: {
    position: 'absolute',
    bottom: -4,
    left: '10%',
    right: '10%',
    height: 16,
    backgroundColor: 'rgba(123, 104, 238, 0.08)',
    borderRadius: 50,
    zIndex: 0,
  },
  pokemonImageContainer: {
    width: 110,
    height: 110,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 1,
  },
  imageBg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F4FF',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(123, 104, 238, 0.1)',
  },
  pokemonImage: {
    width: 95,
    height: 95,
    resizeMode: 'contain',
    zIndex: 1,
  },
  pokemonId: {
    fontSize: 11,
    color: '#DC143C',
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  divider: {
    width: '70%',
    height: 1,
    backgroundColor: 'rgba(220, 20, 60, 0.15)',
    marginVertical: 8,
  },
  pokemonName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A2E',
    textTransform: 'capitalize',
    letterSpacing: 0.3,
    marginBottom: 6,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '95%',
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: 'rgba(220, 20, 60, 0.08)',
    borderRadius: 12,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(220, 20, 60, 0.1)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
  },
  statLabel: {
    fontSize: 7,
    color: '#DC143C',
    fontWeight: '700',
    marginBottom: 1,
    letterSpacing: 0.3,
  },
  statValue: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  statDivider: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(123, 104, 238, 0.2)',
  },
  pokemonTypes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 3,
    width: '100%',
  },
  cardFooter: {
    height: 3,
    backgroundColor: 'rgba(123, 104, 238, 0.15)',
  },
});
