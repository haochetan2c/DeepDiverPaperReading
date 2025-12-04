import type {
  PaperMetadata,
  PerformanceData,
  SearchIntensityData,
  DatasetStats,
  InformationSeekingBehavior,
  KeyInsight,
  NavSection
} from '../types';

export const paperMetadata: PaperMetadata = {
  title: 'DeepDiver: Adaptive Search Intensity Scaling via Open-Web Reinforcement Learning',
  authors: [
    'Wenxuan Shi',
    'Haochen Tan',
    'Chuqiao Kuang',
    'Xiaoguang Li',
    'Hanting Chen',
    'Xiaozhe Ren',
    'Yasheng Wang',
    'Lu Hou',
    'Lifeng Shang'
  ],
  affiliation: 'Huawei Language Model Lab',
  arxivId: '2505.24332',
  conference: 'NeurIPS 2025',
  abstract: `Information seeking demands iterative evidence gathering and reflective reasoning, yet large language models (LLMs) still struggle with it in open-web question answering. Existing prompting and supervised fine-tuning (SFT) methods remain fixed by prompt rules or training corpora, and are usually benchmarked only on well-structured wiki sources, limiting real-world adaptability. We introduce WebPuzzle, a 24k-sample training and 275-sample test benchmark that evaluates information seeking on the live internet, across both wiki and open-domain queries. Leveraging 7k WebPuzzle instances, we develop DeepDiver, a reinforcement-learning (RL) framework that cultivates Search Intensity Scaling (SIS)—an emergent ability to escalate search frequency and depth instead of settling on overconfident, under-evidenced answers. With SIS, Qwen2.5-7B-Instruct and Pangu-7B-Reasoner attain performance on real-web tasks comparable to the 671B-parameter DeepSeek-R1. We detail DeepDiver's curriculum from cold-start SFT to a well designed RL procedure, and show that its seeking policy generalized from closed-ended queries to open-ended generation such as long-form writing. Our results advance adaptive information seeking in LLMs and provide a rigorous benchmark for future work.`
};

export const performanceData: PerformanceData[] = [
  // Training-free without search
  { model: 'Qwen2.5-7B-Instruct', webPuzzle: 7.4, cSimpleQA: 28.4, frames: 14.1, bamBoogle: 19.7, searchRounds: 0, category: 'training-free' },
  { model: 'Pangu-7B-Reasoner', webPuzzle: 15.0, cSimpleQA: 36.3, frames: 20.4, bamBoogle: 27.2, searchRounds: 0, category: 'training-free' },
  { model: 'GPT-4o', webPuzzle: 14.2, cSimpleQA: 61.8, frames: 51.7, bamBoogle: 52.6, searchRounds: 0, category: 'training-free' },
  { model: 'QwQ-32B', webPuzzle: 21.9, cSimpleQA: 51.3, frames: 36.5, bamBoogle: 54.5, searchRounds: 0, category: 'training-free' },
  { model: 'DeepSeek-R1', webPuzzle: 32.7, cSimpleQA: 74.6, frames: 63.8, bamBoogle: 73.2, searchRounds: 0, category: 'training-free' },
  
  // With Iterative RAG
  { model: 'Qwen2.5-7B-Instruct + RAG', webPuzzle: 17.0, cSimpleQA: 65.3, frames: 30.9, bamBoogle: 40.8, searchRounds: 2.24, category: 'with-rag' },
  { model: 'Pangu-7B-Reasoner + RAG', webPuzzle: 20.4, cSimpleQA: 61.7, frames: 30.9, bamBoogle: 45.5, searchRounds: 3.80, category: 'with-rag' },
  { model: 'GPT-4o + RAG', webPuzzle: 27.1, cSimpleQA: 81.0, frames: 58.6, bamBoogle: 71.4, searchRounds: 1.39, category: 'with-rag' },
  { model: 'QwQ-32B + RAG', webPuzzle: 31.4, cSimpleQA: 79.0, frames: 50.4, bamBoogle: 73.2, searchRounds: 0.95, category: 'with-rag' },
  { model: 'DeepSeek-R1 + RAG', webPuzzle: 37.1, cSimpleQA: 84.8, frames: 65.8, bamBoogle: 79.3, searchRounds: 1.48, category: 'with-rag' },
  
  // Trained models
  { model: 'Cold-Start-SFT (Qwen)', webPuzzle: 27.9, cSimpleQA: 75.5, frames: 35.1, bamBoogle: 48.4, searchRounds: 1.85, category: 'trained' },
  { model: 'R1-Distill (Qwen)', webPuzzle: 29.8, cSimpleQA: 78.7, frames: 40.1, bamBoogle: 52.6, searchRounds: 1.75, category: 'trained' },
  { model: 'DeepDiver-Qwen2.5-7B', webPuzzle: 37.6, cSimpleQA: 81.9, frames: 44.5, bamBoogle: 63.4, searchRounds: 2.51, category: 'trained' },
  { model: 'Cold-Start-SFT (Pangu)', webPuzzle: 30.3, cSimpleQA: 78.1, frames: 38.4, bamBoogle: 59.2, searchRounds: 1.84, category: 'trained' },
  { model: 'R1-Distill (Pangu)', webPuzzle: 30.7, cSimpleQA: 80.0, frames: 41.7, bamBoogle: 53.5, searchRounds: 1.77, category: 'trained' },
  { model: 'DeepDiver-Pangu-7B', webPuzzle: 38.1, cSimpleQA: 83.7, frames: 52.3, bamBoogle: 69.5, searchRounds: 2.89, category: 'trained' },
];

export const searchIntensityData: SearchIntensityData[] = [
  { step: 0, reward: 0.35, searchRounds: 1.5, phase: 'loose' },
  { step: 10, reward: 0.38, searchRounds: 1.6, phase: 'loose' },
  { step: 20, reward: 0.42, searchRounds: 1.7, phase: 'loose' },
  { step: 30, reward: 0.46, searchRounds: 1.8, phase: 'loose' },
  { step: 40, reward: 0.50, searchRounds: 1.9, phase: 'loose' },
  { step: 50, reward: 0.54, searchRounds: 2.0, phase: 'loose' },
  { step: 60, reward: 0.58, searchRounds: 2.1, phase: 'loose' },
  { step: 70, reward: 0.62, searchRounds: 2.2, phase: 'strict' },
  { step: 80, reward: 0.64, searchRounds: 2.3, phase: 'strict' },
  { step: 90, reward: 0.66, searchRounds: 2.35, phase: 'strict' },
  { step: 100, reward: 0.68, searchRounds: 2.4, phase: 'strict' },
  { step: 110, reward: 0.69, searchRounds: 2.42, phase: 'strict' },
  { step: 120, reward: 0.70, searchRounds: 2.45, phase: 'strict' },
];

export const datasetStats: DatasetStats[] = [
  {
    name: 'Cross-Page QA',
    samples: 10000,
    category: 'open',
    difficulty: { easy: 3200, medium: 4200, hard: 2600 }
  },
  {
    name: 'Open Riddle',
    samples: 7500,
    category: 'open',
    difficulty: { easy: 2500, medium: 3000, hard: 2000 }
  },
  {
    name: 'Wiki Riddle',
    samples: 6000,
    category: 'wiki',
    difficulty: { easy: 2300, medium: 2300, hard: 1400 }
  },
  {
    name: 'WebPuzzle Full',
    samples: 24000,
    category: 'total',
    difficulty: { easy: 8000, medium: 5500, hard: 3000 }
  },
  {
    name: 'DeepDiver Training Set',
    samples: 7000,
    category: 'total',
    difficulty: { easy: 2333, medium: 2333, hard: 2334 }
  },
  {
    name: 'WebPuzzle Test Set',
    samples: 275,
    category: 'total',
    difficulty: { easy: 50, medium: 125, hard: 100 }
  }
];

export const informationSeekingBehaviors: InformationSeekingBehavior[] = [
  {
    id: 'evidence-gathering',
    name: 'Evidence Gathering & Supplements',
    description: 'The model actively seeks to fill identified knowledge gaps by formulating targeted queries and retrieving supporting documents.',
    example: 'When asked about a complex topic, the model identifies what information is missing and searches for specific facts to complete the answer.',
    icon: 'Search'
  },
  {
    id: 'conflict-resolution',
    name: 'Conflict Resolution',
    description: 'The model reasons about inconsistencies and evaluates competing claims when retrieved information contains contradictions.',
    example: 'When sources disagree on a date or fact, the model cross-references multiple sources and determines which is most reliable.',
    icon: 'GitCompare'
  },
  {
    id: 'verification-denoising',
    name: 'Verification & Denoising',
    description: 'The model cross-checks facts and isolates trustworthy information from noisy or irrelevant retrieved content.',
    example: 'Filtering out irrelevant search results and focusing on authoritative sources that directly answer the question.',
    icon: 'ShieldCheck'
  },
  {
    id: 'reflection-correction',
    name: 'Reflection & Correction',
    description: 'The model periodically re-assesses its reasoning trajectory, revisits earlier assumptions, and explicitly corrects previous reasoning steps.',
    example: 'Realizing an initial answer was incomplete, the model searches again with refined queries and updates its conclusion.',
    icon: 'RefreshCw'
  }
];

export const keyInsights: KeyInsight[] = [
  {
    title: 'Search Intensity Scaling (SIS)',
    description: 'DeepDiver exhibits adaptive search behavior where depth and frequency of searching is proportional to problem difficulty and model performance.',
    impact: 'This emergent capability allows 7B models to match 671B models on complex tasks through strategic information gathering.'
  },
  {
    title: 'Real-World Training Environment',
    description: 'Training on WebPuzzle (real web data) vs. clean Wiki-based datasets leads to more robust information-seeking behaviors.',
    impact: 'Models learn to handle noise, conflicts, and unreliable sources—critical for real-world deployment.'
  },
  {
    title: 'RL Enhances Generalization',
    description: 'Reinforcement learning training enables models to generalize from closed-ended QA to open-ended generation tasks.',
    impact: 'The learned search policy transfers to diverse tasks like long-form writing, not just answering questions.'
  },
  {
    title: 'Loose-to-Strict Reward Scheduling',
    description: 'Starting with lenient grading and transitioning to strict evaluation prevents training collapse while maintaining quality.',
    impact: 'Stable RL training on complex tasks with consistent reward signals throughout the learning process.'
  },
  {
    title: 'Extra Search Call Rewards',
    description: 'Rewarding successful search-enabled solutions (when search-free fails) teaches models when external tools are necessary.',
    impact: 'Models learn to recognize their knowledge limits and proactively seek information rather than hallucinating.'
  }
];

export const navSections: NavSection[] = [
  { id: 'hero', title: 'Overview' },
  { id: 'introduction', title: 'Introduction' },
  { id: 'problem', title: 'The Problem' },
  { id: 'webpuzzle', title: 'WebPuzzle Dataset' },
  { id: 'deepdiver', title: 'DeepDiver Method' },
  { id: 'behaviors', title: 'Information Seeking' },
  { id: 'results', title: 'Results' },
  { id: 'demo', title: 'Interactive Demo' },
  { id: 'insights', title: 'Key Insights' }
];
