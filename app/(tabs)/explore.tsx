import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const priorities = ["Low", "Medium", "High"];

export default function CreateSurveyScreen() {
  const [siteName, setSiteName] = useState("");
  const [clientName, setClientName] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = () => {
    const nextErrors: Record<string, string> = {};

    if (!siteName.trim()) nextErrors.siteName = "Site name is required";
    if (!clientName.trim()) nextErrors.clientName = "Client name is required";
    if (!description.trim()) nextErrors.description = "Description is required";
    if (!date.trim()) nextErrors.date = "Date is required";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      Alert.alert(
        "Missing fields",
        "Please fill in all required information before submitting.",
      );
      return;
    }

    Alert.alert("Survey created", `Survey for ${siteName} is ready to submit.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerCard}>
          <View style={styles.headerTextWrapper}>
            <Text style={styles.eyebrow}>Module 2</Text>
            <Text style={styles.title}>Create Survey</Text>
            <Text style={styles.subtitle}>
              Add the site details carefully and validate everything before
              submit.
            </Text>
          </View>
          <View style={styles.iconBadge}>
            <Ionicons name="create-outline" size={24} color="#2563eb" />
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Survey Information</Text>

          <Text style={styles.label}>Site Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter site name"
            value={siteName}
            onChangeText={setSiteName}
          />
          {errors.siteName ? (
            <Text style={styles.errorText}>{errors.siteName}</Text>
          ) : null}

          <Text style={styles.label}>Client Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter client name"
            value={clientName}
            onChangeText={setClientName}
          />
          {errors.clientName ? (
            <Text style={styles.errorText}>{errors.clientName}</Text>
          ) : null}

          <Text style={styles.label}>Description *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Write survey details"
            multiline
            numberOfLines={5}
            value={description}
            onChangeText={setDescription}
          />
          {errors.description ? (
            <Text style={styles.errorText}>{errors.description}</Text>
          ) : null}

          <Text style={styles.label}>Priority</Text>
          <View style={styles.priorityRow}>
            {priorities.map((item) => {
              const isActive = priority === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.priorityChip,
                    isActive && styles.priorityChipActive,
                  ]}
                  onPress={() => setPriority(item)}
                >
                  <Text
                    style={[
                      styles.priorityText,
                      isActive && styles.priorityTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>Date *</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            value={date}
            onChangeText={setDate}
          />
          {errors.date ? (
            <Text style={styles.errorText}>{errors.date}</Text>
          ) : null}
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          activeOpacity={0.9}
        >
          <Ionicons name="checkmark-circle-outline" size={20} color="#ffffff" />
          <Text style={styles.submitButtonText}>Create Survey</Text>
        </TouchableOpacity>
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
  headerCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  headerTextWrapper: {
    flex: 1,
    marginRight: 8,
  },
  eyebrow: {
    color: "#2563eb",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: "#64748b",
    lineHeight: 20,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#eff6ff",
    justifyContent: "center",
    alignItems: "center",
  },
  formCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#0f172a",
    backgroundColor: "#f8fafc",
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  errorText: {
    color: "#dc2626",
    fontSize: 12,
    marginTop: 4,
  },
  priorityRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  priorityChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#e2e8f0",
  },
  priorityChipActive: {
    backgroundColor: "#2563eb",
  },
  priorityText: {
    color: "#334155",
    fontWeight: "600",
    fontSize: 13,
  },
  priorityTextActive: {
    color: "#ffffff",
  },
  submitButton: {
    marginTop: 16,
    backgroundColor: "#2563eb",
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2563eb",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  submitButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
    marginLeft: 8,
  },
});
