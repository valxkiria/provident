import { Color } from '@/global/TailwindColors';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ExpensesTab from '../screens/categoriesTab/expenses';
import IncomeTab from '../screens/categoriesTab/income';

const Tab = createMaterialTopTabNavigator();

export default function CategoriesTopTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ tabBarIndicatorStyle: {backgroundColor: Color.pink[300]}}}
    >
      <Tab.Screen name="Expenses" component={ExpensesTab} />
      <Tab.Screen name="Income" component={IncomeTab}/>
    </Tab.Navigator>
  );
}