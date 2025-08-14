import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";

import { Color } from "@/src/global/TailwindColors";

export default function Index() {

  const income = 250
  const expenses = [
    {value: 30, color: Color.pink[400], categoryName: "Asdfghj"},
    {value: 50, color: Color.pink[500], categoryName: "Bnmjkl"},
    {value: 40, color: Color.pink[600], categoryName: "Cvbnmgh"},
    {value: 70, color: Color.pink[700], categoryName: "Dfghjkl"},
    {value: 15, color: Color.pink[800], categoryName: "Ertyuio"}
  ]
  let totalExpenses = 0
  expenses.map(( {value}) => totalExpenses += value ) 


   const data = [
    ...expenses,
    {value: income - totalExpenses, color: Color.pink[50]}
   ]
  return (
    <LinearGradient
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
      colors={[Color.pink[50], "white", Color.pink[50]]}
    >
      <View style = {styles.pieChart}>
        <PieChart 
          data= {data}
          radius={120}
          donut = {true}
          innerRadius={70}
          focusOnPress = {true}
          showGradient = {true}
          gradientCenterColor= {Color.pink[200]}
          shadowColor= {Color.pink[200]}
          centerLabelComponent={() => {
            return <Text style = {{color: Color.grayscale[600], fontSize: 16, justifyContent: "center", textAlign: "center"}}>${income - totalExpenses} left this month</Text>
            }
          }
        />
      </View>
      {
        expenses.map((category, index) => 
          <View style = {styles.categoryCard} key= {index.toString()} >
            <View style = {styles.circleNTitle}>
              <View style= {[styles.circle, {backgroundColor: category.color}]}></View>
              <Text>{category.categoryName}</Text>
            </View>
            <Text>${category.value}</Text>
          </View>
        )
      }
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  categoryCard: {
    flexDirection: "row",
    width: "80%",
    justifyContent: "space-between",
    margin: 10,
    paddingVertical: 5
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 15,
  },
  circleNTitle: {
    flexDirection: "row",
    justifyContent: "space-around"
  },
  pieChart: {
    marginVertical: 20
  }
})