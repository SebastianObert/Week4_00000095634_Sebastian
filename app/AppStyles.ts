import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 14,
  },
  sectionTitle: {
    color: "#1f2937",
    fontWeight: "bold",
    fontSize: 20,
    marginBottom: 4,
  },
  container: {
    width: "100%",
  },
  card: {
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#ffffff",
  },
  cardTitle: {
    color: "#111827",
    fontSize: 17,
    fontWeight: "bold",
  },
  cardSubtitle: {
    color: "#4b5563",
    fontSize: 14,
    marginTop: 2,
  },
  avatar: {
    backgroundColor: "#e5e7eb",
  },
});

export default styles;
