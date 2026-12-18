import Declaration from '@civ-clone/core-diplomacy/Declaration';
import Effect from '@civ-clone/core-rule/Effect';
import { Order } from '@civ-clone/core-deal/carryOut';
import Term from '@civ-clone/core-deal/Term';
import TermOrder from '@civ-clone/core-deal/Rules/TermOrder';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import { termIs } from '@civ-clone/core-deal/criteria';
import Game from '@civ-clone/core-game/Game';
import EndTreatyTerm from './EndTreatyTerm';
import { defaultGame } from '@civ-clone/core-game/defaultGame';

/** Ending a treaty as a term in `game`: that there is one to end, and when in a deal it ends. */
export const register = (game: Game): void => {
  game.classes.register(EndTreatyTerm);

  game.rules.register(
    new TermOrder(
      'base-deal-term-end-treaty:order',
      termIs(EndTreatyTerm),
      new Effect((): number => Order.ThirdPlayer)
    ),
    new TermValid(
      'base-deal-term-end-treaty:valid',
      termIs(EndTreatyTerm),
      new Effect((term: Term): boolean => {
        const ending = term as EndTreatyTerm;

        return (
          ending.with() !== ending.from() &&
          game.interactions
            .getByPlayers(ending.from(), ending.with())
            .some(
              (interaction) =>
                interaction instanceof ending.treaty() &&
                (interaction as Declaration).active()
            )
        );
      })
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
