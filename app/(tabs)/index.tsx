import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const quickActions = [
  {
    title: "Start Survey",
    subtitle: "Begin a new check",
    icon: "clipboard-outline",
    iconColor: "#2563eb",
    bgColor: "#dbeafe",
  },
  {
    title: "Camera",
    subtitle: "Capture photos",
    icon: "camera-outline",
    iconColor: "#db2777",
    bgColor: "#fce7f3",
  },
  {
    title: "Contacts",
    subtitle: "Find people",
    icon: "people-outline",
    iconColor: "#15803d",
    bgColor: "#dcfce7",
  },
  {
    title: "Location",
    subtitle: "Check location",
    icon: "location-outline",
    iconColor: "#ea580c",
    bgColor: "#ffedd5",
  },
];

const recentSurveys = [
  {
    title: "Water Tank Review",
    time: "09:30 AM",
    status: "Completed",
    accent: "#16a34a",
  },
  {
    title: "Road Safety Check",
    time: "11:15 AM",
    status: "In Progress",
    accent: "#f59e0b",
  },
  {
    title: "Site Visit Notes",
    time: "01:45 PM",
    status: "Pending",
    accent: "#2563eb",
  },
];

export default function DashboardScreen() {
  const handleStartSurvey = () => {
    router.push("/explore");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <View style={styles.heroAccent} />
          <View style={styles.heroTopRow}>
            <View style={styles.heroTextContainer}>
              <Text style={styles.greeting}>Hello, Student 👋</Text>
              <Text style={styles.title}>Smart Field Survey Dashboard</Text>
              <Text style={styles.subtitle}>
                Track inspections, capture updates, and stay productive every
                day.
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <Ionicons name="sparkles-outline" size={14} color="#f59e0b" />
              <Text style={styles.statusText}>Live</Text>
            </View>
          </View>

          <View style={styles.heroInfoRow}>
            <View style={styles.heroInfoItem}>
              <Text style={styles.heroInfoValue}>6</Text>
              <Text style={styles.heroInfoLabel}>Today</Text>
            </View>
            <View style={styles.heroInfoDivider} />
            <View style={styles.heroInfoItem}>
              <Text style={styles.heroInfoValue}>3</Text>
              <Text style={styles.heroInfoLabel}>Pending</Text>
            </View>
          </View>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.profileIconWrap}>
            <Ionicons name="person-circle-outline" size={32} color="#2563eb" />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.cardLabel}>Student Details</Text>
            <Text style={styles.cardTitle}>Asha Patel</Text>
            <Text style={styles.cardText}>Civil Engineering • Batch 2025</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.grid}>
          {quickActions.map((item) => (
            <TouchableOpacity
              key={item.title}
              style={styles.actionCard}
              activeOpacity={0.85}
              onPress={
                item.title === "Start Survey" ? handleStartSurvey : undefined
              }
            >
              <View
                style={[styles.iconBadge, { backgroundColor: item.bgColor }]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={item.iconColor}
                />
              </View>
              <Text style={styles.actionTitle}>{item.title}</Text>
              <Text style={styles.actionSubtitle}>{item.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent Survey Summary</Text>
        <View style={styles.listCard}>
          {recentSurveys.map((item) => (
            <View key={item.title} style={styles.listItem}>
              <View style={styles.listLeft}>
                <View style={[styles.dot, { backgroundColor: item.accent }]} />
                <View>
                  <Text style={styles.listTitle}>{item.title}</Text>
                  <Text style={styles.listSubtitle}>{item.status}</Text>
                </View>
              </View>
              <Text style={styles.listTime}>{item.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7ff",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heroCard: {
    backgroundColor: "#0f172a",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.16,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  heroAccent: {
    position: "absolute",
    top: -28,
    right: -28,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
  },
  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  heroTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  greeting: {
    fontSize: 12,
    color: "#cbd5e1",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: "#cbd5e1",
    lineHeight: 20,
  },
  statusBadge: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  statusText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 12,
    marginLeft: 4,
  },
  heroInfoRow: {
    flexDirection: "row",
    marginTop: 18,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 12,
  },
  heroInfoItem: {
    flex: 1,
    alignItems: "center",
  },
  heroInfoValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffff",
  },
  heroInfoLabel: {
    fontSize: 12,
    color: "#cbd5e1",
    marginTop: 4,
  },
  heroInfoDivider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  profileIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#eff6ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  cardLabel: {
    color: "#64748b",
    fontSize: 12,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },
  cardText: {
    fontSize: 13,
    color: "#475569",
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 10,
    marginTop: 4,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  actionCard: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
  },
  actionSubtitle: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 4,
  },
  listCard: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  listLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
  },
  listSubtitle: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
  listTime: {
    fontSize: 12,
    color: "#2563eb",
    fontWeight: "600",
  },
});
