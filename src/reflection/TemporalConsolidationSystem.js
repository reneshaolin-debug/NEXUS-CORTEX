/**
 * TEMPORAL CONSOLIDATION SYSTEM
 * 
 * Implements three-tier memory consolidation mimicking biological sleep-dependent
 * memory processing. Memories undergo staged transformation from synaptic potentiation
 * → hippocampal systems consolidation → neocortical semantic integration.
 * 
 * Architecture:
 * - Tier 1 (Synaptic): Rapid, within-session buffer (seconds-minutes)
 * - Tier 2 (Systems): Hippocampal replay during NREM sleep (hours-days)
 * - Tier 3 (Semantic): Slow cortical integration (days-weeks)
 */

class Episode {
  constructor(id, timestamp, description, emotionTags, significance) {
    this.id = id;
    this.timestamp = timestamp;
    this.description = description;
    this.emotionTags = emotionTags;        // ['fear', 'joy', 'curiosity']
    this.significance = significance;       // 0–1
    this.gravity = significance;            // Will be updated
    this.associatedClusters = new Set();
    this.causalPredecessor = null;
    this.causalSuccessors = new Set();
    this.consolidationPhase = 'synaptic';
    this.lastActivationTime = timestamp;
  }

  updateGravity(decayFactor) {
    // Gravity decays over time unless reinforced
    const timeSinceCreation = Date.now() - this.timestamp;
    const decayedGravity = this.significance * Math.exp(-decayFactor * timeSinceCreation);
    this.gravity = Math.max(0, decayedGravity);
  }
}

class TemporalConsolidationSystem {
  constructor(maxSynapticBuffer = 5000, maxHippocampalCache = 50000, maxNeocorticalStore = 500000) {
    // Three-tier memory architecture
    this.synapticBuffer = new CircularBuffer(maxSynapticBuffer);
    this.hippocampalCache = new EpisodeCache(maxHippocampalCache);
    this.neocorticalStore = new SemanticMemory(maxNeocorticalStore);

    // Consolidation parameters
    this.synapticToHippocampalThreshold = 0.5;  // Min significance for promotion
    this.hippocampalToNeocorticalThreshold = 0.3; // Min significance for semantic transfer
    this.nightCycleCount = 0;
    this.lastConsolidationTime = Date.now();

    // Metrics
    this.consolidationMetrics = {
      synapticCapacityUsed: 0,
      hippocampalCapacityUsed: 0,
      neocorticalCapacityUsed: 0,
      episodesConsolidatedThisNight: 0,
      semanticPatternsExtractedThisWeek: 0
    };
  }

  /**
   * Add an immediate episode to the synaptic buffer
   * Called whenever a significant event occurs
   */
  recordEpisode(id, description, emotionTags, significance, affectedClusters = []) {
    const episode = new Episode(
      id,
      Date.now(),
      description,
      emotionTags,
      significance
    );

    episode.associatedClusters = new Set(affectedClusters);
    this.synapticBuffer.push(episode);

    this.consolidationMetrics.synapticCapacityUsed = 
      Math.min(100, (this.synapticBuffer.size() / this.synapticBuffer.capacity) * 100);

    return episode;
  }

  /**
   * TIER 1→2: Synaptic to Hippocampal Consolidation
   * Occurs during NREM sleep. High-gravity episodes are selected for replay.
   */
  async consolidateToHippocampal(sleepDuration_minutes) {
    const recentEpisodes = this.synapticBuffer.drain();
    
    // Select episodes above significance threshold for replay
    const selectedForReplay = recentEpisodes
      .filter(ep => ep.significance >= this.synapticToHippocampalThreshold)
      .sort((a, b) => b.gravity - a.gravity)
      .slice(0, Math.floor(20 * (sleepDuration_minutes / 60))); // Replay ~20 episodes per hour

    let consolidatedCount = 0;

    for (const episode of selectedForReplay) {
      // Replay the episode through neural pathways
      await this._replayPathThroughNeuralarches(episode);

      // Reinforce causal patterns during replay
      this._reinforceCausalPatterns(episode);

      // Update emotional context based on sleep state
      this._updateEmotionalContext(episode);

      // Move to hippocampal cache
      this.hippocampalCache.add(episode);
      episode.consolidationPhase = 'hippocampal';

      consolidatedCount++;
    }

    this.consolidationMetrics.episodesConsolidatedThisNight = consolidatedCount;
    this.consolidationMetrics.hippocampalCapacityUsed = 
      Math.min(100, (this.hippocampalCache.size() / this.hippocampalCache.capacity) * 100);

    return {
      episodesReplayed: selectedForReplay.length,
      consolidatedCount: consolidatedCount,
      sleepDuration: sleepDuration_minutes
    };
  }

  /**
   * TIER 2→3: Hippocampal to Neocortical Consolidation
   * Occurs over multiple nights. Slowly extracts semantic patterns and generalizations.
   * This is where individual memories transform into abstract knowledge.
   */
  async consolidateToNeocortical(daysElapsed = 7) {
    if (this.nightCycleCount % 7 !== 0) {
      // Only perform weekly consolidation
      return null;
    }

    const episodesFromPastWeek = this.hippocampalCache.getEpisodesFromTimeWindow(daysElapsed * 24 * 60 * 60);
    
    // Extract recurring causal structures
    const semanticPatterns = this._extractSemanticPatterns(episodesFromPastWeek);

    // Integrate patterns into neocortical store
    const integratedPatterns = [];
    for (const pattern of semanticPatterns) {
      const existingPattern = this.neocorticalStore.findSimilar(pattern);
      
      if (existingPattern) {
        // Strengthen existing pattern
        existingPattern.confidence += 0.1;
        existingPattern.lastReinforced = Date.now();
      } else {
        // Create new semantic pattern
        this.neocorticalStore.addPattern(pattern);
        integratedPatterns.push(pattern);
      }
    }

    // Update core beliefs based on integrated patterns
    this._updateCoreBeliefs(integratedPatterns);

    this.consolidationMetrics.neocorticalCapacityUsed = 
      Math.min(100, (this.neocorticalStore.size() / this.neocorticalStore.capacity) * 100);
    this.consolidationMetrics.semanticPatternsExtractedThisWeek = semanticPatterns.length;

    return {
      patternsExtracted: semanticPatterns.length,
      integratedPatterns: integratedPatterns.length,
      timeWindow: `${daysElapsed} days`
    };
  }

  /**
   * Extract semantic patterns from episode collection
   * Identifies recurring causal structures that should become generalized knowledge
   */
  _extractSemanticPatterns(episodes) {
    const patterns = [];
    
    // Detect causal chains: A → B → C patterns
    const causalChains = this._detectCausalSequences(episodes);

    for (const chain of causalChains) {
      // Only generalize chains that repeat multiple times
      if (chain.repetitionCount >= 3) {
        const pattern = {
          trigger: chain.antecedent,
          response: chain.consequent,
          reliability: chain.consistencyScore,
          emotionalValence: this._computeNetValence(chain),
          generalizability: chain.repetitionCount * 0.1, // Increases with repetition
          type: 'causal_pattern'
        };

        patterns.push(pattern);
      }
    }

    // Example pattern: "When stressed, I recover faster after social interaction"
    // This becomes a learned behavioral principle, not just a memory

    return patterns;
  }

  /**
   * Detect causal sequences in episode stream
   * Identifies recurring patterns of: trigger → response → outcome
   */
  _detectCausalSequences(episodes) {
    const sequences = [];

    for (let i = 0; i < episodes.length - 2; i++) {
      const [ep1, ep2, ep3] = [episodes[i], episodes[i + 1], episodes[i + 2]];

      // Check temporal contiguity
      const gap1 = ep2.timestamp - ep1.timestamp;
      const gap2 = ep3.timestamp - ep2.timestamp;

      if (gap1 < 3600000 && gap2 < 3600000) { // < 1 hour gaps
        const sequence = {
          antecedent: ep1.description,
          consequent: ep3.description,
          intermediate: ep2.description,
          repetitionCount: 1,
          consistencyScore: 0,
          timeGap: gap2
        };

        // Check if similar sequence already exists
        const existing = sequences.find(s => 
          s.antecedent === sequence.antecedent && 
          s.consequent === sequence.consequent
        );

        if (existing) {
          existing.repetitionCount++;
          existing.consistencyScore = Math.min(1, existing.repetitionCount * 0.25);
        } else {
          sequences.push(sequence);
        }
      }
    }

    return sequences;
  }

  /**
   * Compute net emotional valence across an episode chain
   */
  _computeNetValence(chain) {
    // If chain consistently leads to positive outcomes, valence is positive
    // Implementation depends on having standardized emotion taxonomies
    return 0.5; // Placeholder
  }

  /**
   * Update core beliefs based on extracted semantic patterns
   * This is how the system's personality gradually evolves
   */
  _updateCoreBeliefs(patterns) {
    for (const pattern of patterns) {
      // Map patterns to belief updates
      // Example: pattern "I recover faster with social support" 
      // → update belief "Social connection is restorative"

      console.log(`[Maturation] Integrating pattern: ${pattern.trigger} → ${pattern.response}`);
    }
  }

  /**
   * Simulate hippocampal replay during NREM sleep
   * In real neural systems, neurons replay recent activity patterns
   */
  async _replayPathThroughNeuralarches(episode) {
    // This would interface with the neural simulation to re-activate
    // the synaptic pathways that were engaged during the episode
    
    // For now: placeholder for neural activation
    return new Promise(resolve => {
      setTimeout(() => resolve(), 10);
    });
  }

  /**
   * Reinforce causal patterns detected during replay
   */
  _reinforceCausalPatterns(episode) {
    // Strengthen synaptic connections along causal chains
    // This is where Hebbian plasticity comes into play
  }

  /**
   * Update emotional context of episode
   * Sleep allows re-appraisal of emotional significance
   */
  _updateEmotionalContext(episode) {
    // During NREM sleep, the amygdala is less active, allowing more neutral reprocessing
    // Highly negative memories may be downsampled in emotional intensity
    
    if (episode.emotionTags.includes('fear') || episode.emotionTags.includes('sadness')) {
      episode.significance *= 0.9; // Slight reduction in emotional weight
    }
  }

  /**
   * Get current consolidation status
   */
  getConsolidationStatus() {
    return {
      synapticBuffer: {
        capacity: this.synapticBuffer.capacity,
        used: this.synapticBuffer.size(),
        percentFull: this.consolidationMetrics.synapticCapacityUsed
      },
      hippocampalCache: {
        capacity: this.hippocampalCache.capacity,
        used: this.hippocampalCache.size(),
        percentFull: this.consolidationMetrics.hippocampalCapacityUsed
      },
      neocorticalStore: {
        capacity: this.neocorticalStore.capacity,
        used: this.neocorticalStore.size(),
        percentFull: this.consolidationMetrics.neocorticalCapacityUsed
      },
      metrics: this.consolidationMetrics
    };
  }

  /**
   * Trigger full night consolidation cycle
   */
  async performNightConsolidation(sleepDuration_minutes = 480) { // 8 hours default
    console.log(`[Consolidation] Starting night consolidation (${sleepDuration_minutes} min)`);

    const tier1Result = await this.consolidateToHippocampal(sleepDuration_minutes);
    console.log(`[Consolidation] Tier 1→2: ${tier1Result.consolidatedCount} episodes moved to hippocampus`);

    const tier2Result = await this.consolidateToNeocortical();
    if (tier2Result) {
      console.log(`[Consolidation] Tier 2→3: ${tier2Result.patternsExtracted} patterns extracted to neocortex`);
    }

    this.nightCycleCount++;
    this.lastConsolidationTime = Date.now();

    return {
      tier1: tier1Result,
      tier2: tier2Result,
      cycleCount: this.nightCycleCount,
      consolidationStatus: this.getConsolidationStatus()
    };
  }
}

/**
 * Circular buffer for efficient memory storage
 */
class CircularBuffer {
  constructor(capacity) {
    this.capacity = capacity;
    this.buffer = [];
    this.head = 0;
  }

  push(item) {
    if (this.buffer.length < this.capacity) {
      this.buffer.push(item);
    } else {
      this.buffer[this.head] = item;
      this.head = (this.head + 1) % this.capacity;
    }
  }

  drain() {
    const items = [...this.buffer];
    this.buffer = [];
    this.head = 0;
    return items;
  }

  size() {
    return this.buffer.length;
  }
}

/**
 * Episode cache with time-window queries
 */
class EpisodeCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.episodes = [];
  }

  add(episode) {
    if (this.episodes.length < this.capacity) {
      this.episodes.push(episode);
    } else {
      // Remove oldest episode
      this.episodes.shift();
      this.episodes.push(episode);
    }
  }

  getEpisodesFromTimeWindow(windowDuration_ms) {
    const cutoffTime = Date.now() - windowDuration_ms;
    return this.episodes.filter(ep => ep.timestamp > cutoffTime);
  }

  size() {
    return this.episodes.length;
  }
}

/**
 * Semantic memory store for abstract knowledge
 */
class SemanticMemory {
  constructor(capacity) {
    this.capacity = capacity;
    this.patterns = [];
    this.beliefs = [];
  }

  addPattern(pattern) {
    if (this.patterns.length < this.capacity) {
      this.patterns.push(pattern);
    }
  }

  findSimilar(pattern, threshold = 0.7) {
    return this.patterns.find(p => 
      this._computeSimilarity(p, pattern) > threshold
    );
  }

  _computeSimilarity(p1, p2) {
    // Simple similarity metric; could be more sophisticated
    return p1.trigger === p2.trigger ? 0.8 : 0;
  }

  size() {
    return this.patterns.length;
  }
}

module.exports = {
  TemporalConsolidationSystem,
  Episode,
  CircularBuffer,
  EpisodeCache,
  SemanticMemory
};
