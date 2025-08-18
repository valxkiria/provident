import { addCategory } from "@/src/features/transactionsSlice";
import { Color } from "@/src/global/TailwindColors";
import { ColorValue, RootState } from "@/src/global/types";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from "react-redux";

export default function TransactionsScreen () {
  const categories = useSelector((state: RootState) => state.transactionsReducer.categories)
  const expensesCategories = categories.filter(c => c.type === "expenses")
  const incomeCategories = categories.filter(c => c.type === "income")
  

  const dispatch = useDispatch()

  const [transactionType, setTransactionType] = useState("expenses")
  const [newCetegoryName, setNewCategoryName] = useState<string>("")
  const [newCategoryColor, setNewCategoryColor] = useState<ColorValue>()
  const [isPickingColor, setIsPickingColor] = useState(false)

  const colorOptions: ColorValue[] = [200, 300, 400, 500, 600, 700, 800, 900]

  console.log(transactionType, categories)
    return (
        <LinearGradient
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
              colors={[Color.pink[50], "white", Color.pink[50]]}
            >
            <View style={styles.topBarButtonsContainer}>
                <Pressable onPress={() => setTransactionType("expenses")} style={[styles.topBarButton, transactionType==="expenses" && styles.topBarButtonActive]}>
                    <Text>Expenses</Text>
                </Pressable>
                <Pressable onPress={() => setTransactionType("income")} style={[styles.topBarButton, transactionType==="income" && styles.topBarButtonActive]}>
                    <Text>Income</Text>
                </Pressable>
            </View>
            {
              transactionType === "expenses" &&
              expensesCategories.map((category) =>
                (<View key={category.id} style={styles.row}>
                  <View style={{flexDirection: "row"}}>
                    <View style={[styles.circle, {backgroundColor:Color.pink[category.color]}]}></View>
                    <Text style={{alignSelf: "center", fontSize: 16, marginLeft: 15}}>{category.title}</Text>
                  </View>
                  <View style={{flexDirection: "row"}}>
                    <Text style={{alignSelf: "center", fontSize: 16}}>{category.totalAmount} {category.currency}</Text>
                    <Ionicons
                      name={"add"}
                      size={23}
                      color="gray"
                      style={{alignSelf: "center", marginLeft: 10}}
                    />
                  </View>
                </View>) 
                )
            }{
                transactionType==="income" &&
                incomeCategories.map((category) =>
                (<View key={category.id} style={styles.row}>
                  <View style={{flexDirection: "row"}}>
                    <View style={[styles.circle, {backgroundColor:Color.pink[category.color]}]}></View>
                    <Text style={{alignSelf: "center", fontSize: 16, marginLeft: 15}}>{category.title}</Text>
                  </View>
                  <View style={{flexDirection: "row"}}>
                    <Text style={{alignSelf: "center", fontSize: 16}}>{category.totalAmount} {category.currency}</Text>
                    <Ionicons
                      name={"add"}
                      size={23}
                      color="gray"
                      style={{alignSelf: "center", marginLeft: 10}}
                    />
                  </View>
                </View>)
                )
              
            }
              
              <View style= {styles.row}>
                <View style={{flexDirection: "row"}}>
                  <Pressable 
                    style = {[styles.circle, {backgroundColor: newCategoryColor? Color.pink[newCategoryColor]: Color.grayscale[500]}]}
                    onPress={() => setIsPickingColor(!isPickingColor)}
                  />
                  <TextInput
                    placeholder="New Category"
                    value={newCetegoryName}
                    onChangeText={(text) => setNewCategoryName(text)}
                    style={{marginLeft: 15}}
                  />
                </View>
                <View style = {[styles.circle, {backgroundColor: newCategoryColor? Color.pink[newCategoryColor]: Color.grayscale[500]}]}>
                  <Ionicons
                    name={"add"}
                    size={23}
                    color="white"
                    style={{alignSelf: "center"}}
                    onPress={() => {
                      newCategoryColor && newCetegoryName &&
                      dispatch(addCategory({
                        id: categories.length.toString().concat(Math.random().toString()),
                        title: newCetegoryName,
                        type: transactionType,
                        currency: "USD",
                        color: newCategoryColor,
                        totalAmount: 0}))
                        &&
                        setNewCategoryName("")
                        } 
                      }
                  />
                </View>
                <Modal visible= {isPickingColor} animationType="fade"  transparent={true} onRequestClose={() => setIsPickingColor(false)} >
                  <Pressable style={{flex: 1}} onPress={() => setIsPickingColor(false)}>
                    <View style={styles.colorPickingModal}>
                      {
                        colorOptions.map((option) => (
                          <Pressable key={option.toString()} 
                            style={[styles.smallCircle, {backgroundColor: Color.pink[option]}]}
                            onPress={() => {setNewCategoryColor(option)}}
                          />
                        ))
                      }
                    </View>
                  </Pressable>
                </Modal>
              </View>
            </LinearGradient>
    )
}

const styles = StyleSheet.create({
  row: {
    flexDirection:"row",
    width: "90%",
    justifyContent: "space-between",
    margin: 10
  },
  topBarButtonsContainer: {
    flexDirection: "row",
    width: "100%",
    position: "absolute",
    top: 0
  },
  topBarButton: {
    backgroundColor: Color.pink[50],
    width: "50%",
    height: 40,
    justifyContent: "center",
    alignItems: "center"
  },
  topBarButtonActive: {
    backgroundColor: "white",
    borderBottomColor: Color.pink[900],
    borderBottomWidth: 1
  },
  circle: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: Color.grayscale[500],
    justifyContent: "center",
    alignContent: "center"
  },
  colorPickingModal: {
    backgroundColor: "white",
    position: "absolute",
    top: "50%",
    right: "5%",
    padding: 4,
    borderRadius: 10
  },
  smallCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    margin: 3
  }
})