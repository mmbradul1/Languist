import { pronunciations } from './pronunciations';
import { Language, Level } from './courses';

export type Word = {
    id: string;
    word: string;
    pronunciation: string;
    translation: string;
    example: string;
    exampleTranslation: string;
};

type Entry = [string, string, string, string];

const vocabulary: Record<Language, Record<Level, Entry[]>> = {
    en: {
        A1: [
            ['Hello', 'Привіт', 'Hello, my friend!', 'Привіт, мій друже!'],
            ['House', 'Будинок', 'This is my house.', 'Це мій будинок.'],
            ['Water', 'Вода', 'I drink water.', 'Я п’ю воду.'],
        ],
        A2: [
            ['Journey', 'Подорож', 'We enjoyed the journey.', 'Нам сподобалася подорож.'],
            ['Borrow', 'Позичати', 'Can I borrow your pen?', 'Можна позичити твою ручку?'],
            ['Usually', 'Зазвичай', 'I usually walk to work.', 'Я зазвичай ходжу на роботу пішки.'],
        ],
        B1: [
            ['Decision', 'Рішення', 'It was a difficult decision.', 'Це було складне рішення.'],
            ['Reliable', 'Надійний', 'She is a reliable person.', 'Вона надійна людина.'],
            ['Improve', 'Покращувати', 'I want to improve my English.', 'Я хочу покращити свою англійську.'],
        ],
        B2: [
            ['Awareness', 'Обізнаність', 'We need to raise awareness.', 'Нам потрібно підвищити обізнаність.'],
            ['Consequence', 'Наслідок', 'Every decision has a consequence.', 'Кожне рішення має наслідок.'],
            ['Overcome', 'Долати', 'She overcame her fear.', 'Вона подолала свій страх.'],
        ],
        C1: [
            ['Ambiguous', 'Неоднозначний', 'His response was ambiguous.', 'Його відповідь була неоднозначною.'],
            ['Resilience', 'Стійкість', 'Resilience helps us adapt.', 'Стійкість допомагає нам адаптуватися.'],
            ['Substantial', 'Суттєвий', 'They made substantial progress.', 'Вони досягли суттєвого прогресу.'],
        ],
    },

    de: {
        A1: [
            ['das Haus', 'Будинок', 'Das ist mein Haus.', 'Це мій будинок.'],
            ['das Wasser', 'Вода', 'Ich trinke Wasser.', 'Я п’ю воду.'],
            ['lernen', 'Вчитися', 'Ich lerne Deutsch.', 'Я вивчаю німецьку.'],
        ],
        A2: [
            ['die Reise', 'Подорож', 'Die Reise war schön.', 'Подорож була чудовою.'],
            ['der Termin', 'Зустріч за записом', 'Ich habe morgen einen Termin.', 'У мене завтра зустріч за записом.'],
            ['pünktlich', 'Пунктуальний', 'Er kommt immer pünktlich.', 'Він завжди приходить вчасно.'],
        ],
        B1: [
            ['die Entscheidung', 'Рішення', 'Das war eine gute Entscheidung.', 'Це було гарне рішення.'],
            ['zuverlässig', 'Надійний', 'Sie ist sehr zuverlässig.', 'Вона дуже надійна.'],
            ['vermeiden', 'Уникати', 'Wir sollten Fehler vermeiden.', 'Нам слід уникати помилок.'],
        ],
        B2: [
            ['die Voraussetzung', 'Передумова', 'Erfahrung ist eine wichtige Voraussetzung.', 'Досвід є важливою передумовою.'],
            ['berücksichtigen', 'Враховувати', 'Wir müssen die Kosten berücksichtigen.', 'Ми маємо врахувати витрати.'],
            ['nachhaltig', 'Сталий', 'Wir brauchen nachhaltige Lösungen.', 'Нам потрібні сталі рішення.'],
        ],
        C1: [
            ['die Auseinandersetzung', 'Дискусія, суперечка', 'Es kam zu einer Auseinandersetzung.', 'Виникла суперечка.'],
            ['nachvollziehbar', 'Зрозумілий, логічний', 'Seine Argumente sind nachvollziehbar.', 'Його аргументи зрозумілі.'],
            ['die Diskrepanz', 'Розбіжність', 'Es gibt eine deutliche Diskrepanz.', 'Існує помітна розбіжність.'],
        ],
    },

    es: {
        A1: [
            ['Hola', 'Привіт', '¡Hola, amigo!', 'Привіт, друже!'],
            ['la casa', 'Будинок', 'Esta es mi casa.', 'Це мій будинок.'],
            ['el agua', 'Вода', 'Bebo agua.', 'Я п’ю воду.'],
        ],
        A2: [
            ['el viaje', 'Подорож', 'El viaje fue muy bonito.', 'Подорож була дуже гарною.'],
            ['la cita', 'Зустріч', 'Tengo una cita mañana.', 'У мене завтра зустріч.'],
            ['aprender', 'Вивчати', 'Quiero aprender español.', 'Я хочу вивчати іспанську.'],
        ],
        B1: [
            ['la decisión', 'Рішення', 'Fue una buena decisión.', 'Це було гарне рішення.'],
            ['la confianza', 'Довіра', 'La confianza es importante.', 'Довіра важлива.'],
            ['evitar', 'Уникати', 'Debemos evitar errores.', 'Ми повинні уникати помилок.'],
        ],
        B2: [
            ['el desafío', 'Виклик', 'Es un gran desafío.', 'Це великий виклик.'],
            ['la consecuencia', 'Наслідок', 'Debemos considerar las consecuencias.', 'Ми повинні врахувати наслідки.'],
            ['fomentar', 'Сприяти', 'Queremos fomentar la cooperación.', 'Ми хочемо сприяти співпраці.'],
        ],
        C1: [
            ['la discrepancia', 'Розбіжність', 'Existe una discrepancia entre los datos.', 'Існує розбіжність між даними.'],
            ['el planteamiento', 'Підхід', 'Su planteamiento es interesante.', 'Його підхід цікавий.'],
            ['imprescindible', 'Необхідний', 'La educación es imprescindible.', 'Освіта є необхідною.'],
        ],
    },
};

export function getWords(
    language: Language,
    level: Level
): Word[] {
    return vocabulary[language][level].map(
        (entry, index) => ({
            id: `${language}-${level}-${index}`,
            word: entry[0],
            pronunciation: pronunciations[entry[0]] ?? '',
            translation: entry[1],
            example: entry[2],
            exampleTranslation: entry[3],
        })
    );
}
