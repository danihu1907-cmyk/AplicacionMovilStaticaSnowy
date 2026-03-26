import { View, Text, useColorScheme, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Usuario() {
  const colorScheme = useColorScheme();
  const themeApp = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const handleLogout = () => {
    router.replace("/login");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2F2F7" }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: Spacing.xxl }}>

        {/* Header */}
        <View style={styles.viewTop}>
          <Text style={[styles.screenTitle, { color: themeApp.text }]}>Mi perfil</Text>
        </View>

        {/* Card usuario */}
        <View style={[styles.userCard, { backgroundColor: themeApp.background }]}>
          <View style={styles.userRow}>
            <Image
              source={require("../../assets/images/perfil.jpg")}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={[styles.userName, { color: themeApp.text }]}>Alexishh</Text>
              <Text style={[styles.userEmail, { color: themeApp.textSecondary }]}>
                alexishh@gmail.com
              </Text>
            </View>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => router.push("/configuracion")}
            >
              <Text style={styles.editButtonText}>Editar</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: themeApp.text }]}>3</Text>
              <Text style={styles.statLabel}>Compras</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: themeApp.text }]}>3</Text>
              <Text style={styles.statLabel}>Direcciones</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: themeApp.text }]}>Visa</Text>
              <Text style={styles.statLabel}>**34</Text>
            </View>
          </View>
        </View>

        {/* Sección CUENTA */}
        <Text style={styles.sectionLabel}>CUENTA</Text>

        <View style={[styles.sectionContainer, { backgroundColor: themeApp.background }]}>

          <TouchableOpacity style={styles.sectionItem} onPress={() => router.push("/compras")}>
            <View style={[styles.iconBox, { backgroundColor: "#E8F0FE" }]}>
              <MaterialCommunityIcons name="shopping-outline" size={20} color="#4A90E2" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.sectionTitle, { color: themeApp.text }]}>Mis compras</Text>
              <Text style={styles.sectionSubtitle}>Tengo 3 compras</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#999" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.sectionItem}>
            <View style={[styles.iconBox, { backgroundColor: "#FFE8F0" }]}>
              <MaterialCommunityIcons name="map-marker-outline" size={20} color="#FF6B9D" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.sectionTitle, { color: themeApp.text }]}>Direcciones de envío</Text>
              <Text style={styles.sectionSubtitle}>3 direcciones</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#999" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.sectionItem}>
            <View style={[styles.iconBox, { backgroundColor: "#E8F5E9" }]}>
              <MaterialCommunityIcons name="credit-card-outline" size={20} color="#4CAF50" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.sectionTitle, { color: themeApp.text }]}>Métodos de pago</Text>
              <Text style={styles.sectionSubtitle}>Visa **34</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#999" />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Cerrar sesión */}
          <TouchableOpacity style={styles.sectionItem} onPress={handleLogout}>
            <View style={[styles.iconBox, { backgroundColor: "#FFE5E5" }]}>
              <MaterialCommunityIcons name="logout" size={20} color="#FF3B30" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.sectionTitle, { color: "#FF3B30" }]}>Cerrar sesión</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#999" />
          </TouchableOpacity>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  viewTop: {
    paddingTop: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  screenTitle: {
    ...Typography.styles.screenTitle,
  },

  // ── Card usuario ──
  userCard: {
    marginHorizontal: Spacing.md,
    borderRadius: Radius.md,
    padding: Spacing.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: Spacing.md,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.full,
    marginRight: Spacing.sm,
  },
  userName: {
    ...Typography.styles.cardTitle,
    fontSize: 16,
  },
  userEmail: {
    ...Typography.styles.subtitle,
    marginTop: 2,
  },
  editButton: {
    backgroundColor: "#E8F0FE",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.md,
  },
  editButtonText: {
    ...Typography.styles.label,
    color: "#4A90E2",
    fontWeight: "600",
  },

  // ── Stats ──
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: "#F2F2F7",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    ...Typography.styles.sectionTitle,
  },
  statLabel: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#F2F2F7",
  },

  // ── Sección label ──
  sectionLabel: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    fontWeight: "600",
    letterSpacing: 0.8,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xs,
  },

  // ── Items ──
  sectionContainer: {
    marginHorizontal: Spacing.md,
    borderRadius: Radius.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    overflow: "hidden",
  },
  sectionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  divider: {
    height: 1,
    backgroundColor: "#F2F2F7",
    marginLeft: Spacing.md + 36 + Spacing.sm,
  },
  sectionTitle: {
    ...Typography.styles.cardTitle,
  },
  sectionSubtitle: {
    ...Typography.styles.subtitle,
    color: "#999",
    marginTop: 2,
  },
});