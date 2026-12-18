import Declaration from '@civ-clone/core-diplomacy/Declaration';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
/** A kind of treaty. Not `typeof Declaration`, as a kind may have a constructor of its own. */
export type TreatyType = new (...args: any[]) => Declaration;
/** The end of its giver's treaty of one kind (`treaty`) with a player (`with`), who may be the one it is given to. */
export declare class EndTreatyTerm extends Term {
  private _treaty;
  private _with;
  constructor(from: Player, to: Player, other: Player, treaty: TreatyType);
  isSameAs(other: Term): boolean;
  treaty(): TreatyType;
  with(): Player;
}
export default EndTreatyTerm;
