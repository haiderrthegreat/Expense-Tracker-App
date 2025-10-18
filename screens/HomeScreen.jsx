// screens/HomeScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSelector, useDispatch } from "react-redux";
import { removeExpense } from "../redux/expenseslice"; // ✅ import action

export default function HomeScreen({ navigation }) {
  const expenses = useSelector((state) => state.expenses.list || []);
  const dispatch = useDispatch();

  // helper: format like AddExpensesScreen does -> D/M/YYYY (no leading zeros)
  const formatDateNoPad = (date) =>
    `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;

  // helper: parse "dd/mm/yyyy" (or "d/m/yyyy") into Date (midnight)
  const parseDateStr = (str) => {
    if (!str) return null;
    const parts = str.split("/").map(Number);
    if (parts.length !== 3) return null;
    const [day, month, year] = parts;
    const d = new Date(year, (month || 1) - 1, day || 1);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  // helper: normalize a date to midnight
  const normalize = (d) => {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  };

  // today (normalized)
  const today = normalize(new Date());
  const todayStr = formatDateNoPad(today); // matches AddExpensesScreen format

  // TODAY total: sum where parsed date === today
  const todayTotal = expenses
    .filter((e) => {
      const expDate = parseDateStr(e.date);
      return expDate && expDate.getTime() === today.getTime();
    })
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  // WEEKLY total: last 7 days including today (today + previous 6 days)
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6); // inclusive
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const weeklyTotal = expenses
    .filter((e) => {
      const expDate = parseDateStr(e.date);
      if (!expDate) return false;
      return expDate.getTime() >= sevenDaysAgo.getTime() && expDate.getTime() <= today.getTime();
    })
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  return (
    <SafeAreaView style={styles.container}>
      {/* Heading */}
      <Text style={styles.heading}>Expense Tracker</Text>
      <Text style={styles.subheading}>Track your daily spending</Text>

      {/* Summary Cards */}
      <View style={styles.cardsContainer}>
        <View style={[styles.card, styles.todayCard]}>
          <Text style={styles.cardTitle}>Today</Text>
          <Text style={styles.cardAmount}>Rs. {todayTotal}</Text>
        </View>
        <View style={[styles.card, styles.weeklyCard]}>
          <Text style={styles.cardTitle}>Weekly</Text>
          <Text style={styles.cardAmount}>Rs. {weeklyTotal}</Text>
        </View>
      </View>

      {/* Recent Expenses */}
      <View style={styles.expensesCard}>
        <Text style={styles.expensesHeading}>Recent Expenses</Text>
        <ScrollView style={styles.expensesList}>
          {expenses.length === 0 ? (
            <Text style={{ color: "#888", textAlign: "center", marginTop: 20 }}>
              No expenses yet
            </Text>
          ) : (
            expenses
              .slice()
              .reverse()
              .map((e) => (
                <View key={e.id} style={styles.expenseItemCard}>
                  <View>
                    <Text style={styles.expenseTitle}>{e.title}</Text>
                    <Text style={styles.expenseCategory}>
                      {e.category} • {e.date}
                    </Text>
                  </View>
                  <View style={styles.rightSection}>
                    <Text style={styles.expenseAmount}>Rs. {e.amount}</Text>
                    <TouchableOpacity
                      onPress={() => dispatch(removeExpense(e.id))}
                      style={styles.deleteButton}
                    >
                      <Ionicons name="trash" size={20} color="#e74c3c" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))
          )}
        </ScrollView>
      </View>

      {/* Add Expense Button */}
      <TouchableOpacity
        style={styles.addButton}
        activeOpacity={0.7}
        onPress={() => navigation.navigate("AddExpenses")}
      >
        <Ionicons name="add" size={20} color="#fff" />
        <Text style={styles.addButtonText}>Add Expense</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  subheading: {
    fontSize: 16,
    color: "#aaa",
    marginTop: 5,
    marginBottom: 20,
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  card: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    elevation: 4,
  },
  todayCard: {
    backgroundColor: "#2ecc71",
  },
  weeklyCard: {
    backgroundColor: "#3498db",
  },
  cardTitle: {
    fontSize: 14,
    color: "#fff",
    marginBottom: 5,
  },
  cardAmount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  expensesCard: {
    backgroundColor: "#1c1c1c",
    borderRadius: 12,
    marginTop: 20,
    padding: 15,
    flex: 1,
  },
  expensesHeading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  expensesList: {
    marginTop: 5,
  },
  expenseItemCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#2a2a2a",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  expenseTitle: {
    fontSize: 16,
    color: "#fff",
  },
  expenseCategory: {
    fontSize: 13,
    color: "#888",
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginRight: 10,
  },
  deleteButton: {
    padding: 5,
  },
  addButton: {
    flexDirection: "row",
    backgroundColor: "#2ecc71",
    padding: 15,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 10,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
});
