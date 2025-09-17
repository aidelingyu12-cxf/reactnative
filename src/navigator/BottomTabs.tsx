import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../home/Home";
import Listen from "../home/Listen";
import Found from "../home/Found";
import Account from "../home/Account";
import HomeStack from "./HomeStack";
import Icon from "../assets/iconfont";
import HeaderTabs from "./HeaderTabs";

export type BottomTabsParamList = {
  Home: undefined;
  Listen: undefined;
  Found: undefined;
  Account: undefined;
}

const Tab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <NavigationContainer>
      <Tab.Navigator
          screenOptions={{
          tabBarLabelStyle: { fontSize: 12 , 
            fontFamily: 'Georgia', 
            fontWeight: 'bold'}
      }}>
        <Tab.Screen name="Home" component={HomeStack} 
          options={{ tabBarIcon: ({color, size})=> (
          <Icon name="icon-shouye2" color={color} size={size} />
          ),  }} />
        <Tab.Screen name="Listen" component={Listen} 
          options={{ tabBarIcon: ({color, size})=> (
            <Icon name="icon-shoucang" color={color} size={size} />
          )}} />
        <Tab.Screen name="Found" component={Found} 
          options={{ tabBarIcon: ({color, size})=> (
            <Icon name="icon-faxian" color={color} size={size} />
          )}} />
        <Tab.Screen name="Account" component={Account} 
          options={{ tabBarIcon: ({color, size})=> (
            <Icon name="icon-wode" color={color} size={size} />
          )}} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default BottomTabs;