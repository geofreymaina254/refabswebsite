import { FiBell, FiCheckCircle, FiCompass, FiDroplet, FiLayout, FiShield } from 'react-icons/fi'
import type { FaqItem, Service, ServiceDivision } from '@/types'

export const services: Service[] = [
  { number: '01', title: 'Fire Safety Engineering', text: 'Performance-led strategies that align life safety, building use and regulatory requirements.', icon: FiCompass },
  { number: '02', title: 'System Design', text: 'Coordinated, technically precise fire protection designs for complex built environments.', icon: FiLayout },
  { number: '03', title: 'Detection & Alarm', text: 'Intelligent early warning systems designed for rapid, dependable response.', icon: FiBell },
  { number: '04', title: 'Suppression Systems', text: 'Engineered sprinkler, gaseous and specialist suppression solutions.', icon: FiDroplet },
  { number: '05', title: 'Risk Assessment', text: 'Structured audits that identify risk, clarify priorities and support compliance.', icon: FiShield },
  { number: '06', title: 'Testing & Maintenance', text: 'Planned inspection and lifecycle support that keeps critical systems ready.', icon: FiCheckCircle },
]

export const serviceDivisions: ServiceDivision[] = [
  { number: '01', title: 'Fire Safety Engineering & Consultancy', items: ['Fire strategies', 'CFD and smoke modelling', 'Egress analysis', 'Risk assessments and audits'] },
  { number: '02', title: 'Protection Systems & Equipment', items: ['Detection and alarm', 'Sprinkler and hydrant systems', 'Fire suppression', 'Pumps and water storage'] },
  { number: '03', title: 'Inspection, Testing & Maintenance', items: ['Planned inspections', 'System testing', 'Preventive maintenance', 'Compliance reporting'] },
]

/* ---------- Service detail page (Fire Safety Engineering) ---------- */

export const serviceScope: string[] = [
  'Fire strategy development',
  'Computational fluid dynamics',
  'Smoke control analysis',
  'Evacuation modelling',
  'Means of escape review',
  'Design coordination',
  'Technical peer review',
  'Risk-based assessments',
]

export const serviceFaqs: FaqItem[] = [
  { question: 'When is fire engineering needed?', answer: 'Fire engineering is valuable when a building is complex, innovative, high-risk or when a performance-based solution is required to address design objectives.' },
  { question: 'Can REFABS support an existing building?', answer: 'Yes. We can assess existing conditions, identify risk and develop a prioritised improvement strategy.' },
  { question: 'Do you coordinate with other consultants?', answer: 'Yes. Fire safety works best when integrated early with architecture, structures and building services.' },
]
