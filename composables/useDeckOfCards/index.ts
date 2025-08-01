import { PlayingCard } from '@/decks/card';
import { ja } from 'element-plus/es/locales.mjs';

enum CardSuit {
  Hearts = 'hearts',
  Diamonds = 'diamonds',
  Clubs = 'clubs',
  Spades = 'spades',
}

enum CardRank {
  Two = '2',
  Three = '3',
  Four = '4',
  Five = '5',
  Six = '6',
  Seven = '7',
  Eight = '8',
  Nine = '9',
  Ten = '10',
  Jack = 'jack',
  Queen = 'queen',
  King = 'king',
  Ace = 'ace',
}

export const useDeckOfCards = () => {
  const currentDeck = ref<PlayingCard[]>([]);
  const createDeck = () => {
    const deck: PlayingCard[] = [];

    for (const suit of Object.keys(CardSuit)) {
      for (const rank of Object.keys(CardRank)) {
        deck.push(
          new PlayingCard(
            `${CardSuit[suit as keyof typeof CardSuit]} ${CardRank[rank as keyof typeof CardRank]}`,
            suit,
            rank
          )
        );
      }
    }

    currentDeck.value = deck;
  };

  const shuffleDeck = () => {
    currentDeck.value.sort(() => Math.random() - 0.5);
  };

  return { createDeck, shuffleDeck };
};
