// an entry to look at before any key is set: the prompt's own example, as a model would answer it

export const SAMPLE_CONCEPT: string = 'machine learning';

const ancestors: string = '[[knowledge]] > [[science]] > [[computer-science]] > [[artificial-intelligence]] > [[machine-learning]]';

const atom: string = `: title    :: Machine Learning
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
: tldr     :: "Machine learning is a branch of AI where computers use data to improve at tasks without being directly programmed."`;

const descendants: string = `- [[machine-learning]]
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
      - [[r-squared]]`;

export const SAMPLE: Record<string, string> = {
  all: [ancestors, atom, descendants].join('\n\n'),
  ancestors, atom, descendants,
};
