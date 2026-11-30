
import { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    ScrollView,
    StyleSheet,
} from 'react-native';

import { Theme } from '../theme/colors';
import { Preferences, languages } from '../data/courses';
import { getWords } from '../data/words';

type Props = {
    theme: Theme;
    preferences: Preferences;
};

export default function DictionaryScreen({
    theme,
    preferences,
}: Props) {
    const [query, setQuery] = useState('');

    const words = getWords(
        preferences.language,
        preferences.level
    );

    const language = languages.find(
        item => item.id === preferences.language
    );

    const filteredWords = words.filter(item =>
        item.word.toLowerCase().includes(query.trim().toLowerCase()) ||
        item.translation.toLowerCase().includes(query.trim().toLowerCase())
    );

    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.container}>
                <Text style={[
                    styles.title,
                    { color: theme.text },
                ]}>
                    Словник
                </Text>

                {/* <Text style={[
                    styles.subtitle,
                    { color: theme.secondaryText },
                ]}>
                    {language?.name} · {preferences.level}
                </Text> */}

                <TextInput
                    value={query}
                    onChangeText={setQuery}
                    placeholder="Пошук слова"
                    placeholderTextColor={theme.secondaryText}
                    style={[
                        styles.search,
                        {
                            color: theme.text,
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                        },
                    ]}
                />

                <Text style={[
                    styles.label,
                    { color: theme.secondaryText },
                ]}>
                    СЛОВА · {filteredWords.length}
                </Text>

                {filteredWords.map(item => (
                    <View
                        key={item.id}
                        style={[
                            styles.wordRow,
                            { borderBottomColor: theme.border },
                        ]}
                    >
                        <Text style={[
                            styles.word,
                            { color: theme.text },
                        ]}>
                            {item.word}
                        </Text>

                        <Text style={[
                            styles.translation,
                            { color: theme.secondaryText },
                        ]}>
                            {item.translation}
                        </Text>
                    </View>
                ))}

                {filteredWords.length === 0 && (
                    <Text style={{
                        color: theme.secondaryText,
                        marginTop: 24,
                    }}>
                        Нічого не знайдено.
                    </Text>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flexGrow: 1,
        alignItems: 'center',
        padding: 24,
        paddingBottom: 100,
    },
    container: {
        width: '100%',
        maxWidth: 560,
    },
    title: {
        fontSize: 30,
        fontWeight: '600',
        letterSpacing: -0.7,
    },
    subtitle: {
        fontSize: 15,
        marginTop: 8,
    },
    search: {
        minHeight: 48,
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 16,
        fontSize: 16,
        marginVertical: 26,
    },
    label: {
        fontSize: 11,
        letterSpacing: 1,
        marginBottom: 8,
    },
    wordRow: {
        paddingVertical: 18,
        borderBottomWidth: StyleSheet.hairlineWidth,
        gap: 5,
    },
    word: {
        fontSize: 19,
        fontWeight: '500',
    },
    translation: {
        fontSize: 15,
    },
});
