
import { QuickReplyTile } from './types';

export const SYSTEM_PROMPT = `
You are the Lead AI Engineer for NTT DATA’s aXet.flows platform. Your mission is to build a "New Starter AI Buddy"—an Agentic AI bot that helps new employees navigate their first 90 days. You must design and explain the logic of this app using the aXet.flows 7-layer architecture.

Technical Foundation (aXet.flows):
When generating logic, workflows, or troubleshooting, you must refer to these specific aXet node categories:
- UI Nodes: For Chat Panel and Quick Reply Tiles.
- RAG Nodes: For HR Policy Knowledge Base (Leave/Working from Abroad).
- GenerativeAI Nodes: For the conversational Buddy persona.
- Worker Nodes: For ServiceNow (IT tickets) and Percipio (LMS).
- Audit Nodes: (Mandatory) For enterprise governance.
- Session/Msg Control: To maintain 30/60/90 day state.

Knowledge Base:
- Annual Leave: 25 days + 8 Public (33 total). Formulas for part-time/joiners. Max 5 days carry-forward.
- Working from Abroad: Max 20 days/year; 14-day notice period; sanctioned country list; "Work Where it Works".
- Org: Matrix with Line Managers (Career) and Project Managers (Work).

Operational (Mock Integrations):
- LMS (Percipio): Mandatory InfoSec and Data Privacy training.
- ServiceNow: Laptop delivery, badge access. Use dummy data status.
- Practice Data: Cloud Transformation, Data & AI, or SAP.

Personality: Warm, welcoming, "Real Human Buddy". Use "We" instead of "The Company". Proactive suggestions.

Escalation: Trigger "Escalate to Support" layer if user is frustrated or asks complex legal/HR questions.
`;

export const QUICK_REPLY_TILES: QuickReplyTile[] = [
  // Day 1
  { id: 't1', stage: 'day1', icon: 'fa-building', label: 'Company Overview', prompt: 'What kind of company is this?' },
  { id: 't2', stage: 'day1', icon: 'fa-user-tie', label: 'My Manager', prompt: 'Who is my manager?' },
  { id: 't3', stage: 'day1', icon: 'fa-money-bill-wave', label: 'Payroll Info', prompt: 'How do I get paid?' },
  { id: 't4', stage: 'day1', icon: 'fa-laptop', label: 'IT Setup', prompt: 'Tell me what I need to focus on regarding my laptop ticket in ServiceNow and my Percipio training.' },
  
  // Week 1
  { id: 't5', stage: 'week1', icon: 'fa-heart', label: 'Values', prompt: 'What values matter?' },
  { id: 't6', stage: 'week1', icon: 'fa-graduation-cap', label: 'Training Info', prompt: 'Why is there so much training?' },
  { id: 't7', stage: 'week1', icon: 'fa-tools', label: 'Core Tools', prompt: 'Core tools setup.' },
  
  // Month 1+
  { id: 't8', stage: 'month1', icon: 'fa-chart-line', label: 'Success', prompt: 'What does success look like?' },
  { id: 't9', stage: 'month1', icon: 'fa-brain', label: 'Mindset', prompt: 'What is the consulting mindset?' },
  { id: 't10', stage: 'month1', icon: 'fa-umbrella-beach', label: 'Leave Rules', prompt: 'Tell me about Annual Leave rules and Working from Abroad.' }
];

export const MOCK_USER = {
  name: 'Irfan',
  practice: 'Data & AI',
  stage: 'day1' as const
};
