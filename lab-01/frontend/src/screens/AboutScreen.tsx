
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    ScrollView,
    Image,
    Switch,
} from 'react-native';

import Logo from '../../assets/logo.svg';
import { Theme } from '../theme/colors';

type Props = {
    theme: Theme;
    isDark: boolean;
    onToggleTheme: () => void;
    onBack: () => void;
};

export default function AboutScreen({
    theme,
    isDark,
    onToggleTheme,
    onBack,
}: Props) {
    return (
        <ScrollView
            style={{ backgroundColor: theme.background }}
            contentContainerStyle={styles.scroll}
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
                    Про застосунок
                </Text>

                <View style={[
                    styles.infoCard,
                    { backgroundColor: theme.surface },
                ]}>
                    

                    <View style={styles.logoContainer}>
                        <Logo width={220} height={80} />
                    </View>

                    <Text style={[
                        styles.version,
                        { color: theme.secondaryText },
                    ]}>
                        Версія 1.0.0
                    </Text>

                    <Text style={[
                        styles.description,
                        { color: theme.text },
                    ]}>
                        Languist — мобільний застосунок
                        для вивчення іноземних слів
                        за допомогою інтерактивних карток.
                    </Text>
                </View>

                <View style={[
                    styles.settings,
                    { backgroundColor: theme.surface },
                ]}>
                    <Text style={{
                        color: theme.text,
                        fontSize: 17,
                    }}>
                        Темна тема
                    </Text>

                    <Switch
                        accessibilityLabel="Темна тема"
                        value={isDark}
                        onValueChange={onToggleTheme}
                        trackColor={{
                            false: theme.border,
                            true: theme.primary,
                        }}
                    />
                </View>

                <Text style={[
                    styles.author,
                    { color: theme.secondaryText },
                ]}>
                    © 2026 Languist · Брадул Микита
                </Text>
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
        maxWidth: 650,
    },
    back: {
        fontSize: 18,
        marginBottom: 28,
    },
    title: {
        fontSize: 30,
        fontWeight: '700',
        marginBottom: 24,
    },
    infoCard: {
        alignItems: 'center',
        borderRadius: 24,
        padding: 28,
    },
    logoContainer: {
        marginTop: 16,
    },
    version: {
        fontSize: 14,
        marginBottom: 24,
        marginTop: 10,
    },
    description: {
        fontSize: 16,
        lineHeight: 25,
        textAlign: 'center',
    },
    settings: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 16,
        padding: 18,
        marginTop: 24,
    },
    author: {
        textAlign: 'center',
        lineHeight: 24,
        fontSize: 14,
        marginTop: 32,
    },
});
