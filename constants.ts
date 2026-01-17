
import { CardData } from './types';

const rawData = `
Casa, común-concreto-individual-contable-inanimado-femenino-singular
Perro, común-concreto-individual-contable-animado-masculino-singular
Amistad, común-abstracto-individual-no contable-inanimado-femenino-singular
Rebaño, común-concreto-colectivo-contable-animado-masculino-singular
Tijeras, común-concreto-individual-contable-inanimado-femenino-plural
Kaboom
María, propio-concreto-individual-contable-animado-femenino-singular
Arena, común-concreto-individual-no contable-inanimado-femenino-singular
Equipo, común-concreto-colectivo-contable-animado-masculino-singular
Lluvia, común-concreto-individual-no contable-inanimado-femenino-singular
Felicidad, común-abstracto-individual-no contable-inanimado-femenino-singular
Oveja, común-concreto-individual-contable-animado-femenino-singular
Kaboom
Gente, común-concreto-colectivo-no contable-animado-femenino-singular
Nariz, común-concreto-individual-contable-inanimado-femenino-singular
Andalucía, propio-concreto-individual-contable-inanimado-femenino-singular
Árboles, común-concreto-individual-contable-inanimado-masculino-plural
Ganado, común-concreto-colectivo-contable-animado-masculino-singular
Kaboom
Música, común-abstracto-individual-no contable-inanimado-femenino-singular
Balón, común-concreto-individual-contable-inanimado-masculino-singular
Alumnado, común-concreto-colectivo-no contable-animado-masculino-singular
Ropa, común-concreto-individual-no contable-inanimado-femenino-singular
Caballería, común-concreto-colectivo-contable-animado-femenino-singular
Kaboom
`;

const parsedData = rawData.split('\n').map(line => line.trim()).filter(line => line);

export const CARDS_DATA: CardData[] = parsedData.map((item, index) => {
    if (item.toLowerCase() === 'kaboom') {
        return {
            id: index,
            type: 'kaboom',
            points: 0
        };
    } else {
        const [word, ...rest] = item.split(',');
        const answer = rest.join(',').trim();
        return {
            id: index,
            type: 'word',
            word: word.trim(),
            answer: answer,
            points: 15
        };
    }
});
