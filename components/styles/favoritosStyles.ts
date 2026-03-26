import { StyleSheet } from "react-native";
import { Typography, Spacing, Radius } from "@/constants/theme";

const favoritosStyles = StyleSheet.create({
  // ── Header ──
  headerContainer: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  headerTitle: {
    ...Typography.styles.screenTitle,
    color: "#000",
  },

  // ── Card ──
  viewCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.xs,
    borderRadius: Radius.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    position: "relative",
  },
  ImageContainer: {
    width: 80,
    height: 80,
    borderRadius: Radius.sm,
    overflow: "hidden",
    marginRight: Spacing.sm,
    backgroundColor: "#F2F2F7",
  },
  imageProducto: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  infoContainer: {
    flex: 1,
    paddingRight: Spacing.lg,
  },
  productFlavor: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    marginBottom: 2,
  },
  productName: {
    ...Typography.styles.cardTitle,
    marginBottom: 2,
  },
  productDescription: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    marginBottom: Spacing.xs,
  },
  productPrice: {
    ...Typography.styles.price,
    color: "#000",
  },

  // ── Botones ──
  cartButton: {
    backgroundColor: "#0a7ea4",
    borderRadius: Radius.md,
    padding: Spacing.sm,
    position: "absolute",
    right: Spacing.sm,
    bottom: Spacing.sm,
  },
  closeButton: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
  },

  // ── Vacío ──
  emptyCart: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 200,
    marginHorizontal: Spacing.md,
  },
  emptyText: {
    ...Typography.styles.body,
    textAlign: "center",
  },
});

export default favoritosStyles;
