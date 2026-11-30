import QuizScreen from './QuizScreen';
import { useState, useRef, useMemo } from 'react';

import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Pressable,
    Animated,
} from 'react-native';

import Logo from '../../assets/logo.svg';
import Flashcard from '../components/Flashcard';

import { Theme } from '../theme/colors';
import { Preferences, languages } from '../data/courses';
import { getWords } from '../data/words';

type Props = {
    theme: Theme;
    preferences: Preferences;
    onChangeCourse: () => void;
};

type Rating = 'unknown' | 'hard' | 'known';

export default function HomeScreen({
    theme,
    preferences,
    onChangeCourse,
}: Props) {
    const words = useMemo(
        () => getWords(preferences.language, preferences.level),
        [preferences.language, preferences.level]
    );

    const [index, setIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const [finished, setFinished] = useState(false);
    const [ratings, setRatings] = useState<Rating[]>([]);
    const [busy, setBusy] = useState(false);
    const [quizOpen, setQuizOpen] = useState(false);

    const locked = useRef(false);
    const rotation = useRef(new Animated.Value(0)).current;
    const slide = useRef(new Animated.Value(0)).current;

    const currentWord = words[index];

    const difficultWords = words.filter(
    (_, wordIndex) =>
        ratings[wordIndex] === 'unknown' ||
        ratings[wordIndex] === 'hard'
);

    const language = languages.find(
        item => item.id === preferences.language
    );

    function lock() {
        locked.current = true;
        setBusy(true);
    }

    function unlock() {
        locked.current = false;
        setBusy(false);
    }

    function flipCard() {
        if (locked.current) return;

        lock();

        const next = !flipped;

        setFlipped(next);

        Animated.timing(rotation, {
            toValue: next ? 180 : 0,
            duration: 350,
            useNativeDriver: true,
        }).start(() => unlock());
    }

    function rateWord(rating: Rating) {
        if (!flipped || locked.current) return;

        lock();

        Animated.timing(slide, {
            toValue: -1,
            duration: 180,
            useNativeDriver: true,
        }).start(({ finished: completed }) => {
            if (!completed) {
                unlock();
                return;
            }

            setRatings(previous => [...previous, rating]);

            if (index === words.length - 1) {
                setFinished(true);
                unlock();
                return;
            }

            setIndex(previous => previous + 1);
            setFlipped(false);

            rotation.setValue(0);
            slide.setValue(1);

            Animated.timing(slide, {
                toValue: 0,
                duration: 230,
                useNativeDriver: true,
            }).start(() => unlock());
        });
    }

    function restart() {
        if (locked.current) return;

        setIndex(0);
        setFlipped(false);
        setFinished(false);
        setRatings([]);

        rotation.setValue(0);
        slide.setValue(0);
    }

    const translateX = slide.interpolate({
        inputRange: [-1, 0, 1],
        outputRange: [-280, 0, 280],
    });

    const cardOpacity = slide.interpolate({
        inputRange: [-1, 0, 1],
        outputRange: [0, 1, 0],
    });

    const ratingOptions: {
        id: Rating;
        label: string;
        color: string;
    }[] = [
        { id: 'unknown', label: 'Не знаю', color: '#D65C5C' },
        { id: 'hard', label: 'Важко', color: '#EDA020' },
        { id: 'known', label: 'Знаю', color: '#35966D' },
    ];

    if (quizOpen) {
        return (
            <QuizScreen
                words={difficultWords}
                allWords={words}
                theme={theme}
                onBack={() => setQuizOpen(false)}
            />
        );
    }

    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            contentContainerStyle={styles.scroll}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.container}>
                <View style={styles.header}>
                    <Logo width={115} height={36} />

                    <Pressable
                        onPress={onChangeCourse}
                        style={[
                            styles.courseButton,
                            { borderColor: theme.border },
                        ]}
                    >
                        <Text style={{
                            color: theme.text,
                            fontWeight: '500',
                        }}>
                            {preferences.language.toUpperCase()} · {preferences.level}
                        </Text>
                        <Text style={{
                            color: theme.secondaryText,
                        }}>
                            ▾
                        </Text>
                    </Pressable>
                </View>

                {/* <Text style={[
                    styles.eyebrow,
                    { color: theme.secondaryText },
                ]}>
                    {language?.name.toUpperCase()} / {preferences.level}
                </Text> */}

                <Text style={[
                    styles.title,
                    { color: theme.text },
                ]}>
                    Щоденна практика
                </Text>

                {finished ? (
                    <View style={styles.results}>
                        <Text style={[
                            styles.resultTitle,
                            { color: theme.text },
                        ]}>
                            Сесію завершено
                        </Text>

                        <Text style={{
                            color: theme.secondaryText,
                            lineHeight: 22,
                        }}>
                            Опрацьовано {ratings.length} карток.
                        </Text>

                        {ratingOptions.map(option => (
                            <View
                                key={option.id}
                                style={[
                                    styles.resultRow,
                                    { borderBottomColor: theme.border },
                                ]}
                            >
                                <Text style={{
                                    color: theme.text,
                                    fontSize: 16,
                                }}>
                                    {option.label}
                                </Text>

                                <Text style={{
                                    color: theme.text,
                                    fontSize: 22,
                                    fontWeight: '600',
                                }}>
                                    {ratings.filter(
                                        rating => rating === option.id
                                    ).length}
                                </Text>
                            </View>
                        ))}

                        {difficultWords.length > 0 && (
                            <Pressable
                                onPress={() => setQuizOpen(true)}
                                style={[
                                    styles.primaryButton,
                                    { backgroundColor: theme.primary },
                                ]}
                            >
                                <Text style={styles.primaryText}>
                                    Пройти тест
                                </Text>
                            </Pressable>
                        )}

                        <Pressable
                            onPress={restart}
                            style={[
                                styles.primaryButton,
                                { backgroundColor: theme.primary },
                            ]}
                        >
                            <Text style={styles.primaryText}>
                                Повторити картки
                            </Text>
                        </Pressable>
                    </View>
                ) : (
                    <>
                        <View style={styles.progressInfo}>
                            <Text style={{
                                color: theme.secondaryText,
                                fontSize: 13,
                            }}>
                                Картка {index + 1} з {words.length}
                            </Text>

                            <Text style={{
                                color: theme.secondaryText,
                                fontSize: 13,
                            }}>
                                Мета: {preferences.dailyGoal} слів
                            </Text>
                        </View>

                        <View style={[
                            styles.progressTrack,
                            { backgroundColor: theme.border },
                        ]}>
                            <View style={{
                                height: '100%',
                                width: `${ratings.length / words.length * 100}%`,
                                backgroundColor: theme.accent,
                                borderRadius: 3,
                            }} />
                        </View>

                        <Animated.View style={{
                            opacity: cardOpacity,
                            transform: [{ translateX }],
                        }}>
                            <Flashcard
                                word={currentWord}
                                language={preferences.language}
                                theme={theme}
                                rotation={rotation}
                                flipped={flipped}
                                onFlip={flipCard}
                            />
                        </Animated.View>

                        <View style={styles.actions}>
                            {flipped ? (
                                <>
                                    <Text style={[
                                        styles.question,
                                        { color: theme.secondaryText },
                                    ]}>
                                        Наскільки добре ти знаєш слово?
                                    </Text>

                                    <View style={styles.ratingButtons}>
                                        {ratingOptions.map(option => (
                                            <Pressable
                                                key={option.id}
                                                disabled={busy}
                                                onPress={() => rateWord(option.id)}
                                                style={[
                                                    styles.ratingButton,
                                                    {
                                                        borderColor: theme.border,
                                                        opacity: busy ? 0.5 : 1,
                                                    },
                                                ]}
                                            >
                                                <View style={[
                                                    styles.ratingDot,
                                                    { backgroundColor: option.color },
                                                ]} />

                                                <Text style={{
                                                    color: theme.text,
                                                    fontWeight: '500',
                                                }}>
                                                    {option.label}
                                                </Text>
                                            </Pressable>
                                        ))}
                                    </View>
                                </>
                            ) : (
                                <Pressable
                                    disabled={busy}
                                    onPress={flipCard}
                                    style={[
                                        styles.revealButton,
                                        { borderColor: theme.border },
                                    ]}
                                >
                                    <Text style={{
                                        color: theme.link,
                                        fontSize: 16,
                                        fontWeight: '500',
                                    }}>
                                        Показати переклад
                                    </Text>
                                </Pressable>
                            )}
                        </View>
                    </>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flexGrow: 1,
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingBottom: 100,
    },
    container: {
        width: '100%',
        maxWidth: 560,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 30,
        paddingVertical: 12,
    },
    courseButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 11,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderRadius: 8,
    },
    eyebrow: {
        fontSize: 11,
        fontWeight: '500',
        letterSpacing: 1.3,
        marginBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        letterSpacing: -0.7,
    },
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        marginBottom: 10,
    },
    progressTrack: {
        height: 4,
        borderRadius: 3,
        marginBottom: 24,
        overflow: 'hidden',
    },
    actions: {
        marginTop: 20,
        minHeight: 90,
    },
    question: {
        textAlign: 'center',
        fontSize: 13,
        marginBottom: 14,
    },
    ratingButtons: {
        flexDirection: 'row',
        gap: 8,
    },
    ratingButton: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 10,
        minHeight: 54,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },
    ratingDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
    },
    revealButton: {
        borderWidth: 1,
        borderRadius: 10,
        minHeight: 52,
        alignItems: 'center',
        justifyContent: 'center',
    },
    results: {
        marginTop: 32,
        gap: 18,
    },
    resultTitle: {
        fontSize: 25,
        fontWeight: '600',
    },
    resultRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: StyleSheet.hairlineWidth,
        paddingVertical: 14,
    },
    primaryButton: {
        minHeight: 52,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
    },
    primaryText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
    },
});
