import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const CustomDropdown = ({ label, options, selected, onSelect }) => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ marginBottom: 20 }}>
      {/* Label */}
      <Text style={styles.label}>{label}</Text>

      {/* Dropdown Button */}
      <TouchableOpacity 
        style={styles.dropdown} 
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={{ color: selected ? "#fff" : "#888", fontSize: 16 }}>
          {selected || "Select a category"}
        </Text>
        <Ionicons name="chevron-down" size={20} color="#fff" />
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal transparent={true} visible={visible} animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => {
                    onSelect(item);
                    setVisible(false);
                  }}
                >
                  <Text style={styles.optionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default CustomDropdown;

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 8,
    fontWeight: "600",
  },
  dropdown: {
    backgroundColor: "#1c1c1c",
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#2a2a2a",
    borderRadius: 12,
    width: "80%",
    paddingVertical: 10,
  },
  option: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#444",
  },
  optionText: {
    color: "#fff",
    fontSize: 16,
  },
});
