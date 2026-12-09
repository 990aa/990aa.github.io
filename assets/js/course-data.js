window.courseStructures = [
    {
        id: "deep-learning",
        group: "iit",
        name: "Deep Learning",
        sections: [
            {
                title: "Neural network foundations",
                topics: [
                    "Machine-learning fundamentals; machine learning versus deep learning",
                    "History of deep learning",
                    "McCulloch-Pitts neurons and thresholding logic",
                    "Perceptron learning algorithm and convergence",
                    "Multilayer perceptrons and their representation power",
                    "Representation learning and width versus depth in neural networks",
                    "Sigmoid neurons; deep feedforward neural networks and their representation power",
                    "Neural network layers, activation functions, and loss metrics",
                    "Backpropagation",
                    "Tensors, computational graphs, and deep-learning libraries including PyTorch"
                ]
            },
            {
                title: "Optimization and regularization",
                topics: [
                    "Gradient descent, momentum, Nesterov accelerated gradient, and stochastic gradient descent",
                    "Adagrad, AdaDelta, RMSProp, Adam, AdaMax, NAdam, and learning-rate schedulers",
                    "Bias-variance tradeoff, L2 regularization, and early stopping",
                    "Dataset augmentation, parameter sharing and tying, input noise, ensemble methods, and dropout",
                    "Greedy layer-wise pre-training, improved activation functions and weight initialization, and batch normalization"
                ]
            },
            {
                title: "Autoencoders and generative learning",
                topics: [
                    "Autoencoders and their relationship to PCA; regularized, denoising, sparse, and contractive autoencoders",
                    "Stochastic encoders and decoders; variational autoencoders",
                    "Deep generative models, including generative adversarial networks (GANs)"
                ]
            },
            {
                title: "Representations and computer vision",
                topics: [
                    "Learning vector representations of words",
                    "Convolutional neural networks and architectures: LeNet, AlexNet, ZFNet, VGGNet, GoogLeNet, ResNet, DenseNet, and PixelNet",
                    "Transfer-learning techniques for convolutional networks",
                    "Visualizing convolutional networks: guided backpropagation, DeepDream, DeepArt, and fooling images",
                    "Building neural networks with TensorFlow/Keras; experimenting with activation functions and optimization methods",
                    "CNN image classification with datasets such as MNIST and CIFAR-10"
                ]
            },
            {
                title: "Sequential models and attention",
                topics: [
                    "Recurrent and recursive neural networks, including bidirectional recurrent neural networks",
                    "Backpropagation through time",
                    "Vanishing and exploding gradients; truncated backpropagation through time",
                    "Gated recurrent units and long short-term memory cells, including addressing vanishing gradients",
                    "Sequence-model applications: LSTM sentiment analysis, recurrent text generation, and time-series prediction",
                    "Encoder-decoder sequence-to-sequence models; attention over sequences and images; hierarchical attention",
                    "Transformer architecture and machine translation"
                ]
            }
        ]
    },
    {
        id: "generative-ai",
        group: "iit",
        name: "Generative AI",
        sections: [
            {
                title: "Generative modeling",
                topics: [
                    "Introduction to generative AI",
                    "Introduction to probabilistic deep generative modeling",
                    "Generative modeling via variational divergence minimization",
                    "Variational autoencoders: foundations, improvements, and VQ-VAE",
                    "Generative adversarial networks: formulation, WGANs, and applications",
                    "Autoregressive, normalizing-flow, and energy-based generative models",
                    "Denoising diffusion probabilistic models: formulation, training, and inference",
                    "Diffusion model variants and implementation; conditional diffusion and score-based models",
                    "Transformer-based generative models",
                    "Music generation, world models, and multimodal generative models",
                    "Generating images with GANs and pretrained diffusion models"
                ]
            },
            {
                title: "Large language models and advanced techniques",
                topics: [
                    "Tokenization techniques for language models",
                    "BERT-style encoders for NLP and decoder models for text generation",
                    "Fine-tuning large language models, including parameter-efficient fine-tuning and LoRA",
                    "Prompting techniques, prompt fine-tuning, and related adaptation methods",
                    "Large language model sampling and inference",
                    "Scaling laws and efficient language-model training and inference",
                    "Model compression with knowledge distillation, quantization, and pruning",
                    "Retrieval-augmented generation (RAG) and updating pretrained-model knowledge bases",
                    "Reinforcement-learning-based language-model alignment: PPO, RLHF, and DPO"
                ]
            },
            {
                title: "Prompt engineering and human-centered design",
                topics: [
                    "Prompt types and custom techniques: open-ended, closed-ended, instructional, and contextual prompts",
                    "Zero-shot, few-shot, chain-of-thought, and tree-of-thought prompting; fine-tuning language-model responses",
                    "Emotion and tone management, user-centered design, creative problem-solving, and persuasion and rhetorical techniques",
                    "Communication strategies, feedback and revision, prompt analysis, evaluation, and development",
                    "Cultural and linguistic diversity, accessibility, inclusivity, ethics, and responsibility in prompt design"
                ]
            },
            {
                title: "Specialized and multimodal prompting",
                topics: [
                    "Industry-specific prompts for education, accurate legal and regulatory work, media, marketing, and advertising",
                    "Psychological and sociological factors; algorithmic thinking and structural design in prompts",
                    "Data and information management in prompt design",
                    "Multimodal prompts combining data sources, including visual, musical, and auditory prompts",
                    "Prompts for risk and crisis management, global communication, and collaboration",
                    "Prompt evaluation and testing; preparation for emerging prompt-design technologies and trends"
                ]
            },
            {
                title: "Ethics and responsible use of generative AI",
                topics: [
                    "Ethical and unethical uses of generative AI; professional and creative integrity",
                    "Copyright, intellectual property, and data privacy in generated content",
                    "Transparency, bias reduction, and third-party fact-checking",
                    "Benefits and risks of ethical generative-AI use"
                ]
            },
            {
                title: "Practical applications and projects",
                topics: [
                    "PyTorch-based text preprocessing and NLP applications for sentiment analysis, named-entity recognition, and summarization",
                    "Implementing transformer models in PyTorch for neural machine translation",
                    "Fine-tuning Hugging Face transformer models for NLP tasks",
                    "Experimenting with prompt structures, contextual cues, and few-shot learning to improve pretrained-model responses; updating knowledge bases with RAG",
                    "Developing GPT-based chatbots, fine-tuning BERT for named-entity recognition, and implementing transformer-based machine translation"
                ]
            }
        ]
    },
    {
        id: "reinforcement-learning",
        group: "iit",
        name: "Reinforcement Learning",
        sections: [
            {
                title: "Foundations and bandits",
                topics: [
                    "Reinforcement learning framework; supervised learning compared with reinforcement learning; exploration-exploitation dilemma",
                    "Multi-armed bandits: definitions, applications, and algorithms",
                    "Contextual bandits and the transition to the full reinforcement-learning problem",
                    "Finite Markov decision processes and the environment interface; goals, rewards, and returns",
                    "Episodic and continuing tasks with unified notation; the Markov property and decision processes",
                    "Value functions, Q-functions, and optimality"
                ]
            },
            {
                title: "Dynamic programming and value-based learning",
                topics: [
                    "Bellman equation, dynamic programming, policy evaluation and improvement, value and policy iteration, and generalized policy iteration",
                    "Asynchronous dynamic programming and the efficiency of dynamic-programming methods",
                    "Monte Carlo prediction and control: action-value estimation, off-policy prediction with importance sampling, and incremental implementation",
                    "Temporal-difference prediction and control, advantages and optimality; SARSA, Q-learning, TD(lambda), and eligibility traces",
                    "Maximization bias and Double Q-learning",
                    "Tabular learning versus parameterized value functions; neural-network Q-learning",
                    "Approximate solution methods: on-policy approximation, value prediction, gradient-descent methods, and linear methods",
                    "Semi-gradient methods, stochastic gradient descent, introduction to deep reinforcement learning, deep Q-networks, and replay buffers",
                    "Advanced value-based methods: Double DQN, prioritized experience replay, dueling architectures, and Expected SARSA"
                ]
            },
            {
                title: "Policy optimization and actor-critic methods",
                topics: [
                    "Policy-gradient motivation, REINFORCE, and the policy-gradient theorem",
                    "Actor-critic methods, baselines, advantage actor-critic, and A3C",
                    "Deterministic policy gradients, DDPG, and Soft Actor-Critic"
                ]
            },
            {
                title: "Advanced topics and applications",
                topics: [
                    "Hierarchical reinforcement learning: hierarchies, optimality criteria, semi-Markov decision processes, options, and algorithms",
                    "Partially observable MDPs: belief states, history-based methods, LSTMs, Q-MDPs, direct solutions, and predictive state representations",
                    "Model-based reinforcement learning: connections to planning, model types and benefits, learned and Dyna-style models, latent-variable models, and implicit methods",
                    "Designing reinforcement-learning solutions for real-world problems"
                ]
            }
        ]
    },
    {
        id: "algorithms-for-data-science",
        group: "iit",
        name: "Algorithms for Data Science",
        sections: [
            {
                title: "Randomized methods and dimensionality reduction",
                topics: [
                    "Foundations of randomized methods and concentration inequalities",
                    "Randomized singular value decomposition: fundamentals and sampling techniques",
                    "Applications of randomized SVD to PCA and dimensionality reduction",
                    "Johnson-Lindenstrauss lemma for dimension reduction",
                    "Randomized methods for regression",
                    "Matrix sketching for machine learning"
                ]
            },
            {
                title: "Graphs, similarity search, and streaming",
                topics: [
                    "Spectral graph theory, graph-based clustering, and community detection",
                    "Graph-based ranking",
                    "Approximate nearest neighbors: locality-sensitive hashing and similarity search",
                    "MinHash, SimHash, and Bloom filters",
                    "Streaming algorithms: Count-Min Sketch, heavy hitters, and frequency moments",
                    "Reservoir sampling, graph streams, and streaming PCA"
                ]
            }
        ]
    },
    {
        id: "sequential-decision-making",
        group: "iit",
        name: "Sequential Decision Making",
        sections: [
            {
                title: "Online learning and optimization",
                topics: [
                    "Introduction to online learning and online machine learning",
                    "Halving algorithm, Perceptron, and Winnow",
                    "Regret and online learning with expert advice using the Hedge algorithm",
                    "Online linear optimization and online convex optimization"
                ]
            },
            {
                title: "Multi-armed bandits",
                topics: [
                    "Introduction to multi-armed bandits",
                    "Adversarial bandits and the EXP3 algorithm",
                    "Contextual multi-armed bandits and the EXP4 algorithm",
                    "Stochastic bandits: epsilon-greedy and explore-then-commit",
                    "Stochastic bandits: upper confidence bound and Thompson sampling",
                    "Linear bandits and the LinUCB algorithm"
                ]
            }
        ]
    },
    {
        id: "machine-learning",
        group: "iit",
        name: "Machine Learning",
        sections: [
            {
                title: "Foundations and mathematics",
                topics: [
                    "Introduction to statistical learning, notation, matrix algebra, and the machine-learning workflow",
                    "Parametric and non-parametric methods; supervised and unsupervised learning; regression and classification",
                    "Model accuracy, fit, prediction versus interpretability, overfitting, underfitting, and the bias-variance tradeoff",
                    "Calculus; linear algebra including least squares, eigenvalues and eigenvectors, symmetric matrices, and singular value decomposition",
                    "Unconstrained, convex, and constrained optimization; convex sets and functions; Lagrange multipliers",
                    "Probabilistic models, Bayes' theorem, exponential-family distributions, parameter estimation, maximum likelihood, Bayesian estimation, and expectation-maximization",
                    "Graph theory"
                ]
            },
            {
                title: "Regression and classification",
                topics: [
                    "Simple and multiple linear regression; least-squares estimation, normal equations, and batch and stochastic gradient descent",
                    "Bayesian linear regression; ridge, LASSO, polynomial, and other regularized regression",
                    "Qualitative predictors, interaction terms, nonlinear relationships, predictor selection, R-squared, model fit, and prediction",
                    "Regression diagnostics: residual analysis, influence and leverage, and model adequacy",
                    "Logistic and multinomial logistic regression as optimization problems",
                    "Classification with k-nearest neighbors, Naive Bayes, perceptrons, and generative and discriminative models",
                    "Classification performance: confusion matrix, precision, recall, and ROC curves",
                    "Support vector classifiers, support vector machines and kernels, and support vector regression"
                ]
            },
            {
                title: "Unsupervised learning",
                topics: [
                    "Representation learning with PCA, image-processing applications, and kernel PCA",
                    "Missing values and matrix completion",
                    "Clustering with K-means, kernel K-means, hierarchical clustering, and Gaussian mixture models"
                ]
            },
            {
                title: "Trees, ensembles, and neural networks",
                topics: [
                    "Feature engineering, well-posed machine-learning problems, data representation, and CRISP-DM",
                    "Decision trees: impurity measures, ID3, C4.5, CART, pruning, classification, strengths, and limitations",
                    "Ensemble learning: diverse learners, voting, error-correcting output codes, bagging, boosting, AdaBoost, and random forests",
                    "Artificial neural networks for multiclass classification and neural-network models in scikit-learn"
                ]
            },
            {
                title: "Practical work",
                topics: [
                    "End-to-end machine-learning projects with scikit-learn",
                    "Python data preparation and analysis with NumPy and pandas",
                    "Implementing regression, classification, support vector machines, decision trees, ensembles, and unsupervised learning with scikit-learn",
                    "Data preparation, visualization, feature extraction, and mini-project work"
                ]
            }
        ]
    },
    {
        id: "tools-in-data-science",
        group: "iit",
        name: "Tools in Data Science",
        sections: [
            {
                title: "Building and publishing data applications",
                topics: [
                    "Development tools and concepts for building models and applications",
                    "Deployment tools and concepts for publishing models and applications",
                    "Using large language models to streamline work and add capabilities to applications"
                ]
            },
            {
                title: "Data sourcing and exploration",
                topics: [
                    "Data collection, sampling methods and sampling distributions, and data case studies",
                    "Descriptive, predictive, and prescriptive analytics; the process of making sense of data",
                    "Observations, data types, data tabulation, and preparing data tables",
                    "Data exploration with measures of central tendency, distributions, and confidence intervals",
                    "Visualizing relationships between variables and calculating relationship metrics"
                ]
            },
            {
                title: "Data preparation",
                topics: [
                    "Data quality, cleaning, data imputation for missing values, noisy data, data integration, and entity identification",
                    "Data quality dimensions: accuracy, completeness, consistency, timeliness, believability, and interpretability",
                    "Feature engineering, data transformations, redundancy and correlation analysis, and dimensionality reduction with PCA, attribute selection, regression, log-linear models, and parametric methods",
                    "Data reduction with histograms, clustering, sampling, and data-cube aggregation",
                    "Normalization and discretization with binning, histograms, clustering, decision trees, and correlation analysis",
                    "Concept hierarchy generation for nominal data"
                ]
            },
            {
                title: "Statistical analysis and pattern mining",
                topics: [
                    "Multivariate data analysis with correlation, confidence intervals, and hypothesis tests",
                    "Hypothesis testing with null and alternative hypotheses, p-values, one- and two-tailed tests, Type I and Type II errors, and one- and two-sample Z-tests and t-tests",
                    "Nonparametric chi-square tests and one-way and two-way analysis of variance (ANOVA)"
                ]
            },
            {
                title: "Recommender systems and association mining",
                topics: [
                    "Frequent, closed, and maximal itemsets; association and correlation rules",
                    "Generating association rules with Apriori and other frequent-itemset mining methods",
                    "Pattern interestingness measured by support, confidence, lift, and cosine similarity",
                    "Collaborative filtering with user-based and item-based similarity"
                ]
            },
            {
                title: "Forecasting and visualization",
                topics: [
                    "Communicating findings through data visualizations and visual stories",
                    "Time-series fundamentals, time zones, period arithmetic, and moving-window functions",
                    "Time-series trend, seasonal, cyclical, and irregular components; forecasting accuracy",
                    "Simple and weighted moving averages; single, double (Holt), and triple (Holt-Winters) exponential smoothing",
                    "Regression forecasting; autoregressive, moving-average, ARMA, ARIMA, and ARIMAX models",
                    "Stationary and non-stationary series; forecast evaluation with RMSE and MAPE"
                ]
            }
        ]
    },
    {
        id: "algorithm-design",
        group: "iit",
        name: "Algorithm Design",
        sections: [
            {
                title: "Algorithm analysis and programming foundations",
                topics: [
                    "Time and space complexity and asymptotic notations",
                    "Recursion and mathematical analysis of non-recursive and recursive algorithms; recurrence relations and their solutions",
                    "Sparse-matrix representations, pointers and arrays of pointers, dynamic memory allocation functions, structures, and arrays of structures",
                    "Exhaustive search and problem reduction"
                ]
            },
            {
                title: "Data structures",
                topics: [
                    "Arrays, hashing, and union-find data structures",
                    "Singly linked lists and chains; doubly linked lists, circular lists, and lists with header nodes",
                    "Linked-list operations and applications, including polynomial representation",
                    "Stacks and queues with array and linked representations; linked stacks and linked queues",
                    "Circular queues, priority queues and their representations, double-ended queues, and input- or output-restricted queues",
                    "Expression evaluation and infix, postfix, and prefix expression conversions",
                    "Tree representations, binary trees, expression trees, traversals, additional tree operations, and threaded binary trees",
                    "Binary search trees: searching, insertion, and deletion; AVL trees, red-black trees, and 2-3 trees",
                    "Binary heaps and heap operations"
                ]
            },
            {
                title: "Sorting, searching, and string matching",
                topics: [
                    "Selection sort, bubble sort, insertion sort, merge sort, quicksort, counting sort, and heapsort",
                    "Linear (sequential) search and binary search",
                    "Brute-force string matching, Horspool's algorithm, and the Boyer-Moore algorithm",
                    "Space-time tradeoffs and input enhancement in string matching"
                ]
            },
            {
                title: "Graph algorithms and optimization",
                topics: [
                    "Graph representations; depth-first search, breadth-first search, and topological sorting",
                    "Warshall's and Floyd's algorithms",
                    "Minimum spanning trees with Prim's and Kruskal's algorithms; shortest paths with Dijkstra's algorithm",
                    "Network flows and linear programming"
                ]
            },
            {
                title: "Algorithmic design strategies",
                topics: [
                    "Greedy algorithms",
                    "Divide and conquer: multiplication of large integers and Strassen's matrix multiplication",
                    "Decrease and conquer with insertion sort; transform and conquer with presorting, binary search trees, and heapsort",
                    "Dynamic programming: binomial coefficients and knapsack using bottom-up and memory-function methods",
                    "Huffman trees and coding",
                    "Backtracking: n-Queens, Hamiltonian circuit, and subset-sum problems",
                    "Branch and bound: assignment, knapsack, and traveling salesperson problems",
                    "Coping with algorithmic limitations; definitions of P, NP, and NP-complete problems"
                ]
            }
        ]
    },
    {
        id: "probability-and-optimization",
        group: "iit",
        name: "Probability and Optimization",
        sections: [
            {
                title: "Probability and random variables",
                topics: [
                    "Axiomatic probability, sum and product rules, independent events, conditional probability, and Bayes' theorem",
                    "Discrete and continuous random variables; probability mass, density, and cumulative distribution functions",
                    "Expectation, mean, variance, moment-generating functions, and inequalities",
                    "Binomial, Poisson, Gamma, exponential, chi-square, and normal distributions"
                ]
            },
            {
                title: "Multiple random variables and models",
                topics: [
                    "Joint distributions, independence and dependence, and functions of one or more random variables",
                    "Functions of one- and two-dimensional random variables and transformations using Jacobians",
                    "Jointly Gaussian random variables, covariance, and correlation",
                    "Averages of random variables, limit theorems, and the central limit theorem",
                    "Probability models for data, including height and weight measurements and IPL powerplay data; histograms and approximate distributions"
                ]
            },
            {
                title: "Stochastic processes and statistical inference",
                topics: [
                    "Random processes and Markov chains; transition matrices",
                    "Sampling theory",
                    "Point and interval estimation, maximum-likelihood estimation, and Bayesian estimation",
                    "Hypothesis testing: significance levels, critical regions, test power, and Type I and Type II errors",
                    "One- and two-sample Z-tests and t-tests; chi-square tests"
                ]
            },
            {
                title: "Gradients and continuous optimization",
                topics: [
                    "Gradients of scalar- and vector-valued functions, matrix-gradient identities, and useful gradient-computation rules",
                    "Backpropagation and automatic differentiation",
                    "Optimization, convex sets, and convex functions",
                    "Gradient-descent optimization",
                    "Constrained optimization and Lagrange multipliers"
                ]
            },
            {
                title: "Linear programming and allocation models",
                topics: [
                    "Linear-programming problem formulation and standard form",
                    "Graphical solutions, the simplex method, and the Big M method",
                    "Transportation problem formulation and optimal solutions; balanced and unbalanced problems and degeneracy",
                    "Assignment problems and the Hungarian method"
                ]
            },
            {
                title: "Network analysis",
                topics: [
                    "Graphs, networks, and flows; sources, sinks, and minimum-cost flow models",
                    "Maximum flow and the max-flow min-cut theorem",
                    "Critical Path Method (CPM) and PERT networks"
                ]
            },
            {
                title: "Inventory and dynamic programming",
                topics: [
                    "Inventory fundamentals and single-item deterministic models",
                    "Purchase-inventory models with one price, price breaks, and multiple price breaks",
                    "Dynamic programming, forward and backward recursions, and Bellman's principle of optimality",
                    "Equipment-replacement, allocation, and inventory models"
                ]
            },
            {
                title: "Decision theory and game theory",
                topics: [
                    "Decision-making under certainty with the Analytic Hierarchy Process (AHP)",
                    "Decision-making under risk with decision trees, expected-value criteria, and variations of expected-value criteria",
                    "Decision-making under uncertainty with the Laplace, minimax, Savage, and Hurwicz criteria",
                    "Two-person zero-sum games; maximin and minimax pure strategies and optimal solutions",
                    "Mixed-strategy games, including 2 x 2, 2 x n, and m x 2 games"
                ]
            },
            {
                title: "Heuristics and approximation algorithms",
                topics: [
                    "Approximation algorithms for the traveling salesperson problem and the vertex-cover problem"
                ]
            }
        ]
    },
    {
        id: "discrete-mathematics",
        group: "manipal",
        name: "Discrete Mathematics",
        sections: [
            {
                title: "Logic, proofs, and sets",
                topics: [
                    "Propositions and truth values; logical connectives including negation, conjunction, disjunction, implication, and biconditional; well-formed formulas and truth tables",
                    "Logical equivalence, tautologies, contradictions, tautological implication, and laws of propositional logic",
                    "Predicates and quantifiers; rules of inference; conjunctive and disjunctive normal forms",
                    "Direct and conditional proofs, proof by contradiction, and quantifier inference",
                    "Countable and uncountable sets; Cantor's diagonalization"
                ]
            },
            {
                title: "Induction and recursion",
                topics: [
                    "Mathematical induction, strong induction, and the well-ordering principle",
                    "Recursive definitions and structural induction",
                    "Recurrence relations and recursive problem solving, including Fibonacci numbers, Tower of Hanoi, lines-in-a-plane and pizza-cutting problems, and the Josephus problem"
                ]
            },
            {
                title: "Counting and combinatorics",
                topics: [
                    "Sum and product rules; the pigeonhole principle",
                    "Permutations and combinations, including generalized cases; binomial coefficients and lexicographic ordering",
                    "Generating functions, including partition-generating functions, and the inclusion-exclusion principle",
                    "Integer partitions and compositions; Ferrers diagrams, conjugate partitions, and restricted partitions"
                ]
            },
            {
                title: "Relations, lattices, and Boolean algebra",
                topics: [
                    "Binary and n-ary relations; reflexive, symmetric, antisymmetric, and transitive properties",
                    "Closures of relations, equivalence relations, partial and total orderings, and chains",
                    "Lattices, greatest lower and least upper bounds, lattice operations, and duality",
                    "Distributive and complemented lattices; Boolean lattices, Boolean algebra, Boolean functions, and De Morgan's laws"
                ]
            },
            {
                title: "Graphs and trees",
                topics: [
                    "Graph definitions and properties: vertices, edges, degrees, walks, trails, paths, cycles, and subgraphs",
                    "Graph isomorphism, connected components, bipartite graphs, distance, eccentricity, radius, and diameter",
                    "Eulerian graphs and Hamiltonian paths and cycles",
                    "Trees, tree properties, centers, and spanning trees; shortest paths and Dijkstra's algorithm"
                ]
            },
            {
                title: "Algebraic structures",
                topics: [
                    "Binary operations and algebraic structures; groupoids, quasigroups, semigroups, and monoids",
                    "Groups, including Abelian and cyclic groups, groups of numbers, modular arithmetic, and invertible matrices; identity, inverses, and group order",
                    "Subgroups, subgroup intersections and products, cosets, Lagrange's theorem, normal subgroups, and quotient groups",
                    "Group homomorphisms and isomorphisms; centers, centralizers, and congruence relations",
                    "Euclidean and extended Euclidean algorithms, modular exponentiation and inverses, Lucas's theorem for binomial coefficients, and primality testing"
                ]
            }
        ]
    },
    {
        id: "automata-theory-compiler-design",
        group: "manipal",
        name: "Automata Theory & Compiler Design",
        sections: [
            {
                title: "Languages and finite automata",
                topics: [
                    "Grammars, alphabets, strings, languages, and deterministic finite automata",
                    "Nondeterministic finite automata, equivalence with deterministic automata, and state minimization",
                    "Regular expressions and regular grammars; equivalence with regular languages",
                    "Pumping lemmas and the pigeonhole principle for proving languages are not regular or context-free"
                ]
            },
            {
                title: "Context-free languages and computation",
                topics: [
                    "Context-free grammars, leftmost and rightmost derivations, parse trees, and ambiguity",
                    "Pushdown automata and the correspondence between pushdown automata and context-free languages",
                    "Turing machines, variants of Turing machines, and the Church-Turing thesis",
                    "Decidability, undecidable problems, reductions, and proofs of undecidability",
                    "Time and space complexity, polynomial-time reductions, P, NP, and NP-completeness"
                ]
            },
            {
                title: "Compiler foundations and lexical analysis",
                topics: [
                    "Compiler construction, compiler evolution, front-end and back-end phases, and the HLL-to-intermediate-to-target-code pipeline",
                    "Compilation environments: preprocessors, linkers, loaders, and Flex/Bison tools",
                    "Tokens, lexemes, input buffering, transition diagrams, and scanner implementation with Flex"
                ]
            },
            {
                title: "Parsing and semantic analysis",
                topics: [
                    "Grammar properties including nullable and unit productions; left-recursion elimination and left factoring",
                    "Recursive-descent and predictive parsing; FIRST and FOLLOW sets, LL(1), and non-recursive predictive parsers",
                    "Operator-precedence and bottom-up shift-reduce parsing",
                    "LR(0), SLR(1), LR(1), and LALR(1) parsers; parsing tables, conflicts, precedence, and associativity; parser implementation with Bison",
                    "Syntax-directed definitions and translation; inherited and synthesized attributes, dependency graphs, evaluation order, and S-attributed and L-attributed definitions",
                    "Semantic rules with controlled side effects",
                    "Type checking, type systems, type inference, overloading, polymorphism, and expression evaluation"
                ]
            },
            {
                title: "Symbol tables and intermediate representations",
                topics: [
                    "Symbol-table design, hashing, nested scopes, and lookup",
                    "Memory layout and allocation, activation records, and parameter passing",
                    "Abstract syntax trees, directed acyclic graphs, value numbering, and three-address code; expression and control-flow implementation in nanoC",
                    "Quadruples, triples, static single assignment, array address computation, declarations, and storage layout",
                    "Boolean expressions, short-circuit evaluation, backpatching, control-flow translation, and procedure calls"
                ]
            },
            {
                title: "Optimization, code generation, and runtime",
                topics: [
                    "Control-flow graphs and basic blocks; common-subexpression elimination, copy propagation, dead-code elimination, constant folding, and peephole optimization",
                    "Reaching definitions, liveness analysis, loop-invariant code motion, induction variables, and global and interprocedural optimization",
                    "Target-code generation, instruction selection and scheduling, graph-coloring register allocation, assembly translation, and calling conventions",
                    "Code-generator inputs, target-machine models, instruction costs, and next-use information",
                    "Garbage collection, JIT compilation and profiling, parallelizing compilers, SIMD/MIMD, domain-specific compilers, LLVM, and AI-assisted compilation"
                ]
            }
        ]
    },
    {
        id: "software-engineering-testing-cloud-devops",
        group: "manipal",
        name: "Software Engineering, Testing, Cloud & DevOps",
        sections: [
            {
                title: "Software lifecycle, requirements, and design",
                topics: [
                    "Software development processes and lifecycle; functional and non-functional requirements",
                    "Waterfall and extended Waterfall, Rapid Application Development, Agile, and Spiral lifecycle models; comparison of life-cycle models",
                    "Requirements engineering and scenario-, class-, behavior-, pattern-, web-, and mobile-based requirements modeling; SRS and case-study SRS",
                    "Software conceptual design, usability, architecture and modeling, quality, and evaluation",
                    "Design approaches, cohesion and coupling, layered modules, structured analysis and design (SA/SD), data-flow diagrams, and structured design",
                    "Object-oriented fundamentals and OOAD methodology; SOLID principles",
                    "UML use-case, class, interaction, activity, state-chart, package, component, and deployment diagrams; Rational Rose and StarUML",
                    "Architectural, pattern-based, component-level, user-interface, and data design; code generation and project implementation",
                    "Program comprehension and debugging; code review and software documentation"
                ]
            },
            {
                title: "Software testing and verification",
                topics: [
                    "Testing motivation, lifecycle, terminology, and processes",
                    "Unit testing and test automation with JUnit and NUnit; black-box and white-box testing strategies for conventional applications",
                    "Graph-based testing, graph algorithms, structural graph coverage, and data-flow testing",
                    "Design, integration, and specification testing; finite-state-machine and classical source-code coverage",
                    "Logic coverage, clause and predicate criteria, SMT solvers, symbolic execution, and concolic testing",
                    "Requirements-based functional testing and input-space partitioning",
                    "Regular-expression and control-flow-graph (CFG) testing; mutation testing, mutation operators, and testing-tool comparisons",
                    "Object-oriented integration, object-oriented faults, and coupling-based coverage",
                    "Testing web and mobile applications, including client-side and server-side testing",
                    "Review techniques, program-analysis tools, regression testing, software quality metrics, non-functional testing, and test-driven development",
                    "Software configuration management and risk management"
                ]
            },
            {
                title: "Cloud foundations, virtualization, and security",
                topics: [
                    "Cloud computing evolution, characteristics, comparison with traditional computing, benefits, challenges, business impact, and security",
                    "Cloud infrastructure and services from Amazon Web Services, Google, Microsoft Azure, and open-source platforms",
                    "Public, private, community, and hybrid deployment models; IaaS, PaaS, and SaaS",
                    "Service-oriented architecture principles and REST services",
                    "Virtualization concepts, taxonomies, machine reference models, and hardware-level virtualization",
                    "Virtual machines and Type 1 and Type 2 hypervisors; hardware-assisted, full, partial, and para-virtualization",
                    "Compute, storage, and network virtualization; resource-management and scheduling policies and mechanisms",
                    "Business continuity, fault tolerance, replication methods, and disaster recovery",
                    "Cloud security: confidentiality, integrity, availability, virtual-machine security, access control, and identity management",
                    "Governance, privacy laws and compliance, and risk assessment"
                ]
            },
            {
                title: "DevOps, microservices, and infrastructure",
                topics: [
                    "DevOps principles, lifecycle, practices, benefits, and integration with Agile",
                    "Microservices architecture, service boundaries and communication, and comparison with monolithic systems",
                    "GitHub and version-control repositories, branching, merging, and collaboration workflows",
                    "Application containerization with Docker: lifecycle and commands, Docker Hub, Dockerfiles, images, volumes, networking, Docker Compose, and multi-container setups",
                    "Infrastructure as Code concepts, tools, and paradigms",
                    "Kubernetes architecture and components, commands, namespaces, Pods, ReplicaSets, deployments, update strategies, Services, ingress, ConfigMaps, and Secrets",
                    "Configuration management and automation with Ansible: architecture, master/slave setup, playbooks, modules, Vault, notifications, handlers, and roles"
                ]
            },
            {
                title: "Continuous delivery and operations",
                topics: [
                    "Continuous integration, automated code builds, integration triggers, and testing; Jenkins jobs, scheduling, pipelines, Jenkinsfiles, and web-application builds",
                    "Continuous delivery and deployment pipelines: build, test, package, and deploy stages; artifact and container-image management and deployment verification",
                    "Release and deployment strategies and environment promotion",
                    "System and application monitoring, performance metrics, logging, and log aggregation; Prometheus metrics and Grafana visualization",
                    "Observability, metric-log correlation, alerting, troubleshooting, and root-cause analysis",
                    "End-to-end deployment with Docker and Kubernetes; Ansible playbooks for configuring application servers",
                    "AI in the DevOps lifecycle: AI tools, AI-driven testing, and predictive analytics",
                    "Production Cloud and DevOps adoption, enterprise integration, common failure modes, and end-to-end delivery"
                ]
            }
        ]
    },
    {
        id: "artificial-intelligence",
        group: "iit",
        name: "Artificial Intelligence",
        sections: [
            {
                title: "Foundations and intelligent agents",
                topics: [
                    "The Turing test, Winograd Schema Challenge, history and state of the art of artificial intelligence",
                    "How agents should act; mapping percept sequences to actions; agents and environments",
                    "Agent programs and structures: simple reflex, model-based, goal-based, utility-based, and learning agents",
                    "Agent behavior and properties; characteristics of the environments in which agents operate"
                ]
            },
            {
                title: "Problem solving and search",
                topics: [
                    "Problem formulation as state-space search; state-space representations, production systems, and problem characteristics",
                    "Uninformed search: breadth-first, depth-first, depth-limited, iterative-deepening, and uniform-cost search",
                    "Heuristic search: hill climbing and variants, local-optimum avoidance, best-first search, and A*",
                    "A* admissibility and monotonicity; memory-efficient A* variants; sequence alignment",
                    "Population-based and emergent search: genetic algorithms, ant colony optimization, and stochastic local search",
                    "Adversarial search with minimax, alpha-beta pruning, and SSS*"
                ]
            },
            {
                title: "Planning, reasoning, and knowledge",
                topics: [
                    "Automated planning with goal-stack and partial-order planning; goal trees and AO* problem decomposition",
                    "Pattern-directed inference, forward-chaining inference engines, and the Rete algorithm",
                    "Constraint processing with backtracking and arc consistency; combining search and reasoning, the Waltz algorithm, and model-based diagnosis",
                    "Knowledge-based agents and the Wumpus World: environment specification, action, and reasoning",
                    "Propositional logic, theorem proving, logic-based agents, simple facts, instances, ISA relationships, and compatible functions and predicates",
                    "Predicate-calculus knowledge representation, ontological engineering, and the knowledge-engineering process",
                    "Probability and Bayes' rule; expert-system shells and knowledge acquisition"
                ]
            },
            {
                title: "Explainable and responsible AI",
                topics: [
                    "Pre-model interpretability: exploratory data analysis, feature engineering, model validation and evaluation",
                    "Model and classification visualization; traditional interpretable algorithms, scoring systems, and rule-based techniques",
                    "Interpretable versus explainable algorithms; ensemble-based explainable models",
                    "Post-hoc interpretability and explanations",
                    "Explainable deep learning: neural-network visualization, transformer interpretability, intrinsic methods, perturbation methods, and gradient and backpropagation explanations",
                    "Fairness metrics, bias mitigation, and interpretability across application areas"
                ]
            }
        ]
    },
    {
        id: "linear-algebra",
        group: "manipal",
        name: "Linear Algebra",
        sections: [
            {
                title: "Matrices and linear systems",
                topics: [
                    "Vectors and matrices; systems of linear equations; determinants",
                    "Cramer's rule, row and column operations, echelon forms, Gaussian elimination, and solutions of linear systems",
                    "Matrix rank, invertibility, inverse matrices, elementary matrices, and solving systems by matrix methods"
                ]
            },
            {
                title: "Vector spaces and linear transformations",
                topics: [
                    "Vector spaces and their properties; linear dependence and independence",
                    "Bases, dimension, rank, null spaces, and the rank-nullity theorem",
                    "Linear mappings and transformations; ordered bases and matrix representations",
                    "Images and kernels of linear transformations; finding bases for images and kernels",
                    "Equivalent and similar matrices; affine subspaces and affine mappings"
                ]
            },
            {
                title: "Inner products and orthogonality",
                topics: [
                    "Lengths, angles, inner products, and norms",
                    "Orthogonality and orthonormal bases; projections using inner products",
                    "Gram-Schmidt orthogonalization; orthogonal transformations and rotations"
                ]
            },
            {
                title: "Eigenvalues and matrix decompositions",
                topics: [
                    "Eigenvalues, eigenvectors, characteristic equations, and diagonalization",
                    "The Cayley-Hamilton theorem and the power method",
                    "LU factorization, QR factorization with Gram-Schmidt, and singular value decomposition (SVD)",
                    "Singular values and singular vectors; applications of matrix decompositions"
                ]
            }
        ]
    },
    {
        id: "calculus",
        group: "manipal",
        name: "Calculus",
        sections: [
            {
                title: "Functions and differentiation",
                topics: [
                    "Functions of several variables and their visualization; limits and continuity",
                    "Partial derivatives, directional derivatives, and the gradient",
                    "Steepest ascent and descent; tangent planes and tangent hyperplanes",
                    "Critical points, higher-order partial derivatives, Hessian matrices, and local extrema",
                    "Differentiability of multivariable functions",
                    "Total derivatives, the chain rule, implicit differentiation, and total differentials",
                    "Approximate changes and error estimates using total differentials",
                    "Homogeneous functions and Euler's theorem, including its second-order corollary"
                ]
            },
            {
                title: "Multiple integration",
                topics: [
                    "Double and triple integrals; iterated integrals and changing the order of integration",
                    "Jacobians and change of variables in multiple integrals",
                    "Polar, cylindrical, and spherical coordinates",
                    "Applications of double and triple integrals to areas, volumes, and moments of inertia"
                ]
            },
            {
                title: "Sequences and series",
                topics: [
                    "Convergence and divergence of sequences and infinite series",
                    "Geometric, integral, p-series, harmonic, comparison, ratio, and root tests",
                    "Alternating series; absolute and conditional convergence",
                    "Power series and intervals of convergence"
                ]
            },
            {
                title: "Beta and Gamma functions",
                topics: [
                    "Definitions and properties of the Beta and Gamma functions",
                    "The Beta-Gamma relation and the duplication formula"
                ]
            },
            {
                title: "Differential equations",
                topics: [
                    "Higher-order linear homogeneous and nonhomogeneous differential equations",
                    "Existence and uniqueness; linear combinations and independence of solutions; the Wronskian",
                    "Differential operators and their properties; solving constant-coefficient equations",
                    "Particular solutions using inverse differential operators, undetermined coefficients, and variation of parameters"
                ]
            },
            {
                title: "Laplace transforms",
                topics: [
                    "Laplace transforms and their properties, including derivatives, integrals, and periodic functions",
                    "Unit-step functions and Heaviside shifting",
                    "Inverse Laplace transforms using partial fractions and convolution",
                    "Applications of Laplace transforms to differential and integral equations"
                ]
            }
        ]
    },
    {
        id: "numerical-methods",
        group: "manipal",
        name: "Numerical Methods",
        sections: [
            {
                title: "Errors and root finding",
                topics: [
                    "Approximation error, percentage error, convergence, and prescribed tolerances",
                    "Root finding with bisection, regula falsi, and fixed-point iteration",
                    "Newton-Raphson method, including finding multiple roots"
                ]
            },
            {
                title: "Interpolation and numerical differentiation",
                topics: [
                    "Finite differences and difference tables",
                    "Newton-Gregory forward and backward interpolation",
                    "Lagrange interpolation, Newton's divided differences, and inverse interpolation",
                    "Extrapolation and numerical differentiation from interpolating polynomials"
                ]
            },
            {
                title: "Numerical integration and differential equations",
                topics: [
                    "Newton-Cotes quadrature, the trapezoidal rule, and Simpson's one-third and three-eighths rules",
                    "Numerical solutions of initial-value problems using Taylor-series, Euler, and modified Euler methods",
                    "Second- and fourth-order Runge-Kutta methods"
                ]
            }
        ]
    },
    {
        id: "parallel-computing",
        group: "manipal",
        name: "Parallel Computing",
        sections: [
            {
                title: "Parallelism and performance",
                topics: [
                    "Parallelism and Flynn's forms of parallel architecture: SISD, SIMD, MISD, and MIMD",
                    "Moore's Law, multicore processors, Amdahl's Law, speedup, and performance",
                    "The PRAM architecture model"
                ]
            },
            {
                title: "Shared- and distributed-memory programming",
                topics: [
                    "Shared-memory and distributed-memory programming paradigms",
                    "OpenMP introduction, program constructs, execution model, and directives",
                    "MPI fundamentals, point-to-point communication, and collective communication"
                ]
            },
            {
                title: "GPU programming with CUDA",
                topics: [
                    "Modern GPU architecture",
                    "Kernel functions, thread organization, and CUDA program structure",
                    "Transparent scalability and synchronization",
                    "GPU memory organization and CUDA memory optimizations"
                ]
            }
        ]
    },
    {
        id: "speech-technology",
        group: "iit",
        name: "Speech Technology",
        sections: [
            {
                title: "Signal processing and acoustic features",
                topics: [
                    "Signals and systems review; continuous- and discrete-time signals and transforms",
                    "Discrete Fourier transform, autocorrelation, and cross-correlation",
                    "Acoustic feature analysis of speech; Gaussian mixture models (GMMs), universal background models (UBM-GMMs), and singular value decomposition"
                ]
            },
            {
                title: "Speech recognition, synthesis, and diarization",
                topics: [
                    "History and foundations of automatic speech recognition (ASR) and text-to-speech (TTS)",
                    "ASR components: acoustic modeling, pronunciation lexicons, and n-gram language models",
                    "Hidden Markov models for ASR, TTS, and speaker diarization; monophone and triphone acoustic models",
                    "Information-bottleneck-based clustering for speaker diarization"
                ]
            },
            {
                title: "Neural and end-to-end speech systems",
                topics: [
                    "Neural acoustic modeling with hybrid DNN, CNN, and TDNN architectures",
                    "Connectionist Temporal Classification (CTC) and recurrent neural network encoder-decoder approaches for ASR and TTS",
                    "End-to-end transformer architectures for ASR and TTS, including open problems and applications"
                ]
            },
            {
                title: "Speaker technologies and speech applications",
                topics: [
                    "Speaker recognition and verification with i-vectors and x-vectors; x-vector-based diarization",
                    "Speaker adaptation with i-vectors, x-vectors, and s-vectors",
                    "Code-switched speech recognition and speech translation",
                    "Speech synthesis approaches: unit selection, statistical parametric synthesis (HTS), singing voice synthesis, voice conversion, and generic voice synthesis"
                ]
            }
        ]
    },
    {
        id: "natural-language-processing",
        group: "iit",
        name: "Natural Language Processing",
        sections: [
            {
                title: "Language foundations and text processing",
                topics: [
                    "Challenges and levels of natural-language processing; linguistic fundamentals",
                    "Text normalization, tokenization, stop-word removal, stemming, lemmatization, and morphological analysis",
                    "English morphology, finite-state morphological parsing and transducers, regular expressions, and edit distance",
                    "N-gram language models, language-model evaluation, and smoothing techniques"
                ]
            },
            {
                title: "Classification, sequence labeling, and semantics",
                topics: [
                    "English word classes, part-of-speech tagging, and named-entity recognition",
                    "Sequence labeling and sequence models with hidden Markov models, maximum entropy Markov models, and conditional random fields",
                    "Text classification and sentiment analysis with Naive Bayes, logistic regression, and k-nearest neighbors; clustering",
                    "Distributional and vector semantics; Word2Vec, GloVe, and other word embeddings",
                    "Discourse processing, anaphora and coreference resolution, and discourse connectives"
                ]
            },
            {
                title: "Syntax and parsing",
                topics: [
                    "Formal grammars of English and context-free grammars",
                    "Constituency and dependency parsing; parsing algorithms and statistical parsing",
                    "Logical semantics and semantic role labeling"
                ]
            },
            {
                title: "Neural NLP, transformers, and language models",
                topics: [
                    "Neural networks and neural language models; recurrent neural networks, LSTMs, and GRUs",
                    "Contextualized embeddings and language models, including TagLM, ELMo, and ULMFiT",
                    "Attention mechanisms, transformers, self-attention, multi-head attention, subword tokenization, and positional encoding",
                    "Pretrained language models, including BERT, GPT, and T5; fine-tuning, transfer learning, domain adaptation, and masked language models"
                ]
            },
            {
                title: "Large language models and generation",
                topics: [
                    "Large language models and parameter-efficient fine-tuning with prefix methods, LoRA, and QLoRA",
                    "Prompting, in-context learning, instruction fine-tuning, emergent behavior, RLHF, and DPO",
                    "Natural-language generation and decoding with greedy search, random sampling, top-k, top-p, and speculative sampling"
                ]
            },
            {
                title: "Applications, evaluation, and responsible NLP",
                topics: [
                    "Question answering, summarization, natural-language inference, fact-checking, machine translation, text generation, and retrieval-augmented generation",
                    "Model explainability with attention maps, attention flow and rollout, and integrated gradients",
                    "Evaluation metrics, challenges, ethics, cultural considerations, privacy, fairness, and bias in NLP",
                    "PyTorch-based text preprocessing, sentiment analysis, named-entity recognition, and summarization; Hugging Face fine-tuning for NLP tasks"
                ]
            },
            {
                title: "Conversational AI",
                topics: [
                    "Conversational AI components and rule-based, machine-learning-based, and hybrid chatbot architectures",
                    "Sequence-to-sequence dialogue models and their limitations; attention and transformer-based dialogue with BERT, GPT, and T5",
                    "Dialogue management, intent recognition, and slot filling",
                    "Context handling and multi-turn dialogue; custom natural-language-understanding pipelines and API integration",
                    "Speech-to-text and text-to-speech integration; conversational AI evaluation, end-to-end development, and deployment"
                ]
            }
        ]
    }
];
