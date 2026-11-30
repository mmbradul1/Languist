
import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import {
    SafeAreaProvider,
    SafeAreaView,
} from 'react-native-safe-area-context';

import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import AboutScreen from './src/screens/AboutScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import DictionaryScreen from './src/screens/DictionaryScreen';

import TabBar, { Tab } from './src/navigation/TabBar';

import { lightTheme, darkTheme } from './src/theme/colors';
import { Preferences } from './src/data/courses';

import {
    loadPreferences,
    savePreferences,
} from './src/storage/preferences';

type Screen = 'splash' | 'onboarding' | Tab;

export default function App() {
    const [screen, setScreen] = useState<Screen>('splash');

    const [isDark, setIsDark] = useState(false);

    const [preferences, setPreferences] =
        useState<Preferences | null>(null);

    const theme = isDark ? darkTheme : lightTheme;

    const isMainScreen =
        screen === 'home' ||
        screen === 'dictionary' ||
        screen === 'about';

    function toggleTheme() {
        setIsDark(previous => !previous);
    }

    useEffect(() => {
        let active = true;

        async function initializeApp() {
            const [savedPreferences] = await Promise.all([
                loadPreferences().catch(() => null),

                new Promise<void>(resolve =>
                    setTimeout(resolve, 2500)
                ),
            ]);

            if (!active) return;

            setPreferences(savedPreferences);

            setScreen(
                savedPreferences ? 'home' : 'onboarding'
            );
        }

        initializeApp();

        return () => {
            active = false;
        };
    }, []);

    async function completeOnboarding(
        settings: Preferences
    ) {
        try {
            await savePreferences(settings);

            setPreferences(settings);
            setScreen('home');
        } catch {
            Alert.alert(
                'Помилка',
                'Не вдалося зберегти налаштування.'
            );
        }
    }

    return (
        <SafeAreaProvider>
            <StatusBar style={isDark ? 'light' : 'dark'} />

            <SafeAreaView style={{
                flex: 1,
                backgroundColor: theme.background,
            }}>
                {screen === 'splash' && (
                    <SplashScreen />
                )}

                {screen === 'onboarding' && (
                    <OnboardingScreen
                        theme={theme}
                        onComplete={completeOnboarding}
                    />
                )}

                {isMainScreen && preferences && (
                    <>
                        <View style={{ flex: 1 }}>
                            <View style={{
                                flex: 1,
                                display:
                                    screen === 'home'
                                        ? 'flex'
                                        : 'none',
                            }}>
                                <HomeScreen
                                    key={`${preferences.language}-${preferences.level}`}
                                    theme={theme}
                                    preferences={preferences}
                                    onChangeCourse={() =>
                                        setScreen('onboarding')
                                    }
                                />
                            </View>

                            {screen === 'dictionary' && (
                                <DictionaryScreen
                                    theme={theme}
                                    preferences={preferences}
                                />
                            )}

                            {screen === 'about' && (
                                <AboutScreen
                                    theme={theme}
                                    isDark={isDark}
                                    onToggleTheme={toggleTheme}
                                    onBack={() => setScreen('home')}
                                />
                            )}
                        </View>

                        <TabBar
                            theme={theme}
                            activeTab={screen as Tab}
                            onChange={setScreen}
                        />
                    </>
                )}
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
