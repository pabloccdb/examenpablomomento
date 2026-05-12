import { Agent, Operation } from './types'
import { readFromCSV } from './utils'

const SEMESTER_START = '2025-01-01'
const SEMESTER_END = '2025-06-30'

function inSemester(date: string): boolean {
  return date >= SEMESTER_START && date <= SEMESTER_END
}

export async function getIssuance () {
  const operations = await readFromCSV('../resources/issuance.csv')
  return operations
}

export async function getClaims () {
  const operations = await readFromCSV('../resources/claims.csv')
  return operations
}

export function calculateIssuance (agent: Agent, operations: Operation[]) {
    let issuance = 0
    for (const op of operations) {
      if (op.agent === agent.id && inSemester(op.date)) {
        issuance += Number(op.amount)
      }
    }
  return issuance
}

export function calculateClaims (agent: Agent, operations: Operation[]) {
  let claims = 0
  for (const op of operations) {
    if (op.agent === agent.id && inSemester(op.date)) {
      const amount = Number(op.amount)
      if (op.operation === 'reserve' || op.operation === 'adjust') {
        claims += amount
      } else if (op.operation === 'deductible' || op.operation === 'recovery') {
        claims -= amount
      }
    } 
  }
  return claims
}

export function calculateBonus (me: number, pb: number): number {
  return (me * pb) / 100
}

export function calculateLossRatio(me: number, ms: number): number {
  if (me === 0) return 0
  return Math.max(0, (ms / me) * 100)
}


export function getPercentageBonus(me: number, sn: number): number {
  if (sn <= 65) {
    if (me <= 3500) return 4
    if (me <= 5000) return 5
    if (me <= 5500) return 6
    if (me <= 6000) return 8
    return 10
  } else {
    if (me <= 3500) return 0
    if (me <= 5000) return 0
    if (me <= 5500) return 1
    if (me <= 6000) return 2
    return 3
  }
}