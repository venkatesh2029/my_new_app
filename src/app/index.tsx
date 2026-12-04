import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

export default function HomeScreen() {
  // State variables for sensor readings (initialized with sample values)
  const [soilMoisture, setSoilMoisture] = useState<number>(62); // %
  const [waterContent, setWaterContent] = useState<number>(0.34); // m³/m³ (Volumetric Water Content)
  const [pumpActive, setPumpActive] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');
  const [loading, setLoading] = useState<boolean>(false);

  // Determine moisture status & color
  const getMoistureStatus = (value: number) => {
    if (value < 30) return { label: 'Dry — Irrigation Needed', color: '#E63946' };
    if (value <= 75) return { label: 'Optimal Moisture', color: '#2A9D8F' };
    return { label: 'Over-Saturated — Shut Off Pump', color: '#F4A261' };
  };

  const status = getMoistureStatus(soilMoisture);

  // Placeholder function to fetch live readings from your database/API
  const fetchSensorData = async () => {
    setLoading(true);
    try {
      // TODO: Replace this block with your Supabase / Firebase / REST API call
      // Example:
      // const res = await fetch('https://your-api.com/latest-reading');
      // const data = await res.json();
      // setSoilMoisture(data.soil_moisture);
      // setWaterContent(data.water_content);

      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Failed to fetch sensor readings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSensorData();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Smart Irrigation Monitor</Text>
        <Text style={styles.subtitle}>Last synced: {lastUpdated}</Text>
      </View>

      {/* Status Banner */}
      <View style={[styles.statusBadge, { backgroundColor: status.color + '20' }]}>
        <View style={[styles.statusDot, { backgroundColor: status.color }]} />
        <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
      </View>

      {/* Sensor Cards Row */}
      <View style={styles.cardsContainer}>
        {/* Soil Moisture Card */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>SOIL MOISTURE</Text>
          <Text style={styles.cardValue}>{soilMoisture}%</Text>
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${Math.min(soilMoisture, 100)}%`, backgroundColor: status.color },
              ]}
            />
          </View>
          <Text style={styles.cardHint}>Target: 30% – 75%</Text>
        </View>

        {/* Volumetric Water Content Card */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>WATER CONTENT</Text>
          <Text style={styles.cardValue}>{waterContent.toFixed(2)}</Text>
          <Text style={styles.unitText}>m³ / m³ (VWC)</Text>
          <Text style={styles.cardHint}>Volumetric ratio</Text>
        </View>
      </View>

      {/* Water Pump Control Card */}
      <View style={styles.pumpCard}>
        <View>
          <Text style={styles.pumpTitle}>Water Pump Control</Text>
          <Text style={styles.pumpState}>
            Status: {pumpActive ? 'RUNNING' : 'OFF'}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.pumpButton, pumpActive ? styles.pumpStop : styles.pumpStart]}
          onPress={() => setPumpActive(!pumpActive)}
        >
          <Text style={styles.pumpButtonText}>
            {pumpActive ? 'Shut Off Pump' : 'Turn On Pump'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Refresh Button */}
      <TouchableOpacity style={styles.refreshBtn} onPress={fetchSensorData} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.refreshBtnText}>Refresh Readings</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 20,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.8,
  },
  cardValue: {
    fontSize: 34,
    fontWeight: '800',
    color: '#0284C7',
    marginVertical: 8,
  },
  unitText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  cardHint: {
    fontSize: 12,
    color: '#94A3B8',
  },
  pumpCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  pumpTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  pumpState: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  pumpButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  pumpStart: {
    backgroundColor: '#0284C7',
  },
  pumpStop: {
    backgroundColor: '#DC2626',
  },
  pumpButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  refreshBtn: {
    backgroundColor: '#0F172A',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  refreshBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});