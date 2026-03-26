import { StyleSheet } from "react-native";
import { Typography, Spacing, Radius } from "@/constants/theme";

const styles = StyleSheet.create({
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

  safeArea: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  root: {
    flex: 1,
  },
  section: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardInfo: {
    flex: 1,
  },
  name: {
    ...Typography.styles.cardTitle,
    marginBottom: Spacing.xs,
  },
  address: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    lineHeight: 18,
  },
  changeButton: {
    ...Typography.styles.label,
    color: "#5B9EE1",
    fontWeight: "600",
    marginLeft: Spacing.sm,
  },
  summarySection: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    gap: Spacing.sm,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryLabel: {
    ...Typography.styles.body,
    color: "#8E8E93",
  },
  summaryValue: {
    ...Typography.styles.body,
    fontWeight: "500",
  },
  summaryTotal: {
    ...Typography.styles.sectionTitle,
  },
  submitButton: {
    backgroundColor: "#5B9EE1",
    margin: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
  },
  submitButtonText: {
    ...Typography.styles.button,
    color: "#FFFFFF",
  },
});

export default styles;
