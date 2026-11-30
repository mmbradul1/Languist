
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { Word } from '../data/words';
import { Theme } from '../theme/colors';

type Props = {
    word: Word;
    language: string;
    theme: Theme;
    rotation: Animated.Value;
    flipped: boolean;
    onFlip: () => void;
};

export default function Flashcard({
    word,
    language,
    theme,
    rotation,
    flipped,
    onFlip,
}: Props) {
    const frontRotation = rotation.interpolate({
        inputRange: [0, 180],
        outputRange: ['0deg', '180deg'],
    });

    const backRotation = rotation.interpolate({
        inputRange: [0, 180],
        outputRange: ['180deg', '360deg'],
    });

    const frontOpacity = rotation.interpolate({
        inputRange: [0, 89.9, 90, 180],
        outputRange: [1, 1, 0, 0],
    });

    const backOpacity = rotation.interpolate({
        inputRange: [0, 90, 90.1, 180],
        outputRange: [0, 0, 1, 1],
    });

    return (
        <Pressable
            onPress={onFlip}
            accessibilityRole="button"
            accessibilityLabel={
                flipped
                    ? word.translation
                    : `${word.word}. Показати переклад`
            }
        >
            <View style={styles.container}>
                <Animated.View
                    accessibilityElementsHidden={flipped}
                    style={[
                        styles.face,
                        styles.frontFace,
                        {
                            backgroundColor: theme.primary,
                            opacity: frontOpacity,
                            transform: [
                                { perspective: 1000 },
                                { rotateY: frontRotation },
                            ],
                        },
                    ]}
                >
                    {/* <Text style={styles.language}>
                        {language.toUpperCase()} / СЛОВО
                    </Text> */}

                    <View style={styles.center}>
                        <Text
                            adjustsFontSizeToFit
                            numberOfLines={2}
                            style={styles.word}
                        >
                            {word.word}
                        </Text>

                        {word.pronunciation !== '' && (
                            <Text style={styles.pronunciation}>
                                {word.pronunciation}
                            </Text>
                        )}

                        <View style={styles.accent} />
                    </View>

                    {/* <Text style={styles.hint}>
                        Згадай переклад
                    </Text> */}
                </Animated.View>

                <Animated.View
                    accessibilityElementsHidden={!flipped}
                    style={[
                        styles.face,
                        {
                            backgroundColor: theme.surface,
                            borderWidth: 1,
                            borderColor: theme.border,
                            opacity: backOpacity,
                            transform: [
                                { perspective: 1000 },
                                { rotateY: backRotation },
                            ],
                        },
                    ]}
                >
                    <View>
                        <View style={styles.accent} />

                        {/* <Text style={[
                            styles.label,
                            { color: theme.secondaryText },
                        ]}>
                            UA / ПЕРЕКЛАД
                        </Text> */}
                    </View>

                    <View>
                        <Text style={[
                            styles.original,
                            { color: theme.secondaryText },
                        ]}>
                            {word.word}
                        </Text>

                        <Text style={[
                            styles.translation,
                            { color: theme.text },
                        ]}>
                            {word.translation}
                        </Text>
                    </View>

                    <View style={[
                        styles.exampleBlock,
                        { borderColor: theme.border },
                    ]}>
                        <Text style={[
                            styles.label,
                            { color: theme.link },
                        ]}>
                            ПРИКЛАД ВЖИВАННЯ
                        </Text>

                        <Text style={[
                            styles.example,
                            { color: theme.text },
                        ]}>
                            {word.example}
                        </Text>

                        <Text style={[
                            styles.exampleTranslation,
                            { color: theme.secondaryText },
                        ]}>
                            {word.exampleTranslation}
                        </Text>
                    </View>
                </Animated.View>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 330,
        position: 'relative',
    },
    face: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 18,
    padding: 24,
    justifyContent: 'space-between',
    backfaceVisibility: 'hidden',
},
    frontFace: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    },
    language: {
        fontSize: 11,
        letterSpacing: 1.5,
        color: '#DCE7FF',
        fontWeight: '500',
    },
    center: {
        width: '100%',
        alignItems: 'flex-start',
        gap: 12,
    },
    word: {
        fontSize: 34,
        fontWeight: '600',
        letterSpacing: -0.8,
        color: '#FFFFFF',
        textAlign: 'left',
    },
    accent: {
        backgroundColor: '#EDA020',
        width: 32,
        height: 3,
        borderRadius: 2,
        marginTop: 6,
    },
    hint: {
        color: '#DCE7FF',
        fontSize: 13,
    },
    label: {
        fontSize: 11,
        letterSpacing: 1,
        fontWeight: '600',
        marginTop: 10,
    },
    original: {
        fontSize: 15,
        marginBottom: 8,
    },
    translation: {
        fontSize: 27,
        fontWeight: '600',
        letterSpacing: -0.4,
    },
    exampleBlock: {
        borderTopWidth: StyleSheet.hairlineWidth,
        paddingTop: 8,
        gap: 8,
    },
    example: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: '500',
    },
    exampleTranslation: {
        fontSize: 14,
        lineHeight: 20,
    },
    pronunciation: {
    fontSize: 18,
    fontWeight: '400',
    color: '#C4D5F5',
    textAlign: 'left',
},
});
