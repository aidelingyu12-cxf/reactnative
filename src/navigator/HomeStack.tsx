import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../home/Home";
import Detail from "../home/detail";


function HomeStack() {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Detail" component={Detail} />
    </Stack.Navigator>
  )
}

export default HomeStack;