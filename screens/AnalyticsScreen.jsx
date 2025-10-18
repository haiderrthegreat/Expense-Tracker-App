import React, { useMemo } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { useSelector } from "react-redux";
import { PieChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

const AnalyticsScreen = () => {
  const expenses = useSelector((state) => state.expenses.list || []);

  // ✅ Fixed categories
  const fixedCategories = ["Food", "Travel", "Shopping", "Other"];

  // ✅ Total amount
  const totalAmount = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  // ✅ Category totals
  const categoryTotals = useMemo(() => {
    const totals = {};
    fixedCategories.forEach((cat) => (totals[cat] = 0));
    expenses.forEach((e) => {
      const category = e.category || "Other";
      if (!totals[category]) totals[category] = 0;
      totals[category] += Number(e.amount);
    });
    return totals;
  }, [expenses]);

  // ✅ Pie chart data
  const chartData = fixedCategories.map((cat, index) => ({
    name: cat,
    amount: categoryTotals[cat],
    color: ["#e74c3c", "#3498db", "#2ecc71", "#f1c40f", "#9b59b6"][index],
    legendFontColor: "#fff",
    legendFontSize: 0, // hide default legend
  }));

  return (
    <View style={styles.container}>
      {/* Heading */}
      <Text style={styles.heading}>Analytics</Text>
      <Text style={styles.subheading}>Overview</Text>

      {/* Total Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Expenses</Text>
        <Text style={styles.cardAmount}>Rs. {totalAmount}</Text>
      </View>

      {/* Pie Chart + Categories in ONE Card */}
      <View style={[styles.card, { marginTop: 20, alignItems: "center" }]}>
        <Text style={styles.cardTitle}>Category Breakdown</Text>

        {/* Pie Chart */}
        <PieChart
          data={chartData}
          width={screenWidth - 60}
          height={220}
          chartConfig={{
            color: () => `rgba(255, 255, 255, 1)`,
          }}
          accessor={"amount"}
          backgroundColor={"transparent"}
          paddingLeft={"15"}
          hasLegend={false}
          style={{ alignSelf: "center", justifyContent: "center", }}
        />

        {/* Categories List */}
        <View style={{ marginTop: 15, width: "100%" }}>
          {fixedCategories.map((cat, index) => (
            <View key={cat} style={styles.categoryRow}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={[
                    styles.colorDot,
                    { backgroundColor: chartData[index].color },
                  ]}
                />
                <Text style={styles.categoryText}>{cat}</Text>
              </View>
              <Text style={styles.categoryAmount}>
                Rs. {categoryTotals[cat]}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default AnalyticsScreen;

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
    marginBottom: 10,
    textAlign: "left",
  },
  subheading: {
    fontSize: 18,
    color: "#aaa",
    marginBottom: 20,
    textAlign: "left",
  },
  card: {
    backgroundColor: "#1c1c1c",
    borderRadius: 12,
    padding: 20,
  },
  cardTitle: {
    fontSize: 16,
    color: "#bbb",
    marginBottom: 12,
    textAlign: "left",
    width: "100%",
  },
  cardAmount: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2ecc71",
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  categoryText: {
    fontSize: 15,
    color: "#fff",
    marginLeft: 8,
  },
  categoryAmount: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#f1c40f",
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 8,
  },
});
