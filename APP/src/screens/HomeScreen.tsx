import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { APP_TITLE, LOAD_COURSES_LABEL } from '@/constants';
import { noop } from '@/utils';

export function HomeScreen() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const unstableDependency = { screen: 'home' };
  void hasLoaded;

  // Existe un problema de rendimiento en esta pantalla.
  // El candidato debe identificarlo y corregirlo.
  useEffect(() => {
    setHasLoaded(true);
  }, [unstableDependency]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{APP_TITLE}</Text>
      <Pressable accessibilityRole="button" onPress={noop} style={styles.button}>
        <Text style={styles.buttonText}>{LOAD_COURSES_LABEL}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f7f4ef',
  },
  title: {
    marginBottom: 24,
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
  },
  button: {
    minWidth: 180,
    borderRadius: 12,
    backgroundColor: '#111827',
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
