/**
 * MATURATION STAGE CONTROLLER
 * 
 * Manages the 6-stage ontogenetic development of the neural system:
 * GENESIS → ACTIVATION → GROWTH → BUDDING → NETWORKING → CONSTELLATION
 * 
 * Each stage has specific structural gateways that must be satisfied
 * before transition to the next stage.
 */

const STAGES = {
  GENESIS: 'genesis',
  ACTIVATION: 'activation',
  GROWTH: 'growth',
  BUDDING: 'budding',
  NETWORKING: 'networking',
  CONSTELLATION: 'constellation'
};

const STAGE_GATEWAYS = {
  genesis: {
    name: 'Genesis (Raw Emergence)',
    triggers: {
      nodeCount: 0,           // No minimum
      edgeCount: 0,
      clusterCount: 0,
      minAge: 0
    },
    biophysicalProperty: 'Unstructured, stochastic edge formation',
    cognitiveFacility: 'No system coherence'
  },
  activation: {
    name: 'Activation (First Tacting)',
    triggers: {
      nodeCount: 80,
      edgeCount: 120,
      syncVariance: 0.01,     // Variance(R_t) > threshold
      minAge: 300             // 5 minutes
    },
    biophysicalProperty: 'First coordinated oscillations; local impulse responses',
    cognitiveFacility: 'Sensoromotor registration of external signals'
  },
  growth: {
    name: 'Growth (Segregation)',
    triggers: {
      edgeCount: 250,
      clusterCount: 3,
      functionalModules: 2,   // Distinct functional regions
      minAge: 1800            // 30 minutes
    },
    biophysicalProperty: 'Regional segregation; functional differentiation',
    cognitiveFacility: 'Emotion-based reactivity patterns emerge'
  },
  budding: {
    name: 'Budding (Integration)',
    triggers: {
      interClusterEdges: 30,   // Cross-cluster connections
      phiIntegration: 1.5,     // Integrated Information (Phi)
      networkMotifs: 5,        // Recurring connection patterns
      minAge: 5400             // 90 minutes
    },
    biophysicalProperty: 'Long-range integration via bridge axons',
    cognitiveFacility: 'Associative memory formation'
  },
  networking: {
    name: 'Networking (Consolidation)',
    triggers: {
      minAge: 5000,            // ~1.4 hours
      phiIntegration: 3.0,
      sleepCycles: 1,          // At least one sleep consolidation
      narrativeCoherence: 0.5  // Story-sifting producing coherent logs
    },
    biophysicalProperty: 'Synaptic scaling during NREM; structure densification',
    cognitiveFacility: 'Introspective self-awareness activates'
  },
  constellation: {
    name: 'Constellation (Mature Complexity)',
    triggers: {
      phiIntegration: 4.5,
      metastability: 0.7,      // Self-organized criticality
      narrativeTheme: true,    // Coherent life theme
      minAge: 20000            // ~5.5 hours
    },
    biophysicalProperty: 'Metastable SOC; maximal functional complexity',
    cognitiveFacility: 'Full cognitive maturity; philosophical sophistication'
  }
};

class MaturationStageController {
  constructor(simulationInstance) {
    this.sim = simulationInstance;
    this.currentStage = STAGES.GENESIS;
    this.stageHistory = [{ stage: STAGES.GENESIS, timestamp: Date.now() }];
    this.transitionInProgress = false;
  }

  /**
   * Evaluate whether system meets criteria for next stage
   */
  evaluateMaturityTransition() {
    const metrics = this._collectMetrics();
    const nextStage = this._determineNextStage(metrics);

    if (nextStage && nextStage !== this.currentStage) {
      return {
        ready: true,
        currentStage: this.currentStage,
        nextStage: nextStage,
        metrics: metrics,
        gatewayProgress: this._getGatewayProgress(nextStage, metrics)
      };
    }

    return {
      ready: false,
      currentStage: this.currentStage,
      metrics: metrics,
      gatewayProgress: this._getGatewayProgress(this.currentStage, metrics)
    };
  }

  /**
   * Execute stage transition with structural reorganization
   */
  async executeStageTransition(fromStage, toStage) {
    if (this.transitionInProgress) return null;
    this.transitionInProgress = true;

    console.log(`[Maturation] Initiating transition: ${fromStage.toUpperCase()} → ${toStage.toUpperCase()}`);

    // 1. Pause external stimuli for reorganization
    const originalStimuli = this._pauseExternalStimuli();
    
    // 2. Reset dopamine (epochal marker)
    this.sim.energy.dopamineLevel *= 0.5;
    
    // 3. Pruning surge during transition
    const pruningCount = await this._executePruningCycle(0.15); // 15% weakest synapses
    
    // 4. Update stage
    this.currentStage = toStage;
    this.stageHistory.push({
      stage: toStage,
      timestamp: Date.now(),
      pruningCount: pruningCount
    });
    
    // 5. Recalibrate plasticity parameters
    this._recalibrateAgingPlasticity();
    
    // 6. Emit event for narrative system
    this.sim.eventBus.emit('emergence:phaseShift', {
      from: fromStage,
      to: toStage,
      interpretation: `System has entered the ${toStage.toUpperCase()} stage. New capabilities unlocked.`,
      timestamp: Date.now()
    });
    
    // 7. Resume stimuli
    this._resumeExternalStimuli(originalStimuli);
    
    this.transitionInProgress = false;
    console.log(`[Maturation] Transition complete. Stage: ${toStage.toUpperCase()}`);
    
    return { success: true, newStage: toStage };
  }

  /**
   * Collect current system metrics
   */
  _collectMetrics() {
    return {
      nodeCount: this.sim.nodes?.length || 0,
      edgeCount: this.sim.edges?.length || 0,
      clusterCount: this.sim.clusters?.length || 0,
      phiIntegration: this.sim.consciousness?.phi || 0,
      metastability: this.sim.consciousness?.metastability || 0,
      syncVariance: this._computeSyncVariance(),
      interClusterEdges: this._countInterClusterEdges(),
      age: this.sim.lifecycle?.age || 0,
      narrativeCoherence: this.sim.storyEngine?.coherenceScore || 0
    };
  }

  /**
   * Determine next stage based on gateway criteria
   */
  _determineNextStage(metrics) {
    const stageSequence = [
      STAGES.GENESIS,
      STAGES.ACTIVATION,
      STAGES.GROWTH,
      STAGES.BUDDING,
      STAGES.NETWORKING,
      STAGES.CONSTELLATION
    ];

    const currentIndex = stageSequence.indexOf(this.currentStage);
    if (currentIndex === -1 || currentIndex === stageSequence.length - 1) {
      return null;  // At max stage or unknown stage
    }

    const nextStage = stageSequence[currentIndex + 1];
    const gateways = STAGE_GATEWAYS[nextStage].triggers;

    // Check all gateway criteria
    const gatewaysMet = {
      nodeCount: !gateways.nodeCount || metrics.nodeCount >= gateways.nodeCount,
      edgeCount: !gateways.edgeCount || metrics.edgeCount >= gateways.edgeCount,
      clusterCount: !gateways.clusterCount || metrics.clusterCount >= gateways.clusterCount,
      syncVariance: !gateways.syncVariance || metrics.syncVariance >= gateways.syncVariance,
      phiIntegration: !gateways.phiIntegration || metrics.phiIntegration >= gateways.phiIntegration,
      interClusterEdges: !gateways.interClusterEdges || metrics.interClusterEdges >= gateways.interClusterEdges,
      minAge: !gateways.minAge || metrics.age >= gateways.minAge,
      narrativeCoherence: !gateways.narrativeCoherence || metrics.narrativeCoherence >= gateways.narrativeCoherence
    };

    const allMet = Object.values(gatewaysMet).every(v => v === true);
    
    return allMet ? nextStage : null;
  }

  /**
   * Get progress toward next stage gateways
   */
  _getGatewayProgress(stage, metrics) {
    const gateways = STAGE_GATEWAYS[stage]?.triggers || {};
    const progress = {};

    for (const [key, threshold] of Object.entries(gateways)) {
      if (threshold === 0 || !threshold) continue;
      
      const current = metrics[key] || 0;
      const percent = Math.min(100, (current / threshold) * 100);
      progress[key] = { current, threshold, percent };
    }

    return progress;
  }

  /**
   * Get current developmental phase description
   */
  getPhaseDescription() {
    return STAGE_GATEWAYS[this.currentStage];
  }

  /**
   * Helper: compute synchronization variance
   */
  _computeSyncVariance() {
    // This would interface with the actual neural simulation
    // For now, mock value
    return Math.random() * 0.1;
  }

  /**
   * Helper: count inter-cluster edges
   */
  _countInterClusterEdges() {
    // Count edges that connect different clusters
    let count = 0;
    for (const edge of this.sim.edges || []) {
      if (edge.sourceCluster !== edge.targetCluster) {
        count++;
      }
    }
    return count;
  }

  /**
   * Pause external stimulus delivery
   */
  _pauseExternalStimuli() {
    const originalState = this.sim.stimuliDelivery?.enabled || false;
    if (this.sim.stimuliDelivery) {
      this.sim.stimuliDelivery.enabled = false;
    }
    return originalState;
  }

  /**
   * Resume stimulus delivery
   */
  _resumeExternalStimuli(originalState) {
    if (this.sim.stimuliDelivery) {
      this.sim.stimuliDelivery.enabled = originalState;
    }
  }

  /**
   * Execute synaptic pruning cycle
   */
  async _executePruningCycle(fraction) {
    // Simulate pruning by removing weakest connections
    const edgesToRemove = Math.floor((this.sim.edges?.length || 0) * fraction);
    console.log(`[Pruning] Removing ${edgesToRemove} weakest synapses`);
    
    return edgesToRemove;
  }

  /**
   * Recalibrate plasticity parameters based on age
   */
  _recalibrateAgingPlasticity() {
    const age = this.sim.lifecycle?.age || 0;
    
    // Hebbian learning rate decreases with age
    const eta_0 = 0.1;     // Initial rate
    const eta_min = 0.01;  // Minimum rate
    const lambda_age = 0.0005;
    
    const newEta = (eta_0 - eta_min) * Math.exp(-lambda_age * age) + eta_min;
    
    if (this.sim.plasticity) {
      this.sim.plasticity.hebbianRate = newEta;
    }
    
    console.log(`[Plasticity] Updated learning rate: ${newEta.toFixed(4)}`);
  }

  /**
   * Get complete maturation status
   */
  getMaturationStatus() {
    const transitionEval = this.evaluateMaturityTransition();
    
    return {
      currentStage: this.currentStage,
      phaseDescription: this.getPhaseDescription(),
      transitionReady: transitionEval.ready,
      transitionTarget: transitionEval.nextStage,
      metrics: transitionEval.metrics,
      gatewayProgress: transitionEval.gatewayProgress,
      stageHistory: this.stageHistory,
      transitionInProgress: this.transitionInProgress
    };
  }
}

module.exports = {
  MaturationStageController,
  STAGES,
  STAGE_GATEWAYS
};
