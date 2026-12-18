"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EndTreatyTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/** The end of its giver's treaty of one kind (`treaty`) with a player (`with`), who may be the one it is given to. */
class EndTreatyTerm extends Term_1.default {
    constructor(from, to, other, treaty) {
        super(from, to);
        this._treaty = treaty;
        this._with = other;
        this.addKey('treaty', 'with');
    }
    isSameAs(other) {
        return (other instanceof EndTreatyTerm &&
            other.from() === this.from() &&
            other.treaty() === this._treaty &&
            other.with() === this._with);
    }
    treaty() {
        return this._treaty;
    }
    with() {
        return this._with;
    }
}
exports.EndTreatyTerm = EndTreatyTerm;
exports.default = EndTreatyTerm;
//# sourceMappingURL=EndTreatyTerm.js.map