import Deal from '@civ-clone/core-deal/Deal';
import Declaration from '@civ-clone/core-diplomacy/Declaration';
import Effect from '@civ-clone/core-rule/Effect';
import EndTreatyTerm from '../EndTreatyTerm';
import Game from '@civ-clone/core-game/Game';
import Never from '@civ-clone/core-diplomacy/Expiries/Never';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermCarriedOut from '@civ-clone/core-deal/Rules/TermCarriedOut';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import { carryOut } from '@civ-clone/core-deal/carryOut';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { expect } from 'chai';
import register from '../registerRules';

class Truce extends Declaration {}
class Pact extends Declaration {}
class OtherTerm extends Term {}

const setUp = () => {
  const game = new Game(),
    log: string[] = [],
    [a, b, c] = [1, 2, 3].map(() => new Player(game.rules)),
    truce = new Truce(a, c, new Never(), game.rules, game.turn),
    pact = new Pact(a, b, new Never(), game.rules, game.turn);

  game.interactions.register(truce, pact);

  register(game);

  game.rules.register(
    new TermInRules(new Effect((): boolean => true)),
    new TermCarriedOut(
      new Effect((term: Term) => void log.push(term.constructor.name))
    )
  );

  return {
    a,
    b,
    c,
    game,
    log,
    reason: (...terms: Term[]) =>
      checkDeal(new Deal(a, b, ...terms), game.rules)?.reason,
    truce,
  };
};

describe('EndTreatyTerm', (): void => {
  it('ends a treaty its giver has, with a third player or the other', (): void => {
    const { a, b, c, reason } = setUp();

    expect(reason(new EndTreatyTerm(a, b, c, Truce))).undefined;
    expect(reason(new EndTreatyTerm(a, b, b, Pact))).undefined;
  });

  it('can’t end one its giver hasn’t, or that has ended', (): void => {
    const { a, b, c, reason, truce } = setUp();

    expect(reason(new EndTreatyTerm(a, b, c, Pact))).equal('invalid');
    expect(reason(new EndTreatyTerm(b, a, c, Truce))).equal('invalid');
    expect(reason(new EndTreatyTerm(a, b, a, Truce))).equal('invalid');

    truce.expire(a);

    expect(reason(new EndTreatyTerm(a, b, c, Truce))).equal('invalid');
  });

  it('is on a deal once for each treaty', (): void => {
    const { a, b, c, reason } = setUp(),
      end = () => new EndTreatyTerm(a, b, c, Truce);

    expect(reason(end(), new EndTreatyTerm(a, b, b, Pact))).undefined;
    expect(reason(end(), end())).equal('repeated');
  });

  it('comes after what the two hand each other', async (): Promise<void> => {
    const { a, b, c, game, log } = setUp();

    await carryOut(
      new Deal(a, b, new EndTreatyTerm(a, b, c, Truce), new OtherTerm(b, a)),
      game.rules
    );

    expect(log).eql(['OtherTerm', 'EndTreatyTerm']);
  });

  it('is known to a saved game', (): void => {
    expect(setUp().game.classes.get('EndTreatyTerm')).equal(EndTreatyTerm);
  });
});
