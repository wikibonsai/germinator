// ready-made entries, to look at without a key: written as a model would answer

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
  ready('photosynthesis',
'[[knowledge]] > [[science]] > [[biology]] > [[plant-physiology]] > [[photosynthesis]]',
`: title    :: Photosynthesis
: alias    :: carbon assimilation
: hypernym ::
             - [[metabolic-process]]
             - [[bioenergetics]]
: hyponym  ::
             - [[oxygenic-photosynthesis]]
             - [[anoxygenic-photosynthesis]]
             - [[c4-photosynthesis]]
             - [[cam-photosynthesis]]
: synonym  ::
             - [[carbon-fixation]]
             - [[photoautotrophy]]
: antonym  ::
             - [[cellular-respiration]]
             - [[chemosynthesis]]
: tldr     :: "How plants, algae and some bacteria turn light, water and carbon dioxide into sugar and oxygen."`,
`- [[photosynthesis]]
  - [[light-reactions]]
    - [[photosystem-ii]]
      - [[water-splitting]]
      - [[oxygen-release]]
    - [[electron-transport-chain]]
      - [[plastoquinone]]
      - [[cytochrome-b6f]]
    - [[photosystem-i]]
      - [[nadph-formation]]
    - [[photophosphorylation]]
      - [[atp-synthase]]
  - [[calvin-cycle]]
    - [[carbon-fixation]]
      - [[rubisco]]
    - [[reduction]]
      - [[glyceraldehyde-3-phosphate]]
    - [[regeneration]]
      - [[ribulose-bisphosphate]]
  - [[chloroplast]]
    - [[thylakoid]]
      - [[grana]]
    - [[stroma]]
  - [[pigments]]
    - [[chlorophyll-a]]
    - [[chlorophyll-b]]
    - [[carotenoids]]
  - [[limiting-factors]]
    - [[light-intensity]]
    - [[carbon-dioxide]]
    - [[temperature]]`),
  ready('justice',
'[[knowledge]] > [[philosophy]] > [[ethics]] > [[political-philosophy]] > [[justice]]',
`: title    :: Justice
: alias    :: fairness
: hypernym ::
             - [[virtue]]
             - [[moral-value]]
: hyponym  ::
             - [[distributive-justice]]
             - [[retributive-justice]]
             - [[restorative-justice]]
             - [[procedural-justice]]
             - [[social-justice]]
: synonym  ::
             - [[fairness]]
             - [[equity]]
             - [[rightness]]
: antonym  ::
             - [[injustice]]
             - [[partiality]]
             - [[tyranny]]
: tldr     :: "The giving of what each is due: fairness in how people are treated, and in how goods, duties and punishments are shared out."`,
`- [[justice]]
  - [[distributive-justice]]
    - [[egalitarianism]]
      - [[equality-of-outcome]]
      - [[equality-of-opportunity]]
    - [[libertarianism]]
      - [[entitlement-theory]]
    - [[desert]]
    - [[difference-principle]]
  - [[retributive-justice]]
    - [[proportionality]]
    - [[punishment]]
  - [[restorative-justice]]
    - [[reconciliation]]
    - [[reparations]]
  - [[procedural-justice]]
    - [[due-process]]
    - [[impartial-judge]]
    - [[rule-of-law]]
  - [[theorists]]
    - [[plato]]
    - [[aristotle]]
    - [[john-rawls]]
      - [[veil-of-ignorance]]
    - [[amartya-sen]]
      - [[capability-approach]]`),
  ready('jazz',
'[[knowledge]] > [[arts]] > [[music]] > [[popular-music]] > [[jazz]]',
`: title    :: Jazz
: alias    :: America's classical music
: hypernym ::
             - [[music-genre]]
             - [[african-american-music]]
: hyponym  ::
             - [[swing]]
             - [[bebop]]
             - [[cool-jazz]]
             - [[modal-jazz]]
             - [[free-jazz]]
             - [[jazz-fusion]]
: synonym  ::
             - [[improvised-music]]
             - [[hot-music]]
: antonym  ::
             - [[through-composed-music]]
             - [[march-music]]
: tldr     :: "A music born in Black communities of New Orleans, built on swing, blues and improvisation."`,
`- [[jazz]]
  - [[origins]]
    - [[blues]]
      - [[call-and-response]]
    - [[ragtime]]
    - [[brass-band]]
    - [[spirituals]]
  - [[styles]]
    - [[dixieland]]
    - [[swing]]
      - [[big-band]]
    - [[bebop]]
    - [[cool-jazz]]
    - [[hard-bop]]
    - [[modal-jazz]]
    - [[free-jazz]]
    - [[fusion]]
  - [[elements]]
    - [[improvisation]]
      - [[solo]]
      - [[trading-fours]]
    - [[swing-feel]]
    - [[harmony]]
      - [[extended-chords]]
      - [[ii-v-i-progression]]
    - [[syncopation]]
  - [[musicians]]
    - [[louis-armstrong]]
    - [[duke-ellington]]
    - [[charlie-parker]]
    - [[miles-davis]]
    - [[john-coltrane]]`),
  ready('entropy',
'[[knowledge]] > [[science]] > [[physics]] > [[thermodynamics]] > [[entropy]]',
`: title    :: Entropy
: alias    :: S
: hypernym ::
             - [[state-function]]
             - [[physical-quantity]]
: hyponym  ::
             - [[thermodynamic-entropy]]
             - [[statistical-entropy]]
             - [[information-entropy]]
             - [[black-hole-entropy]]
: synonym  ::
             - [[disorder]]
             - [[randomness]]
             - [[uncertainty]]
: antonym  ::
             - [[negentropy]]
             - [[order]]
: tldr     :: "A measure of how many ways a system can be arranged and look the same; in an isolated system it does not fall."`,
`- [[entropy]]
  - [[thermodynamic-entropy]]
    - [[second-law]]
      - [[irreversibility]]
      - [[arrow-of-time]]
    - [[heat-engine]]
      - [[carnot-cycle]]
    - [[clausius-inequality]]
  - [[statistical-entropy]]
    - [[boltzmann-formula]]
      - [[microstates]]
      - [[macrostates]]
    - [[gibbs-entropy]]
  - [[information-entropy]]
    - [[shannon-entropy]]
      - [[bit]]
    - [[cross-entropy]]
    - [[mutual-information]]
  - [[quantum-entropy]]
    - [[von-neumann-entropy]]
      - [[entanglement]]
  - [[black-hole-entropy]]
    - [[event-horizon]]
    - [[bekenstein-hawking-formula]]`),
  ready('tree (computer science)',
'[[knowledge]] > [[science]] > [[computer-science]] > [[data-structure]] > [[graph]] > [[tree-(computer-science)]]',
`: title    :: Tree (computer science)
: alias    :: rooted tree
: hypernym ::
             - [[connected-acyclic-graph]]
             - [[data-structure]]
: hyponym  ::
             - [[binary-tree]]
             - [[b-tree]]
             - [[trie]]
             - [[heap]]
             - [[syntax-tree]]
: synonym  ::
             - [[hierarchy]]
             - [[arborescence]]
: antonym  ::
             - [[cyclic-graph]]
             - [[linear-list]]
: tldr     :: "A hierarchy of nodes in which every node but the root has exactly one parent, and nothing loops."`,
`- [[tree-(computer-science)]]
  - [[parts]]
    - [[root]]
    - [[node]]
      - [[parent]]
      - [[child]]
    - [[edge]]
    - [[leaf]]
    - [[subtree]]
  - [[binary-tree]]
    - [[binary-search-tree]]
      - [[avl-tree]]
      - [[red-black-tree]]
    - [[heap]]
      - [[priority-queue]]
  - [[multiway-tree]]
    - [[b-tree]]
      - [[b-plus-tree]]
    - [[trie]]
      - [[radix-tree]]
  - [[traversal]]
    - [[depth-first]]
      - [[preorder]]
      - [[inorder]]
      - [[postorder]]
    - [[breadth-first]]
  - [[uses]]
    - [[file-system]]
    - [[syntax-tree]]
    - [[decision-tree]]
    - [[database-index]]`),
  ready('democracy',
'[[knowledge]] > [[society]] > [[politics]] > [[form-of-government]] > [[democracy]]',
`: title    :: Democracy
: alias    :: popular government
: hypernym ::
             - [[form-of-government]]
             - [[political-system]]
: hyponym  ::
             - [[direct-democracy]]
             - [[representative-democracy]]
             - [[liberal-democracy]]
             - [[deliberative-democracy]]
: synonym  ::
             - [[self-government]]
             - [[popular-sovereignty]]
: antonym  ::
             - [[autocracy]]
             - [[oligarchy]]
             - [[dictatorship]]
: tldr     :: "Rule by the people, who decide together or choose those who decide for them."`,
`- [[democracy]]
  - [[forms]]
    - [[direct-democracy]]
      - [[referendum]]
      - [[citizens-assembly]]
    - [[representative-democracy]]
      - [[parliamentary-system]]
      - [[presidential-system]]
    - [[deliberative-democracy]]
  - [[principles]]
    - [[popular-sovereignty]]
    - [[political-equality]]
      - [[universal-suffrage]]
    - [[majority-rule]]
      - [[minority-rights]]
    - [[rule-of-law]]
  - [[institutions]]
    - [[elections]]
      - [[plurality-voting]]
      - [[proportional-representation]]
    - [[legislature]]
    - [[independent-judiciary]]
    - [[free-press]]
  - [[history]]
    - [[athenian-democracy]]
    - [[roman-republic]]
    - [[age-of-revolutions]]
    - [[waves-of-democratization]]`),
  ready('memory',
'[[knowledge]] > [[science]] > [[psychology]] > [[cognitive-psychology]] > [[memory]]',
`: title    :: Memory
: alias    :: remembrance
: hypernym ::
             - [[cognition]]
             - [[mental-process]]
: hyponym  ::
             - [[working-memory]]
             - [[episodic-memory]]
             - [[semantic-memory]]
             - [[procedural-memory]]
: synonym  ::
             - [[recollection]]
             - [[retention]]
             - [[recall]]
: antonym  ::
             - [[forgetting]]
             - [[amnesia]]
: tldr     :: "The mind's power to take in, keep and later call back what it has learned or lived."`,
`- [[memory]]
  - [[stages]]
    - [[encoding]]
      - [[attention]]
      - [[elaboration]]
    - [[storage]]
      - [[consolidation]]
        - [[sleep]]
    - [[retrieval]]
      - [[recall]]
      - [[recognition]]
  - [[sensory-memory]]
    - [[iconic-memory]]
    - [[echoic-memory]]
  - [[working-memory]]
    - [[phonological-loop]]
    - [[visuospatial-sketchpad]]
    - [[central-executive]]
  - [[long-term-memory]]
    - [[explicit-memory]]
      - [[episodic-memory]]
      - [[semantic-memory]]
    - [[implicit-memory]]
      - [[procedural-memory]]
      - [[priming]]
  - [[forgetting]]
    - [[decay]]
    - [[interference]]
    - [[amnesia]]`),
];

/** the entry whose markdown this is, if it is a ready one */
export function readyOf(markdown: Record<string, string>): Ready | undefined {
  return READY.find((r: Ready): boolean => r.markdown === markdown);
}
