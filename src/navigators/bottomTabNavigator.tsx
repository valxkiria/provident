import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import ReportsScreen from '../screens/reports'


const Tab = createBottomTabNavigator()

export default function TabNavigator() {
    return(
        <Tab.Navigator>
            <Tab.Screen name= "reports" component={ReportsScreen} />
        </Tab.Navigator>
    )
}