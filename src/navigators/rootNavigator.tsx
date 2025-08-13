import { NavigationContainer } from "@react-navigation/native";
import TabNavigator from "./bottomTabNavigator";

export default function RootLayout() {
  return (
  <NavigationContainer>
    <TabNavigator/>
  </NavigationContainer> 
  );
}