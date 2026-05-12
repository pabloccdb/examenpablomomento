"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const agents_1 = require("./logic/agents");
const operations_1 = require("./logic/operations");
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const agents = yield (0, agents_1.getAgents)();
        const issuance = yield (0, operations_1.getIssuance)();
        const claims = yield (0, operations_1.getClaims)();
        for (const agent of agents) {
            agent.id = Number(agent.id);
            agent.issuance = (0, operations_1.calculateIssuance)(agent, issuance);
            agent.claims = (0, operations_1.calculateClaims)(agent, claims);
            agent.bonus = (0, operations_1.calculateBonus)(agent);
        }
        (0, agents_1.showList)(agents);
    });
}
main();
