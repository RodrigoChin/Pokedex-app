import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ImageSourcePropType,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Pokemon } from '../types/pokemon';
import TypeBadge from './TypeBadge';
import StatBar from './StatBar';
import { getStatColor } from '../utils/colorHelpers';

const { height } = Dimensions.get('window');

interface PokemonDetailProps {
  pokemon: Pokemon;
  onClose: () => void;
}

export default function PokemonDetail({ pokemon, onClose }: PokemonDetailProps) {
  const getOfficialArtwork = (): string | number | null => {
    if (pokemon.sprites?.other?.['official-artwork']?.front_default) {
      return pokemon.sprites.other['official-artwork'].front_default;
    }
    if (pokemon.sprites?.front_default) {
      return pokemon.sprites.front_default;
    }
    return null;
  };

  const getImageSource = (): ImageSourcePropType | null => {
    const artwork = getOfficialArtwork();
    if (!artwork) return null;
    
    // Si es un número (require), usarlo directamente
    if (typeof artwork === 'number') {
      return artwork as ImageSourcePropType;
    }
    // Si es un string (URL), usarlo como uri
    return { uri: artwork };
  };

  const imageSource = getImageSource();

  return (
    <View style={styles.container}>
      {/* Header moderno con gradiente */}
      <View
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtnHeader}>
            <Ionicons name="chevron-back" size={26} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>{pokemon.name.toUpperCase()}</Text>
            <Text style={styles.pokemonIdHeader}>
              #{pokemon.id.toString().padStart(3, '0')}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero Image Card */}
        <View style={styles.heroCard}>
          <View
            style={styles.artworkGradient}
          >
            <View style={styles.artworkContainer}>
              {imageSource && (
                <Image source={imageSource} style={styles.artwork} />
              )}
              {!imageSource && (
                <Text style={styles.noImageText}>No image available</Text>
              )}
            </View>
            {/* Decorative background elements */}
            <View style={styles.decorativeBlob1} />
            <View style={styles.decorativeBlob2} />
          </View>
          {/* Tipos sobre la imagen */}
          <View style={styles.typesOverlay}>
            {pokemon.types?.map((type, idx) => (
              <TypeBadge key={idx} type={type.type.name} size="small" />
            ))}
          </View>
        </View>

        {/* Quick Stats Card */}
        <View style={styles.quickStatsCard}>
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatLabel}>ALTURA</Text>
            <Text style={styles.quickStatValue}>{(pokemon.height / 10).toFixed(2)}m</Text>
          </View>
          <View style={styles.quickStatDivider} />
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatLabel}>PESO</Text>
            <Text style={styles.quickStatValue}>{(pokemon.weight / 10).toFixed(2)}kg</Text>
          </View>
          <View style={styles.quickStatDivider} />
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatLabel}>EXP</Text>
            <Text style={styles.quickStatValue}>{pokemon.base_experience}</Text>
          </View>
        </View>

        {/* Statistics Section */}
        {pokemon.stats && pokemon.stats.length > 0 && (
          <View style={styles.sectionCard}>
            <View style={styles.sectionTitleContainer}>
              <View style={styles.sectionIconContainer}>
                <Ionicons name="flash" size={22} color="#FFF" />
              </View>
              <Text style={styles.sectionTitle}>ESTADÍSTICAS</Text>
            </View>
            <View style={styles.statsContainer}>
              {pokemon.stats.map((stat, idx) => (
                <StatBar
                  key={idx}
                  label={stat.stat.name}
                  value={stat.base_stat}
                />
              ))}
            </View>
          </View>
        )}

        {/* Abilities Section */}
        {pokemon.abilities && pokemon.abilities.length > 0 && (
          <View style={styles.sectionCard}>
            <View style={styles.sectionTitleContainer}>
              <View style={styles.sectionIconContainer}>
                <Ionicons name="sparkles" size={22} color="#FFF" />
              </View>
              <Text style={styles.sectionTitle}>HABILIDADES</Text>
            </View>
            <View style={styles.abilitiesContainer}>
              {pokemon.abilities.map((ability, idx) => (
                <View key={idx} style={styles.abilityItem}>
                  <View style={styles.abilityContent}>
                    <Text style={styles.abilityName}>
                      {ability.ability.name.replace('-', ' ')}
                    </Text>
                    {ability.is_hidden && (
                      <View style={styles.hiddenBadge}>
                        <Text style={styles.hiddenBadgeText}>OCULTA</Text>
                      </View>
                    )}
                  </View>
                  <Ionicons name="chevron-forward" size={16} color="#DC143C" />
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Moves Section */}
        {pokemon.moves && pokemon.moves.length > 0 && (
          <View style={styles.sectionCard}>
            <View style={styles.sectionTitleContainer}>
              <View style={styles.sectionIconContainer}>
                <Ionicons name="shapes" size={22} color="#FFF" />
              </View>
              <Text style={styles.sectionTitle}>MOVIMIENTOS ({pokemon.moves.length})</Text>
            </View>
            <View style={styles.movesGrid}>
              {pokemon.moves.slice(0, 12).map((move, idx) => (
                <View key={idx} style={styles.moveTag}>
                  <Text style={styles.moveText}>{move.move.name.replace('-', ' ')}</Text>
                </View>
              ))}
            </View>
            {pokemon.moves.length > 12 && (
              <Text style={styles.moreMovesText}>
                + {pokemon.moves.length - 12} movimientos más
              </Text>
            )}
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  // ===== HEADER SECTION =====
  headerGradient: {
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 16,
    backgroundColor: '#DC143C',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  closeBtnHeader: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  pokemonIdHeader: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
    letterSpacing: 0.3,
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  // ===== HERO CARD SECTION =====
  heroCard: {
    marginBottom: 20,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#DC143C',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  artworkGradient: {
    height: 280,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#F8F9FF',
  },
  artworkContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  artwork: {
    width: 220,
    height: 220,
    resizeMode: 'contain',
  },
  decorativeBlob1: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(220, 20, 60, 0.05)',
    bottom: -40,
    right: -40,
  },
  decorativeBlob2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(220, 20, 60, 0.03)',
    top: -30,
    left: -30,
  },
  noImageText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  typesOverlay: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    flexDirection: 'row',
    gap: 8,
  },
  // ===== QUICK STATS CARD =====
  quickStatsCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  quickStatItem: {
    alignItems: 'center',
    flex: 1,
  },
  quickStatLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#DC143C',
    letterSpacing: 0.3,
    marginBottom: 6,
  },
  quickStatValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#DC143C',
    letterSpacing: 0.2,
  },
  quickStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(220, 20, 60, 0.1)',
    marginHorizontal: 8,
  },
  // ===== SECTION CARDS =====
  sectionCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(220, 20, 60, 0.1)',
  },
  sectionIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#DC143C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    shadowColor: '#DC143C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2C2C2C',
    letterSpacing: 0.4,
    flex: 1,
  },
  // ===== STATS SECTION =====
  statsContainer: {
    gap: 12,
  },
  // ===== ABILITIES SECTION =====
  abilitiesContainer: {
    gap: 10,
  },
  abilityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(220, 20, 60, 0.08)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(220, 20, 60, 0.1)',
  },
  abilityContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  abilityName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2C2C2C',
    textTransform: 'capitalize',
    flex: 1,
    letterSpacing: 0.2,
  },
  hiddenBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#DC143C',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#DC143C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  hiddenBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.3,
  },
  // ===== MOVES SECTION =====
  movesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  moveTag: {
    backgroundColor: '#DC143C',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 0,
    shadowColor: '#DC143C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  moveText: {
    fontSize: 12,
    color: '#FFF',
    fontWeight: '700',
    textTransform: 'capitalize',
    letterSpacing: 0.2,
  },
  moreMovesText: {
    fontSize: 12,
    color: '#DC143C',
    marginTop: 12,
    fontWeight: '600',
    fontStyle: 'italic',
    letterSpacing: 0.2,
  },
});
