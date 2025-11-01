import React from 'react';
import { View, Text, Button, TouchableOpacity, Image, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/themeContext';
import { textStyles } from '../theme/textStyles';
import AppBar from '../components/appBar';
import HomeButton from '../components/HomeButton';
import { Strings } from '../../constants/strings';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/HomeStackNavigator';

export default function HomeScreen() {
    const { colors } = useTheme();
    const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

    const buttonIcons = {
        'Pokedex': require('../../assets/icons/ic_pokedex.png'),
        'Collection': require('../../assets/icons/ic_collection.png'),
        'Nuzlocke': require('../../assets/icons/ic_nuzlock.png'),
        'News': require('../../assets/icons/ic_news.png'),
    };

    const buttons = [
        { title: Strings.pokedexScreenTitle, screen: 'Pokedex', type: 'Pokedex' as const },
        { title: Strings.collectionScreenTitle, screen: 'Collection', type: 'Collection' as const },
        { title: Strings.nuzlockeScreenTitle, screen: 'Nuzlocke', type: 'Nuzlocke' as const },
        { title: Strings.newsScreenTitle, screen: 'News', type: 'News' as const },
    ];

    return (
        <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
            <View style={{
                flex: 1,
                padding: 24,
                paddingBottom: 120
            }}>
                <AppBar />
                <Text style={[
                    textStyles.h1,
                    { color: colors.text },
                    { marginTop: 120 }
                ]}>
                    {Strings.home.welcomeMessage}
                </Text>

                <View style={{
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    marginTop: 32,
                    marginBottom: 40
                }}>
                    {buttons.map((button, index) => (
                        <HomeButton
                            key={index}
                            title={button.title}
                            icon={buttonIcons[button.screen as keyof typeof buttonIcons]}
                            shadow={require('../../assets/icons/ic_shadow.png')}
                            buttonType={button.type}
                            onPress={() => navigation.navigate(button.screen as keyof HomeStackParamList)}
                        />
                    ))}
                </View>

                <Image
                    source={require('../../assets/images/pokeball-background.png')}
                    style={{
                        position: 'absolute',
                        right: -100,
                        top: 80,
                        zIndex: -1,
                    }}
                />

                <View style={{
                    alignSelf: 'center',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                }}>
                    <Image
                        source={require('../../assets/effects/red-blur-effect.png')}
                        style={{
                            position: 'absolute',
                        }}
                    />
                    <Image
                        source={require('../../assets/images/placeholder-trainer.png')}
                    />
                </View>
            </View>
        </SafeAreaView >
    );
}