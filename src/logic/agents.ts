import { Agent } from './types'
import { readFromCSV } from './utils'

export async function getAgents () {
  const agents = await readFromCSV('../resources/agents.csv')
  return agents
}

export function showList (agents: Agent[]) {
  const col = (val: string | number, width: number, right = false) =>
    right ? String(val).padStart(width) : String(val).padEnd(width)

  console.log(
    col('AGENTE', 8) + col('NOMBRE', 12) + col('APELLIDO', 14) +
    col('EMISIÓN', 10, true) + col('SINIESTROS', 13, true) + col('BONO', 10, true)
  )
  for (const agent of agents) {
    console.log(
      col(agent.id, 8) + col(agent.name, 12) + col(agent.lastName, 14) +
      col(agent.issuance, 10, true) + col(agent.claims, 13, true) + col(agent.bonus, 10, true)
    )
  }
}
