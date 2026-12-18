"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const carryOut_1 = require("@civ-clone/core-deal/carryOut");
const TermOrder_1 = require("@civ-clone/core-deal/Rules/TermOrder");
const TermValid_1 = require("@civ-clone/core-deal/Rules/TermValid");
const criteria_1 = require("@civ-clone/core-deal/criteria");
const EndTreatyTerm_1 = require("./EndTreatyTerm");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** Ending a treaty as a term in `game`: that there is one to end, and when in a deal it ends. */
const register = (game) => {
    game.classes.register(EndTreatyTerm_1.default);
    game.rules.register(new TermOrder_1.default('base-deal-term-end-treaty:order', (0, criteria_1.termIs)(EndTreatyTerm_1.default), new Effect_1.default(() => carryOut_1.Order.ThirdPlayer)), new TermValid_1.default('base-deal-term-end-treaty:valid', (0, criteria_1.termIs)(EndTreatyTerm_1.default), new Effect_1.default((term) => {
        const ending = term;
        return (ending.with() !== ending.from() &&
            game.interactions
                .getByPlayers(ending.from(), ending.with())
                .some((interaction) => interaction instanceof ending.treaty() &&
                interaction.active()));
    })));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map