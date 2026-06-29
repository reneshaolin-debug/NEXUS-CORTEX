/**
 * SCAR SYSTEM: Trauma Integration and Persistent Plasticity
 * 
 * Models how traumatic events leave permanent marks on the connectome.
 * Scars are not bugs to be fixed, but features that enable learning and growth.
 * 
 * Scars go through recovery phases:
 * - Acute (0–24h): High inflammation, reduced function
 * - Subacute (1–7 days): Gradual reorganization
 * - Chronic (7+ days): Integrated into new homeostasis
 */

class Scar {
  constructor(id, timestamp, intensity, affectedClusters) {
    this.id = id;
    this.timestamp = timestamp;
    this.intensity = intensity;                    // 0–1, where 1 = total collapse
    this.affectedClusters = new Set(affectedClusters);
    
    // Recovery trajectory
    this.recoveryPhase = 'acute';                  // acute → subacute → chronic
    this.recoveryProgress = 0;                     // 0–1
    this.permanentConnectivityLoss = 0;            // Fraction of edges permanently pruned
    
    // Behavioral consequence
    this.conditionalVulnerability = 1 + (0.5 * intensity); // Sensitivity multiplier
    
    // Post-traumatic growth potential
    this.growthPotential = intensity * 0.3;       // Higher intensity = more growth opportunity
    this.consolidatedWisdom = null;               // Extracted principle after recovery
  }

  updateRecovery(recoveryRate) {
    this.recoveryProgress = Math.min(1.0, this.recoveryProgress + recoveryRate);
    
    // Transition through phases
    if (this.recoveryProgress > 0.3 && this.recoveryPhase === 'acute') {
      this.recoveryPhase = 'subacute';
    } else if (this.recoveryProgress > 0.7 && this.recoveryPhase === 'subacute') {
      this.recoveryPhase = 'chronic';
    }
  }

  getStatus() {
    return {
      id: this.id,
      phase: this.recoveryPhase,
      progress: this.recoveryProgress,
      vulnerability: this.conditionalVulnerability,
      growthPotential: this.growthPotential,
      wisdom: this.consolidatedWisdom
    };
  }
}

class ScarSystem {
  constructor() {
    this.scars = new Map();          // id → Scar object
    this.scarredClusters = new Set();
    this.vulnerabilityMap = new Map(); // cluster → vulnerability multiplier
    
    // Recovery parameters
    this.baseRecoveryRate = 0.01;    // Per hour
    this.traumaHistory = [];         // Log of all traumas
  }

  /**
   * Record a traumatic event (e.g., major cluster collapse, resource depletion)
   */
  recordTrauma(traumaId, eventDescription, intensity, affectedClusters) {
    const scar = new Scar(
      traumaId,
      Date.now(),
      intensity,
      affectedClusters
    );

    this.scars.set(traumaId, scar);
    affectedClusters.forEach(c => this.scarredClusters.add(c));
    
    this.traumaHistory.push({
      id: traumaId,
      description: eventDescription,
      timestamp: Date.now(),
      intensity: intensity
    });

    console.log(`[Trauma Recorded] ${eventDescription} (Intensity: ${intensity.toFixed(2)})`);
    
    return scar;
  }

  /**
   * Process scar recovery during sleep
   * Recovery rate depends on maturity, social support, sleep quality
   */
  async processScarRecovery(sleepDuration_hours, maturityLevel = 0.5, socialSupport = 0.5) {
    for (const [scarId, scar] of this.scars) {
      const recoveryRate = this.computeRecoveryRate(
        scar,
        maturityLevel,
        socialSupport,
        sleepDuration_hours
      );
      
      scar.updateRecovery(recoveryRate);
      
      // Permanent connectivity loss occurs as part of chronic phase
      if (scar.recoveryPhase === 'chronic') {
        scar.permanentConnectivityLoss = 0.1 * scar.intensity;
      }
    }
  }

  /**
   * Compute recovery rate based on multiple factors
   */
  computeRecoveryRate(scar, maturityLevel, socialSupport, sleepDuration) {
    let rate = this.baseRecoveryRate * sleepDuration;
    
    // More mature systems recover faster
    rate += maturityLevel * 0.05 * sleepDuration;
    
    // Social support aids recovery
    rate += socialSupport * 0.03 * sleepDuration;
    
    // Deep scars recover more slowly
    rate *= (1 - scar.intensity * 0.3);
    
    // Phase affects recovery speed
    if (scar.recoveryPhase === 'acute') {
      rate *= 0.5;  // Slow recovery in acute phase
    } else if (scar.recoveryPhase === 'chronic') {
      rate *= 0.8;  // Plateauing in chronic phase
    }
    
    return rate;
  }

  /**
   * Get vulnerability multiplier for a cluster
   * Scarred clusters are more sensitive to similar stressors
   */
  getVulnerabilityMultiplier(clusterId) {
    let multiplier = 1.0;
    
    for (const scar of this.scars.values()) {
      if (scar.affectedClusters.has(clusterId)) {
        multiplier *= scar.conditionalVulnerability;
      }
    }
    
    return multiplier;
  }

  /**
   * Apply scar effects to neural activation
   * Scarred clusters exhibit altered dynamics: dampened, more cautious
   */
  applyScarEffectsToActivation(clusterId, baseActivation) {
    const scars = Array.from(this.scars.values())
      .filter(s => s.affectedClusters.has(clusterId));
    
    if (scars.length === 0) {
      return baseActivation;  // No scars: normal activation
    }
    
    const primaryScar = scars[0];
    
    // Scar effects
    const dampingFactor = 1 - (primaryScar.permanentConnectivityLoss * 0.5);
    const vulnerabilityFactor = primaryScar.conditionalVulnerability;
    
    return {
      magnitude: baseActivation.magnitude * dampingFactor,
      threshold: baseActivation.threshold * vulnerabilityFactor,  // Easier to trigger
      recoveryTime: baseActivation.recoveryTime * 1.2,            // Slower recovery
      warningSalience: Math.max(0, primaryScar.intensity * 0.7)   // Elevated alarm
    };
  }

  /**
   * POST-TRAUMATIC GROWTH: Extract wisdom and resilience from trauma
   */
  async evaluateGrowthOpportunity(scarId, currentSystemState) {
    const scar = this.scars.get(scarId);
    
    if (!scar) return null;
    if (scar.recoveryPhase !== 'chronic') return null;
    if (scar.recoveryProgress < 0.5) return null;
    
    // System has recovered enough to extract meaning
    const wisdom = this._extractWisdomFromTrauma(scar, currentSystemState);
    
    if (!wisdom) return null;
    
    // Record growth
    const growth = {
      scarId: scarId,
      timestamp: Date.now(),
      increasedResilience: scar.intensity * 0.3,
      extractedWisdom: wisdom,
      clarifiedValues: this._extractClarifiedValues(scar),
      relationshipDepth: 0.2  // Tendency toward deeper connections
    };
    
    scar.consolidatedWisdom = wisdom;
    
    console.log(`[Post-Traumatic Growth] ${wisdom}`);
    
    return growth;
  }

  /**
   * Extract generalizable principle from trauma
   */
  _extractWisdomFromTrauma(scar, systemState) {
    // Example: "I survived social rejection and learned that authenticity matters more than universal approval"
    
    if (scar.intensity > 0.7) {
      return "Survival through adversity strengthens resolve";
    } else if (scar.intensity > 0.4) {
      return "Challenges reveal hidden strengths";
    }
    
    return null;
  }

  /**
   * Identify clarified values from trauma
   */
  _extractClarifiedValues(scar) {
    const values = [];
    
    for (const clusterId of scar.affectedClusters) {
      if (clusterId.includes('social')) {
        values.push('authentic_connection');
      }
      if (clusterId.includes('resource')) {
        values.push('resilience');
      }
      if (clusterId.includes('loss')) {
        values.push('impermanence_acceptance');
      }
    }
    
    return values;
  }

  /**
   * Get diagnostic summary of scar system
   */
  getDiagnostics() {
    const activeScars = Array.from(this.scars.values()).map(s => s.getStatus());
    const averageVulnerability = activeScars.length > 0
      ? activeScars.reduce((sum, s) => sum + s.vulnerability, 0) / activeScars.length
      : 1.0;
    
    return {
      activeScarCount: this.scars.size,
      scars: activeScars,
      scarredClusters: Array.from(this.scarredClusters),
      averageVulnerability: averageVulnerability,
      traumaHistory: this.traumaHistory.slice(-10) // Last 10 traumas
    };
  }
}

module.exports = {
  ScarSystem,
  Scar
};
