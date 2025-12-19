class JobRecommendationEngine {
  static calculateJobScore(job, user) {
    let score = 0;
    const weights = {
      accessibilityMatch: 40,
      disabilityTypeMatch: 30,
      remoteWorkPreference: 20,
      locationMatch: 10
    };

    // Accessibility features match
    if (user.accessibilityNeeds && user.accessibilityNeeds.length > 0) {
      const matchingFeatures = job.accessibilityFeatures.filter(feature => 
        user.accessibilityNeeds.some(need => 
          this.isAccessibilityMatch(feature, need)
        )
      );
      const accessibilityScore = (matchingFeatures.length / user.accessibilityNeeds.length) * weights.accessibilityMatch;
      score += accessibilityScore;
    }

    // Disability type specific matching
    if (user.disabilityType && user.disabilityType !== 'None') {
      const hasRelevantFeature = job.accessibilityFeatures.some(feature => 
        this.isDisabilityTypeMatch(feature, user.disabilityType)
      );
      if (hasRelevantFeature) {
        score += weights.disabilityTypeMatch;
      }
    }

    // Remote work preference
    const userPrefersRemote = user.accessibilityNeeds?.includes('Remote work') || 
                             user.disabilityType === 'Physical disability';
    if (userPrefersRemote && (job.jobType === 'Remote' || job.accessibilityFeatures.includes('Remote work'))) {
      score += weights.remoteWorkPreference;
    }

    // Location match (if not remote)
    if (job.jobType !== 'Remote' && user.location && job.location) {
      if (job.location.toLowerCase().includes(user.location.toLowerCase()) ||
          user.location.toLowerCase().includes(job.location.toLowerCase())) {
        score += weights.locationMatch;
      }
    }

    return Math.min(score, 100); // Cap at 100
  }

  static isAccessibilityMatch(jobFeature, userNeed) {
    const matchMap = {
      'Screen reader compatible': ['Visual impairment', 'Screen reader compatible'],
      'Wheelchair accessible': ['Physical disability', 'Wheelchair accessible'],
      'Sign language support': ['Hearing impairment', 'Sign language support'],
      'Remote work': ['Remote work', 'Physical disability'],
      'Flexible hours': ['Flexible hours', 'Neurodivergent'],
      'Assistive technology': ['Assistive technology', 'Visual impairment'],
      'Quiet workspace': ['Quiet workspace', 'Neurodivergent'],
      'Visual aids': ['Visual aids', 'Visual impairment']
    };

    return matchMap[jobFeature]?.includes(userNeed) || 
           matchMap[userNeed]?.includes(jobFeature) ||
           jobFeature.toLowerCase().includes(userNeed.toLowerCase()) ||
           userNeed.toLowerCase().includes(jobFeature.toLowerCase());
  }

  static isDisabilityTypeMatch(feature, disabilityType) {
    const typeFeatureMap = {
      'Visual impairment': ['Screen reader compatible', 'Visual aids', 'Assistive technology'],
      'Hearing impairment': ['Sign language support', 'Visual aids'],
      'Physical disability': ['Wheelchair accessible', 'Remote work', 'Flexible hours'],
      'Neurodivergent': ['Quiet workspace', 'Flexible hours', 'Remote work']
    };

    return typeFeatureMap[disabilityType]?.some(expectedFeature => 
      feature.toLowerCase().includes(expectedFeature.toLowerCase())
    );
  }

  static getRecommendedJobs(jobs, user, limit = 10) {
    const scoredJobs = jobs.map(job => ({
      ...job.toObject(),
      recommendationScore: this.calculateJobScore(job, user),
      matchReasons: this.getMatchReasons(job, user)
    }));

    return scoredJobs
      .filter(job => job.recommendationScore > 0)
      .sort((a, b) => b.recommendationScore - a.recommendationScore)
      .slice(0, limit);
  }

  static getMatchReasons(job, user) {
    const reasons = [];

    if (user.accessibilityNeeds) {
      const matchingFeatures = job.accessibilityFeatures.filter(feature => 
        user.accessibilityNeeds.some(need => this.isAccessibilityMatch(feature, need))
      );
      if (matchingFeatures.length > 0) {
        reasons.push(`Matches ${matchingFeatures.length} of your accessibility needs`);
      }
    }

    if (user.disabilityType && user.disabilityType !== 'None') {
      const hasRelevantFeature = job.accessibilityFeatures.some(feature => 
        this.isDisabilityTypeMatch(feature, user.disabilityType)
      );
      if (hasRelevantFeature) {
        reasons.push(`Suitable for ${user.disabilityType}`);
      }
    }

    const userPrefersRemote = user.accessibilityNeeds?.includes('Remote work');
    if (userPrefersRemote && job.jobType === 'Remote') {
      reasons.push('Remote work available');
    }

    return reasons;
  }
}

module.exports = JobRecommendationEngine;