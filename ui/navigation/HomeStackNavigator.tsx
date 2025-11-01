import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import PokedexScreen from "../screens/PokedexScreen";
import CollectionScreen from "../screens/CollectionScreen";
import NuzlockeScreen from "../screens/NuzlockeScreen";
import NewsScreen from "../screens/NewsScreen";

const Stack = createNativeStackNavigator();

export type HomeStackParamList = {
    Home: undefined;
    Pokedex: undefined;
    Collection: undefined;
    Nuzlocke: undefined;
    News: undefined;
};

const HomeStackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Pokedex" component={PokedexScreen} />
            <Stack.Screen name="Collection" component={CollectionScreen} />
            <Stack.Screen name="Nuzlocke" component={NuzlockeScreen} />
            <Stack.Screen name="News" component={NewsScreen} />
        </Stack.Navigator>
    );
};

export default HomeStackNavigator;
