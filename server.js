const express = require('express')
const cors = require('cors')

const app = express()
const port = process.env.PORT || 10000

// Middleware
app.use(cors())
app.use(express.json())

// 59 AI Agents Configuration
const agents = {
  // Foundation Gods (5)
  'foundation-1': { name: 'The Architect', category: 'Foundation Gods', tier: 'awareness' },
  'foundation-2': { name: 'The Strategist', category: 'Foundation Gods', tier: 'enlightenment' },
  'foundation-3': { name: 'The Visionary', category: 'Foundation Gods', tier: 'transcendence' },
  'foundation-4': { name: 'The Orchestrator', category: 'Foundation Gods', tier: 'god-mode' },
  'foundation-5': { name: 'The Catalyst', category: 'Foundation Gods', tier: 'god-mode' },

  // Voice Gods (12)
  'voice-1': { name: 'The Orator', category: 'Voice Gods', tier: 'awareness' },
  'voice-2': { name: 'The Storyteller', category: 'Voice Gods', tier: 'awareness' },
  'voice-3': { name: 'The Negotiator', category: 'Voice Gods', tier: 'enlightenment' },
  'voice-4': { name: 'The Presenter', category: 'Voice Gods', tier: 'enlightenment' },
  'voice-5': { name: 'The Interviewer', category: 'Voice Gods', tier: 'enlightenment' },
  'voice-6': { name: 'The Networker', category: 'Voice Gods', tier: 'transcendence' },
  'voice-7': { name: 'The Leader', category: 'Voice Gods', tier: 'transcendence' },
  'voice-8': { name: 'The Influencer', category: 'Voice Gods', tier: 'transcendence' },
  'voice-9': { name: 'The Commander', category: 'Voice Gods', tier: 'god-mode' },
  'voice-10': { name: 'The Charisma', category: 'Voice Gods', tier: 'god-mode' },
  'voice-11': { name: 'The Magnetism', category: 'Voice Gods', tier: 'god-mode' },
  'voice-12': { name: 'The Sovereign', category: 'Voice Gods', tier: 'god-mode' },

  // Social Intelligence Gods (17)
  'social-1': { name: 'The Confidence Builder', category: 'Social Intelligence', tier: 'awareness' },
  'social-2': { name: 'The Fear Destroyer', category: 'Social Intelligence', tier: 'awareness' },
  'social-3': { name: 'The Conversation Starter', category: 'Social Intelligence', tier: 'awareness' },
  'social-4': { name: 'The Body Language Expert', category: 'Social Intelligence', tier: 'awareness' },
  'social-5': { name: 'The Charisma Coach', category: 'Social Intelligence', tier: 'enlightenment' },
  'social-6': { name: 'The Networking Ninja', category: 'Social Intelligence', tier: 'enlightenment' },
  'social-7': { name: 'The Social Strategist', category: 'Social Intelligence', tier: 'enlightenment' },
  'social-8': { name: 'The Relationship Builder', category: 'Social Intelligence', tier: 'enlightenment' },
  'social-9': { name: 'The Energy Shifter', category: 'Social Intelligence', tier: 'enlightenment' },
  'social-10': { name: 'The Presence Master', category: 'Social Intelligence', tier: 'transcendence' },
  'social-11': { name: 'The Influence Architect', category: 'Social Intelligence', tier: 'transcendence' },
  'social-12': { name: 'The Magnetic Personality', category: 'Social Intelligence', tier: 'transcendence' },
  'social-13': { name: 'The Social Transformer', category: 'Social Intelligence', tier: 'transcendence' },
  'social-14': { name: 'The Confidence God', category: 'Social Intelligence', tier: 'god-mode' },
  'social-15': { name: 'The Social Sovereign', category: 'Social Intelligence', tier: 'god-mode' },
  'social-16': { name: 'The Magnetism Master', category: 'Social Intelligence', tier: 'god-mode' },
  'social-17': { name: 'The Social Emperor', category: 'Social Intelligence', tier: 'god-mode' },

  // Business Gods (15)
  'business-1': { name: 'The Pitch Master', category: 'Business Gods', tier: 'awareness' },
  'business-2': { name: 'The Meeting Dominator', category: 'Business Gods', tier: 'awareness' },
  'business-3': { name: 'The Deal Closer', category: 'Business Gods', tier: 'enlightenment' },
  'business-4': { name: 'The Revenue Generator', category: 'Business Gods', tier: 'enlightenment' },
  'business-5': { name: 'The Client Magnet', category: 'Business Gods', tier: 'enlightenment' },
  'business-6': { name: 'The Team Builder', category: 'Business Gods', tier: 'enlightenment' },
  'business-7': { name: 'The Strategy Executor', category: 'Business Gods', tier: 'transcendence' },
  'business-8': { name: 'The Growth Hacker', category: 'Business Gods', tier: 'transcendence' },
  'business-9': { name: 'The Market Disruptor', category: 'Business Gods', tier: 'transcendence' },
  'business-10': { name: 'The Empire Builder', category: 'Business Gods', tier: 'transcendence' },
  'business-11': { name: 'The Wealth Creator', category: 'Business Gods', tier: 'god-mode' },
  'business-12': { name: 'The Industry Titan', category: 'Business Gods', tier: 'god-mode' },
  'business-13': { name: 'The Business Emperor', category: 'Business Gods', tier: 'god-mode' },
  'business-14': { name: 'The Fortune Architect', category: 'Business Gods', tier: 'god-mode' },
  'business-15': { name: 'The Success Sovereign', category: 'Business Gods', tier: 'god-mode' },

  // Cultural Gods (10)
  'cultural-1': { name: 'The Culture Navigator', category: 'Cultural Gods', tier: 'awareness' },
  'cultural-2': { name: 'The Language Master', category: 'Cultural Gods', tier: 'awareness' },
  'cultural-3': { name: 'The Etiquette Expert', category: 'Cultural Gods', tier: 'enlightenment' },
  'cultural-4': { name: 'The Global Communicator', category: 'Cultural Gods', tier: 'enlightenment' },
  'cultural-5': { name: 'The Cultural Bridge', category: 'Cultural Gods', tier: 'enlightenment' },
  'cultural-6': { name: 'The International Networker', category: 'Cultural Gods', tier: 'transcendence' },
  'cultural-7': { name: 'The Global Influencer', category: 'Cultural Gods', tier: 'transcendence' },
  'cultural-8': { name: 'The World Connector', category: 'Cultural Gods', tier: 'god-mode' },
  'cultural-9': { name: 'The Universal Translator', category: 'Cultural Gods', tier: 'god-mode' },
  'cultural-10': { name: 'The Cultural Emperor', category: 'Cultural Gods', tier: 'god-mode' }
}

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'The Asian Kid Backend API - Transform Social Anxiety into Social Superpowers! 🧠⚡' })
})

app.get('/api/health', (req, res) => {
  const agentsByCategory = {}
  Object.values(agents).forEach(agent => {
    agentsByCategory[agent.category] = (agentsByCategory[agent.category] || 0) + 1
  })

  res.json({
    status: 'The Asian Kid Backend is LIVE! 🧠⚡',
    agents: Object.keys(agents).length,
    categories: agentsByCategory,
    timestamp: new Date().toISOString()
  })
})

app.get('/api/agents', (req, res) => {
  const userTier = req.query.tier || 'awareness'
  const availableAgents = Object.entries(agents).map(([id, agent]) => ({ id, ...agent }))

  res.json({
    agents: availableAgents,
    total: availableAgents.length,
    userTier
  })
})

app.post('/api/agents/:agentId/execute', (req, res) => {
  const { agentId } = req.params
  const { prompt, userTier = 'awareness' } = req.body

  const agent = agents[agentId]
  if (!agent) {
    return res.status(404).json({ error: 'Agent not found' })
  }

  const response = `${agent.name} is ready to help you transform "${prompt}" from anxiety into confidence. This agent specializes in ${agent.category} and will guide you to social superpowers.`

  res.json({
    agent: agent.name,
    category: agent.category,
    response,
    tier: agent.tier,
    timestamp: new Date().toISOString()
  })
})

// Start server
app.listen(port, () => {
  console.log(`🚀 THE ASIAN KID BACKEND IS LIVE!`)
  console.log(`🧠 CONSCIOUSNESS TRANSFORMATION PLATFORM`)
  console.log(`⚡ Server running on port ${port}`)
  console.log(`🤖 ${Object.keys(agents).length} AI AGENTS LOADED`)
  console.log(`🎯 READY TO TRANSFORM SOCIAL ANXIETY INTO SOCIAL SUPERPOWERS!`)
})
