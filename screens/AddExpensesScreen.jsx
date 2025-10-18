import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import CustomDropdown from "../components/CustomDropdown";

// ✅ Redux imports
import { useDispatch } from "react-redux";
import { addExpense } from "../redux/expenseslice";

const AddExpensesScreen = ({ navigation }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(null);
  const [date, setDate] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  const dispatch = useDispatch();

  // Handle Date Change
  const handleDateChange = (event, selectedDate) => {
    setShowPicker(Platform.OS === "ios");
    if (selectedDate) {
      const formatted = `${selectedDate.getDate()}/${
        selectedDate.getMonth() + 1
      }/${selectedDate.getFullYear()}`;
      setDate(formatted);
    }
  };

  // ✅ Save Expense Handler
  const handleSave = () => {
    if (!title || !amount || !category || !date) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category,
      date,
    };

    dispatch(addExpense(newExpense)); // ✅ Save to Redux

    // Reset fields
    setTitle("");
    setAmount("");
    setCategory(null);
    setDate("");

    navigation.goBack(); // ✅ Back to previous screen
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Arrow */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Expense</Text>
      </View>

      {/* Title */}
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter expense title"
        placeholderTextColor="#888"
        value={title}
        onChangeText={setTitle}
      />

      {/* Amount */}
      <Text style={styles.label}>Amount (Rs.)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      {/* Category Dropdown */}
      <CustomDropdown
        label="Category"
        options={["Food", "Travel", "Shopping", "Other"]}
        selected={category}
        onSelect={setCategory}
      />

      {/* Date Picker */}
      <Text style={styles.label}>Date</Text>
      <TouchableOpacity onPress={() => setShowPicker(true)}>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/YYYY"
          placeholderTextColor="#888"
          value={date}
          editable={false}
          pointerEvents="none"
        />
      </TouchableOpacity>
      {showPicker && (
        <DateTimePicker
          value={date ? new Date(date.split("/").reverse().join("-")) : new Date()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Expense</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default AddExpensesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
  },
  header: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 20,
  },
  label: {
    fontSize: 19,
    color: "#fff",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#1c1c1c",
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    color: "#fff",
    marginBottom: 10,
  },
  saveButton: {
    backgroundColor: "#2ecc71",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
