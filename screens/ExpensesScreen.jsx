import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";

const ExpensesScreen = () => {
  const expenses = useSelector((state) => state.expenses.list || []);

  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All");

  const [showAmountDropdown, setShowAmountDropdown] = useState(false);
  const [amountSort, setAmountSort] = useState(null);

  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [dateSort, setDateSort] = useState(null);

  const filterOptions = ["All", "Today", "Weekly", "Monthly"];
  const amountOptions = ["High", "Low"];
  const dateOptions = ["Newest", "Oldest"];

  // helper
  const parseDateStr = (str) => {
    if (!str) return null;
    const [day, month, year] = str.split("/").map(Number);
    return new Date(year, month - 1, day);
  };

  const formatDateHeading = (dateStr) => {
    const expDate = parseDateStr(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (expDate && expDate.getTime() === today.getTime()) {
      return "Today";
    }
    return dateStr;
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 6);

  const thirtyDaysAgo = new Date(today);
  thirtyDaysAgo.setDate(today.getDate() - 29);

  // Filter + Sort logic
  const filteredExpenses = useMemo(() => {
    let data = [...expenses];

    // Filter
    if (selectedFilter === "Today") {
      data = data.filter((e) => {
        const expDate = parseDateStr(e.date);
        return expDate && expDate.getTime() === today.getTime();
      });
    } else if (selectedFilter === "Weekly") {
      data = data.filter((e) => {
        const expDate = parseDateStr(e.date);
        return expDate && expDate >= sevenDaysAgo && expDate <= today;
      });
    } else if (selectedFilter === "Monthly") {
      data = data.filter((e) => {
        const expDate = parseDateStr(e.date);
        return expDate && expDate >= thirtyDaysAgo && expDate <= today;
      });
    }

    // Sort by Amount
    if (amountSort === "High") {
      data.sort((a, b) => Number(b.amount) - Number(a.amount));
    } else if (amountSort === "Low") {
      data.sort((a, b) => Number(a.amount) - Number(b.amount));
    }

    // Sort by Date
    if (dateSort === "Newest") {
      data.sort((a, b) => parseDateStr(b.date) - parseDateStr(a.date));
    } else if (dateSort === "Oldest") {
      data.sort((a, b) => parseDateStr(a.date) - parseDateStr(b.date));
    }

    return data;
  }, [expenses, selectedFilter, amountSort, dateSort]);

  // Group by Date
  const groupedExpenses = filteredExpenses.reduce((acc, expense) => {
    if (!acc[expense.date]) acc[expense.date] = [];
    acc[expense.date].push(expense);
    return acc;
  }, {});

  // Calculate total
  const totalAmount = filteredExpenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>All Expenses</Text>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        {/* Filter */}
        <View style={{ flex: 1, marginHorizontal: 5 }}>
          <TouchableOpacity
            style={styles.cardButton}
            onPress={() => {
              setShowFilterDropdown(!showFilterDropdown);
              setShowAmountDropdown(false);
              setShowDateDropdown(false);
            }}
          >
            <Ionicons name="filter" size={18} color="#fff" style={{ marginRight: 6 }} />
            <Text style={styles.cardText}>
              {selectedFilter ? selectedFilter : "Filter"}
            </Text>
            <Ionicons
              name={showFilterDropdown ? "chevron-up" : "chevron-down"}
              size={16}
              color="#fff"
              style={{ marginLeft: 6 }}
            />
          </TouchableOpacity>

          {showFilterDropdown && (
            <View style={styles.dropdown}>
              {filterOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setSelectedFilter(option);
                    setShowFilterDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Amount */}
        <View style={{ flex: 1, marginHorizontal: 5 }}>
          <TouchableOpacity
            style={styles.cardButton}
            onPress={() => {
              setShowAmountDropdown(!showAmountDropdown);
              setShowFilterDropdown(false);
              setShowDateDropdown(false);
            }}
          >
            <Text style={styles.cardText}>{amountSort ? amountSort : "Amount"}</Text>
            <Ionicons
              name={showAmountDropdown ? "chevron-up" : "chevron-down"}
              size={16}
              color="#fff"
              style={{ marginLeft: 6 }}
            />
          </TouchableOpacity>

          {showAmountDropdown && (
            <View style={styles.dropdown}>
              {amountOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setAmountSort(option);
                    setShowAmountDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Date */}
        <View style={{ flex: 1, marginHorizontal: 5 }}>
          <TouchableOpacity
            style={styles.cardButton}
            onPress={() => {
              setShowDateDropdown(!showDateDropdown);
              setShowFilterDropdown(false);
              setShowAmountDropdown(false);
            }}
          >
            <Text style={styles.cardText}>{dateSort ? dateSort : "Date"}</Text>
            <Ionicons
              name={showDateDropdown ? "chevron-up" : "chevron-down"}
              size={16}
              color="#fff"
              style={{ marginLeft: 6 }}
            />
          </TouchableOpacity>

          {showDateDropdown && (
            <View style={styles.dropdown}>
              {dateOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setDateSort(option);
                    setShowDateDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>

      {/* Expenses grouped by Date */}
      <ScrollView style={{ marginTop: 20, marginBottom: 70 }} showsVerticalScrollIndicator={false}>
        {filteredExpenses.length === 0 ? (
          <Text style={{ color: "#888", textAlign: "center", marginTop: 20 }}>
            No expenses found
          </Text>
        ) : (
          Object.keys(groupedExpenses)
            .sort((a, b) => parseDateStr(b) - parseDateStr(a))
            .map((date) => (
              <View key={date} style={{ marginBottom: 20 }}>
                <Text style={styles.dateHeading}>{formatDateHeading(date)}</Text>
                {groupedExpenses[date].map((e) => (
                  <View key={e.id} style={styles.expenseCard}>
                    <View>
                      <Text style={styles.expenseTitle}>{e.title}</Text>
                      <Text style={styles.expenseCategory}>{e.category}</Text>
                    </View>
                    <Text style={styles.expenseAmount}>Rs. {e.amount}</Text>
                  </View>
                ))}
              </View>
            ))
        )}
      </ScrollView>

      {/* Total */}
      <View style={styles.totalCard}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalAmount}>Rs. {totalAmount}</Text>
      </View>
    </View>
  );
};

export default ExpensesScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", paddingHorizontal: 20, paddingTop: 40 },
  heading: { fontSize: 26, fontWeight: "bold", color: "#fff", marginBottom: 20, textAlign: "center" },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", zIndex: 100 },
  cardButton: {
    flexDirection: "row",
    backgroundColor: "#1c1c1c",
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  cardText: { color: "#fff", fontSize: 15, fontWeight: "600" },
  dropdown: {
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    backgroundColor: "#2a2a2a",
    borderRadius: 8,
    zIndex: 1000,
    elevation: 5,
  },
  dropdownOption: { paddingVertical: 12, paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: "#444" },
  dropdownText: { color: "#fff", fontSize: 15 },
  dateHeading: { fontSize: 18, fontWeight: "bold", color: "#f1c40f", marginBottom: 10 },
  expenseCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1f1f1f",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  expenseTitle: { fontSize: 16, color: "#fff", fontWeight: "bold" },
  expenseCategory: { fontSize: 13, color: "#bbb", marginTop: 3 },
  expenseAmount: { fontSize: 16, fontWeight: "bold", color: "#2ecc71", alignSelf: "center" },
  totalCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#2c2c2c",
    padding: 18,
    borderRadius: 12,
    position: "absolute",
    bottom: 10,
    left: 20,
    right: 20,
  },
  totalText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
  totalAmount: { fontSize: 16, fontWeight: "bold", color: "#f1c40f" },
});
