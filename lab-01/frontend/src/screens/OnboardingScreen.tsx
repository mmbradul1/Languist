
import { useState, useEffect, useRef } from 'react';

import {
    View,
    Text,
    Pressable,
    ScrollView,
    StyleSheet,
    Animated,
} from 'react-native';

import Logo from '../../assets/logo.svg';

import {
    languages,
    levels,
    goals,
    Language,
    Level,
    DailyGoal,
    Preferences,
} from '../data/courses';

import { Theme } from '../theme/colors';

type Props = {
    theme: Theme;
    onComplete: (preferences: Preferences) => Promise<void>;
};

const headings = [
    {
        title: 'Яку мову хочеш вивчати?',
        description: 'Обери мову, з якої почнемо.',
    },
    {
        title: 'Який твій рівень?',
        description: 'Підберемо слова відповідної складності.',
    },
    {
        title: 'Скільки слів на день?',
        description: 'Обери комфортний для себе темп.',
    },
];

export default function OnboardingScreen({
    theme,
    onComplete,
}: Props) {
    const [step, setStep] = useState(0);

    const [language, setLanguage] =
        useState<Language | null>(null);

    const [level, setLevel] =
        useState<Level | null>(null);

    const [dailyGoal, setDailyGoal] =
        useState<DailyGoal>(10);

    const [saving, setSaving] = useState(false);

    const opacity = useRef(new Animated.Value(0)).current;

    const canContinue =
        step === 0 ? language !== null :
        step === 1 ? level !== null :
        true;

    useEffect(() => {
        opacity.setValue(0);

        const animation = Animated.timing(opacity, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
        });

        animation.start();

        return () => animation.stop();
    }, [step, opacity]);

    async function nextStep() {
        if (!canContinue || saving) return;

        if (step < 2) {
            setStep(previous => previous + 1);
            return;
        }

        if (language && level) {
            setSaving(true);

            try {
                await onComplete({
                    language,
                    level,
                    dailyGoal,
                });
            } finally {
                setSaving(false);
            }
        }
    }

    function renderOption(
        key: string,
        label: string,
        description: string,
        selected: boolean,
        onPress: () => void,
        code?: string,
    ) {
        return (
            <Pressable
                key={key}
                onPress={onPress}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                style={[
                    styles.option,
                    { borderBottomColor: theme.border },
                ]}
            >
                {code && (
                    <View style={[
                        styles.code,
                        { backgroundColor: theme.surface },
                    ]}>
                        <Text style={[
                            styles.codeText,
                            { color: theme.link },
                        ]}>
                            {code}
                        </Text>
                    </View>
                )}

                <View style={styles.optionContent}>
                    <Text style={[
                        styles.optionTitle,
                        { color: theme.text },
                    ]}>
                        {label}
                    </Text>

                    <Text style={[
                        styles.optionDescription,
                        { color: theme.secondaryText },
                    ]}>
                        {description}
                    </Text>
                </View>

                <View style={[
                    styles.radio,
                    {
                        borderColor: selected
                            ? theme.link
                            : theme.secondaryText,
                    },
                ]}>
                    {selected && (
                        <View style={[
                            styles.radioDot,
                            { backgroundColor: theme.link },
                        ]} />
                    )}
                </View>
            </Pressable>
        );
    }

    return (
        <View style={[
            styles.container,
            { backgroundColor: theme.background },
        ]}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Pressable
                        onPress={() => setStep(step - 1)}
                        disabled={step === 0 || saving}
                        accessibilityLabel="Назад"
                        style={[
                            styles.backButton,
                            { opacity: step === 0 ? 0 : 1 },
                        ]}
                    >
                        <Text style={[
                            styles.backText,
                            { color: theme.text },
                        ]}>
                            ‹
                        </Text>
                    </Pressable>

                    <Logo width={120} height={40} />

                    <View style={styles.backButton} />
                </View>

                <View style={styles.progress}>
                    {[0, 1, 2].map(index => (
                        <View
                            key={index}
                            style={[
                                styles.progressSegment,
                                {
                                    backgroundColor:
                                        index <= step
                                            ? theme.link
                                            : theme.border,
                                },
                            ]}
                        />
                    ))}
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    style={{ flex: 1 }}
                    contentContainerStyle={styles.scroll}
                >
                    <Animated.View style={{ opacity }}>
                        <Text style={[
                            styles.step,
                            { color: theme.secondaryText },
                        ]}>
                            0{step + 1} / 03
                        </Text>

                        <Text style={[
                            styles.title,
                            { color: theme.text },
                        ]}>
                            {headings[step].title}
                        </Text>

                        <Text style={[
                            styles.description,
                            { color: theme.secondaryText },
                        ]}>
                            {headings[step].description}
                        </Text>

                        <View style={styles.options}>
                            {step === 0 && languages.map(item =>
                                renderOption(
                                    item.id,
                                    item.name,
                                    item.native,
                                    language === item.id,
                                    () => setLanguage(item.id),
                                    item.id.toUpperCase(),
                                )
                            )}

                            {step === 1 && levels.map(item =>
                                renderOption(
                                    item.id,
                                    item.id,
                                    item.name,
                                    level === item.id,
                                    () => setLevel(item.id),
                                )
                            )}

                            {step === 2 && goals.map(item =>
                                renderOption(
                                    String(item.value),
                                    `${item.value} слів`,
                                    item.name,
                                    dailyGoal === item.value,
                                    () => setDailyGoal(item.value),
                                )
                            )}
                        </View>
                    </Animated.View>
                </ScrollView>

                <Pressable
                    onPress={nextStep}
                    disabled={!canContinue || saving}
                    accessibilityRole="button"
                    accessibilityState={{
                        disabled: !canContinue || saving,
                    }}
                    style={[
                        styles.nextButton,
                        {
                            backgroundColor: theme.primary,
                            opacity:
                                canContinue && !saving ? 1 : 0.4,
                        },
                    ]}
                >
                    <Text style={styles.nextText}>
                        {saving
                            ? 'Збереження...'
                            : step === 2
                            ? 'Почати навчання'
                            : 'Далі'}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
    content: {
        flex: 1,
        width: '100%',
        maxWidth: 560,
        paddingHorizontal: 24,
        paddingBottom: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    backButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
    },
    backText: {
        fontSize: 36,
        fontWeight: '400',
    },
    progress: {
        flexDirection: 'row',
        gap: 6,
        marginTop: 16,
    },
    progressSegment: {
        flex: 1,
        height: 3,
        borderRadius: 2,
    },
    scroll: {
        paddingTop: 32,
        paddingBottom: 24,
    },
    step: {
        fontSize: 12,
        fontWeight: '500',
        letterSpacing: 1,
        marginBottom: 14,
    },
    title: {
        fontSize: 30,
        fontWeight: '600',
        letterSpacing: -0.7,
    },
    description: {
        fontSize: 15,
        lineHeight: 22,
        marginTop: 12,
    },
    options: {
        marginTop: 28,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 74,
        paddingVertical: 14,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    code: {
        width: 44,
        height: 44,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    codeText: {
        fontSize: 14,
        fontWeight: '600',
    },
    optionContent: {
        flex: 1,
        paddingRight: 12,
    },
    optionTitle: {
        fontSize: 17,
        fontWeight: '500',
    },
    optionDescription: {
        fontSize: 13,
        marginTop: 4,
    },
    radio: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 1.5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    nextButton: {
        minHeight: 52,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
    },
    nextText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
});
