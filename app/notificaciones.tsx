import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import { useColorScheme } from 'react-native';

export default function Notificaciones() {
  const colorScheme = useColorScheme();
  const themeApp = colorScheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: "#F2F2F7" }]}>

      {/* Título */}
      <View style={styles.viewTop}>
        <Text style={[styles.screenTitle, { color: themeApp.text }]}>Notificaciones</Text>
      </View>

      {/* Estado vacío */}
      <View style={styles.emptyContainer}>
        <View style={styles.iconWrapper}>
          <Text style={styles.bellEmoji}>🔔</Text>
        </View>
        <Text style={[styles.emptyTitle, { color: themeApp.text }]}>Sin notificaciones</Text>
        <Text style={styles.emptySubtitle}>
          Aquí aparecerán tus avisos cuando haya novedades.
        </Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewTop: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  screenTitle: {
    ...Typography.styles.screenTitle,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  iconWrapper: {
    width: 90,
    height: 90,
    borderRadius: Radius.xl,
    backgroundColor: '#EAF3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  bellEmoji: {
    fontSize: 44,
  },
  emptyTitle: {
    ...Typography.styles.sectionTitle,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...Typography.styles.body,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 22,
  },
});