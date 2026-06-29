/**
 * SYSTEM INTEGRATION LAYER
 * 
 * Provides unified interface for all reflection/maturity subsystems.
 * Acts as glue between simulation loop and reflection engine.
 */

const { ReflectionMaturityOrchestrator } = require('../reflection/ReflectionMaturityOrchestrator');

class SystemIntegrationLayer {
  constructor(simulationInstance, eventBus) {
    this.sim = simulationInstance;
    this.eventBus = eventBus;
    this.orchestrator = new ReflectionMaturityOrchestrator(simulationInstance, eventBus);
    
    // Simulation state
    this.simulationTime = 0;  // milliseconds
    this.sleepCycleInterval = 28800000; // 8 hours simulated
    this.lastSleepTime = Date.now();
    this.clockTime = 0;
  }

  /**
   * Main update loop - call once per simulation frame
   */
  async update(deltaTime_ms) {
    this.simulationTime += deltaTime_ms;
    this.clockTime += deltaTime_ms;
    
    // Determine wake/sleep state
    const timeSinceLastSleep = this.simulationTime - this.lastSleepTime;
    const shouldSleep = timeSinceLastSleep > this.sleepCycleInterval;
    
    if (shouldSleep) {
      await this._executeSleepCycle();
      this.lastSleepTime = this.simulationTime;
    } else {
      // Waking state processing
      await this.orchestrator.processWakeState(deltaTime_ms);
      
      // Periodic maturation check
      if (this.simulationTime % 5000 < deltaTime_ms) { // Every 5 seconds
        await this.orchestrator.evaluateMaturationProgress();
      }
    }
    
    // Update simulation reference
    this.sim.reflection = {
      orchestrator: this.orchestrator,
      diagnostics: this.orchestrator.getFullDiagnostics()
    };
  }

  /**
   * Execute full sleep cycle with all consolidation
   */
  async _executeSleepCycle() {
    await this.orchestrator.transitionToSleep();
    
    // Sleep duration: 8 hours simulated
    const sleepDuration = 8;
    await this.orchestrator.processSleepState(sleepDuration);
    
    // Check for pending stage transitions
    if (this.orchestrator.pendingStageTransition) {
      await this.orchestrator._executeStageTransition();
    }
    
    await this.orchestrator.transitionFromSleep();
  }

  /**
   * API: Record a traumatic event
   */
  recordTrauma(description, intensity, affectedClusters) {
    return this.orchestrator.recordTraumaticEvent(
      description,
      intensity,
      affectedClusters
    );
  }

  /**
   * API: Record a significant positive episode
   */
  recordEpisode(description, emotionTags, significance, clusters) {
    return this.orchestrator.recordSignificantEpisode(
      description,
      emotionTags,
      significance,
      clusters
    );
  }

  /**
   * API: Get current diagnostics
   */
  getDiagnostics() {
    return this.orchestrator.getFullDiagnostics();
  }

  /**
   * API: Get narrative summary
   */
  getNarrativeSummary() {
    return this.orchestrator.narrativeEngine.getNarrativeSummary();
  }

  /**
   * API: Get maturation status
   */
  getMaturationStatus() {
    return this.orchestrator.maturationController.getMaturationStatus();
  }

  /**
   * API: Get self-model diagnostics
   */
  getSelfModelDiagnostics() {
    return this.orchestrator.selfModel.getDiagnostics();
  }

  /**
   * API: Get scar system status
   */
  getScarDiagnostics() {
    return this.orchestrator.scarSystem.getDiagnostics();
  }
}

module.exports = {
  SystemIntegrationLayer
};
