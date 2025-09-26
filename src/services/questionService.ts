import { Question, RawQuestion, QuestionServiceCache } from '../types';
import {
  ErrorType,
  createError,
  logError,
  safeStorage
} from '../utils/errorHandler';

class QuestionServiceImpl {
  private cache = new Map<string, Question[]>();
  private readonly CACHE_DURATION = 3600000; // 1 hour

  async fetchAllQuestions(): Promise<RawQuestion[]> {
    try {
      // Load all three sources
      const responses = await Promise.allSettled([
        fetch('/databricks_questions_with_distractors.json'),
        fetch('/scenario_databricks_questions.json'),
        fetch('/scenario_based_rewrite_questions.json')
      ]);

      // Check if all succeeded
      const [defResp, sc1Resp, sc2Resp] = responses;

      if (defResp.status !== 'fulfilled' || !defResp.value.ok) {
        throw new Error('Failed to load definitions file');
      }

      const definitionsData = await defResp.value.json();
      const filteredDefinitions = definitionsData.questions.filter((q: RawQuestion) => Number(q.id) >= 151);

      let allQuestions = [...filteredDefinitions];

      // Try to add scenario questions if available
      if (sc1Resp.status === 'fulfilled' && sc1Resp.value.ok) {
        try {
          const scenario1Data = await sc1Resp.value.json();
          const scenario1Questions = scenario1Data.scenario_questions_updated_july_2025 || [];
          allQuestions = [...allQuestions, ...scenario1Questions];
        } catch (e) {
          console.warn('Failed to parse scenario1 data:', e);
        }
      }

      if (sc2Resp.status === 'fulfilled' && sc2Resp.value.ok) {
        try {
          const scenario2Data = await sc2Resp.value.json();
          const scenario2Questions = scenario2Data.scenario_questions_rewritten || [];
          allQuestions = [...allQuestions, ...scenario2Questions];
        } catch (e) {
          console.warn('Failed to parse scenario2 data:', e);
        }
      }

      console.log(`✅ Loaded ${allQuestions.length} total questions: ${filteredDefinitions.length} definitions + ${allQuestions.length - filteredDefinitions.length} scenarios`);

      const finalData = { questions: allQuestions };

      // API fallback commented out - using only local file
      /*
      data = await safeNetworkRequest<any>(
        this.API_URL,
        {
          method: 'GET',
          headers: { 'Accept': 'application/json' },
          mode: 'cors'
        },
        'fetchAllQuestions'
      );
      */

      const questions = finalData?.questions || [];

      if (!Array.isArray(questions)) {
        const validationError = createError(
          ErrorType.VALIDATION,
          'Invalid question data structure received from API',
          undefined,
          'fetchAllQuestions'
        );
        logError(validationError);
        throw validationError;
      }

      console.log(`✅ Fetched ${questions.length} questions from local JSON file`);
      return questions;
    } catch (error) {
      if (error instanceof Error && error.message.includes('AppError')) {
        throw error; // Re-throw our custom errors
      }

      const networkError = createError(
        ErrorType.NETWORK,
        'Failed to fetch questions from API',
        error as Error,
        'fetchAllQuestions'
      );
      logError(networkError);
      throw networkError;
    }
  }

  async getTestQuestions(testId: string): Promise<Question[]> {
    // Handle Quick Test specially - always generate fresh 12 random questions
    if (testId === 'practice-test-1') {
      return this.getQuickTestQuestions();
    }

    const cacheKey = `test_${testId}`;

    try {
      // Check memory cache
      if (this.cache.has(cacheKey)) {
        console.log(`📚 Using cached questions for ${testId}`);
        return this.cache.get(cacheKey)!;
      }

      // Check sessionStorage
      const stored = safeStorage.getItem(cacheKey);
      if (stored) {
        try {
          const data: QuestionServiceCache = JSON.parse(stored);
          if (data && typeof data === 'object' && data.questions && Array.isArray(data.questions) && typeof data.timestamp === 'number') {
            if (Date.now() - data.timestamp < this.CACHE_DURATION) {
              console.log(`💾 Using sessionStorage questions for ${testId}`);
              this.cache.set(cacheKey, data.questions);
              return data.questions;
            }
          }
        } catch (parseError) {
          const cacheError = createError(
            ErrorType.CACHE,
            'Invalid cache data found, removing corrupted entry',
            parseError as Error,
            `getTestQuestions: ${cacheKey}`
          );
          logError(cacheError);
          safeStorage.removeItem(cacheKey);
        }
      }
    } catch (e) {
      const cacheError = createError(
        ErrorType.CACHE,
        'Cache read operation failed',
        e as Error,
        `getTestQuestions: ${cacheKey}`
      );
      logError(cacheError);
    }

    // Fetch fresh questions
    try {
      console.log(`📂 Loading fresh questions for ${testId}`);
      const allQuestions = await this.fetchAllQuestions();
      const transformedQuestions = this.transformToMultipleChoice(allQuestions);
      const practiceTests = this.createPracticeTests(transformedQuestions);
      const testQuestions = practiceTests[testId] || [];

      this.cache.set(cacheKey, testQuestions);

      const cacheSuccess = safeStorage.setItem(cacheKey, JSON.stringify({
        questions: testQuestions,
        timestamp: Date.now()
      }));

      if (!cacheSuccess) {
        const storageError = createError(
          ErrorType.STORAGE,
          'Failed to cache questions in session storage',
          undefined,
          `getTestQuestions: ${cacheKey}`
        );
        logError(storageError);
      }

      return testQuestions;
    } catch (error) {
      console.error('Failed to fetch questions from local JSON file');
      throw error;
    }
  }

  /**
   * Generates 12 random questions for Quick Test
   * Always returns different questions - no caching
   */
  private async getQuickTestQuestions(): Promise<Question[]> {
    try {
      console.log('🎲 Generating fresh random questions for Quick Test');

      const allQuestions = await this.fetchAllQuestions();
      const transformedQuestions = this.transformToMultipleChoice(allQuestions);

      if (transformedQuestions.length === 0) {
        throw new Error('No questions available for Quick Test');
      }

      // Create a copy and shuffle using Fisher-Yates algorithm for true randomization
      const shuffledQuestions = [...transformedQuestions];
      for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        // Use crypto.getRandomValues for better randomization if available
        const randomBytes = new Uint32Array(1);
        if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
          crypto.getRandomValues(randomBytes);
          const j = Math.floor((randomBytes[0] / 0xFFFFFFFF) * (i + 1));
          [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
        } else {
          // Fallback to Math.random with additional entropy
          const j = Math.floor((Math.random() + Date.now() % 1000 / 1000) / 2 * (i + 1));
          [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
        }
      }

      // Take exactly 12 questions
      const quickTestQuestions = shuffledQuestions.slice(0, 12).map((question, index) => ({
        ...question,
        testId: `quick-test-q${index + 1}`,
        id: `quick-${Date.now()}-${index + 1}` // Ensure unique IDs each time
      }));

      console.log(`✅ Generated ${quickTestQuestions.length} unique questions for Quick Test`);
      return quickTestQuestions;

    } catch (error) {
      const quickTestError = createError(
        ErrorType.NETWORK,
        'Failed to generate Quick Test questions',
        error as Error,
        'getQuickTestQuestions'
      );
      logError(quickTestError);
      throw quickTestError;
    }
  }

  async getDomainQuestions(domain: string): Promise<Question[]> {
    const cacheKey = `domain_${domain}`;

    try {
      // Check memory cache
      if (this.cache.has(cacheKey)) {
        console.log(`📚 Using cached questions for domain ${domain}`);
        return this.cache.get(cacheKey)!;
      }

      // Check sessionStorage
      const stored = sessionStorage.getItem(cacheKey);
      if (stored) {
        const data: QuestionServiceCache = JSON.parse(stored);
        if (Date.now() - data.timestamp < this.CACHE_DURATION) {
          console.log(`💾 Using sessionStorage questions for domain ${domain}`);
          this.cache.set(cacheKey, data.questions);
          return data.questions;
        }
      }
    } catch (e) {
      console.warn('Cache read error:', e);
    }

    // Fetch fresh questions
    try {
      console.log(`📂 Loading fresh questions for domain ${domain}`);
      const allQuestions = await this.fetchAllQuestions();

      const domainMappings: Record<string, string[]> = {
        'platform': ['Databricks Data Intelligence Platform'],
        'ingestion': ['Development & Ingestion', 'Incremental Data Processing'],
        'delta-live': ['Delta Live Tables (DLT)', 'Productionizing Data Pipelines', 'Production Pipelines'],
        'unity-catalog': ['Unity Catalog & Governance', 'Data Governance', 'Security & Compliance'],
        'processing': ['Data Processing & Transformations', 'Advanced Data Engineering', 'Performance Optimization', 'Modern Data Stack Integration'],
        'scenarios': ['Scenario-based']
      };

      const domainKeywords = domainMappings[domain] || [domain];

      const domainQuestions = allQuestions.filter(q => {
        // Handle both domain and scenario fields
        const questionDomain = (q.domain || (q.scenario ? 'Scenario-based' : '')).toLowerCase();

        if (!questionDomain) return false;

        // Use exact domain matching only
        return domainKeywords.some(keyword =>
          questionDomain === keyword.toLowerCase()
        );
      });

      console.log(`🔍 Found ${domainQuestions.length} questions for domain ${domain}`);

      if (domainQuestions.length === 0) {
        console.warn(`⚠️ No questions found for domain ${domain}`);
        throw new Error(`No questions available for domain: ${domain}`);
      }

      const transformedQuestions = this.transformToMultipleChoice(domainQuestions);

      this.cache.set(cacheKey, transformedQuestions);

      try {
        sessionStorage.setItem(cacheKey, JSON.stringify({
          questions: transformedQuestions,
          timestamp: Date.now()
        }));
      } catch (e) {
        console.warn('SessionStorage write error:', e);
      }

      return transformedQuestions;
    } catch (error) {
      console.error('Failed to fetch domain questions from local JSON file');
      throw error;
    }
  }

  private transformToMultipleChoice(rawQuestions: RawQuestion[]): Question[] {
    if (!Array.isArray(rawQuestions)) return [];

    const distractorPool = [
      "Only for data warehousing workloads",
      "Exclusively for machine learning models",
      "Traditional database management system",
      "Simple file storage service",
      "Only for real-time streaming",
      "Workspace-specific governance only",
      "Basic file browser interface",
      "External database connector",
      "Query optimization engine",
      "Data visualization tool",
      "Standard Parquet format",
      "In-memory caching only",
      "NoSQL database engine",
      "ETL scheduling tool",
      "Basic CSV storage",
      "Always requires manual optimization",
      "Limited to small datasets",
      "Single-node processing only",
      "Batch processing exclusive",
      "No support for SQL queries"
    ];

    const transformedQuestions = rawQuestions.map((q, index): Question | null => {
      try {
        // Handle both 'answer' and 'correct_answer' field names
        const correctAnswer = q.correct_answer || q.answer || "Correct answer not available";

        // Use real distractors if available, otherwise fallback to domain distractors
        let actualDistractors: string[] = [];
        if (q.distractors && Array.isArray(q.distractors) && q.distractors.length > 0) {
          actualDistractors = q.distractors.slice(0, 3); // Use up to 3 distractors
        }

        // Fill remaining slots with domain distractors if needed
        let domainDistractors = [...distractorPool];
        domainDistractors = domainDistractors
          .sort(() => Math.random() - 0.5)
          .slice(0, 3 - actualDistractors.length);

        const allDistractors = [...actualDistractors, ...domainDistractors].slice(0, 3);

        const correctPosition = Math.floor(Math.random() * 4);
        const options: string[] = [];
        let distractorIndex = 0;

        for (let i = 0; i < 4; i++) {
          if (i === correctPosition) {
            options[i] = correctAnswer.length > 200
              ? correctAnswer.substring(0, 197) + "..."
              : correctAnswer;
          } else {
            options[i] = allDistractors[distractorIndex] || `Option ${String.fromCharCode(65 + i)}`;
            distractorIndex++;
          }
        }

        // Handle both domain and scenario fields
        const domain = q.domain || (q.scenario ? 'Scenario-based' : 'General');

        // Determine difficulty based on question complexity
        const questionText = q.question || '';
        const answerText = correctAnswer || '';
        const difficulty = this.determineDifficulty(questionText, answerText, domain);

        return {
          id: q.id?.toString() || (index + 1).toString(),
          difficulty: difficulty,
          question: q.question || `Question ${index + 1}`,
          options: options,
          correct: correctPosition,
          explanation: correctAnswer,
          domain: domain,
          reference: q.reference
        };
      } catch (err) {
        console.warn('Error transforming question:', err);
        return null;
      }
    });

    return transformedQuestions.filter((q): q is Question => q !== null);
  }

  /**
   * Determines question difficulty based on content analysis
   * @param questionText - The question text
   * @param answerText - The answer text
   * @param domain - The domain/topic
   * @returns difficulty level
   */
  private determineDifficulty(questionText: string, answerText: string, domain: string): 'beginner' | 'intermediate' | 'advanced' {
    const question = questionText.toLowerCase();
    const answer = answerText.toLowerCase();
    const domainLower = domain.toLowerCase();

    // Advanced indicators
    const advancedKeywords = [
      'optimize', 'performance', 'security', 'compliance', 'governance', 'architecture',
      'production', 'cluster', 'networking', 'vpc', 'encryption', 'authentication',
      'authorization', 'policy', 'rbac', 'troubleshoot', 'debug', 'scale', 'partition'
    ];

    // Beginner indicators
    const beginnerKeywords = [
      'what is', 'define', 'basic', 'simple', 'introduction', 'overview',
      'difference between', 'main purpose', 'primary benefit'
    ];

    // Complex domain indicators
    const advancedDomains = [
      'security', 'performance optimization', 'advanced data engineering',
      'troubleshooting', 'unity catalog advanced', 'production pipelines'
    ];

    const beginnerDomains = [
      'databricks data intelligence platform', 'apache spark fundamentals',
      'data formats', 'development & ingestion'
    ];

    // Scoring system
    let score = 0;

    // Question complexity
    if (question.length > 100) score += 1;
    if (answer.length > 200) score += 1;

    // Keyword analysis
    const advancedMatches = advancedKeywords.filter(keyword =>
      question.includes(keyword) || answer.includes(keyword)
    ).length;
    const beginnerMatches = beginnerKeywords.filter(keyword =>
      question.includes(keyword)
    ).length;

    score += advancedMatches * 2;
    score -= beginnerMatches * 2;

    // Domain analysis
    if (advancedDomains.some(domain => domainLower.includes(domain))) {
      score += 2;
    }
    if (beginnerDomains.some(domain => domainLower.includes(domain))) {
      score -= 1;
    }

    // Technical complexity indicators
    if (question.includes('how') && (question.includes('implement') || question.includes('configure'))) {
      score += 1;
    }
    if (question.includes('when should') || question.includes('best practice')) {
      score += 1;
    }

    // Return difficulty based on score
    if (score >= 3) return 'advanced';
    if (score <= -2) return 'beginner';
    return 'intermediate';
  }

  private createPracticeTests(allQuestions: Question[]): Record<string, Question[]> {
    // Only create practice tests 2, 3, and 4 (practice-test-1 is handled separately as Quick Test)
    const practiceTests: Record<string, Question[]> = {
      'practice-test-2': [],
      'practice-test-3': [],
      'practice-test-4': []
    };

    if (!Array.isArray(allQuestions) || allQuestions.length === 0) {
      return practiceTests;
    }

    try {
      // Use Fisher-Yates shuffle for better randomization
      const shuffledQuestions = [...allQuestions];
      for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
      }

      // Distribute questions across the 3 practice tests
      shuffledQuestions.forEach((question, index) => {
        const testNumber = (index % 3) + 2; // 2, 3, 4
        const testKey = `practice-test-${testNumber}`;

        if (practiceTests[testKey].length < 50) {
          practiceTests[testKey].push({
            ...question,
            testId: `${testKey}-q${practiceTests[testKey].length + 1}`
          });
        }
      });

      // Ensure each test has exactly 50 questions
      Object.keys(practiceTests).forEach(testKey => {
        const test = practiceTests[testKey];
        while (test.length < 50 && allQuestions.length > 0) {
          const randomIndex = Math.floor(Math.random() * allQuestions.length);
          const randomQuestion = allQuestions[randomIndex];
          test.push({
            ...randomQuestion,
            id: `${randomQuestion.id}-dup-${test.length}`,
            testId: `${testKey}-q${test.length + 1}`
          });
        }
      });

      console.log(`✅ Created practice tests with ${Object.values(practiceTests).map(t => t.length)} questions each`);
    } catch (err) {
      const testCreationError = createError(
        ErrorType.UNKNOWN,
        'Error creating practice tests',
        err as Error,
        'createPracticeTests'
      );
      logError(testCreationError);
    }

    return practiceTests;
  }


  clearCache(key: string): void {
    this.cache.delete(key);
    console.log(`🧹 Cleared ${key} from memory cache`);
  }

  clearAll(): void {
    this.cache.clear();
    try {
      Object.keys(sessionStorage).forEach(key => {
        if (key.startsWith('test_') || key.startsWith('domain_')) {
          sessionStorage.removeItem(key);
        }
      });
    } catch (e) {
      console.warn('SessionStorage clear error:', e);
    }
    console.log('🧹 Cleared all caches');
  }
}

export const QuestionService = new QuestionServiceImpl();