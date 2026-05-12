import { getAgents, showList } from './logic/agents'
import { getIssuance, getClaims, calculateIssuance, calculateClaims, calculateBonus, getPercentageBonus, calculateLossRatio } from './logic/operations'

async function main () {
  const agents = await getAgents()
  const issuance = await getIssuance()
  const claims = await getClaims()

  for (const agent of agents) {
    agent.issuance = Math.round(calculateIssuance(agent, issuance) * 100) / 100
    agent.claims = Math.round(calculateClaims(agent, claims) * 100) / 100
    agent.bonus = Math.round(calculateBonus(agent.issuance, getPercentageBonus(agent.issuance, calculateLossRatio(agent.issuance, agent.claims))) * 100) / 100
  }

  showList(agents)
}

main()
