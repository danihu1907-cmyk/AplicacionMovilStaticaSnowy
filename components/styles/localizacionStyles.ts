import { StyleSheet } from "react-native";
import { Typography, Spacing, Radius } from "@/constants/theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    backgroundColor: "#F2F2F7",
  },
  title: {
    ...Typography.styles.screenTitle,
    marginBottom: Spacing.lg,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    ...Typography.styles.sectionTitle,
    marginBottom: Spacing.sm,
    color: "#000",
  },
  label: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    marginBottom: 2,
  },
  value: {
    ...Typography.styles.body,
    color: "#000",
    marginBottom: Spacing.xs,
    flexShrink: 1,
  },
  contactBox: {
    backgroundColor: "#F2F2F7",
    borderRadius: Radius.md,
    padding: Spacing.sm,
    marginTop: Spacing.sm,
  },
  costRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.xs,
  },
  labelTotal: {
    ...Typography.styles.cardTitle,
    color: "#333",
  },
  valueTotal: {
    ...Typography.styles.cardTitle,
    color: "#000",
  },
  map: {
    width: "100%",
    height: 140,
    borderRadius: Radius.sm,
    marginTop: Spacing.sm,
  },
  paymentButton: {
    backgroundColor: "#5B9EE1",
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  paymentText: {
    ...Typography.styles.button,
    color: "#fff",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 2,
  },
  infoContent: {
    flex: 1,
  },
  inlineRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  editCircle: {
    width: 34,
    height: 34,
    borderRadius: Radius.sm,
    backgroundColor: "#E5E5EA",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.sm,
  },
  iconImage: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  cardcosto: {
    backgroundColor: "#fff",
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 2,
  },
});

export default styles;
