import Declaration from '@civ-clone/core-diplomacy/Declaration';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';

/** A kind of treaty. Not `typeof Declaration`, as a kind may have a constructor of its own. */
export type TreatyType = new (...args: any[]) => Declaration;

/** The end of its giver's treaty of one kind (`treaty`) with a player (`with`), who may be the one it is given to. */
export class EndTreatyTerm extends Term {
  private _treaty: TreatyType;
  private _with: Player;

  constructor(from: Player, to: Player, other: Player, treaty: TreatyType) {
    super(from, to);

    this._treaty = treaty;
    this._with = other;

    this.addKey('treaty', 'with');
  }

  isSameAs(other: Term): boolean {
    return (
      other instanceof EndTreatyTerm &&
      other.from() === this.from() &&
      other.treaty() === this._treaty &&
      other.with() === this._with
    );
  }

  treaty(): TreatyType {
    return this._treaty;
  }

  with(): Player {
    return this._with;
  }
}

export default EndTreatyTerm;
