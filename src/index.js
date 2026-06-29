/**
 * NEURO NEXUS - REFLECTION & MATURITY CORE
 * 
 * Main entry point for the reflection and maturity systems.
 */

const {
  TemporalConsolidationSystem,
  CircularBuffer,
  EpisodeCache,
  SemanticMemory
} = require('./reflection/TemporalConsolidationSystem');

const {
  DualLoopSelfModel,
  ESelf,
  ASelf
} = require('./reflection/DualLoopSelfModel');

const {
  ScarSystem,
  Scar
} = require('./reflection/ScarSystem');

const {
  MaturationStageController,
  STAGES,
  STAGE_GATEWAYS
} = require('./reflection/MaturationStageController');

const {
  NarrativeConsolidationEngine,
  LifeNarrative
} = require('./reflection/NarrativeConsolidationEngine');

const {
  ReflectionMaturityOrchestrator
} = require('./reflection/ReflectionMaturityOrchestrator');

const {
  SystemIntegrationLayer
} = require('./integration/SystemIntegrationLayer');

module.exports = {
  // Reflection subsystems
  TemporalConsolidationSystem,
  DualLoopSelfModel,
  ScarSystem,
  MaturationStageController,
  NarrativeConsolidationEngine,
  
  // Orchestration
  ReflectionMaturityOrchestrator,
  SystemIntegrationLayer,
  
  // Helper classes
  ESelf,
  ASelf,
  Scar,
  LifeNarrative,
  CircularBuffer,
  EpisodeCache,
  SemanticMemory,
  
  // Constants
  STAGES,
  STAGE_GATEWAYS
};
