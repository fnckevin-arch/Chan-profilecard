import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,

    elevation: 8,
  },

  headerBackground: {
    height: 140,
    backgroundColor: "#273043",
  },

  profileImageContainer: {
    alignItems: "center",
    marginTop: -60,
  },

  profileImageOuterRing: {
    backgroundColor: "#FFF",
    padding: 6,
    borderRadius: 70,
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  body: {
    padding: 24,
    alignItems: "center",
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222",
  },

  handle: {
    color: "#777",
    marginTop: 5,
    marginBottom: 15,
    fontSize: 15,
  },

  badge: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 30,
  },

  badgeText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 14,
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    marginTop: 18,
    lineHeight: 24,
    fontSize: 15,
  },

  divider: {
    height: 1,
    width: "100%",
    backgroundColor: "#E5E5E5",
    marginVertical: 24,
  },

  infoList: {
    width: "100%",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  infoLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    fontSize: 18,
    width: 35,
  },

  infoLabel: {
    fontWeight: "600",
    fontSize: 15,
  },

  infoValue: {
    color: "#666",
    fontSize: 14,
  },

});