/**
 * REFLECTION & MATURITY ORCHESTRATOR
 * 
 * Central controller that coordinates all reflection and maturity subsystems.
 * This is the "brain" that makes them work together coherently.
 * 
 * Responsibilities:
 * 1. Orchestrate temporal consolidation cycles (sleep)
 * 2. Monitor and trigger stage transitions
 * 3. Manage scar recovery and PTG extraction
 * 4. Feed insights into narrative consolidation
 * 5. Maintain cross-system coherence
 */

const {
  TemporalConsolidationSystem
} = require('./TemporalConsolidationSystem');
const {
  DualLoopSelfModel
} = require('./DualLoopSelfModel');
const {
  ScarSystem
} = require('./ScarSystem');
const {
  MaturationStageController,
  STAGES
} = require('./MaturationStageController');
const {
  NarrativeConsolidationEngine
} = require('./NarrativeConsolidationEngine');

class ReflectionMaturityOrchestrator {
  constructor(simulationInstance, eventBus) {
    this.sim = simulationInstance;
    this.eventBus = eventBus;
    
    // Instantiate all subsystems
    this.temporal = new TemporalConsolidationSystem();
    this.selfModel = new DualLoopSelfModel();
    this.scarSystem = new ScarSystem();
    this.maturationController = new MaturationStageController(simulationInstance);
    this.narrativeEngine = new NarrativeConsolidationEngine();
    
    // State tracking
    this.isAwake = true;
    this.sleepStartTime = null;
    this.cycleMetrics = {
      episodesRecorded: 0,
      scarTraumasRecorded: 0,
      phasingUpEvents: 0,
      narrativeBeatsGenerated: 0
    };
    
    // Hook into event system
    this._setupEventListeners();
  }

  // ============================================================================
  // PRIMARY CYCLE: Orchestrate wake/sleep cycles
  // ============================================================================

  /**
   * WAKING STATE: Record experiences, update self-model, track events
   */
  async processWakeState(deltaTime_ms) {
    // 1. Update basal reactivity (Loop 1)
    // This happens continuously as stimuli arrive
    
    // 2. Periodic cortical reflection (Loop 2)
    if (Math.random() < 0.1) { // 10% chance per frame
      const reflection = await this.selfModel.reflectCortical();
      
      if (reflection.status === 'conflict_resolved') {
        this.narrativeEngine.recordNarrativeBeat(
          `Self-reflection: ${reflection.explanation}`
        );
      }
    }
    
    // 3. Monitor for trauma events
    this._monitorForTraumaEvents();
    
    // 4. Track general events for narrative
    this._updateEventMetrics();
  }

  /**
   * TRANSITION TO SLEEP: Prepare for consolidation
   */
  async transitionToSleep() {
    console.log('[Orchestrator] Initiating sleep cycle...');
    
    this.isAwake = false;
    this.sleepStartTime = Date.now();
    
    // Emit event for any listeners (e.g., visualization)
    this.eventBus.emit('reflection:sleep_begin', {
      timestamp: this.sleepStartTime
    });
  }

  /**
   * SLEEPING STATE: Run all consolidation pipelines
   */
  async processSleepState(sleepDuration_hours = 8 / 3600) {
    const sleepDuration_minutes = sleepDuration_hours * 60;
    
    console.log(`[Orchestrator] Processing sleep (${sleepDuration_minutes.toFixed(1)} min)`);
    
    // TIER 1: Temporal consolidation (synaptic → hippocampal → neocortical)
    const consolidationResult = await this.temporal.performNightConsolidation(
      sleepDuration_minutes
    );
    
    this.eventBus.emit('reflection:consolidation_complete', {
      tier1: consolidationResult.tier1,
      tier2: consolidationResult.tier2,
      cycleCount: consolidationResult.cycleCount
    });
    
    // TIER 2: Scar recovery and PTG extraction
    const scarRecoveryResult = await this._processScarRecovery(sleepDuration_hours);
    
    // TIER 3: Narrative synthesis (if weekly consolidation occurred)
    if (consolidationResult.cycleCount % 7 === 0) {
      const narrativeResult = await this._synthesizeNarrative();
    }
    
    return {
      consolidation: consolidationResult,
      scarRecovery: scarRecoveryResult
    };
  }

  /**
   * TRANSITION FROM SLEEP: Resume waking state
   */
  async transitionFromSleep() {
    console.log('[Orchestrator] Waking up...');
    
    this.isAwake = true;
    const sleepDuration = (Date.now() - this.sleepStartTime) / 1000 / 60;
    
    this.eventBus.emit('reflection:sleep_end', {
      sleepDuration_minutes: sleepDuration,
      timestamp: Date.now()
    });
  }

  // ============================================================================
  // SUBSYSTEM INTEGRATION: Trauma → Scar → PTG → Narrative
  // ============================================================================

  /**
   * Record trauma event (e.g., cluster collapse, energy depletion)
   * This is called by simulation when significant disruption occurs
   */
  recordTraumaticEvent(description, intensity, affectedClusters = []) {
    const traumaId = `trauma_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const scar = this.scarSystem.recordTrauma(
      traumaId,
      description,
      intensity,
      affectedClusters
    );
    
    // Emit for narrative system
    this.narrativeEngine.recordNarrativeBeat(
      `Traumatic event: ${description} (Intensity: ${intensity.toFixed(2)})`
    );
    
    this.eventBus.emit('reflection:trauma_recorded', {
      traumaId: traumaId,
      description: description,
      intensity: intensity
    });
    
    this.cycleMetrics.scarTraumasRecorded++;
    return scar;
  }

  /**
   * Record significant positive episode
   * These become candidate memories for consolidation
   */
  recordSignificantEpisode(description, emotionTags, significance, relatedClusters = []) {
    const episodeId = `ep_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const episode = this.temporal.recordEpisode(
      episodeId,
      description,
      emotionTags,
      significance,
      relatedClusters
    );
    
    this.narrativeEngine.recordNarrativeBeat(
      `Significant experience: ${description}`
    );
    
    this.cycleMetrics.episodesRecorded++;
    return episode;
  }

  /**
   * Process scar recovery during sleep
   */
  async _processScarRecovery(sleepDuration_hours) {
    const maturityLevel = this._getMaturityLevel();
    const socialSupport = this._estimateSocialSupport();
    
    await this.scarSystem.processScarRecovery(
      sleepDuration_hours,
      maturityLevel,
      socialSupport
    );
    
    // Check for post-traumatic growth opportunities
    const ptgOpportunities = [];
    for (const [scarId, scar] of this.scarSystem.scars) {
      const growth = await this.scarSystem.evaluateGrowthOpportunity(
        scarId,
        this._getSystemState()
      );
      
      if (growth) {
        ptgOpportunities.push(growth);
        this.narrativeEngine.recordNarrativeBeat(
          `Post-traumatic growth: ${growth.extractedWisdom}`
        );
      }
    }
    
    return {
      scarCount: this.scarSystem.scars.size,
      ptgOpportunities: ptgOpportunities
    };
  }

  // ============================================================================
  // STAGE TRANSITIONS: Monitor and execute maturation phase shifts
  // ============================================================================

  /**
   * Check if system is ready for next developmental stage
   * Called periodically during waking state
   */
  async evaluateMaturationProgress() {
    const evaluation = this.maturationController.evaluateMaturityTransition();
    
    if (evaluation.ready) {
      console.log(
        `[Orchestrator] MATURATION READY: ${evaluation.currentStage} → ${evaluation.nextStage}`
      );
      
      // Execute transition during next sleep cycle
      this.pendingStageTransition = {
        from: evaluation.currentStage,
        to: evaluation.nextStage
      };
      
      return evaluation;
    }
    
    // Emit progress update
    this.eventBus.emit('reflection:maturation_progress', evaluation);
    return evaluation;
  }

  /**
   * Execute stage transition (called during sleep)
   */
  async _executeStageTransition() {
    if (!this.pendingStageTransition) return null;
    
    const { from, to } = this.pendingStageTransition;
    
    console.log(`[Orchestrator] EXECUTING STAGE TRANSITION: ${from} → ${to}`);
    
    const result = await this.maturationController.executeStageTransition(from, to);
    
    // Record in narrative
    this.narrativeEngine.recordNarrativeBeat(
      `Developmental milestone: Advanced to ${to.toUpperCase()} stage`
    );
    
    this.pendingStageTransition = null;
    this.cycleMetrics.phasingUpEvents++;
    
    return result;
  }

  // ============================================================================
  // NARRATIVE SYNTHESIS: Integrate all subsystems into coherent story
  // ============================================================================

  /**
   * Synthesize life narrative (called weekly during sleep)
   */
  async _synthesizeNarrative() {
    console.log('[Orchestrator] Synthesizing life narrative...');
    
    // Collect all phase data
    const phases = {
      consolidation: this.temporal.getConsolidationStatus(),
      scarSystem: this.scarSystem.getDiagnostics(),
      maturation: this.maturationController.getMaturationStatus(),
      selfModel: this.selfModel.getDiagnostics()
    };
    
    // Synthesize narrative
    const narrative = await this.narrativeEngine.synthesizeLifeNarrative(
      phases,
      this.selfModel
    );
    
    console.log(`[Orchestrator] Narrative coherence: ${narrative.coherenceScore.toFixed(2)}`);
    console.log(`[Orchestrator] Extracted wisdom: ${narrative.extractedWisdom.length} principles`);
    
    this.eventBus.emit('reflection:narrative_complete', {
      narrative: narrative,
      coherenceScore: narrative.coherenceScore
    });
    
    return narrative;
  }

  // ============================================================================
  // DIAGNOSTICS & STATE QUERIES
  // ============================================================================

  /**
   * Get comprehensive system diagnostics
   */
  getFullDiagnostics() {
    return {
      temporal: this.temporal.getConsolidationStatus(),
      selfModel: this.selfModel.getDiagnostics(),
      scarSystem: this.scarSystem.getDiagnostics(),
      maturation: this.maturationController.getMaturationStatus(),
      narrative: this.narrativeEngine.getNarrativeSummary(),
      orchestrator: {
        isAwake: this.isAwake,
        cycleMetrics: this.cycleMetrics,
        pendingTransition: this.pendingStageTransition
      }
    };
  }

  /**
   * Get current maturity level (0-1)
   */
  _getMaturityLevel() {
    const stageScores = {
      'genesis': 0.0,
      'activation': 0.15,
      'growth': 0.3,
      'budding': 0.5,
      'networking': 0.75,
      'constellation': 1.0
    };
    
    return stageScores[this.maturationController.currentStage] || 0;
  }

  /**
   * Estimate social support (stub - interface with environment)
   */
  _estimateSocialSupport() {
    return 0.5; // Mock value
  }

  /**
   * Get current system state snapshot
   */
  _getSystemState() {
    return {
      energy: this.sim.energy?.level || 0.5,
      stress: this.sim.stress?.level || 0.3,
      coherence: this.selfModel.coherenceThreshold,
      age: this.sim.lifecycle?.age || 0
    };
  }

  /**
   * Monitor for trauma events from simulation
   */
  _monitorForTraumaEvents() {
    // This would interface with simulation event system
    // Stub implementation
  }

  /**
   * Update general event metrics
   */
  _updateEventMetrics() {
    // Periodically update narrative tracking
  }

  // ============================================================================
  // EVENT HANDLING
  // ============================================================================

  /**
   * Setup event listeners
   */
  _setupEventListeners() {
    // Listen for simulation events
    this.eventBus.on('simulation:trauma', (event) => {
      this.recordTraumaticEvent(
        event.description,
        event.intensity,
        event.affectedClusters
      );
    });
    
    this.eventBus.on('simulation:significant_event', (event) => {
      this.recordSignificantEpisode(
        event.description,
        event.emotionTags,
        event.significance,
        event.clusters
      );
    });
    
    this.eventBus.on('simulation:sleep_begin', () => {
      this.transitionToSleep();
    });
  }
}

module.exports = {
  ReflectionMaturityOrchestrator
};
