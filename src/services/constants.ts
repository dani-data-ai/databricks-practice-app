import { Test, Domain } from '../types';

export const TEST_MANIFEST: Test[] = [
  { id: 'practice-test-1', name: 'Practice Test 1', description: 'Foundation Level', icon: '📘' },
  { id: 'practice-test-2', name: 'Practice Test 2', description: 'Intermediate Level', icon: '📗' },
  { id: 'practice-test-3', name: 'Practice Test 3', description: 'Advanced Level', icon: '📙' },
  { id: 'practice-test-4', name: 'Practice Test 4', description: 'Comprehensive Review', icon: '📕' }
];

export const DOMAIN_MANIFEST: Domain[] = [
  { id: 'platform', name: 'Databricks Platform', icon: '🏗️', description: 'Core platform concepts' },
  { id: 'ingestion', name: 'Development & Ingestion', icon: '📥', description: 'Data ingestion patterns' },
  { id: 'delta-live', name: 'Delta Live Tables (DLT)', icon: '🔄', description: 'ETL pipelines' },
  { id: 'unity-catalog', name: 'Unity Catalog & Governance', icon: '🔐', description: 'Data governance' },
  { id: 'processing', name: 'Data Processing', icon: '⚡', description: 'Transformations & optimization' },
  { id: 'scenarios', name: 'Scenario-based Questions', icon: '🎯', description: 'Real-world scenarios' }
];

export const PASSING_SCORE = 70;
export const TEST_DURATION_MINUTES = 90;
export const QUESTIONS_PER_TEST = 50;