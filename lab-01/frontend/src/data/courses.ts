export const languages = [
    { id: 'en', name: 'English', native: 'Англійська' },
    { id: 'de', name: 'Deutsch', native: 'Німецька' },
    { id: 'es', name: 'Español', native: 'Іспанська' },
] as const;

export const levels = [
    { id: 'A1', name: 'Початковий' },
    { id: 'A2', name: 'Базовий' },
    { id: 'B1', name: 'Середній' },
    { id: 'B2', name: 'Вище середнього' },
    { id: 'C1', name: 'Просунутий' },
] as const;

export const goals = [
    { value: 5, name: 'Легкий темп' },
    { value: 10, name: 'Регулярне навчання' },
    { value: 20, name: 'Інтенсивне навчання' },
] as const;

export type Language = typeof languages[number]['id'];
export type Level = typeof levels[number]['id'];
export type DailyGoal = typeof goals[number]['value'];

export type Preferences = {
    language: Language;
    level: Level;
    dailyGoal: DailyGoal;
};