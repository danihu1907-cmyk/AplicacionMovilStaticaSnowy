import { Dimensions, StyleSheet } from "react-native";
import { Typography, Spacing, Radius } from "@/constants/theme";

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  scrollContent: {
    padding: Spacing.md,
    alignItems: "center",
    paddingBottom: Spacing.xxl,
  },
  successIcon: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  title: {
    ...Typography.styles.screenTitle,
    color: "#000",
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.styles.body,
    color: "#8E8E93",
    marginBottom: Spacing.lg,
    textAlign: "center",
  },

  // ── Card recibo ──
  receiptCard: {
    width: width - Spacing.md * 2,
    backgroundColor: "#fff",
    borderRadius: Radius.md,
    padding: Spacing.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: Spacing.md,
  },
  receiptHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  receiptTitle: {
    ...Typography.styles.sectionTitle,
    color: "#000",
    marginLeft: Spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: "#F2F2F7",
    marginVertical: Spacing.md,
  },
  receiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
    alignItems: "flex-start",
  },
  label: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    flex: 1,
  },
  value: {
    ...Typography.styles.label,
    color: "#333",
    flex: 1,
    textAlign: "right",
  },
  valueHighlight: {
    ...Typography.styles.sectionTitle,
    color: "#4CAF50",
    flex: 1,
    textAlign: "right",
  },
  statusBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.md,
  },
  statusText: {
    ...Typography.styles.label,
    color: "#4CAF50",
    fontWeight: "600",
  },

  // ── ID transacción ──
  idSection: {
    marginTop: Spacing.sm,
    padding: Spacing.sm,
    backgroundColor: "#F2F2F7",
    borderRadius: Radius.sm,
  },
  idLabel: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    marginBottom: Spacing.xs,
  },
  idValue: {
    ...Typography.styles.subtitle,
    color: "#666",
    fontFamily: "monospace",
  },

  // ── Botón ──
  actionsContainer: {
    width: width - Spacing.md * 2,
  },
  homeButton: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.md,
    borderRadius: Radius.md,
    gap: Spacing.sm,
    borderWidth: 2,
    borderColor: "#009EE3",
  },
  homeButtonText: {
    ...Typography.styles.button,
    color: "#009EE3",
  },
});

export default styles;