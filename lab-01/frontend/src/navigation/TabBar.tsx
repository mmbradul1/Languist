
import { useEffect, useRef, useState } from 'react';

import {
    View,
    Text,
    Pressable,
    StyleSheet,
    Animated,
} from 'react-native';

import Svg, { Path } from 'react-native-svg';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
    GlassView,
    isLiquidGlassAvailable,
    isGlassEffectAPIAvailable,
} from 'expo-glass-effect';

import { Theme } from '../theme/colors';

export type Tab = 'home' | 'dictionary' | 'about';

type Props = {
    activeTab: Tab;
    theme: Theme;
    onChange: (tab: Tab) => void;
};

const tabs: {
    id: Tab;
    title: string;
    path: string;
}[] = [
    {
        id: 'home',
        title: 'Практика',
        path: 'M12 2 22 7 12 12 2 7 12 2Z M2 12 12 17 22 12 M2 17 12 22 22 17',
    },
    {
        id: 'dictionary',
        title: 'Словник',
        path: 'M12 7 Q7 3 3 5 V19 Q7 17 12 21 Q17 17 21 19 V5 Q17 3 12 7Z M12 7 V21',
    },
    {
        id: 'about',
        title: 'Налаштування',
        path: 'M16 7 A4 4 0 1 1 8 7 A4 4 0 1 1 16 7 M4 21 V19 A6 6 0 0 1 10 13 H14 A6 6 0 0 1 20 19 V21',
    },
];

export default function TabBar({
    activeTab,
    theme,
    onChange,
}: Props) {
    const insets = useSafeAreaInsets();

    const isDark = theme.background === '#121212';

    const glassAvailable =
        isGlassEffectAPIAvailable() &&
        isLiquidGlassAvailable();

    const [barWidth, setBarWidth] = useState(0);

    const activeIndex = tabs.findIndex(
        tab => tab.id === activeTab
    );

    const tabWidth = Math.max(0, (barWidth - 10) / tabs.length);

    const position = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const animation = Animated.spring(position, {
            toValue: activeIndex * tabWidth,
            damping: 20,
            stiffness: 190,
            mass: 0.8,
            useNativeDriver: true,
        });

        animation.start();

        return () => animation.stop();
    }, [activeIndex, tabWidth, position]);

    const content = (
        <View
            style={styles.container}
            onLayout={event =>
                setBarWidth(event.nativeEvent.layout.width)
            }
        >
            {barWidth > 0 && (
                <Animated.View
                    pointerEvents="none"
                    style={[
                        styles.activeIndicator,
                        {
                            width: tabWidth,
                            backgroundColor: isDark
                                ? 'rgba(255,255,255,0.12)'
                                : 'rgba(26,71,164,0.08)',

                            borderColor: isDark
                                ? 'rgba(255,255,255,0.10)'
                                : 'rgba(255,255,255,0.65)',

                            transform: [
                                { translateX: position },
                            ],
                        },
                    ]}
                />
            )}

            {tabs.map(tab => {
                const active = activeTab === tab.id;

                const color = active
                    ? theme.link
                    : theme.secondaryText;

                return (
                    <Pressable
                        key={tab.id}
                        onPress={() => onChange(tab.id)}
                        accessibilityRole="tab"
                        accessibilityState={{
                            selected: active,
                        }}
                        style={styles.tab}
                    >
                        <Svg
                            width={24}
                            height={24}
                            viewBox="0 0 24 24"
                        >
                            <Path
                                d={tab.path}
                                stroke={color}
                                strokeWidth={active ? 2 : 1.6}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                            />
                        </Svg>

                        <Text
                            style={[
                                styles.label,
                                {
                                    color,
                                    fontWeight: active
                                        ? '600'
                                        : '400',
                                },
                            ]}
                        >
                            {tab.title}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );

    return (
        <View
            pointerEvents="box-none"
            style={[
                styles.wrapper,
                { bottom: insets.bottom + 8 },
            ]}
        >
            <View style={styles.shadow}>
                {glassAvailable ? (
                    <GlassView
                        glassEffectStyle="regular"
                        colorScheme={isDark ? 'dark' : 'light'}
                        isInteractive
                        style={styles.glass}
                    >
                        {content}
                    </GlassView>
                ) : (
                    <BlurView
                        intensity={80}
                        tint={isDark ? 'dark' : 'light'}
                        style={[
                            styles.glass,
                            styles.blur,
                            {
                                backgroundColor: isDark
                                    ? 'rgba(35,35,38,0.25)'
                                    : 'rgba(255,255,255,0.25)',

                                borderColor: isDark
                                    ? 'rgba(255,255,255,0.15)'
                                    : 'rgba(255,255,255,0.85)',
                            },
                        ]}
                    >
                        {content}
                    </BlurView>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
        paddingHorizontal: 20,
        zIndex: 100,
    },

    shadow: {
        width: '100%',
        maxWidth: 480,
        borderRadius: 36,

        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.12,
        shadowRadius: 16,
    },

    glass: {
        width: '100%',
        borderRadius: 36,
    },

    blur: {
        overflow: 'hidden',
        borderWidth: 1,
    },

    container: {
        flexDirection: 'row',
        padding: 5,
        position: 'relative',
    },

    activeIndicator: {
        position: 'absolute',
        left: 5,
        top: 5,
        bottom: 5,
        borderRadius: 30,
        borderWidth: 1,
    },

    tab: {
        flex: 1,
        minHeight: 58,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        zIndex: 1,
    },

    label: {
        fontSize: 11,
    },
});
