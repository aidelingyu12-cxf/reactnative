import React, { act } from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import Home from "../home/Home";
import Detail from "../home/detail";
import { ActionSheetIOS } from "react-native";


function HeaderTabs() {
  const Tab = createMaterialTopTabNavigator();
  
  return (
    <Tab.Navigator 
    screenOptions={{
      //tabBarScrollEnabled: true,
      //tabBarStyle: { width: 1000 },
      tabBarIndicatorContainerStyle: { 
        backgroundColor: 'red',
        height: 3,
        borderRadius: 2,
        margin: 0
      },
      tabBarInactiveTintColor: 'gray',
      tabBarActiveTintColor: 'blue',
    }}>
      <Tab.Screen name="Detail" component={Detail} />
      <Tab.Screen name="Detail1" component={Detail} />
      <Tab.Screen name="Detail2" component={Detail} />
    </Tab.Navigator>
  );  
}


export default HeaderTabs;