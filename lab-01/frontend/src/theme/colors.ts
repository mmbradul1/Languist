export const colors = {
    primary: '#1A47A4',
    accent: '#EDA020',
    text: '#1E293B',
    background: '#F8FAFC',
};

export const lightTheme = {
    ...colors,
    surface: '#FFFFFF',
    secondaryText: '#626262',
    border: '#DEDEDE',
    link: '#1A47A4',
};

export const darkTheme = {
    ...colors,
    text: '#F8FAFC',
    background: '#121212',
    surface: '#1C1C1E',
    secondaryText: '#A3A3A3',
    border: '#333333',
    link: '#93B4F5',
};

export type Theme = typeof lightTheme;