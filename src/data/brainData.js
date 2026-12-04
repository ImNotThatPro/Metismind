export const BRAIN_REGIONS = {
  prefrontal: {
    id: 'prefrontal',
    name: 'Prefrontal Cortex',
    subtitle: 'Executive Function & Reasoning',
    view: 'surface',
    biologicalRole:
      'Orchestrates working memory, abstract planning, impulse control, and multi-step decision-making. It integrates sensory and emotional signals to align behavior with long-term goals.',
    athenas: [
      {
        name: 'Reasoning & Chain-of-Thought (o1 / R1)',
        url: 'https://openai.com/index/learning-to-reason-with-llms/',
        description: 'Test-time compute scaling that decomposes complex problems into sequential verification steps.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
      {
        name: 'Autonomous Tool-Using Agents',
        url: 'https://www.anthropic.com/research/building-effective-agents',
        description: 'Goal-directed loops that plan, invoke external APIs, observe outcomes, and self-correct.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
      {
        name: 'Global Workspace Architectures',
        url: 'https://arxiv.org/abs/2103.01197',
        description: 'Bottlenecked attention routers inspired by cognitive executive control and conscious broadcast.',
        lineage: 'Biological Lineage (Bio-Inspired)',
      },
    ],
  },
  occipital: {
    id: 'occipital',
    name: 'Occipital Lobe',
    subtitle: 'Visual Processing & Spatial Hierarchy',
    view: 'surface',
    biologicalRole:
      'Transforms raw retinal signals through hierarchical V1–V4 pathways to extract edges, motion, depth, and object identity. It enables rapid scene understanding even under occlusion and shifting light.',
    athenas: [
      {
        name: 'Convolutional Neural Networks (CNNs)',
        url: 'https://yann.lecun.com/exdb/lenet/',
        description: 'Hierarchical receptive fields and translation-equivariant filters modeled directly on Hubel & Wiesel V1/V2 cells.',
        lineage: 'Biological Lineage (Bio-Inspired)',
      },
      {
        name: 'Vision Transformers (ViTs)',
        url: 'https://research.google/blog/transformers-for-image-recognition-at-scale/',
        description: 'Patch-based self-attention models that capture global spatial relationships across entire images.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
      {
        name: 'Latent Diffusion Models',
        url: 'https://stability.ai/news/stable-diffusion-public-release',
        description: 'Iterative denoising generators that synthesize photorealistic visual scenes from learned priors.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
    ],
  },
  auditory: {
    id: 'auditory',
    name: 'Auditory Cortex',
    subtitle: 'Temporal Acoustics & Pitch',
    view: 'surface',
    biologicalRole:
      'Decodes frequency, timbre, rhythm, and spatial sound cues along tonotopic maps in the superior temporal gyrus. It isolates meaningful speech or music from noisy acoustic environments.',
    athenas: [
      {
        name: 'Whisper (Sequence-to-Sequence ASR)',
        url: 'https://openai.com/index/whisper/',
        description: 'Log-Mel spectrogram encoder-decoder trained on massive multilingual audio for robust transcription.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
      {
        name: 'WaveNet & Neural Audio Codecs',
        url: 'https://deepmind.google/discover/blog/wavenet-a-generative-model-for-raw-audio/',
        description: 'Dilated causal convolutions and residual vector quantizers modeling raw acoustic waveforms.',
        lineage: 'Biological Lineage (Bio-Inspired)',
      },
    ],
  },
  language: {
    id: 'language',
    name: "Wernicke's & Broca's Areas",
    subtitle: 'Semantic Comprehension & Speech Synthesis',
    view: 'surface',
    biologicalRole:
      "Wernicke's area maps auditory and textual symbols to rich semantic meaning, while Broca's area structures grammatical syntax and motor speech plans. Together they form the core human language loop.",
    athenas: [
      {
        name: 'Large Language Models (Transformers)',
        url: 'https://research.google/pubs/attention-is-all-you-need/',
        description: 'Autoregressive attention networks that model syntax, semantics, and world knowledge at scale.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
      {
        name: 'BPE Tokenizers & Embedding Spaces',
        url: 'https://github.com/openai/tiktoken',
        description: 'Subword vector geometries encoding compositional meaning and cross-lingual analogies.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
    ],
  },
  cerebellum: {
    id: 'cerebellum',
    name: 'Cerebellum & Motor Cortex',
    subtitle: 'Sensorimotor Control & Balance',
    view: 'surface',
    biologicalRole:
      'Coordinates fine motor execution, posture, and predictive forward models that smooth movement in real time. It continuously calibrates physical actions against proprioceptive feedback.',
    athenas: [
      {
        name: 'Vision-Language-Action (VLA) Models',
        url: 'https://deepmind.google/discover/blog/rt-2-new-model-translates-vision-and-language-into-action/',
        description: 'End-to-end policies translating visual observations and language commands into robotic joint trajectories.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
      {
        name: 'Model Predictive Control & Sim2Real',
        url: 'https://developer.nvidia.com/isaac-sim',
        description: 'Physics-grounded control loops bridging simulated kinematics with real-world actuators.',
        lineage: 'Biological Lineage (Bio-Inspired)',
      },
    ],
  },
  hippocampus: {
    id: 'hippocampus',
    name: 'Hippocampus',
    subtitle: 'Episodic Memory & Spatial Indexing',
    view: 'cross-section',
    biologicalRole:
      'Rapidly encodes new episodic experiences and spatial maps, then replays them during sleep to consolidate long-term neocortical memory. It acts as the brain’s fast-write index.',
    athenas: [
      {
        name: 'Retrieval-Augmented Generation (RAG)',
        url: 'https://ai.meta.com/blog/retrieval-augmented-generation-streamlining-the-creation-of-intelligent-natural-language-processing-models/',
        description: 'Non-parametric external memory lookup that grounds frozen model weights in fresh, verifiable facts.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
      {
        name: 'Vector Databases (HNSW / FAISS)',
        url: 'https://ai.meta.com/tools/faiss/',
        description: 'Approximate nearest-neighbor indices enabling millisecond semantic recall across billions of embeddings.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
      {
        name: 'Complementary Learning Systems',
        url: 'https://deepmind.google/discover/blog/a-new-method-to-overcome-catastrophic-forgetting-in-neural-networks/',
        description: 'Dual fast-hippocampal / slow-neocortical replay buffers designed to prevent catastrophic forgetting.',
        lineage: 'Biological Lineage (Bio-Inspired)',
      },
    ],
  },
  basalGanglia: {
    id: 'basalGanglia',
    name: 'Basal Ganglia',
    subtitle: 'Reward Prediction & Habit Selection',
    view: 'cross-section',
    biologicalRole:
      'Gates action selection through dopaminergic reward-prediction errors, reinforcing behaviors that yield positive outcomes. It balances exploratory trial-and-error with automated habits.',
    athenas: [
      {
        name: 'RLHF & PPO (Policy Optimization)',
        url: 'https://openai.com/index/instruction-following/',
        description: 'Reinforcement learning from human feedback using reward models and temporal-difference updates.',
        lineage: 'Biological Lineage (Bio-Inspired)',
      },
      {
        name: 'Direct Preference Optimization (DPO)',
        url: 'https://arxiv.org/abs/2305.18290',
        description: 'Contrastive alignment objective that steers model probabilities toward preferred responses without a separate reward loop.',
        lineage: 'Convergent Intelligence (Functional Analog)',
      },
    ],
  },
};

export const NEUROAI_GAPS = [
  {
    title: 'Embodied Interaction',
    detail: 'Biological brains learn grounded physics through continuous sensorimotor loops, not static text corpora.',
  },
  {
    title: 'Continual Learning Without Forgetting',
    detail: 'Humans acquire new skills over a lifetime without overwriting prior knowledge or needing full retraining.',
  },
  {
    title: '~20W Energy Efficiency',
    detail: 'The human cortex runs general intelligence on the power of a dim lightbulb, orders of magnitude below GPU clusters.',
  },
];

export const AWAKEN_SEQUENCE = [
  {
    regionId: 'occipital',
    step: 1,
    label: 'Visual Cortex',
    caption: 'Ingesting multimodal image & scene tokens',
  },
  {
    regionId: 'hippocampus',
    step: 2,
    label: 'Hippocampus',
    caption: 'Retrieving episodic & vector context',
  },
  {
    regionId: 'prefrontal',
    step: 3,
    label: 'Prefrontal Cortex',
    caption: 'Synthesizing reasoning plan',
  },
  {
    regionId: 'language',
    step: 4,
    label: "Broca's Area",
    caption: 'Generating structured response',
  },
];
