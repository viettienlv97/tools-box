class CardBase {
  private _name: string;

  constructor(name: string) {
    this._name = name;
  }
}

class PlayingCard extends CardBase {
  private _suit: string;
  private _rank: string;

  constructor(name: string, suit: string, rank: string) {
    super(name);
    this._suit = suit;
    this._rank = rank;
  }
}

export { CardBase, PlayingCard };
