
export enum GameState {
  Start,
  TeamSetup,
  Playing,
  End,
}

export interface Team {
  id: number;
  name: string;
  score: number;
}

export type CardType = 'word' | 'kaboom';

export interface CardData {
  id: number;
  type: CardType;
  word?: string;
  answer?: string;
  points: number;
}

export interface Card extends CardData {
    revealed: boolean;
}
