import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import PokedexScreen from "../screens/PokedexScreen";
import CollectionScreen from "../screens/CollectionScreen";
import NuzlockeScreen from "../screens/NuzlockeScreen";
import NewsScreen from "../screens/NewsScreen";
import PokemonDetailScreen from "../screens/PokemonDetailScreen";
import { PokemonModel } from "../../domain/model/Pokemon";

const Stack = createNativeStackNavigator();

export type HomeStackParamList = {
    Home: undefined;
    Pokedex: undefined;
    Collection: undefined;
    Nuzlocke: undefined;
    News: undefined;
    PokemonDetail: { pokemon: PokemonModel };
};

const HomeStackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Pokedex" component={PokedexScreen} />
            <Stack.Screen name="Collection" component={CollectionScreen} />
            <Stack.Screen name="Nuzlocke" component={NuzlockeScreen} />
            <Stack.Screen name="News" component={NewsScreen} />
            <Stack.Screen name="PokemonDetail" component={PokemonDetailScreen} />
        </Stack.Navigator>
    );
};

export default HomeStackNavigator;
