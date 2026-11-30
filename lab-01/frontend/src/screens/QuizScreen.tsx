
import { useState } from 'react';
import {
    View,
    Text,
    Pressable,
    ScrollView,
    StyleSheet,
} from 'react-native';

import { Word } from '../data/words';
import { Theme } from '../theme/colors';

type Props = {
    words: Word[];
    allWords: Word[];
    theme: Theme;
    onBack: () => void;
};

type Question = {
    word: Word;
    options: string[];
};

type Answer = {
    word: Word;
    correct: boolean;
};

function shuffle<T>(items: T[]): T[] {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function createQuestions(
    words: Word[],
    allWords: Word[]
): Question[] {
    return shuffle(words).map(word => {
        const wrongAnswers = [
            ...new Set(
                allWords
                    .filter(item =>
                        item.translation !== word.translation
                    )
                    .map(item => item.translation)
            ),
        ];

        return {
            word,
            options: shuffle([
                word.translation,
                ...shuffle(wrongAnswers).slice(0, 2),
            ]),
        };
    });
}

export default function QuizScreen({
    words,
    allWords,
    theme,
    onBack,
}: Props) {
    const [questions, setQuestions] = useState(
        () => createQuestions(words, allWords)
    );

    const [answers, setAnswers] = useState<Answer[]>([]);

    const [selected, setSelected] =
        useState<string | null>(null);

    const index = answers.length;
    const finished = index >= questions.length;

    const current = questions[index];

    const correctCount = answers.filter(
        answer => answer.correct
    ).length;

    const mistakes = answers
        .filter(answer => !answer.correct)
        .map(answer => answer.word);

    function nextQuestion() {
        if (selected === null || !current) return;

        setAnswers(previous => {
            if (previous.length !== index) return previous;

            return [
                ...previous,
                {
                    word: current.word,
                    correct:
                        selected === current.word.translation,
                },
            ];
        });

        setSelected(null);
    }

    function retryMistakes() {
        setQuestions(
            createQuestions(mistakes, allWords)
        );

        setAnswers([]);
        setSelected(null);
    }

    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            contentContainerStyle={styles.scroll}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.container}>
                <Pressable onPress={onBack}>
                    <Text style={[
                        styles.back,
                        { color: theme.link },
                    ]}>
                        ‹ Назад
                    </Text>
                </Pressable>

                <Text style={[
                    styles.title,
                    { color: theme.text },
                ]}>
                    {finished
                        ? 'Тест завершено'
                        : 'Перевір себе'}
                </Text>

                {finished ? (
                    <View style={styles.results}>
                        <Text style={[
                            styles.score,
                            { color: theme.link },
                        ]}>
                            {correctCount} / {questions.length}
                        </Text>

                        <Text style={{
                            color: theme.secondaryText,
                            textAlign: 'center',
                            fontSize: 15,
                        }}>
                            Правильних відповідей
                        </Text>

                        {mistakes.length > 0 ? (
                            <>
                                <Text style={[
                                    styles.sectionTitle,
                                    { color: theme.text },
                                ]}>
                                    Слова для повторення
                                </Text>

                                {mistakes.map(word => (
                                    <View
                                        key={word.id}
                                        style={[
                                            styles.mistakeRow,
                                            {
                                                borderColor: theme.border,
                                            },
                                        ]}
                                    >
                                        <Text style={{
                                            color: theme.text,
                                            fontSize: 17,
                                            fontWeight: '500',
                                        }}>
                                            {word.word}
                                        </Text>

                                        <Text style={{
                                            color: theme.secondaryText,
                                            marginTop: 5,
                                        }}>
                                            {word.translation}
                                        </Text>
                                    </View>
                                ))}

                                <Pressable
                                    onPress={retryMistakes}
                                    style={[
                                        styles.button,
                                        {
                                            backgroundColor: theme.primary,
                                        },
                                    ]}
                                >
                                    <Text style={styles.buttonText}>
                                        Повторити помилки
                                    </Text>
                                </Pressable>
                            </>
                        ) : (
                            <Text style={{
                                color: theme.text,
                                textAlign: 'center',
                                marginVertical: 24,
                            }}>
                                Чудово! Усі відповіді правильні.
                            </Text>
                        )}

                        <Pressable onPress={onBack}>
                            <Text style={[
                                styles.finishLink,
                                { color: theme.link },
                            ]}>
                                Завершити
                            </Text>
                        </Pressable>
                    </View>
                ) : (
                    <>
                        <Text style={[
                            styles.counter,
                            { color: theme.secondaryText },
                        ]}>
                            Питання {index + 1} з {questions.length}
                        </Text>

                        <View style={[
                            styles.progress,
                            { backgroundColor: theme.border },
                        ]}>
                            <View style={{
                                height: '100%',
                                backgroundColor: theme.accent,
                                width: `${(index + 1) / questions.length * 100}%`,
                            }} />
                        </View>

                        <View style={[
                            styles.questionCard,
                            { backgroundColor: theme.primary },
                        ]}>
                            <Text style={styles.word}>
                                {current.word.word}
                            </Text>

                            <Text style={styles.pronunciation}>
                                {current.word.pronunciation}
                            </Text>

                            <View style={styles.accent} />
                        </View>

                        <Text style={[
                            styles.instruction,
                            { color: theme.secondaryText },
                        ]}>
                            Обери правильний переклад
                        </Text>

                        {current.options.map(option => {
                            const answered = selected !== null;

                            const isCorrect =
                                answered &&
                                option === current.word.translation;

                            const isWrong =
                                answered &&
                                selected === option &&
                                !isCorrect;

                            return (
                                <Pressable
                                    key={option}
                                    disabled={answered}
                                    onPress={() =>
                                        setSelected(previous =>
                                            previous ?? option
                                        )
                                    }
                                    style={[
                                        styles.option,
                                        {
                                            backgroundColor: isCorrect
                                                ? 'rgba(53,150,109,0.12)'
                                                : isWrong
                                                ? 'rgba(214,92,92,0.12)'
                                                : theme.surface,

                                            borderColor: isCorrect
                                                ? '#35966D'
                                                : isWrong
                                                ? '#D65C5C'
                                                : theme.border,
                                        },
                                    ]}
                                >
                                    <Text style={{
                                        color: theme.text,
                                        fontSize: 16,
                                        flex: 1,
                                    }}>
                                        {option}
                                    </Text>

                                    <Text style={{
                                        fontSize: 19,
                                        color: isCorrect
                                            ? '#35966D'
                                            : '#D65C5C',
                                    }}>
                                        {isCorrect
                                            ? '✓'
                                            : isWrong
                                            ? '×'
                                            : ''}
                                    </Text>
                                </Pressable>
                            );
                        })}

                        {selected !== null && (
                            <Text style={[
                                styles.feedback,
                                { color: theme.text },
                            ]}>
                                {/* {selected === current.word.translation
                                    ? 'Правильна відповідь!'
                                    : `Правильна відповідь: ${current.word.translation}`} */}
                            </Text>
                        )}

                        <Pressable
                            disabled={selected === null}
                            onPress={nextQuestion}
                            style={[
                                styles.button,
                                {
                                    backgroundColor: theme.primary,
                                    opacity: selected === null ? 0.4 : 1,
                                },
                            ]}
                        >
                            <Text style={styles.buttonText}>
                                {index === questions.length - 1
                                    ? 'Завершити тест'
                                    : 'Наступне питання'}
                            </Text>
                        </Pressable>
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
        paddingTop: 16,
        paddingBottom: 150,
    },

    container: {
        width: '100%',
        maxWidth: 560,
    },

    back: {
        fontSize: 17,
        paddingVertical: 10,
        marginBottom: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: '600',
        letterSpacing: -0.7,
    },

    counter: {
        fontSize: 13,
        marginTop: 12,
        marginBottom: 10,
    },

    progress: {
        height: 4,
        borderRadius: 3,
        overflow: 'hidden',
        marginBottom: 24,
    },

    questionCard: {
        minHeight: 180,
        borderRadius: 18,
        padding: 24,
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 12,
    },

    word: {
        fontSize: 30,
        color: '#FFFFFF',
        fontWeight: '600',
        letterSpacing: -0.5,
    },

    pronunciation: {
        fontSize: 16,
        color: '#C4D5F5',
    },

    accent: {
        width: 32,
        height: 3,
        borderRadius: 2,
        backgroundColor: '#EDA020',
        marginTop: 6,
    },

    instruction: {
        fontSize: 14,
        marginTop: 26,
        marginBottom: 14,
    },

    option: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 18,
        paddingVertical: 16,
        minHeight: 54,
        borderWidth: 1,
        borderRadius: 10,
        marginBottom: 10,
    },

    feedback: {
        fontSize: 14,
        lineHeight: 21,
        marginTop: 8,
    },

    button: {
        minHeight: 52,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
        paddingHorizontal: 12,
    },

    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },

    results: {
        marginTop: 30,
        gap: 10,
    },

    score: {
        fontSize: 52,
        fontWeight: '600',
        textAlign: 'center',
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: '600',
        marginTop: 24,
        marginBottom: 8,
    },

    mistakeRow: {
        borderBottomWidth: StyleSheet.hairlineWidth,
        paddingVertical: 14,
    },

    finishLink: {
        textAlign: 'center',
        fontSize: 16,
        paddingVertical: 16,
    },
});
