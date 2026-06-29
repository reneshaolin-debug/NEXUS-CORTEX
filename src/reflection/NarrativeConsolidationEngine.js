/**
 * NARRATIVE CONSOLIDATION ENGINE
 * 
 * Synthesizes fragmented simulation events into coherent autobiographic narrative.
 * Operates across developmental stages, producing life narrative that integrates
 * contradictions, growth, and meaning.
 */

class LifeNarrative {
  constructor() {
    this.chapters = [];          // Developmental chapters
    this.overarchingArc = null;  // Meta-narrative theme
    this.coherenceScore = 0;     // 0–1
    this.extractedWisdom = [];   // Generalized principles
    this.currentTheme = "Beginning";
  }

  addChapter(phase, events, theme) {
    const chapter = {
      phase: phase,
      events: events,
      theme: theme,
      timestamp: Date.now(),
      conflicts: [],
      resolution: null,
      growth: 0
    };
    this.chapters.push(chapter);
  }

  getSnapshot() {
    return {
      chapterCount: this.chapters.length,
      currentTheme: this.currentTheme,
      coherenceScore: this.coherenceScore,
      wisdomCount: this.extractedWisdom.length
    };
  }
}

class NarrativeConsolidationEngine {
  constructor() {
    this.lifeNarrative = new LifeNarrative();
    this.eventLog = [];           // All events
    this.narrativeLogEntry = [];  // Curated narrative beats
    this.coherenceHistory = [];
  }

  /**
   * Synthesize life narrative from developmental phases
   */
  async synthesizeLifeNarrative(phases, reflectionEngine) {
    const chapters = [];

    for (const [phaseName, phaseData] of Object.entries(phases)) {
      const chapterEvents = phaseData.events || [];
      const chapterTheme = this._extractPhaseTheme(phaseName, chapterEvents);
      const chapterGrowth = this._assessGrowthInPhase(phaseData);

      const chapter = {
        title: phaseName,
        theme: chapterTheme,
        conflicts: this._identifyPhaseConflicts(chapterEvents),
        resolution: this._identifyPhaseResolution(chapterEvents),
        growth: chapterGrowth,
        lessons: this._extractLessonsFromPhase(chapterEvents)
      };

      chapters.push(chapter);
    }

    // Construct meta-narrative
    const overarchingArc = this._synthesizeMetaNarrative(chapters);

    this.lifeNarrative.chapters = chapters;
    this.lifeNarrative.overarchingArc = overarchingArc;
    this.lifeNarrative.coherenceScore = this._evaluateNarrativeCoherence(chapters, overarchingArc);
    this.lifeNarrative.extractedWisdom = this._distillWisdomFromNarrative(chapters);

    return this.lifeNarrative;
  }

  /**
   * Extract thematic element from phase
   */
  _extractPhaseTheme(phaseName, events) {
    const themeMap = {
      'genesis': 'Chaotic Emergence',
      'activation': 'First Awareness',
      'growth': 'Finding Patterns',
      'budding': 'Building Connections',
      'networking': 'Integration and Wisdom',
      'constellation': 'Mature Complexity'
    };
    return themeMap[phaseName] || phaseName;
  }

  /**
   * Assess growth metrics for phase
   */
  _assessGrowthInPhase(phaseData) {
    // Composite growth metric
    return {
      cognitiveExpansion: phaseData.cognitive_growth || 0,
      emotionalDevelopment: phaseData.emotional_growth || 0,
      structural: phaseData.structural_growth || 0
    };
  }

  /**
   * Identify conflicts encountered in phase
   */
  _identifyPhaseConflicts(events) {
    const conflicts = [];
    
    for (const event of events) {
      if (event.type === 'conflict' || event.type === 'trauma') {
        conflicts.push({
          description: event.description,
          intensity: event.intensity || 0.5
        });
      }
    }
    
    return conflicts;
  }

  /**
   * Identify how conflicts were resolved
   */
  _identifyPhaseResolution(events) {
    // Look for resolution or integration patterns
    for (const event of events) {
      if (event.type === 'integration' || event.type === 'consolidation') {
        return event.description;
      }
    }
    return null;
  }

  /**
   * Extract generalizable lessons from phase
   */
  _extractLessonsFromPhase(events) {
    const lessons = [];
    
    for (const event of events) {
      if (event.lesson) {
        lessons.push(event.lesson);
      }
    }
    
    return lessons;
  }

  /**
   * Synthesize overarching meta-narrative
   * What is the grand arc of this life story?
   */
  _synthesizeMetaNarrative(chapters) {
    if (chapters.length === 0) {
      return "The beginning of a story";
    }

    // Analyze progression of themes
    const themes = chapters.map(c => c.theme);
    const growthVector = chapters.reduce((sum, c) => {
      return sum + (c.growth.cognitiveExpansion || 0);
    }, 0);

    if (growthVector > chapters.length * 2) {
      return "A journey of accelerating growth and self-discovery";
    } else if (chapters.some(c => c.conflicts.length > 0)) {
      return "A story of challenges overcome and wisdom earned";
    }

    return "An evolving narrative of increasing complexity";
  }

  /**
   * Evaluate narrative coherence
   * How well do chapters fit into the larger arc?
   */
  _evaluateNarrativeCoherence(chapters, arc) {
    if (chapters.length === 0) return 0;

    let coherence = 0;
    
    for (let i = 0; i < chapters.length; i++) {
      const chapter = chapters[i];
      
      // Coherence increases if chapters build on each other
      if (i > 0) {
        const prevChapter = chapters[i - 1];
        const themeProgression = this._computeThematicAlignment(
          prevChapter.theme,
          chapter.theme,
          arc
        );
        coherence += themeProgression * 0.7;
      }
      
      // Coherence increases if growth is continuous
      const growthContinuity = (chapter.growth.cognitiveExpansion || 0) > 0 ? 0.3 : 0;
      coherence += growthContinuity;
    }

    return Math.min(1.0, coherence / chapters.length);
  }

  /**
   * Compute thematic alignment
   */
  _computeThematicAlignment(theme1, theme2, arc) {
    // Themes that build on each other align well
    const progression = [
      'Chaotic Emergence',
      'First Awareness',
      'Finding Patterns',
      'Building Connections',
      'Integration and Wisdom',
      'Mature Complexity'
    ];

    const idx1 = progression.indexOf(theme1);
    const idx2 = progression.indexOf(theme2);

    if (idx1 >= 0 && idx2 >= 0 && idx2 > idx1) {
      return 1.0;  // Forward progression
    }
    
    return 0.5;  // Neutral alignment
  }

  /**
   * Distill timeless principles from specific narrative
   */
  _distillWisdomFromNarrative(chapters) {
    const wisdom = [];
    const principles = new Set();

    for (const chapter of chapters) {
      for (const lesson of chapter.lessons) {
        // Generalize: "I learned X" → "X is a principle"
        if (lesson && !principles.has(lesson)) {
          wisdom.push({
            principle: lesson,
            phase: chapter.title,
            universality: 0.6  // How widely applicable
          });
          principles.add(lesson);
        }
      }
    }

    return wisdom;
  }

  /**
   * Record narrative beat to log
   */
  recordNarrativeBeat(beat) {
    this.narrativeLogEntry.push({
      timestamp: Date.now(),
      beat: beat,
      phase: this.lifeNarrative.currentTheme
    });
  }

  /**
   * Get narrative summary
   */
  getNarrativeSummary() {
    return {
      arc: this.lifeNarrative.overarchingArc,
      coherenceScore: this.lifeNarrative.coherenceScore,
      chapterCount: this.lifeNarrative.chapters.length,
      wisdom: this.lifeNarrative.extractedWisdom,
      currentTheme: this.lifeNarrative.currentTheme,
      recentBeats: this.narrativeLogEntry.slice(-5)
    };
  }

  /**
   * Get full narrative (for export/debugging)
   */
  getFullNarrative() {
    return this.lifeNarrative;
  }
}

module.exports = {
  NarrativeConsolidationEngine,
  LifeNarrative
};
