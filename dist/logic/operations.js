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
exports.getIssuance = getIssuance;
exports.getClaims = getClaims;
exports.calculateIssuance = calculateIssuance;
exports.calculateClaims = calculateClaims;
exports.calculateBonus = calculateBonus;
const utils_1 = require("./utils");
const SEMESTER_START = '2025-01-01';
const SEMESTER_END = '2025-06-30';
function inSemester(date) {
    return date >= SEMESTER_START && date <= SEMESTER_END;
}
function getIssuance() {
    return __awaiter(this, void 0, void 0, function* () {
        const operations = yield (0, utils_1.readFromCSV)('../resources/issuance.csv');
        return operations;
    });
}
function getClaims() {
    return __awaiter(this, void 0, void 0, function* () {
        const operations = yield (0, utils_1.readFromCSV)('../resources/claims.csv');
        return operations;
    });
}
function calculateIssuance(agent, operations) {
    let issuance = 0;
    for (const op of operations) {
        if (op.agent === agent.id)
            issuance += Number(op.amount);
    }
    return issuance;
}
function calculateClaims(agent, operations) {
    let claims = 0;
    for (const op of operations) {
        if (op.agent === agent.id)
            claims += Number(op.amount);
    }
    return claims;
}
function calculateBonus(agent) {
    return agent.issuance / agent.claims;
}
