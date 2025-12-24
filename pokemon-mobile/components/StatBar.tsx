import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getStatColor } from '../utils/colorHelpers';

interface StatBarProps {
  label: string;
  value: number;
  maxValue?: number;
}

export default function StatBar({
  label,
  value,
  maxValue = 150,
}: StatBarProps): React.ReactElement {
  const percentage = (value / maxValue) * 100;

  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label.toUpperCase()}</Text>
      <View style={styles.statBar}>
        <View
          style={[
            styles.statFill,
            {
              width: `${percentage}%`,
              backgroundColor: getStatColor(value),
            },
          ]}
        />
      </View>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 10,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#555',
    width: 80,
  },
  statBar: {
    flex: 1,
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    overflow: 'hidden',
  },
  statFill: {
    height: '100%',
    borderRadius: 6,
  },
  statValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    width: 35,
    textAlign: 'right',
  },
});
