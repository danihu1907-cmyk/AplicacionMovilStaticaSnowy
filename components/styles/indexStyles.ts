import { StyleSheet } from "react-native";
import { Typography, Spacing, Radius } from "@/constants/theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    backgroundColor: "#F2F2F7",
  },

  // ── Header ──
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  headerLeft: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  locationText: {
    ...Typography.styles.screenTitle,
    color: "#000",
  },
  greetingText: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    marginTop: Spacing.xs, // 👈 Separación entre título y subtítulo
  },
  iconWrapper: {
    position: "relative",
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  bagIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#fff",
    borderRadius: Radius.full,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  notificationDot: {
    position: "absolute",
    top: 0,
    right: 0,
    minWidth: 18,
    height: 18,
    backgroundColor: "#FF3B30",
    borderRadius: Radius.full,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },

  // ── Buscador ──
  searchBar: {
    marginBottom: Spacing.md,
  },
  searchInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: Radius.md, // 👈 Menos redondeado (12px)
    paddingVertical: Spacing.sm, // 👈 Menos alto (8px)
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.styles.body,
    color: "#333",
  },

  // ── Filtros ──
  filterRow: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },
  filterButton: {
    backgroundColor: "#87CEEB",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md, // 👈 Mismo radio que buscador (12px)
    marginRight: Spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  filterText: {
    ...Typography.styles.label,
    color: "#fff",
    fontWeight: "600",
  },

  // ── Ordenar ──
  sortFilterBar: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sortFilterItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  sortFilterIcon: {
    marginRight: Spacing.xs,
  },
  sortFilterText: {
    ...Typography.styles.label,
    color: "#333",
  },

  // ── Grid de productos ──
  sectionWrapper: {
    backgroundColor: "#F2F2F7",
    paddingVertical: Spacing.sm,
  },
  cardRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: Radius.md,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: Radius.sm,
    marginBottom: Spacing.sm,
  },
  favoriteIcon: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: Radius.full,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  description: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    marginBottom: 2,
  },
  name: {
    ...Typography.styles.cardTitle,
    marginBottom: 2,
  },
  price: {
    ...Typography.styles.price,
    color: "#007AFF",
  },
});

export default styles;
