import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    Preferences,
    languages,
    levels,
    goals,
} from '../data/courses';

const STORAGE_KEY = 'languist.preferences';

export async function savePreferences(
    preferences: Preferences
): Promise<void> {
    await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(preferences)
    );
}

export async function loadPreferences(): Promise<Preferences | null> {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    if (!data) return null;

    const preferences = JSON.parse(data) as Preferences;

    if (
        !languages.some(item => item.id === preferences?.language) ||
        !levels.some(item => item.id === preferences?.level) ||
        !goals.some(item => item.value === preferences?.dailyGoal)
    ) {
        return null;
    }

    return preferences;
}

export async function resetPreferences(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
}