export const AWAKEN_SCENARIOS = [
  {
    id: 'toxic-plant',
    prompt: 'Identify this plant — is it toxic to cats?',
    steps: [
      {
        regionId: 'occipital',
        label: 'Occipital Lobe',
        athenaName: 'Vision Transformer (ViT)',
        caption: 'Metis extracts leaf venation & petal edges while ViTs tokenize visual patches.',
        metisDetail:
          'V1 simple and complex cells detect oriented edges, leaf serrations, and color contrast across the visual field. Ventral stream neurons in V4 then bind these contours into a unified botanical shape invariant to lighting.',
        athenaDetail:
          'The image is split into 16×16 pixel patches and linearly projected into token embeddings with positional encodings. Multi-head self-attention layers relate distant petal and stem features across the entire frame simultaneously.',
        handoff: 'Patch Embeddings [768-dim] → Hippocampus',
      },
      {
        regionId: 'hippocampus',
        label: 'Hippocampus',
        athenaName: 'RAG + Vector Database',
        caption: 'Metis recalls botanical toxicity memories while RAG queries a veterinary vector index.',
        metisDetail:
          'CA3 auto-associative networks perform pattern completion to match the visual percept against stored episodic memories of houseplants. Dentate gyrus sparse coding separates look-alike species such as true lilies from harmless daylilies.',
        athenaDetail:
          'An approximate nearest-neighbor search (HNSW) compares the visual query vector against millions of indexed veterinary toxicology embeddings. Top-k retrieved clinical monographs are injected into the context window as grounded evidence.',
        handoff: 'Retrieved Toxicity Context [Top-5 Docs] → Prefrontal Cortex',
      },
      {
        regionId: 'prefrontal',
        label: 'Prefrontal Cortex',
        athenaName: 'Chain-of-Thought Reasoning',
        caption: 'Metis weighs risk urgency while Reasoning models verify species-specific safety.',
        metisDetail:
          'Dorsolateral prefrontal circuits hold the pet-safety goal in working memory while inhibiting premature guesses. Orbitofrontal connections weigh the high cost of a false negative against veterinary urgency.',
        athenaDetail:
          'Test-time compute allocates sequential reasoning tokens to cross-check botanical traits against feline renal-toxicity rules. Self-verification steps confirm whether "Lilium" genus markers are present before concluding.',
        handoff: 'Verified Risk Assessment [High-Alert] → Broca’s Area',
      },
      {
        regionId: 'language',
        label: "Wernicke's & Broca's",
        athenaName: 'Large Language Model',
        caption: 'Metis structures a clear warning while an LLM synthesizes the final guidance.',
        metisDetail:
          'Wernicke’s area binds semantic concepts of toxicity and urgency to lexical items, while Broca’s area sequences clear, grammatical clauses. The arcuate fasciculus relays this plan for immediate vocal or written output.',
        athenaDetail:
          'Autoregressive transformer decoding samples next-token probabilities conditioned on the verified reasoning trace. Output logits are steered toward concise, actionable safety instructions.',
        handoff: 'Final Multimodal Response → User Output',
      },
    ],
  },
  {
    id: 'voice-translation',
    prompt: 'Translate this spoken Spanish voice note into Japanese.',
    steps: [
      {
        regionId: 'auditory',
        label: 'Auditory Cortex',
        athenaName: 'Whisper ASR',
        caption: 'Metis decodes pitch and phonemes while Whisper maps Mel-spectrograms to speech.',
        metisDetail:
          'Tonotopic maps in A1 decompose incoming acoustic pressure waves into frequency bands and rapid temporal transitions. Superior temporal gyrus neurons group these cues into Spanish phonemes despite background noise.',
        athenaDetail:
          'Raw audio is converted into an 80-channel log-Mel spectrogram and processed by a convolutional stem. Transformer encoder blocks extract time-aligned acoustic representations for multilingual transcription.',
        handoff: 'Acoustic Token Sequence [Spanish] → Wernicke’s & Broca’s',
      },
      {
        regionId: 'language',
        label: "Wernicke's & Broca's",
        athenaName: 'Cross-Lingual Transformer',
        caption: 'Metis grasps idioms and syntax while a Transformer aligns cross-lingual semantics.',
        metisDetail:
          'Wernicke’s area maps Spanish morphemes and idioms onto language-independent conceptual representations. Broca’s area then restructures the word order into Japanese SOV syntax and appropriate honorific particles.',
        athenaDetail:
          'Cross-attention layers align Spanish subword embeddings with Japanese target tokens in a shared semantic latent space. Beam search selects the most fluent, grammatically consistent translation.',
        handoff: 'Draft Japanese Utterance → Prefrontal Cortex',
      },
      {
        regionId: 'prefrontal',
        label: 'Prefrontal Cortex',
        athenaName: 'Pragmatic Register Filter',
        caption: 'Metis preserves polite register while executive attention checks cultural nuance.',
        metisDetail:
          'Medial prefrontal regions evaluate social context and speaker intent to ensure the tone matches the relationship. Executive control inhibits literal word-for-word phrasing that would sound abrupt in Japanese.',
        athenaDetail:
          'System-level instruction attention verifies keigo politeness markers and conversational coherence. The final token stream is approved for natural text or speech synthesis.',
        handoff: 'Polite Japanese Translation → User Output',
      },
    ],
  },
  {
    id: 'debug-python',
    prompt: 'Find the race condition in this async Python worker.',
    steps: [
      {
        regionId: 'occipital',
        label: 'Occipital Lobe',
        athenaName: 'Code Tokenizer & AST',
        caption: 'Metis scans indentation and symbols while tokenizers parse code structure.',
        metisDetail:
          'Visual word-form area neurons rapidly recognize Python keywords, indentation blocks, and bracket nesting as structured chunks. Saccadic eye movements jump between `async def` definitions and shared state variables.',
        athenaDetail:
          'Byte-Pair Encoding (BPE) splits source code into subword and indentation tokens while preserving syntactic boundaries. Positional embeddings encode line-by-line hierarchy for the attention layers.',
        handoff: 'Structured Code Tokens [AST] → Prefrontal Cortex',
      },
      {
        regionId: 'prefrontal',
        label: 'Prefrontal Cortex',
        athenaName: 'Chain-of-Thought Debugger',
        caption: 'Metis simulates concurrent execution paths while Chain-of-Thought traces state.',
        metisDetail:
          'Dorsolateral prefrontal working memory mentally steps through interleaved coroutine schedules across `await` boundaries. It flags unsynchronized read-modify-write access on the shared queue.',
        athenaDetail:
          'Reasoning tokens simulate multiple event-loop interleavings to pinpoint the exact non-atomic state mutation. Attention heads link the unguarded variable to its concurrent `asyncio.gather` callers.',
        handoff: 'Root-Cause Trace [asyncio.Lock] → Broca’s Area',
      },
      {
        regionId: 'language',
        label: "Wernicke's & Broca's",
        athenaName: 'Code-Gen LLM',
        caption: 'Metis formulates a concise explanation while an LLM writes the patched snippet.',
        metisDetail:
          'Broca’s area sequences a clear technical explanation alongside the minimal `asyncio.Lock()` fix. Semantic memory ensures variable names and idioms match the developer’s existing codebase.',
        athenaDetail:
          'Autoregressive decoding generates the diff and explanation conditioned on the verified bug trace. Syntax-constrained sampling guarantees valid, runnable Python.',
        handoff: 'Patched Async Worker → User Output',
      },
    ],
  },
  {
    id: 'robotic-grasp',
    prompt: 'Grasp this fragile glass cup without crushing it.',
    steps: [
      {
        regionId: 'occipital',
        label: 'Occipital Lobe',
        athenaName: '3D Vision Encoder',
        caption: 'Metis estimates transparency and rim depth while Vision encoders map 3D pose.',
        metisDetail:
          'Dorsal stream ("where/how") pathways in the parietal-occipital junction compute specular highlights, rim curvature, and 3D distance. These affordance cues guide hand pre-shaping before contact.',
        athenaDetail:
          'Stereo RGB-D frames pass through a vision encoder to estimate 6-DoF object pose and surface normals. Latent spatial tokens represent fragile graspable affordances.',
        handoff: '6-DoF Pose & Affordance Map → Cerebellum',
      },
      {
        regionId: 'cerebellum',
        label: 'Cerebellum & Motor',
        athenaName: 'VLA Control Policy',
        caption: 'Metis calibrates fingertip micro-force while a VLA policy outputs smooth joint torques.',
        metisDetail:
          'Purkinje cells in the cerebellum run a forward internal model predicting fingertip slip milliseconds before it occurs. Motor cortex neurons modulate grip aperture and wrist compliance smoothly.',
        athenaDetail:
          'A Vision-Language-Action (VLA) transformer maps visual tokens and the "fragile" constraint into continuous 7-DoF joint velocity commands at 50 Hz.',
        handoff: 'Joint Trajectory & Force Feedback → Basal Ganglia',
      },
      {
        regionId: 'basalGanglia',
        label: 'Basal Ganglia',
        athenaName: 'RLHF / PPO Policy',
        caption: 'Metis reinforces gentle grip habits while RLHF/PPO penalizes slip or excess pressure.',
        metisDetail:
          'Striatal medium spiny neurons gate the selected grasp motor program while suppressing excessive squeeze commands. Dopaminergic prediction errors fine-tune future grip calibration.',
        athenaDetail:
          'Proximal Policy Optimization (PPO) scores tactile force readings against a shaped reward function that penalizes both cup deformation and slippage.',
        handoff: 'Stabilized Gentle Grasp → Actuator Execution',
      },
    ],
  },
  {
    id: 'contract-summary',
    prompt: 'Summarize risks in this 50-page vendor contract.',
    steps: [
      {
        regionId: 'language',
        label: "Wernicke's & Broca's",
        athenaName: 'Long-Context Transformer',
        caption: 'Metis parses dense legal clauses while long-context attention links definitions.',
        metisDetail:
          'Left temporal-frontal language networks parse nested sub-clauses, indemnity exceptions, and cross-referenced definitions. Syntactic working memory tracks negations and liability caps.',
        athenaDetail:
          'RoPE-extended self-attention processes 128k+ tokens, linking Section 14 indemnity terms back to Section 2 definitions without losing long-range dependencies.',
        handoff: 'Clause Embeddings [128k Context] → Hippocampus',
      },
      {
        regionId: 'hippocampus',
        label: 'Hippocampus',
        athenaName: 'Vector DB + RAG',
        caption: 'Metis indexes key liability pages while Vector DBs retrieve matching precedents.',
        metisDetail:
          'Hippocampal indexing binds specific page locations and anomalous clauses into rapid episodic traces. Memory replay surfaces similar unfavorable terms from past negotiations.',
        athenaDetail:
          'Dense vector retrieval pulls company playbook clauses and historical redlines matching the vendor’s uncapped liability language.',
        handoff: 'Matched Playbook Precedents → Prefrontal Cortex',
      },
      {
        regionId: 'prefrontal',
        label: 'Prefrontal Cortex',
        athenaName: 'Executive Risk Agent',
        caption: 'Metis prioritizes financial exposure while Agents synthesize an executive brief.',
        metisDetail:
          'Prefrontal executive networks rank clauses by financial and operational severity, filtering out boilerplate noise. Decision circuits formulate concrete redline recommendations.',
        athenaDetail:
          'Structured tool-calling outputs a prioritized risk matrix with page citations, severity scores, and suggested counter-language.',
        handoff: 'Prioritized Risk Brief → User Output',
      },
    ],
  },
  {
    id: 'chess-rl',
    prompt: 'Discover a winning sacrifice in this chess endgame.',
    steps: [
      {
        regionId: 'occipital',
        label: 'Occipital Lobe',
        athenaName: 'Spatial Board Encoder',
        caption: 'Metis chunks piece constellations while spatial encoders read board geometry.',
        metisDetail:
          'Expert fusiform and occipital-parietal circuits perceive attacked squares, pins, and king-safety patterns as unified spatial chunks rather than isolated pieces.',
        athenaDetail:
          'Convolutional residual blocks encode the 8×8×N board tensor, capturing knight forks, battery alignments, and pawn-promotion corridors.',
        handoff: 'Spatial Board Tensor → Basal Ganglia',
      },
      {
        regionId: 'basalGanglia',
        label: 'Basal Ganglia',
        athenaName: 'Self-Play Value Network',
        caption: 'Metis evaluates reward-prediction value while self-play RL scores candidate moves.',
        metisDetail:
          'Dopaminergic reward-prediction circuits assign intuitive "winning" value to a counter-intuitive rook sacrifice, gating it into consideration.',
        athenaDetail:
          'A temporal-difference value head trained via millions of self-play games estimates win probability, flagging the sacrifice as high-value.',
        handoff: 'Top Candidate Moves [Policy Prior] → Prefrontal Cortex',
      },
      {
        regionId: 'prefrontal',
        label: 'Prefrontal Cortex',
        athenaName: 'Monte Carlo Tree Search',
        caption: 'Metis looks 6 plies ahead while tree-search reasoning prunes losing branches.',
        metisDetail:
          'Dorsolateral prefrontal working memory simulates forced checkmate sequences several moves deep, verifying that the opponent has no saving defense.',
        athenaDetail:
          'MCTS expands promising forcing lines using PUCT exploration, confirming a forced mate-in-5 before committing to the sacrifice.',
        handoff: 'Optimal Winning Move → Board Output',
      },
    ],
  },
  {
    id: 'hum-melody',
    prompt: 'Identify the song from this 8-second hummed melody.',
    steps: [
      {
        regionId: 'auditory',
        label: 'Auditory Cortex',
        athenaName: 'Neural Audio Codec',
        caption: 'Metis tracks relative pitch intervals while audio codecs extract harmonic contours.',
        metisDetail:
          'Right-hemisphere auditory belt areas extract relative pitch intervals and rhythmic meter, normalizing for off-key humming or tempo drift.',
        athenaDetail:
          'Residual vector quantization (RVQ) and pitch-contour encoders compress the 8-second hum into a key-invariant melodic fingerprint.',
        handoff: 'Melodic Contour Embedding → Hippocampus',
      },
      {
        regionId: 'hippocampus',
        label: 'Hippocampus',
        athenaName: 'HNSW Vector Search',
        caption: 'Metis triggers nostalgic song recall while HNSW vector search matches embeddings.',
        metisDetail:
          'Hippocampal pattern completion links the short melodic fragment to a full-song episodic memory trace, often surfacing the chorus and emotional context.',
        athenaDetail:
          'Approximate nearest-neighbor search queries a catalog of millions of humming-aligned track embeddings in under 15 milliseconds.',
        handoff: 'Top Track Match [Confidence 0.94] → Wernicke’s & Broca’s',
      },
      {
        regionId: 'language',
        label: "Wernicke's & Broca's",
        athenaName: 'Metadata LLM',
        caption: 'Metis retrieves the title and lyrics while an LLM formats the match.',
        metisDetail:
          'Lexical retrieval circuits surface the song title, artist name, and opening lyrics for immediate recognition.',
        athenaDetail:
          'The language model formats the matched track metadata and confidence score into a clean, conversational reply.',
        handoff: 'Identified Song & Artist → User Output',
      },
    ],
  },
  {
    id: 'fridge-recipe',
    prompt: 'Invent a 15-minute dinner from this photo of my fridge.',
    steps: [
      {
        regionId: 'occipital',
        label: 'Occipital Lobe',
        athenaName: 'Multimodal ViT',
        caption: 'Metis spots half-hidden vegetables while ViTs classify ingredients in the frame.',
        metisDetail:
          'Object-recognition pathways in the inferior temporal cortex segment overlapping jars, greens, and proteins despite clutter and shadows.',
        athenaDetail:
          'Vision-language patch attention detects and labels visible ingredients ("spinach", "eggs", "feta", "cherry tomatoes") with bounding confidence.',
        handoff: 'Detected Ingredient List → Hippocampus',
      },
      {
        regionId: 'hippocampus',
        label: 'Hippocampus',
        athenaName: 'Culinary RAG',
        caption: 'Metis recalls flavor pairings while RAG pulls compatible culinary techniques.',
        metisDetail:
          'Episodic and semantic memory associate Mediterranean flavor profiles and recall quick pan-cooking techniques.',
        athenaDetail:
          'Vector retrieval fetches high-rated 15-minute recipes and flavor-pairing graphs matching the detected ingredient set.',
        handoff: 'Compatible Recipe Templates → Prefrontal Cortex',
      },
      {
        regionId: 'prefrontal',
        label: 'Prefrontal Cortex',
        athenaName: 'Planning Agent',
        caption: 'Metis sequences prep steps under 15 minutes while Agents optimize timing.',
        metisDetail:
          'Executive planning circuits interleave tasks—preheating the skillet while chopping tomatoes—to fit within the 15-minute constraint.',
        athenaDetail:
          'A planning pass schedules parallelizable cooking steps and verifies no missing pantry staples are assumed.',
        handoff: 'Optimized 15-Min Schedule → Broca’s Area',
      },
      {
        regionId: 'language',
        label: "Wernicke's & Broca's",
        athenaName: 'Instructional LLM',
        caption: 'Metis narrates clear cooking instructions while an LLM formats the recipe.',
        metisDetail:
          'Broca’s area organizes imperative action verbs into crisp, easy-to-follow culinary steps.',
        athenaDetail:
          'The LLM renders a structured recipe card with prep time, ingredient quantities, and step-by-step directions.',
        handoff: 'Formatted Dinner Recipe → User Output',
      },
    ],
  },
  {
    id: 'cough-analysis',
    prompt: 'Analyze this cough recording for respiratory patterns.',
    steps: [
      {
        regionId: 'auditory',
        label: 'Auditory Cortex',
        athenaName: 'Bioacoustic CNN',
        caption: 'Metis hears wheeze timbre and cadence while Neural Audio models isolate frequency bands.',
        metisDetail:
          'Auditory spectro-temporal receptive fields distinguish dry, brassy coughs from wet crackles and high-pitched expiratory wheezes.',
        athenaDetail:
          'A bioacoustic CNN processes Mel-frequency cepstral coefficients to isolate acoustic biomarkers across 200–2000 Hz bands.',
        handoff: 'Acoustic Biomarker Vector → Hippocampus',
      },
      {
        regionId: 'hippocampus',
        label: 'Hippocampus',
        athenaName: 'Clinical Vector DB',
        caption: 'Metis compares against clinical baselines while Vector DBs retrieve acoustic matches.',
        metisDetail:
          'Medial temporal memory compares the current sound pattern against previously learned respiratory signatures.',
        athenaDetail:
          'Vector similarity search compares the biomarker embedding against labeled clinical respiratory cohorts.',
        handoff: 'Cohort Similarity Profile → Prefrontal Cortex',
      },
      {
        regionId: 'prefrontal',
        label: 'Prefrontal Cortex',
        athenaName: 'Triage Reasoning Model',
        caption: 'Metis assesses triage urgency while Reasoning models recommend next steps.',
        metisDetail:
          'Prefrontal risk-assessment circuits weigh symptom duration and red-flag indicators to recommend appropriate medical follow-up.',
        athenaDetail:
          'Reasoning layers synthesize the acoustic findings with clinical disclaimers and clear next-step guidance.',
        handoff: 'Triage Summary & Guidance → User Output',
      },
    ],
  },
  {
    id: 'sidewalk-avoidance',
    prompt: 'Navigate a crowded sidewalk while avoiding sudden obstacles.',
    steps: [
      {
        regionId: 'occipital',
        label: 'Occipital Lobe',
        athenaName: 'Optic-Flow Vision',
        caption: 'Metis tracks optic flow and pedestrians while Vision encoders predict trajectories.',
        metisDetail:
          'Area MT/V5 neurons compute real-time optic flow and heading direction, predicting where oncoming pedestrians will step.',
        athenaDetail:
          'High-FPS vision encoders extract depth maps and pedestrian velocity vectors to forecast short-horizon occupancy.',
        handoff: 'Dynamic Occupancy Grid → Basal Ganglia',
      },
      {
        regionId: 'basalGanglia',
        label: 'Basal Ganglia',
        athenaName: 'RL Navigation Policy',
        caption: 'Metis gates safe path habits while RL policies balance speed and collision risk.',
        metisDetail:
          'Basal ganglia action-selection loops choose between braking, sidestepping left, or accelerating through a safe gap.',
        athenaDetail:
          'A reinforcement-learned navigation policy selects collision-free waypoints that balance progress with personal-space margins.',
        handoff: 'Selected Waypoint Vector → Cerebellum',
      },
      {
        regionId: 'cerebellum',
        label: 'Cerebellum & Motor',
        athenaName: 'Model Predictive Control',
        caption: 'Metis adjusts stride balance in real time while MPC smooths steering actuators.',
        metisDetail:
          'Cerebellar vestibulo-spinal circuits continuously adjust center-of-mass and foot placement for smooth, stable locomotion.',
        athenaDetail:
          'Model Predictive Control (MPC) optimizes smooth steering and deceleration curves within physical actuator limits.',
        handoff: 'Smooth Locomotion Commands → Actuator Execution',
      },
    ],
  },
];
