import { Color } from '@/src/global/TailwindColors'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Ionicons from 'react-native-vector-icons/Ionicons'
import MaterialComunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { Provider } from "react-redux"
import ReportsScreen from '../screens/reports'
import { store } from '../store'
import CategoriesTopTabNavigator from './categoriesTopBArNavigator'


const Tab = createBottomTabNavigator()

export default function TabNavigator() {
    return (
        <Provider store={store}>
            <Tab.Navigator
                screenOptions={{ tabBarShowLabel: false, headerTitleAlign: "center", headerTintColor: Color.pink[950], headerStyle: { shadowColor: Color.pink[700], backgroundColor: Color.pink[100] }, tabBarActiveBackgroundColor: Color.pink[50], tabBarInactiveBackgroundColor: Color.pink[50] }}
            >
                <Tab.Screen name="reports" component={ReportsScreen} options={{
                    headerTitle: "Summary",
                    tabBarShowLabel: false,
                    tabBarIcon: ({ focused }) =>
                        <Ionicons
                            name={"pie-chart-outline"}
                            size={focused ? 25 : 23}
                            color={focused ? Color.pink[700] : Color.pink[400]}
                        />
                }} />
                <Tab.Screen name="categories" component={CategoriesTopTabNavigator} options={{
                    headerTitle: "Transactions",
                    tabBarShowLabel: false,
                    tabBarIcon: ({ focused }) =>
                        <MaterialComunityIcons
                            name={"bank-transfer"}
                            size={focused ? 25 : 23}
                            color={focused ? Color.pink[700] : Color.pink[400]}
                        />
                }} />
            </Tab.Navigator>
        </Provider>
    )
}