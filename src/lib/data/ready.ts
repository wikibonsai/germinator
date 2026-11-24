// ready-made entries, to look at without a key: AI concepts everyone should know, written as a model would answer

export interface Ready {
  concept: string;
  markdown: Record<string, string>;
}

function ready(concept: string, ancestors: string, atom: string, descendants: string): Ready {
  return { concept, markdown: { concept, all: [ancestors, atom, descendants].join('\n\n'), ancestors, atom, descendants } };
}

export const READY: Ready[] = [
  ready('machine learning',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[machine-learning]]',
    `: title    :: Machine Learning
: alias    :: ML
: hypernym :: [[artificial-intelligence]]
: hyponym  ::
             - [[supervised-learning]]
             - [[unsupervised-learning]]
             - [[reinforcement-learning]]
             - [[deep-learning]]
: synonym  ::
             - [[statistical-learning]]
             - [[pattern-recognition]]
             - [[predictive-modeling]]
: antonym  ::
             - [[symbolic-ai]]
             - [[rule-based-system]]
: tldr     :: "Machine learning is a branch of AI where computers use data to improve at tasks without being directly programmed."`,
    `- [[machine-learning]]
  - [[supervised-learning]]
    - [[classification]]
      - [[logistic-regression]]
      - [[support-vector-machines]]
    - [[regression]]
      - [[linear-regression]]
      - [[decision-trees]]
  - [[unsupervised-learning]]
    - [[clustering]]
      - [[k-means]]
      - [[hierarchical-clustering]]
    - [[dimensionality-reduction]]
      - [[principal-component-analysis]]
      - [[t-distributed-stochastic-neighbor-embedding-(t-sne)]]
  - [[reinforcement-learning]]
    - [[model-based-methods]]
      - [[dynamic-programming]]
      - [[monte-carlo-tree-search]]
    - [[model-free-methods]]
      - [[q-learning]]
      - [[deep-q-networks-(dqn)]]
  - [[deep-learning]]
    - [[neural-networks]]
      - [[convolutional-neural-networks-(cnns)]]
      - [[recurrent-neural-networks-(rnns)]]
    - [[generative-models]]
      - [[generative-adversarial-networks-(gans)]]
      - [[variational-autoencoders-(vaes)]]
  - [[feature-engineering]]
    - [[feature-selection]]
      - [[filter-methods]]
      - [[wrapper-methods]]
    - [[feature-transformation]]
      - [[scaling-and-normalization]]
      - [[feature-extraction]]
  - [[evaluation-metrics]]
    - [[classification-metrics]]
      - [[accuracy]]
      - [[precision-and-recall]]
    - [[regression-metrics]]
      - [[mean-squared-error]]
      - [[r-squared]]`),
  ready('neural network',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[machine-learning]] > [[neural-network]]',
    `: title    :: Neural network
: alias    ::
             - artificial neural network
             - ANN
: hypernym ::
             - [[machine-learning-model]]
             - [[connectionism]]
: hyponym  ::
             - [[feedforward-network]]
             - [[convolutional-neural-network]]
             - [[recurrent-neural-network]]
             - [[transformer]]
: synonym  ::
             - [[connectionist-network]]
             - [[deep-network]]
: antonym  ::
             - [[symbolic-system]]
             - [[rule-based-system]]
: tldr     :: "A model of many simple units joined by weighted links, which learns by adjusting those weights."`,
    `- [[neural-network]]
  - [[structure]]
    - [[neuron]]
      - [[weight]]
      - [[bias]]
      - [[activation-function]]
    - [[layer]]
      - [[input-layer]]
      - [[hidden-layer]]
      - [[output-layer]]
  - [[training]]
    - [[loss-function]]
    - [[backpropagation]]
    - [[gradient-descent]]
      - [[learning-rate]]
    - [[training-data]]
  - [[architectures]]
    - [[feedforward-network]]
    - [[convolutional-network]]
    - [[recurrent-network]]
    - [[transformer]]
  - [[limits]]
    - [[overfitting]]
      - [[regularization]]
    - [[interpretability]]`),
  ready('transformer (machine learning)',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[deep-learning]] > [[neural-network]] > [[transformer-(machine-learning)]]',
    `: title    :: Transformer (machine learning)
: alias    :: transformer architecture
: hypernym ::
             - [[neural-network]]
             - [[sequence-model]]
: hyponym  ::
             - [[encoder-only]]
             - [[decoder-only]]
             - [[encoder-decoder]]
             - [[vision-transformer]]
: synonym  ::
             - [[attention-network]]
             - [[attention-model]]
: antonym  ::
             - [[recurrent-neural-network]]
             - [[long-short-term-memory]]
: tldr     :: "A neural network that uses attention to weigh every part of its input against every other part, at once."`,
    `- [[transformer-(machine-learning)]]
  - [[input]]
    - [[tokens]]
    - [[embeddings]]
    - [[positional-encoding]]
  - [[attention]]
    - [[self-attention]]
      - [[query]]
      - [[key]]
      - [[value]]
    - [[multi-head-attention]]
    - [[masked-attention]]
  - [[layers]]
    - [[feedforward-block]]
    - [[residual-connection]]
    - [[layer-normalization]]
  - [[output]]
    - [[logits]]
    - [[softmax]]
  - [[variants]]
    - [[encoder-only]]
      - [[bert]]
    - [[decoder-only]]
      - [[gpt]]
    - [[encoder-decoder]]
      - [[t5]]`),
  ready('large language model',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[natural-language-processing]] > [[language-model]] > [[large-language-model]]',
    `: title    :: Large language model
: alias    :: LLM
: hypernym ::
             - [[language-model]]
             - [[foundation-model]]
: hyponym  ::
             - [[base-model]]
             - [[instruction-tuned-model]]
             - [[reasoning-model]]
             - [[multimodal-model]]
: synonym  :: [[generative-language-model]]
: antonym  ::
             - [[small-language-model]]
             - [[rule-based-grammar]]
: tldr     :: "A neural network trained on a great deal of text to predict what comes next, and so to write, answer and reason in words."`,
    `- [[large-language-model]]
  - [[training]]
    - [[pretraining]]
      - [[training-data]]
      - [[next-token-prediction]]
    - [[fine-tuning]]
      - [[instruction-tuning]]
      - [[human-feedback]]
  - [[inference]]
    - [[prompt]]
    - [[context-window]]
    - [[sampling]]
      - [[temperature]]
  - [[abilities]]
    - [[text-generation]]
    - [[translation]]
    - [[programming]]
    - [[tool-use]]
  - [[limits]]
    - [[hallucination]]
    - [[bias]]
    - [[knowledge-cutoff]]
    - [[prompt-injection]]
  - [[kinds]]
    - [[open-weights]]
    - [[closed-weights]]
    - [[reasoning-model]]`),
  ready('token (language model)',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[natural-language-processing]] > [[tokenization]] > [[token-(language-model)]]',
    `: title    :: Token (language model)
: alias    :: subword
: hypernym ::
             - [[unit-of-text]]
             - [[vocabulary-item]]
: hyponym  ::
             - [[word-token]]
             - [[subword-token]]
             - [[special-token]]
: synonym  ::
             - [[text-chunk]]
             - [[subword-unit]]
: antonym  ::
             - [[whole-document]]
             - [[raw-text]]
: tldr     :: "The piece of text a language model reads and writes: a word, part of a word, or a mark."`,
    `- [[token-(language-model)]]
  - [[tokenization]]
    - [[tokenizer]]
      - [[byte-pair-encoding]]
      - [[unigram-model]]
    - [[vocabulary]]
      - [[token-id]]
  - [[kinds]]
    - [[word-token]]
    - [[subword-token]]
    - [[special-token]]
      - [[end-of-text]]
  - [[limits]]
    - [[context-window]]
    - [[output-limit]]
  - [[cost]]
    - [[input-tokens]]
    - [[output-tokens]]
    - [[cached-tokens]]
  - [[effects]]
    - [[spelling-errors]]
    - [[arithmetic-errors]]
    - [[uneven-language-costs]]`),
  ready('embedding (machine learning)',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[machine-learning]] > [[representation-learning]] > [[embedding-(machine-learning)]]',
    `: title    :: Embedding (machine learning)
: alias    :: vector embedding
: hypernym ::
             - [[vector-representation]]
             - [[learned-representation]]
: hyponym  ::
             - [[word-embedding]]
             - [[sentence-embedding]]
             - [[image-embedding]]
             - [[multimodal-embedding]]
: synonym  ::
             - [[dense-vector]]
             - [[latent-vector]]
: antonym  ::
             - [[one-hot-encoding]]
             - [[sparse-vector]]
: tldr     :: "A list of numbers standing for a thing, placed so that things alike in meaning lie close together."`,
    `- [[embedding-(machine-learning)]]
  - [[space]]
    - [[vector]]
    - [[dimension]]
    - [[distance]]
      - [[cosine-similarity]]
      - [[dot-product]]
  - [[kinds]]
    - [[word-embedding]]
      - [[word2vec]]
    - [[sentence-embedding]]
    - [[image-embedding]]
  - [[uses]]
    - [[semantic-search]]
    - [[clustering]]
    - [[recommendation]]
    - [[retrieval-augmented-generation]]
  - [[storage]]
    - [[vector-database]]
      - [[nearest-neighbor-search]]`),
  ready('context window',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[natural-language-processing]] > [[large-language-model]] > [[context-window]]',
    `: title    :: Context window
: alias    :: context length
: hypernym ::
             - [[model-limit]]
             - [[working-memory]]
: hyponym  ::
             - [[input-context]]
             - [[output-limit]]
             - [[long-context]]
: synonym  ::
             - [[attention-span]]
             - [[token-limit]]
: antonym  ::
             - [[long-term-memory]]
             - [[model-weights]]
: tldr     :: "How much text, counted in tokens, a language model can take into account at one time."`,
    `- [[context-window]]
  - [[contents]]
    - [[system-prompt]]
    - [[conversation-history]]
    - [[documents]]
    - [[tool-results]]
    - [[the-answer-itself]]
  - [[limits]]
    - [[token-count]]
    - [[cost]]
    - [[lost-in-the-middle]]
    - [[context-rot]]
  - [[management]]
    - [[summarization]]
    - [[truncation]]
    - [[retrieval]]
    - [[prompt-caching]]
  - [[compared-with]]
    - [[training-data]]
    - [[external-memory]]`),
  ready('retrieval augmented generation',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[natural-language-processing]] > [[information-retrieval]] > [[retrieval-augmented-generation]]',
    `: title    :: Retrieval augmented generation
: alias    :: RAG
: hypernym ::
             - [[information-retrieval]]
             - [[text-generation]]
: hyponym  ::
             - [[vector-retrieval]]
             - [[keyword-retrieval]]
             - [[graph-retrieval]]
             - [[agentic-retrieval]]
: synonym  ::
             - [[grounded-generation]]
             - [[retrieval-based-generation]]
: antonym  ::
             - [[closed-book-generation]]
             - [[memorized-recall]]
: tldr     :: "Finding relevant documents first, and giving them to a language model so its answer can rest on them."`,
    `- [[retrieval-augmented-generation]]
  - [[preparation]]
    - [[chunking]]
    - [[embedding]]
    - [[index]]
      - [[vector-database]]
  - [[retrieval]]
    - [[query-rewriting]]
    - [[semantic-search]]
    - [[keyword-search]]
    - [[reranking]]
  - [[generation]]
    - [[prompt-assembly]]
    - [[citation]]
    - [[grounding]]
  - [[failures]]
    - [[missed-document]]
    - [[irrelevant-context]]
    - [[stale-source]]
  - [[alternatives]]
    - [[fine-tuning]]
    - [[long-context]]`),
  ready('hallucination (ai)',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[ai-safety]] > [[model-error]] > [[hallucination-(ai)]]',
    `: title    :: Hallucination (AI)
: alias    :: confabulation
: hypernym ::
             - [[model-error]]
             - [[false-statement]]
: hyponym  ::
             - [[factual-error]]
             - [[invented-citation]]
             - [[unfaithful-summary]]
: synonym  ::
             - [[confabulation]]
             - [[fabrication]]
: antonym  ::
             - [[factuality]]
             - [[grounding]]
: tldr     :: "An answer from a model that sounds right but is false or made up."`,
    `- [[hallucination-(ai)]]
  - [[kinds]]
    - [[factual-error]]
    - [[invented-citation]]
    - [[unfaithful-summary]]
    - [[invented-code-library]]
  - [[causes]]
    - [[next-token-prediction]]
    - [[gaps-in-training-data]]
    - [[rewarded-guessing]]
    - [[ambiguous-prompt]]
  - [[detection]]
    - [[source-checking]]
    - [[consistency-checks]]
    - [[uncertainty-estimation]]
  - [[reduction]]
    - [[retrieval]]
    - [[tool-use]]
    - [[citation]]
    - [[saying-i-do-not-know]]`),
  ready('ai agent',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[autonomous-system]] > [[ai-agent]]',
    `: title    :: AI agent
: alias    :: agentic AI
: hypernym ::
             - [[autonomous-system]]
             - [[software-agent]]
: hyponym  ::
             - [[coding-agent]]
             - [[research-agent]]
             - [[computer-use-agent]]
             - [[multi-agent-system]]
: synonym  ::
             - [[intelligent-agent]]
             - [[autonomous-assistant]]
: antonym  ::
             - [[chatbot]]
             - [[fixed-script]]
: tldr     :: "A system that pursues a goal by choosing its own steps, acting through tools, and reading the results."`,
    `- [[ai-agent]]
  - [[loop]]
    - [[observe]]
    - [[plan]]
    - [[act]]
    - [[check]]
  - [[parts]]
    - [[language-model]]
    - [[tools]]
      - [[web-search]]
      - [[code-execution]]
      - [[file-access]]
    - [[memory]]
      - [[context-window]]
      - [[notes]]
    - [[instructions]]
  - [[kinds]]
    - [[coding-agent]]
    - [[research-agent]]
    - [[computer-use-agent]]
    - [[multi-agent-system]]
  - [[oversight]]
    - [[permissions]]
    - [[human-approval]]
    - [[sandbox]]
  - [[risks]]
    - [[prompt-injection]]
    - [[compounding-errors]]
    - [[unintended-actions]]`),
  ready('ai alignment',
    '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[ai-safety]] > [[ai-alignment]]',
    `: title    :: AI alignment
: alias    :: value alignment
: hypernym ::
             - [[ai-safety]]
             - [[machine-ethics]]
: hyponym  ::
             - [[outer-alignment]]
             - [[inner-alignment]]
             - [[scalable-oversight]]
: synonym  ::
             - [[value-learning]]
             - [[goal-alignment]]
: antonym  ::
             - [[misalignment]]
             - [[goal-misgeneralization]]
: tldr     :: "The work of making AI systems do what people intend, and keep to human values."`,
    `- [[ai-alignment]]
  - [[problems]]
    - [[outer-alignment]]
      - [[specification-gaming]]
    - [[inner-alignment]]
      - [[goal-misgeneralization]]
      - [[deceptive-alignment]]
  - [[methods]]
    - [[human-feedback]]
      - [[reinforcement-learning]]
      - [[preference-data]]
    - [[constitutional-ai]]
    - [[red-teaming]]
    - [[interpretability]]
  - [[oversight]]
    - [[scalable-oversight]]
    - [[evaluations]]
    - [[monitoring]]
  - [[questions]]
    - [[whose-values]]
    - [[corrigibility]]
    - [[control]]`),
];

/** the entry whose markdown this is, if it is a ready one */
export function readyOf(markdown: Record<string, string>): Ready | undefined {
  return READY.find((r: Ready): boolean => r.markdown === markdown);
}
