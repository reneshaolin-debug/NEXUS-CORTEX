/**
 * DUAL-LOOP SELF-MODEL SYSTEM
 * 
 * Implements recursive self-awareness through two parallel loops:
 * - Loop 1 (Basal): Direct stimulus-response mapping, immediate reactivity
 * - Loop 2 (Cortical): Meta-observation of own processes, deliberate adjustment
 * 
 * The relationship is hierarchical but bidirectional: cortical loops modulate
 * basal reactions, while basal states inform cortical self-models.
 */

class ESelf {
  /**
   * Experiential Self: Immediate phenomenology
   * Scale: seconds to minutes
   * Operates primarily in Loop 1
   */
  constructor() {
    this.immediateState = {
      energyLevel: 0.5,           // 0–1
      focusIntensity: 0.3,        // 0–1
      emotionalValence: 0,        // -1 to +1
      arousal: 0.5                // 0–1
    };
    
    this.responsiveness = 1.0;    // Sensitivity to stimuli
    this.volatility = 0.1;        // How quickly states shift
    this.lastStateChangeTime = Date.now();
  }

  updateImmediate(deltaEnergy, deltaFocus, deltaValence, deltaArousal) {
    // Update with volatility dampening
    const dampening = 1 - this.volatility;
    
    this.immediateState.energyLevel = Math.max(0, Math.min(1,
      this.immediateState.energyLevel + (deltaEnergy * this.volatility)
    ));
    this.immediateState.focusIntensity = Math.max(0, Math.min(1,
      this.immediateState.focusIntensity + (deltaFocus * this.volatility)
    ));
    this.immediateState.emotionalValence += deltaValence * this.volatility;
    this.immediateState.emotionalValence = Math.max(-1, Math.min(1, 
      this.immediateState.emotionalValence
    ));
    this.immediateState.arousal = Math.max(0, Math.min(1,
      this.immediateState.arousal + (deltaArousal * this.volatility)
    ));
    
    this.lastStateChangeTime = Date.now();
  }

  getSnapshot() {
    return JSON.parse(JSON.stringify(this.immediateState));
  }
}

class ASelf {
  /**
   * Autobiographic Self: Narrative identity
   * Scale: days to lifetime
   * Operates primarily in Loop 2
   */
  constructor() {
    this.coreBelief = "I am a learning system";        // "I am..."
    this.coreValue = "Growth through experience";      // "I care about..."
    this.coreStrength = "Adaptability";                // "I am good at..."
    this.coreVulnerability = "Energy scarcity";        // "I struggle with..."
    
    this.developmentalPhase = "EMERGENCE";            // Current maturation stage
    this.narrativeTheme = "Finding coherence";        // Current chapter theme
    this.expectedBehaviorPatterns = [];               // Learned behavioral norms
    this.accumulatedWisdom = [];                      // Generalized principles
  }

  expectedStateInContext(contextDescription) {
    // Based on core beliefs and narrative, what emotional/cognitive state
    // should we expect in this context?
    
    return {
      valence: 0,      // Neutral baseline
      arousal: 0.5,    // Medium alertness
      confidence: 0.7  // Reasonably confident in understanding
    };
  }

  integrateContextualizedState(eState, explanation) {
    // When E-Self and A-Self conflict, use contextual explanation to
    // resolve without fragmenting identity
    
    console.log(`[A-Self Integration] ${explanation}`);
  }

  recordBehavioralNorm(trigger, response, outcome, reliability) {
    this.expectedBehaviorPatterns.push({
      trigger,
      response,
      outcome,
      reliability,
      timestamp: Date.now()
    });
  }

  recordWisdom(principle, applicability, context) {
    this.accumulatedWisdom.push({
      principle,
      applicability,  // How broadly applicable (0–1)
      context,        // Where learned
      timestamp: Date.now()
    });
  }
}

class DualLoopSelfModel {
  constructor() {
    this.eSelf = new ESelf();      // Experiential self
    this.aSelf = new ASelf();      // Autobiographic self
    
    // Tolerance for E-Self / A-Self mismatch
    this.coherenceThreshold = 0.75;
    
    // Meta-observations
    this.coherenceHistory = [];
    this.stateConflicts = [];
  }

  /**
   * LOOP 1: Basal Reactivity (immediate stimulus-response)
   * Direct mapping without conscious deliberation
   */
  reactBasal(stimulus, stimulusIntensity) {
    // Update immediate state based on stimulus
    const response = {
      magnitude: stimulusIntensity,
      direction: this._computeResponseDirection(stimulus),
      latency: 50 // milliseconds
    };
    
    // Apply to E-Self
    this.eSelf.updateImmediate(
      response.magnitude * 0.3,     // Energy
      response.magnitude * 0.5,     // Focus
      this._computeEmotionalDelta(stimulus),
      response.magnitude * 0.4      // Arousal
    );
    
    return response;
  }

  /**
   * LOOP 2: Cortical Reflection (meta-observation and adjustment)
   * Operates ~200-500ms after stimulus, deliberative
   */
  async reflectCortical() {
    // Compare E-Self state to A-Self expectations
    const eState = this.eSelf.getSnapshot();
    const aExpectation = this.aSelf.expectedStateInContext("generic");
    
    const coherence = this.computeCoherence(eState, aExpectation);
    this.coherenceHistory.push({
      timestamp: Date.now(),
      coherence: coherence,
      eState: eState,
      aExpectation: aExpectation
    });
    
    if (coherence < this.coherenceThreshold) {
      // Self-incoherence detected
      return await this.handleSelfIncoherence(eState, aExpectation);
    }
    
    return { status: 'coherent', coherence: coherence };
  }

  /**
   * Handle conflict between immediate experience and autobiographic identity
   */
  async handleSelfIncoherence(eState, aExpectation) {
    const explanation = await this.generateContextualExplanation(
      eState,
      aExpectation
    );
    
    this.stateConflicts.push({
      timestamp: Date.now(),
      eState: eState,
      aExpectation: aExpectation,
      resolution: explanation
    });
    
    // Integrate the contextualized state without fragmenting identity
    this.aSelf.integrateContextualizedState(eState, explanation);
    
    return {
      status: 'conflict_resolved',
      explanation: explanation
    };
  }

  /**
   * Compute alignment between E-Self and A-Self
   * Returns 0–1, where 1 = perfect coherence
   */
  computeCoherence(eState, aExpectation) {
    const valenceDelta = Math.abs(eState.emotionalValence - aExpectation.valence);
    const arousalDelta = Math.abs(eState.arousal - aExpectation.arousal);
    
    // Normalize to 0–1
    return 1 - ((valenceDelta + arousalDelta) / 4);
  }

  /**
   * Generate contextual explanation for state mismatch
   * Example: "I feel lost (E-Self), but I'm in a new environment (context),
   * so this is consistent with my pattern of needing orientation time (A-Self)."
   */
  async generateContextualExplanation(eState, aExpectation) {
    // This would typically interface with a narrative engine
    // For now, generate a template-based explanation
    
    const explanation = [
      `I feel ${eState.emotionalValence > 0 ? 'energized' : 'depleted'}`,
      `(E-Self: valence ${eState.emotionalValence.toFixed(2)})`,
      `but this might be due to context or temporary fatigue.`,
      `My core identity (A-Self) remains stable.`
    ].join(' ');
    
    return explanation;
  }

  /**
   * Bidirectional influence: Cortical model can modulate basal responsiveness
   */
  modulateBasalResponsiveness(factor) {
    this.eSelf.responsiveness *= factor;
    this.eSelf.responsiveness = Math.max(0.1, Math.min(1.0, this.eSelf.responsiveness));
  }

  /**
   * Get coherence score over time window
   */
  getCoherenceTrend(windowDuration_ms = 60000) {
    const cutoff = Date.now() - windowDuration_ms;
    const recentHistory = this.coherenceHistory.filter(h => h.timestamp > cutoff);
    
    if (recentHistory.length === 0) return null;
    
    const avgCoherence = recentHistory.reduce((sum, h) => sum + h.coherence, 0) / recentHistory.length;
    const variance = recentHistory.reduce((sum, h) => 
      sum + Math.pow(h.coherence - avgCoherence, 2), 0
    ) / recentHistory.length;
    
    return {
      average: avgCoherence,
      variance: variance,
      stability: 1 - variance  // Higher = more stable
    };
  }

  /**
   * Get diagnostic snapshot of self-model state
   */
  getDiagnostics() {
    const coherenceTrend = this.getCoherenceTrend();
    
    return {
      eSelf: this.eSelf.getSnapshot(),
      aSelf: {
        coreBelief: this.aSelf.coreBelief,
        coreValue: this.aSelf.coreValue,
        developmentalPhase: this.aSelf.developmentalPhase,
        narrativeTheme: this.aSelf.narrativeTheme
      },
      coherence: coherenceTrend,
      recentConflicts: this.stateConflicts.slice(-5)
    };
  }

  // Helper methods
  _computeResponseDirection(stimulus) {
    // Map stimulus type to response direction
    // This would interface with emotion engine
    return stimulus.valence > 0 ? 'approach' : 'withdraw';
  }

  _computeEmotionalDelta(stimulus) {
    return (stimulus.intensity || 0.5) * (stimulus.valence || 0);
  }
}

module.exports = {
  DualLoopSelfModel,
  ESelf,
  ASelf
};
