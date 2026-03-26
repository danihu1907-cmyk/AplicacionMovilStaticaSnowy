import { StyleSheet } from "react-native";
import { Typography, Spacing, Radius } from "@/constants/theme";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },

  // ── Header ──
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  headerTitle: {
    ...Typography.styles.screenTitle,
    color: "#000",
  },
  headerCount: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
  },

  // ── Card de producto ──
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  productImageWrapper: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.sm,
  },
  productImage: {
    width: 44,
    height: 44,
    resizeMode: "contain",
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    ...Typography.styles.cardTitle,
    color: "#000",
    marginBottom: 2,
  },
  productCategory: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
  },
  productPrice: {
    ...Typography.styles.price,
    color: "#000",
  },

  // ── Fila cantidad + eliminar ──
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Spacing.xs,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F7",
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
  },
  quantityButton: {
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    fontSize: 18,
    color: "#5B9EE1",
    fontWeight: "400",
  },
  quantityText: {
    ...Typography.styles.cardTitle,
    marginHorizontal: Spacing.sm,
    minWidth: 20,
    textAlign: "center",
  },
  deleteButton: {
    backgroundColor: "#FFE5E5",
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  deleteButtonText: {
    ...Typography.styles.label,
    color: "#FF3B30",
    fontWeight: "600",
  },

  // ── Sección de totales ──
  totalsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginTop: Spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  totalLabel: {
    ...Typography.styles.body,
    color: "#8E8E93",
  },
  totalValue: {
    ...Typography.styles.body,
    color: "#8E8E93",
  },
  totalDivider: {
    height: 1,
    backgroundColor: "#F2F2F7",
    marginVertical: Spacing.xs,
  },
  totalFinalLabel: {
    ...Typography.styles.sectionTitle,
    color: "#000",
  },
  totalFinalValue: {
    ...Typography.styles.sectionTitle,
    color: "#000",
  },

  // ── Footer ──
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#F2F2F7",
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  verifyButton: {
    backgroundColor: "#5B9EE1",
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md,
    alignItems: "center",
    shadowColor: "#5B9EE1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  verifyButtonText: {
    ...Typography.styles.button,
    color: "#FFFFFF",
  },

  // ── Carrito vacío ──
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    ...Typography.styles.body,
    color: "#8E8E93",
  },
});

export default styles;
