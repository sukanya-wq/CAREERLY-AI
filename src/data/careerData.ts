import { CareerProfile } from '../types';

export const CAREER_PROFILES: CareerProfile[] = [
  {
    id: 'ai-ml-engineer',
    title: 'AI/ML Engineer',
    category: 'Artificial Intelligence',
    description: 'Design, train, and deploy machine learning models and generative AI systems to solve complex automation and intelligence problems.',
    salaryRange: '$125,000 - $190,000',
    demandScore: 98,
    requiredSkills: [
      { name: 'Python', weight: 5 },
      { name: 'PyTorch / TensorFlow', weight: 5 },
      { name: 'Machine Learning', weight: 5 },
      { name: 'Deep Learning', weight: 4 },
      { name: 'Vector Databases', weight: 4 },
      { name: 'LLM Prompt Engineering', weight: 4 },
      { name: 'MLOps & Deployment', weight: 3 }
    ],
    keyResponsibilities: [
      'Develop and fine-tune state-of-the-art machine learning models',
      'Build RAG (Retrieval-Augmented Generation) pipelines and agentic workflows',
      'Optimize model inference speed, quantization, and memory footprints',
      'Collaborate with data engineers to build scalable training data pipelines'
    ],
    entryRequirements: [
      'Strong proficiency in Python and numerical libraries (NumPy, Pandas)',
      'Solid foundation in linear algebra, probability, and statistics',
      'Experience building at least one end-to-end ML model or LLM application',
      'Familiarity with cloud platforms (AWS, GCP) and containerization (Docker)'
    ],
    builtInQuestions: [
      {
        id: 'aiml-1',
        question: 'Which loss function is commonly used for multi-class classification problems in neural networks?',
        options: ['Mean Squared Error (MSE)', 'Categorical Cross-Entropy', 'Hinge Loss', 'Huber Loss'],
        correctAnswerIndex: 1,
        explanation: 'Categorical Cross-Entropy measures the performance of a classification model whose output is a probability value between 0 and 1.',
        skillTag: 'Deep Learning'
      },
      {
        id: 'aiml-2',
        question: 'What is the primary purpose of attention mechanisms in Transformer architectures?',
        options: [
          'To reduce the number of model weights',
          'To allow the model to weigh different parts of the input sequence dynamically when predicting each token',
          'To replace gradient descent optimization',
          'To accelerate batch normalization'
        ],
        correctAnswerIndex: 1,
        explanation: 'Attention mechanisms allow models to focus on relevant context regardless of its distance in the input sequence.',
        skillTag: 'LLM Prompt Engineering'
      },
      {
        id: 'aiml-3',
        question: 'Which of the following techniques helps mitigate overfitting in deep neural networks?',
        options: ['Dropout regularization', 'Increasing learning rate infinitely', 'Removing validation datasets', 'Using smaller batch sizes only'],
        correctAnswerIndex: 0,
        explanation: 'Dropout randomly zeroes out a subset of activations during training, preventing co-adaptation of features.',
        skillTag: 'Machine Learning'
      },
      {
        id: 'aiml-4',
        question: 'What is the role of an embedding model in RAG architectures?',
        options: [
          'To encrypt user prompts for security',
          'To convert text chunks and queries into dense numerical vectors for semantic similarity search',
          'To compress the final response text',
          'To translate languages'
        ],
        correctAnswerIndex: 1,
        explanation: 'Embeddings capture semantic meaning, allowing vector databases to retrieve relevant documents by cosine similarity.',
        skillTag: 'Vector Databases'
      },
      {
        id: 'aiml-5',
        question: 'Which Python library is industry-standard for tensor computation and GPU-accelerated deep learning?',
        options: ['Django', 'PyTorch', 'Flask', 'BeautifulSoup'],
        correctAnswerIndex: 1,
        explanation: 'PyTorch is widely adopted for research and production deep learning systems.',
        skillTag: 'Python'
      },
      {
        id: 'aiml-6',
        question: 'What does MLOps stand for and what is its primary goal?',
        options: [
          'Machine Learning Operations; standardizing and streamlining lifecycle management of ML models in production',
          'Multi-Layer Optimization; speeding up SQL queries',
          'Mobile Local Output Processing; reducing phone battery drain',
          'Memory Leak Operational Protection; debugging C++ code'
        ],
        correctAnswerIndex: 0,
        explanation: 'MLOps combines ML, DevOps, and Data Engineering to deploy and monitor models reliably.',
        skillTag: 'MLOps & Deployment'
      },
      {
        id: 'aiml-7',
        question: 'What is gradient descent?',
        options: [
          'A database backup routine',
          'An optimization algorithm used to minimize the loss function by iteratively moving in the direction of steepest descent',
          'A method to visualize decision trees',
          'A data cleaning script'
        ],
        correctAnswerIndex: 1,
        explanation: 'Gradient descent updates model weights iteratively using the gradients of the loss function.',
        skillTag: 'Machine Learning'
      },
      {
        id: 'aiml-8',
        question: 'What is tokenization in Natural Language Processing?',
        options: [
          'Generating cryptocurrency tokens',
          'Converting raw text strings into smaller units (tokens like words or subwords) for model input',
          'Authenticating user session tokens',
          'Compiling Python bytecode'
        ],
        correctAnswerIndex: 1,
        explanation: 'Tokenizers break text into tokens which are then mapped to integer IDs.',
        skillTag: 'LLM Prompt Engineering'
      },
      {
        id: 'aiml-9',
        question: 'Which vector database metric measures the angle between two vectors regardless of magnitude?',
        options: ['Euclidean Distance', 'Cosine Similarity', 'Manhattan Distance', 'Variance'],
        correctAnswerIndex: 1,
        explanation: 'Cosine similarity measures orientation rather than magnitude, ideal for semantic text embeddings.',
        skillTag: 'Vector Databases'
      },
      {
        id: 'aiml-10',
        question: 'What is fine-tuning in the context of Large Language Models?',
        options: [
          'Adjusting monitor brightness',
          'Training a pre-trained model on a specialized downstream dataset to adapt its style, format, or domain knowledge',
          'Deleting unnecessary prompt history',
          'Minimizing CSS file size'
        ],
        correctAnswerIndex: 1,
        explanation: 'Fine-tuning modifies model weights via supervised training on specific task examples.',
        skillTag: 'Deep Learning'
      }
    ],
    defaultProjects: [
      {
        id: 'p-aiml-1',
        title: 'Enterprise RAG Document Intelligence Engine',
        problem: 'Company knowledge bases are scattered across PDFs and wikis, making internal search tedious.',
        difficulty: 'Advanced',
        skills: ['Python', 'Vector Databases', 'LLM Prompt Engineering'],
        techStack: ['Python', 'LangChain', 'ChromaDB', 'FastAPI', 'React'],
        milestones: ['PDF parsing & chunking pipeline', 'Vector embedding storage', 'Semantic retrieval query engine', 'Chat interface with citation display'],
        expectedOutput: 'Fully functional RAG web app answering queries with source document citations.',
        portfolioValue: 'Demonstrates modern GenAI engineering and vector database integration.'
      },
      {
        id: 'p-aiml-2',
        title: 'Autonomous Multi-Agent Research Assistant',
        problem: 'Researchers spend hours synthesizing market reports and competitor analyses.',
        difficulty: 'Advanced',
        skills: ['Python', 'Deep Learning', 'LLM Prompt Engineering'],
        techStack: ['Python', '@google/genai', 'Pydantic', 'Streamlit'],
        milestones: ['Agent planning loop definition', 'Tool integration (Search & Summarize)', 'Structured JSON output validation', 'Interactive progress dashboard'],
        expectedOutput: 'An agentic workflow that plans, researches, and compiles comprehensive reports.',
        portfolioValue: 'Showcases advanced agent orchestration and structured tool calling.'
      }
    ]
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    category: 'Software Engineering',
    description: 'Build complete web applications spanning responsive frontend interfaces, robust backend APIs, and scalable databases.',
    salaryRange: '$110,000 - $165,000',
    demandScore: 96,
    requiredSkills: [
      { name: 'JavaScript / TypeScript', weight: 5 },
      { name: 'React', weight: 5 },
      { name: 'Node.js & Express', weight: 4 },
      { name: 'SQL & Databases', weight: 4 },
      { name: 'REST & GraphQL APIs', weight: 4 },
      { name: 'Git & Version Control', weight: 3 },
      { name: 'Tailwind CSS', weight: 3 }
    ],
    keyResponsibilities: [
      'Architect and build end-to-end web applications with modern frameworks',
      'Design RESTful APIs and secure database schemas',
      'Ensure high performance, responsiveness, and accessibility across devices',
      'Write clean, testable code and maintain CI/CD deployment pipelines'
    ],
    entryRequirements: [
      'Proficiency in modern JavaScript (ES6+) and TypeScript',
      'Solid experience with React, state management, and component architecture',
      'Understanding of backend server development with Node.js and SQL/NoSQL databases',
      'Familiarity with Git workflows and modern deployment platforms'
    ],
    builtInQuestions: [
      {
        id: 'fs-1',
        question: 'What is the primary advantage of using TypeScript over JavaScript in large applications?',
        options: [
          'TypeScript executes twice as fast in browsers',
          'Static type checking catches errors at compile-time rather than runtime',
          'TypeScript automatically eliminates all memory leaks',
          'It requires zero configuration files'
        ],
        correctAnswerIndex: 1,
        explanation: 'TypeScript adds static types which improve developer experience and catch bugs early.',
        skillTag: 'JavaScript / TypeScript'
      },
      {
        id: 'fs-2',
        question: 'What is JSX in React?',
        options: [
          'A database query language',
          'A syntax extension for JavaScript that allows writing HTML-like code within JavaScript',
          'A CSS preprocessor',
          'An HTTP testing library'
        ],
        correctAnswerIndex: 1,
        explanation: 'JSX compiles down to regular JavaScript function calls (React.createElement).',
        skillTag: 'React'
      },
      {
        id: 'fs-3',
        question: 'Which HTTP status code indicates a successful resource creation request?',
        options: ['200 OK', '201 Created', '204 No Content', '400 Bad Request'],
        correctAnswerIndex: 1,
        explanation: '201 Created signifies that a request has succeeded and led to the creation of a resource.',
        skillTag: 'REST & GraphQL APIs'
      },
      {
        id: 'fs-4',
        question: 'What is middleware in Express.js?',
        options: [
          'Hardware accelerators for Node.js',
          'Functions that have access to the request object, response object, and next middleware function in the request-response cycle',
          'Database indexing algorithms',
          'CSS layout modules'
        ],
        correctAnswerIndex: 1,
        explanation: 'Middleware functions execute tasks like logging, authentication, and parsing during request handling.',
        skillTag: 'Node.js & Express'
      },
      {
        id: 'fs-5',
        question: 'What is an INNER JOIN in SQL?',
        options: [
          'Returns all records from both tables regardless of matches',
          'Returns records that have matching values in both tables',
          'Returns only records from the left table',
          'Deletes duplicate rows from a table'
        ],
        correctAnswerIndex: 1,
        explanation: 'INNER JOIN selects records that have matching keys in both participating tables.',
        skillTag: 'SQL & Databases'
      },
      {
        id: 'fs-6',
        question: 'What is state lifting in React?',
        options: [
          'Moving state to a common ancestor component so multiple child components can share it',
          'Optimizing CPU thread priority',
          'Upgrading React versions automatically',
          'Compressing image assets'
        ],
        correctAnswerIndex: 0,
        explanation: 'Lifting state up shares data between sibling components via parent props.',
        skillTag: 'React'
      },
      {
        id: 'fs-7',
        question: 'Which git command uploads local commits to a remote repository?',
        options: ['git pull', 'git commit', 'git push', 'git fetch'],
        correctAnswerIndex: 2,
        explanation: 'git push sends local branch commits to the remote repository.',
        skillTag: 'Git & Version Control'
      },
      {
        id: 'fs-8',
        question: 'What is CORS (Cross-Origin Resource Sharing)?',
        options: [
          'A database replication protocol',
          'An HTTP-header based mechanism that allows a server to indicate any origins other than its own from which a browser should permit loading resources',
          'A CSS flexbox property',
          'A cloud storage bucket service'
        ],
        correctAnswerIndex: 1,
        explanation: 'CORS restricts or permits cross-origin HTTP requests for web security.',
        skillTag: 'REST & GraphQL APIs'
      },
      {
        id: 'fs-9',
        question: 'What is Event Delegation in JavaScript?',
        options: [
          'Delegating event handlers to child elements individually',
          'A technique of leveraging event bubbling to handle events at a higher parent level in the DOM tree',
          'Disabling all click events during animations',
          'Handling mouse coordinates'
        ],
        correctAnswerIndex: 1,
        explanation: 'Event delegation attaches a single event listener to a parent to manage events on multiple current or future children.',
        skillTag: 'JavaScript / TypeScript'
      },
      {
        id: 'fs-10',
        question: 'What is the purpose of database indexing?',
        options: [
          'To encrypt sensitive user passwords',
          'To speed up data retrieval operations on a database table at the cost of write performance and storage space',
          'To automatically backup tables daily',
          'To format date columns'
        ],
        correctAnswerIndex: 1,
        explanation: 'Indexes create data structures (like B-trees) that allow rapid searching without full table scans.',
        skillTag: 'SQL & Databases'
      }
    ],
    defaultProjects: [
      {
        id: 'p-fs-1',
        title: 'Full-Stack SaaS Task & Project Management Workspace',
        problem: 'Teams lack a unified, real-time workspace with kanban boards, activity feeds, and analytics.',
        difficulty: 'Intermediate',
        skills: ['React', 'Node.js & Express', 'SQL & Databases', 'TypeScript'],
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite/PostgreSQL'],
        milestones: ['Database schema & REST endpoints', 'User authentication & JWT sessions', 'Interactive Kanban drag-and-drop board', 'Real-time activity logs & charts'],
        expectedOutput: 'Production-grade SaaS application with user accounts and robust task management.',
        portfolioValue: 'Proves end-to-end full stack proficiency across frontend UI and backend architecture.'
      }
    ]
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    category: 'Data & Analytics',
    description: 'Extract actionable insights, build predictive models, and perform rigorous statistical analysis on complex datasets.',
    salaryRange: '$120,000 - $175,000',
    demandScore: 94,
    requiredSkills: [
      { name: 'Python', weight: 5 },
      { name: 'Statistics & Probability', weight: 5 },
      { name: 'Machine Learning', weight: 4 },
      { name: 'SQL & Data Wrangling', weight: 4 },
      { name: 'Data Visualization (Tableau/Matplotlib)', weight: 3 },
      { name: 'Pandas & NumPy', weight: 4 },
      { name: 'Experimental Design (A/B Testing)', weight: 3 }
    ],
    keyResponsibilities: [
      'Formulate business problems into data science hypotheses and analytical frameworks',
      'Clean, transform, and analyze massive datasets using Pandas and SQL',
      'Build and validate predictive statistical and machine learning models',
      'Communicate findings through executive dashboards and data storytelling'
    ],
    entryRequirements: [
      'Degree in Computer Science, Statistics, Mathematics, or equivalent practical experience',
      'Strong coding skills in Python or R with core data stack libraries',
      'Deep understanding of statistical hypothesis testing, regression, and classification',
      'Experience querying relational databases with advanced SQL'
    ],
    builtInQuestions: [
      {
        id: 'ds-1',
        question: 'What is a p-value in statistical hypothesis testing?',
        options: [
          'The probability of obtaining test results at least as extreme as the results actually observed, under the null hypothesis',
          'The exact accuracy percentage of a machine learning model',
          'The memory consumption of a dataframe',
          'The correlation coefficient between two variables'
        ],
        correctAnswerIndex: 0,
        explanation: 'A low p-value (typically < 0.05) suggests evidence against the null hypothesis.',
        skillTag: 'Statistics & Probability'
      },
      {
        id: 'ds-2',
        question: 'What is the primary difference between L1 (Lasso) and L2 (Ridge) regularization?',
        options: [
          'L1 uses squared coefficients, L2 uses absolute values',
          'L1 can zero out coefficients for feature selection, while L2 shrinks coefficients towards zero without making them absolute zero',
          'L1 is only used for neural networks, L2 for linear regression',
          'There is no mathematical difference'
        ],
        correctAnswerIndex: 1,
        explanation: 'Lasso (L1) penalty encourages sparsity, effectively performing automatic feature selection.',
        skillTag: 'Machine Learning'
      },
      {
        id: 'ds-3',
        question: 'Which SQL clause is used to filter aggregated groups?',
        options: ['WHERE', 'HAVING', 'GROUP BY', 'FILTER'],
        correctAnswerIndex: 1,
        explanation: 'HAVING filters groups created by GROUP BY, whereas WHERE filters individual rows before aggregation.',
        skillTag: 'SQL & Data Wrangling'
      },
      {
        id: 'ds-4',
        question: 'What is precision in binary classification evaluation?',
        options: [
          'True Positives / (True Positives + False Positives)',
          'True Positives / (True Positives + False Negatives)',
          'Total correct predictions / Total predictions',
          'False Positives / Total Negatives'
        ],
        correctAnswerIndex: 0,
        explanation: 'Precision measures out of all positive predictions, how many were actually positive.',
        skillTag: 'Machine Learning'
      },
      {
        id: 'ds-5',
        question: 'What is the Central Limit Theorem?',
        options: [
          'All datasets follow a normal distribution if sorted',
          'The sampling distribution of the sample mean approaches a normal distribution as the sample size gets larger, regardless of the population distribution',
          'Median and mean are always equal in large samples',
          'Standard deviation decreases with sample size'
        ],
        correctAnswerIndex: 1,
        explanation: 'CLT is foundational for statistical inference and hypothesis testing.',
        skillTag: 'Statistics & Probability'
      },
      {
        id: 'ds-6',
        question: 'What is an ROC-AUC curve used for?',
        options: [
          'Measuring clustering density in K-Means',
          'Evaluating binary classification model performance across all possible classification thresholds',
          'Calculating database index fragmentation',
          'Plotting server response latency over time'
        ],
        correctAnswerIndex: 1,
        explanation: 'ROC-AUC plots True Positive Rate against False Positive Rate at various threshold settings.',
        skillTag: 'Machine Learning'
      },
      {
        id: 'ds-7',
        question: 'In Pandas, what does the groupby() method do?',
        options: [
          'Sorts dataframe alphabetically',
          'Splits the dataframe into groups based on some criteria for aggregate operations',
          'Merges two tables on a common key',
          'Drops missing values'
        ],
        correctAnswerIndex: 1,
        explanation: 'groupby is used for split-apply-combine data analysis workflows.',
        skillTag: 'Pandas & NumPy'
      },
      {
        id: 'ds-8',
        question: 'What is A/B testing?',
        options: [
          'Testing two different backup servers simultaneously',
          'A randomized controlled experiment comparing two variants (A and B) to determine which performs better against a metric',
          'Debugging code with two different compilers',
          'Comparing two relational database engines'
        ],
        correctAnswerIndex: 1,
        explanation: 'A/B testing evaluates user experience or algorithmic changes via statistical hypothesis testing.',
        skillTag: 'Experimental Design (A/B Testing)'
      },
      {
        id: 'ds-9',
        question: 'What does multicollinearity refer to in regression models?',
        options: [
          'When the target variable has multiple outliers',
          'When predictor variables in a regression model are highly correlated with each other',
          'When a model uses multiple loss functions',
          'When data spans across multiple cloud regions'
        ],
        correctAnswerIndex: 1,
        explanation: 'Multicollinearity destabilizes coefficient estimates and inflates standard errors in linear models.',
        skillTag: 'Statistics & Probability'
      },
      {
        id: 'ds-10',
        question: 'What is data imputation?',
        options: [
          'Encrypting data at rest',
          'The process of replacing missing data with substituted statistical estimates (like mean, median, or KNN)',
          'Exporting CSV files to Excel',
          'Compressing log archives'
        ],
        correctAnswerIndex: 1,
        explanation: 'Imputation handles missing values so machine learning algorithms can process the dataset.',
        skillTag: 'Pandas & NumPy'
      }
    ],
    defaultProjects: [
      {
        id: 'p-ds-1',
        title: 'Customer Churn Predictor & Retention Dashboard',
        problem: 'Subscription businesses suffer high churn without early warning indicators.',
        difficulty: 'Intermediate',
        skills: ['Python', 'Machine Learning', 'Statistics & Probability', 'Pandas & NumPy'],
        techStack: ['Python', 'Scikit-Learn', 'Pandas', 'Plotly', 'Streamlit'],
        milestones: ['Exploratory data analysis & feature engineering', 'Model training (XGBoost / Random Forest)', 'Evaluation via ROC-AUC and precision-recall', 'Interactive streamlit dashboard for risk scoring'],
        expectedOutput: 'Interactive web dashboard predicting customer churn probability with feature importance insights.',
        portfolioValue: 'Demonstrates end-to-end data science lifecycle from exploratory analysis to predictive deployment.'
      }
    ]
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    category: 'Software Engineering',
    description: 'Craft stunning, lightning-fast, accessible, and responsive user interfaces using modern web technologies.',
    salaryRange: '$100,000 - $150,000',
    demandScore: 92,
    requiredSkills: [
      { name: 'JavaScript / TypeScript', weight: 5 },
      { name: 'React', weight: 5 },
      { name: 'Tailwind CSS / CSS3', weight: 5 },
      { name: 'HTML5 & Accessibility (a11y)', weight: 4 },
      { name: 'State Management', weight: 4 },
      { name: 'Web Performance Optimization', weight: 4 },
      { name: 'Git & UI Testing', weight: 3 }
    ],
    keyResponsibilities: [
      'Translate UI/UX designs into pixel-perfect, responsive React components',
      'Optimize web performance, bundle size, and Core Web Vitals',
      'Implement robust accessibility standards (WCAG) and cross-browser compatibility',
      'Collaborate with backend engineers to integrate APIs seamlessly'
    ],
    entryRequirements: [
      'Mastery of HTML5, CSS3, modern JavaScript (ES6+), and TypeScript',
      'Solid proficiency in React hooks, context, and component architecture',
      'Experience with CSS frameworks like Tailwind CSS and responsive design principles',
      'Understanding of browser rendering, DOM manipulation, and web accessibility'
    ],
    builtInQuestions: [
      {
        id: 'fe-1',
        question: 'What is the virtual DOM in React?',
        options: [
          'A direct replacement for the browser window object',
          'A lightweight in-memory representation of the real DOM that React uses to compute minimal batch updates',
          'An encrypted browser storage database',
          'A cloud rendering service'
        ],
        correctAnswerIndex: 1,
        explanation: 'The virtual DOM diffing algorithm enables high performance by minimizing direct DOM manipulations.',
        skillTag: 'React'
      },
      {
        id: 'fe-2',
        question: 'What does CSS specificity determine?',
        options: [
          'The exact file size of a stylesheet',
          'Which CSS rule is applied by the browser when multiple conflicting rules target the same element',
          'The animation frame rate',
          'Color contrast ratios for accessibility'
        ],
        correctAnswerIndex: 1,
        explanation: 'Specificity calculates a weight based on selector types (IDs, classes, elements) to resolve conflicts.',
        skillTag: 'Tailwind CSS / CSS3'
      },
      {
        id: 'fe-3',
        question: 'What is the purpose of the useEffect hook in React?',
        options: [
          'To declare reactive component state variables',
          'To perform side effects (such as data fetching, subscriptions, or manual DOM mutations) in function components',
          'To memoize expensive mathematical calculations',
          'To create context providers'
        ],
        correctAnswerIndex: 1,
        explanation: 'useEffect handles side effects after component rendering.',
        skillTag: 'React'
      },
      {
        id: 'fe-4',
        question: 'What is semantic HTML and why is it important?',
        options: [
          'Using colored fonts for styling',
          'Using HTML tags that convey meaning about the content (e.g. <article>, <nav>, <header>), improving accessibility and SEO',
          'Writing HTML in Spanish or French',
          'Compressing HTML into minified strings'
        ],
        correctAnswerIndex: 1,
        explanation: 'Semantic elements help screen readers and search engines understand document structure.',
        skillTag: 'HTML5 & Accessibility (a11y)'
      },
      {
        id: 'fe-5',
        question: 'What is CSS Flexbox primarily designed for?',
        options: [
          'One-dimensional layout arrangements (rows or columns) with space distribution and alignment',
          'Database indexing and searching',
          'Managing global application state',
          'Executing asynchronous API requests'
        ],
        correctAnswerIndex: 0,
        explanation: 'Flexbox excels at distributing space and aligning items in a single dimension.',
        skillTag: 'Tailwind CSS / CSS3'
      },
      {
        id: 'fe-6',
        question: 'What is debouncing in frontend programming?',
        options: [
          'Removing bugs from production code',
          'Ensuring that a function is only triggered after a specified amount of time has elapsed since it was last called (e.g. search inputs)',
          'Clearing browser local storage',
          'Animating modal dialog openings'
        ],
        correctAnswerIndex: 1,
        explanation: 'Debouncing prevents excessive function executions during rapid events like typing or scrolling.',
        skillTag: 'Web Performance Optimization'
      },
      {
        id: 'fe-7',
        question: 'What is closure in JavaScript?',
        options: [
          'Closing a browser tab programmatically',
          'A function bundled together with references to its lexical environment, allowing inner functions to access outer scope variables',
          'An error handling try/catch block',
          'A method to stop event propagation'
        ],
        correctAnswerIndex: 1,
        explanation: 'Closures give inner functions access to outer function variables even after the outer function has returned.',
        skillTag: 'JavaScript / TypeScript'
      },
      {
        id: 'fe-8',
        question: 'What is the CSS property "box-sizing: border-box" used for?',
        options: [
          'To add rounded corners to boxes',
          'To include padding and border in an element\'s total width and height calculation',
          'To create box shadows',
          'To hide overflow content'
        ],
        correctAnswerIndex: 1,
        explanation: 'border-box prevents padding from unexpectedly expanding element dimensions beyond specified widths.',
        skillTag: 'Tailwind CSS / CSS3'
      },
      {
        id: 'fe-9',
        question: 'What does LCP (Largest Contentful Paint) measure in Web Vitals?',
        options: [
          'How fast the server responds to initial requests',
          'The render time of the main page content element visible in the viewport',
          'The frequency of layout shifts during scrolling',
          'Total JavaScript execution time'
        ],
        correctAnswerIndex: 1,
        explanation: 'LCP is a core web vital measuring perceived loading performance.',
        skillTag: 'Web Performance Optimization'
      },
      {
        id: 'fe-10',
        question: 'What is prop drilling in React?',
        options: [
          'Injecting CSS styles into props',
          'The process of passing data from a parent component down through multiple nested child components that do not need the data themselves',
          'A testing technique for props',
          'Optimizing component re-renders'
        ],
        correctAnswerIndex: 1,
        explanation: 'Prop drilling can make code verbose, solved by Context API or state management libraries.',
        skillTag: 'State Management'
      }
    ],
    defaultProjects: [
      {
        id: 'p-fe-1',
        title: 'Immersive E-Commerce Storefront with Advanced Filters',
        problem: 'Users need a blazing-fast, accessible shopping experience with instant search and cart management.',
        difficulty: 'Intermediate',
        skills: ['React', 'Tailwind CSS / CSS3', 'JavaScript / TypeScript', 'Web Performance Optimization'],
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons', 'Vite'],
        milestones: ['Responsive design system with Tailwind', 'Instant debounce search & faceted filtering', 'Shopping cart state management & local persistence', 'Lighthouse performance optimization'],
        expectedOutput: 'Polished e-commerce web app with immaculate animations and responsive layout.',
        portfolioValue: 'Demonstrates elite UI/UX engineering, state management, and web performance.'
      }
    ]
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    category: 'Software Engineering',
    description: 'Design robust server architectures, high-performance APIs, secure authentication, and scalable database systems.',
    salaryRange: '$115,000 - $170,000',
    demandScore: 94,
    requiredSkills: [
      { name: 'Node.js / Python / Go', weight: 5 },
      { name: 'SQL & NoSQL Databases', weight: 5 },
      { name: 'REST & GraphQL APIs', weight: 5 },
      { name: 'Authentication & Security (JWT/OAuth)', weight: 4 },
      { name: 'Caching & Redis', weight: 4 },
      { name: 'Docker & Containerization', weight: 3 },
      { name: 'System Design & Scalability', weight: 4 }
    ],
    keyResponsibilities: [
      'Design and implement scalable microservices and RESTful API endpoints',
      'Optimize database queries, indexing, and connection pooling',
      'Implement robust security protocols, rate limiting, and JWT/OAuth authentication',
      'Monitor server health, logging, and performance metrics'
    ],
    entryRequirements: [
      'Strong proficiency in backend languages (Node.js/TypeScript, Python, or Go)',
      'Deep understanding of relational (PostgreSQL, MySQL) and non-relational databases',
      'Experience with API design principles, authentication flows, and error handling',
      'Familiarity with caching layers (Redis) and containerization (Docker)'
    ],
    builtInQuestions: [
      {
        id: 'be-1',
        question: 'What is ACID compliance in database management systems?',
        options: [
          'Automatic Cryptographic Information Distribution',
          'Atomicity, Consistency, Isolation, Durability — properties that guarantee reliable transaction processing',
          'Asynchronous Client Interface Design',
          'Application Cache Indexing Directive'
        ],
        correctAnswerIndex: 1,
        explanation: 'ACID ensures safe and reliable database transactions even during system failures.',
        skillTag: 'SQL & NoSQL Databases'
      },
      {
        id: 'be-2',
        question: 'What is JWT (JSON Web Token) used for?',
        options: [
          'Compressing JSON payloads for faster network transfer',
          'Securely transmitting information between parties as a JSON object, commonly used for stateless authentication',
          'Compiling JavaScript to machine code',
          'Querying MongoDB collections'
        ],
        correctAnswerIndex: 1,
        explanation: 'JWTs contain cryptographically signed claims verifying user identity without server-side session stores.',
        skillTag: 'Authentication & Security (JWT/OAuth)'
      },
      {
        id: 'be-3',
        question: 'What is the purpose of Redis in a backend architecture?',
        options: [
          'A permanent cold storage archiving disk',
          'An in-memory data structure store used as a database, cache, and message broker for high-speed retrieval',
          'A CSS compiler for servers',
          'A front-end UI framework'
        ],
        correctAnswerIndex: 1,
        explanation: 'Redis provides sub-millisecond response times for caching sessions, tokens, and frequent queries.',
        skillTag: 'Caching & Redis'
      },
      {
        id: 'be-4',
        question: 'What is connection pooling?',
        options: [
          'Pooling multiple internet service providers for redundancy',
          'Maintaining a cache of database connections so they can be reused when future requests to the database are required',
          'Sharing RAM between microservices',
          'Clustering Docker containers'
        ],
        correctAnswerIndex: 1,
        explanation: 'Connection pooling prevents the overhead of establishing a new TCP connection for every query.',
        skillTag: 'SQL & NoSQL Databases'
      },
      {
        id: 'be-5',
        question: 'What is rate limiting?',
        options: [
          'Measuring CPU clock speed',
          'Restricting the number of HTTP requests a user or IP can make to an API within a given time window to prevent abuse',
          'Calculating database query execution time',
          'Setting compression levels for responses'
        ],
        correctAnswerIndex: 1,
        explanation: 'Rate limiting protects servers from DDoS attacks, scraping, and API abuse.',
        skillTag: 'REST & GraphQL APIs'
      },
      {
        id: 'be-6',
        question: 'What is the difference between horizontal and vertical scaling?',
        options: [
          'Vertical adds more power (CPU/RAM) to a single server; horizontal adds more servers to a cluster',
          'Vertical scales databases; horizontal scales frontends',
          'Horizontal is only for cloud; vertical is for on-premise',
          'There is no difference'
        ],
        correctAnswerIndex: 0,
        explanation: 'Horizontal scaling (scale-out) handles massive traffic by distributing load across multiple nodes.',
        skillTag: 'System Design & Scalability'
      },
      {
        id: 'be-7',
        question: 'What is SQL injection and how do you prevent it?',
        options: [
          'A hardware failure; prevented by cooling fans',
          'A vulnerability where malicious SQL statements are inserted into entry fields; prevented by using parameterized queries and prepared statements',
          'A fast way to insert data; prevented by using ORMs only',
          'A database backup error'
        ],
        correctAnswerIndex: 1,
        explanation: 'Parameterized queries treat user input strictly as data, neutralizing SQL injection vectors.',
        skillTag: 'Authentication & Security (JWT/OAuth)'
      },
      {
        id: 'be-8',
        question: 'What does Docker containerization provide?',
        options: [
          'Encrypted hard drives',
          'A lightweight, standalone, executable package of software that includes everything needed to run an application consistently across environments',
          'Automatic UI testing',
          'Cloud load balancing'
        ],
        correctAnswerIndex: 1,
        explanation: 'Containers bundle code and dependencies, eliminating "works on my machine" issues.',
        skillTag: 'Docker & Containerization'
      },
      {
        id: 'be-9',
        question: 'What is an idempotent REST API method?',
        options: [
          'A method that always returns a random response',
          'A method (like GET, PUT, DELETE) that can be called multiple times without changing the result beyond the initial application',
          'A method that requires admin privileges',
          'A method that only works over WebSockets'
        ],
        correctAnswerIndex: 1,
        explanation: 'Idempotency ensures that retrying failed requests does not cause unintended duplicate side-effects (e.g. charging twice).',
        skillTag: 'REST & GraphQL APIs'
      },
      {
        id: 'be-10',
        question: 'What is database sharding?',
        options: [
          'Deleting old log tables',
          'A database architecture pattern that horizontal partitions large databases into smaller, faster pieces called shards',
          'Backing up data to magnetic tape',
          'Encrypting column data'
        ],
        correctAnswerIndex: 1,
        explanation: 'Sharding distributes data across multiple database instances to scale beyond single-server storage limits.',
        skillTag: 'System Design & Scalability'
      }
    ],
    defaultProjects: [
      {
        id: 'p-be-1',
        title: 'High-Performance REST API Gateway with Rate Limiting & JWT Auth',
        problem: 'Microservices need secure centralized authentication, rate limiting, and request logging.',
        difficulty: 'Advanced',
        skills: ['Node.js / Python / Go', 'Authentication & Security (JWT/OAuth)', 'Caching & Redis', 'REST & GraphQL APIs'],
        techStack: ['Node.js', 'Express', 'Redis', 'JWT', 'Docker', 'PostgreSQL'],
        milestones: ['JWT issuance and verification middleware', 'Redis-backed token bucket rate limiter', 'Request logging and error handling pipeline', 'Dockerized multi-container deployment setup'],
        expectedOutput: 'Robust backend API gateway handling secure token authentication and high-throughput throttling.',
        portfolioValue: 'Demonstrates mastery of backend security, caching, and resilient API architecture.'
      }
    ]
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    category: 'Infrastructure & DevOps',
    description: 'Design, provision, and maintain secure, highly available cloud infrastructure and serverless architectures.',
    salaryRange: '$120,000 - $180,000',
    demandScore: 95,
    requiredSkills: [
      { name: 'AWS / GCP / Azure', weight: 5 },
      { name: 'Terraform & Infrastructure as Code', weight: 5 },
      { name: 'Docker & Kubernetes', weight: 5 },
      { name: 'CI/CD Pipelines', weight: 4 },
      { name: 'Networking & VPCs', weight: 4 },
      { name: 'Linux Administration', weight: 4 },
      { name: 'Cloud Security & IAM', weight: 4 }
    ],
    keyResponsibilities: [
      'Provision and manage cloud infrastructure using Terraform and Infrastructure as Code',
      'Deploy and orchestrate containerized workloads using Kubernetes and Docker',
      'Implement secure IAM policies, VPC subnetting, and cloud monitoring',
      'Optimize cloud architecture for high availability, fault tolerance, and cost efficiency'
    ],
    entryRequirements: [
      'Certified associate or professional cloud architect credential (AWS/GCP)',
      'Strong scripting skills in Bash or Python and Linux system administration',
      'Experience with Infrastructure as Code (Terraform) and container orchestration',
      'Understanding of networking protocols, load balancers, and firewalls'
    ],
    builtInQuestions: [
      {
        id: 'ce-1',
        question: 'What is Infrastructure as Code (IaC)?',
        options: [
          'Writing documentation in Markdown',
          'Managing and provisioning computing infrastructure through machine-readable definition files rather than physical hardware configuration',
          'Compiling C++ code for cloud servers',
          'Automating customer support tickets'
        ],
        correctAnswerIndex: 1,
        explanation: 'IaC (e.g. Terraform) enables version-controlled, repeatable, and automated cloud provisioning.',
        skillTag: 'Terraform & Infrastructure as Code'
      },
      {
        id: 'ce-2',
        question: 'What is the primary function of Kubernetes?',
        options: [
          'Writing frontend React components',
          'Automating deployment, scaling, and management of containerized applications across clusters of hosts',
          'Relational database querying',
          'Executing unit tests'
        ],
        correctAnswerIndex: 1,
        explanation: 'Kubernetes (K8s) is the industry standard for container orchestration at scale.',
        skillTag: 'Docker & Kubernetes'
      },
      {
        id: 'ce-3',
        question: 'What is a VPC (Virtual Private Cloud)?',
        options: [
          'A public file sharing folder',
          'An isolated, private virtual network dedicated to your cloud account, mirroring a traditional physical network',
          'A virtual reality meeting room',
          'An encrypted browser extension'
        ],
        correctAnswerIndex: 1,
        explanation: 'VPCs allow secure control over network configuration, subnets, gateways, and route tables.',
        skillTag: 'Networking & VPCs'
      },
      {
        id: 'ce-4',
        question: 'What does IAM (Identity and Access Management) control?',
        options: [
          'Internet bandwidth speed',
          'Securely managing access to cloud services and resources through authentication and fine-grained authorization policies',
          'Database indexing algorithms',
          'DNS record propagation'
        ],
        correctAnswerIndex: 1,
        explanation: 'IAM ensures principle of least privilege by defining who can access what resources.',
        skillTag: 'Cloud Security & IAM'
      },
      {
        id: 'ce-5',
        question: 'What is a load balancer used for in cloud architecture?',
        options: [
          'Weighing server hardware racks',
          'Distributing incoming network traffic across multiple backend servers to ensure high availability and reliability',
          'Compressing log files',
          'Backing up databases'
        ],
        correctAnswerIndex: 1,
        explanation: 'Load balancers prevent single points of failure and evenly distribute request workloads.',
        skillTag: 'Networking & VPCs'
      },
      {
        id: 'ce-6',
        question: 'What is Terraform state?',
        options: [
          'The current battery level of cloud servers',
          'A JSON file recording resource mappings and metadata required by Terraform to track real-world infrastructure',
          'Active user sessions in web apps',
          'CPU utilization metrics'
        ],
        correctAnswerIndex: 1,
        explanation: 'Terraform state maps real-world resources to configuration files, enabling incremental updates.',
        skillTag: 'Terraform & Infrastructure as Code'
      },
      {
        id: 'ce-7',
        question: 'What is a Kubernetes Pod?',
        options: [
          'A physical server blade',
          'The smallest deployable computing units in Kubernetes that can contain one or more tightly coupled containers',
          'A database backup archive',
          'A security firewall rule'
        ],
        correctAnswerIndex: 1,
        explanation: 'Pods share storage and network namespaces in Kubernetes clusters.',
        skillTag: 'Docker & Kubernetes'
      },
      {
        id: 'ce-8',
        question: 'What is CI/CD?',
        options: [
          'Cloud Intelligence / Container Diagnostics',
          'Continuous Integration and Continuous Deployment/Delivery; automating code building, testing, and release pipelines',
          'Centralized Identity / Credential Directory',
          'Client Interaction / Component Design'
        ],
        correctAnswerIndex: 1,
        explanation: 'CI/CD automates software delivery from code commit to production deployment safely.',
        skillTag: 'CI/CD Pipelines'
      },
      {
        id: 'ce-9',
        question: 'What is the purpose of Linux chmod command?',
        options: [
          'To change file permissions or access modes',
          'To modify system hardware clock',
          'To compile C programs',
          'To check disk space usage'
        ],
        correctAnswerIndex: 0,
        explanation: 'chmod sets read, write, and execute permissions for user, group, and others.',
        skillTag: 'Linux Administration'
      },
      {
        id: 'ce-10',
        question: 'What is serverless computing (e.g. AWS Lambda)?',
        options: [
          'Computing without electricity',
          'A cloud computing execution model where the cloud provider dynamically manages the allocation and provisioning of servers, charging only for exact compute time consumed',
          'Running code locally on laptops',
          'Peer-to-peer file sharing'
        ],
        correctAnswerIndex: 1,
        explanation: 'Serverless abstracts server management and scales to zero when idle.',
        skillTag: 'AWS / GCP / Azure'
      }
    ],
    defaultProjects: [
      {
        id: 'p-ce-1',
        title: 'Automated Multi-Tier Cloud Infrastructure with Terraform & Kubernetes',
        problem: 'Organizations need reproducible cloud environments with automated scaling and zero downtime deployments.',
        difficulty: 'Advanced',
        skills: ['AWS / GCP / Azure', 'Terraform & Infrastructure as Code', 'Docker & Kubernetes', 'CI/CD Pipelines'],
        techStack: ['Terraform', 'Kubernetes', 'AWS/GCP', 'GitHub Actions', 'Docker'],
        milestones: ['Terraform VPC, Subnet, and Security Group modules', 'Kubernetes cluster deployment with ingress controllers', 'GitHub Actions CI/CD pipeline for automated applies', 'Cloud monitoring & health checks'],
        expectedOutput: 'Production-ready cloud architecture provisioned entirely via code and automated pipelines.',
        portfolioValue: 'Demonstrates elite DevOps and Infrastructure as Code engineering standards.'
      }
    ]
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    category: 'Security & Compliance',
    description: 'Protect organization assets, detect vulnerabilities, investigate security incidents, and enforce compliance standards.',
    salaryRange: '$115,000 - $170,000',
    demandScore: 97,
    requiredSkills: [
      { name: 'Network Security & Firewalls', weight: 5 },
      { name: 'Vulnerability Assessment & Penetration Testing', weight: 5 },
      { name: 'Incident Response & SIEM', weight: 5 },
      { name: 'Cryptography & IAM', weight: 4 },
      { name: 'Linux & Windows Security', weight: 4 },
      { name: 'Security Compliance (SOC2/ISO27001)', weight: 3 },
      { name: 'Python / Bash Scripting', weight: 3 }
    ],
    keyResponsibilities: [
      'Monitor security access logs, SIEM alerts, and network traffic anomalies',
      'Conduct vulnerability scans, penetration testing, and risk assessments',
      'Investigate security breaches, contain threats, and perform forensic analysis',
      'Implement security awareness training and compliance frameworks'
    ],
    entryRequirements: [
      'Certifications such as CompTIA Security+, CISSP, CEH, or equivalent',
      'Strong understanding of TCP/IP networking, firewalls, and encryption protocols',
      'Experience with security monitoring tools (Splunk, Wireshark, Nmap)',
      'Knowledge of common web vulnerabilities (OWASP Top 10)'
    ],
    builtInQuestions: [
      {
        id: 'cs-1',
        question: 'What does the OWASP Top 10 represent?',
        options: [
          'The ten fastest cloud database providers',
          'A standard awareness document representing the most critical security risks to web applications',
          'The top ten Linux distributions',
          'Encryption key lengths'
        ],
        correctAnswerIndex: 1,
        explanation: 'OWASP Top 10 highlights critical web application vulnerabilities like Injection and Broken Auth.',
        skillTag: 'Vulnerability Assessment & Penetration Testing'
      },
      {
        id: 'cs-2',
        question: 'What is a SIEM (Security Information and Event Management) system?',
        options: [
          'A database backup utility',
          'Software that aggregates and analyzes log data from across an enterprise to detect and respond to security threats in real time',
          'A password manager',
          'An automated code compiler'
        ],
        correctAnswerIndex: 1,
        explanation: 'SIEM provides centralized threat detection, log aggregation, and incident auditing.',
        skillTag: 'Incident Response & SIEM'
      },
      {
        id: 'cs-3',
        question: 'What is symmetric vs asymmetric encryption?',
        options: [
          'Symmetric uses two keys (public/private); asymmetric uses one shared key',
          'Symmetric uses the same single secret key for encryption and decryption; asymmetric uses a public-private key pair',
          'There is no difference in key usage',
          'Asymmetric is only used for passwords'
        ],
        correctAnswerIndex: 1,
        explanation: 'Symmetric is fast for bulk data; asymmetric enables secure initial key exchange.',
        skillTag: 'Cryptography & IAM'
      },
      {
        id: 'cs-4',
        question: 'What is a man-in-the-middle (MitM) attack?',
        options: [
          'A server maintenance procedure',
          'An attack where the adversary secretly relays and possibly alters the communications between two parties who believe they are directly communicating',
          'A DDoS attack on routers',
          'SQL injection on login forms'
        ],
        correctAnswerIndex: 1,
        explanation: 'MitM intercepts traffic, mitigated by TLS encryption and certificate pinning.',
        skillTag: 'Network Security & Firewalls'
      },
      {
        id: 'cs-5',
        question: 'What is port scanning and what tool is commonly used for it?',
        options: [
          'Checking printer connections; using Microsoft Word',
          'Probing a server for open ports and listening services; Nmap',
          'Optimizing USB speeds; Git',
          'Analyzing React bundle sizes; Vite'
        ],
        correctAnswerIndex: 1,
        explanation: 'Nmap is the premier network mapper and port scanner used by security professionals.',
        skillTag: 'Vulnerability Assessment & Penetration Testing'
      },
      {
        id: 'cs-6',
        question: 'What is multi-factor authentication (MFA) and why is it critical?',
        options: [
          'Using multiple passwords simultaneously',
          'Requiring two or more verification factors (something you know, have, are) to gain access, drastically reducing credential compromise risk',
          'Running multiple antivirus scanners',
          'Backing up data in three cloud regions'
        ],
        correctAnswerIndex: 1,
        explanation: 'MFA stops over 99% of automated credential stuffing and phishing attacks.',
        skillTag: 'Cryptography & IAM'
      },
      {
        id: 'cs-7',
        question: 'What is a zero-day vulnerability?',
        options: [
          'A bug that takes zero days to fix',
          'An unknown software vulnerability that is exploited by attackers before the vendor becomes aware of it or releases a patch',
          'A server that has been offline for zero days',
          'Expired SSL certificates'
        ],
        correctAnswerIndex: 1,
        explanation: 'Zero-days represent high-risk vectors because no official patch exists yet.',
        skillTag: 'Vulnerability Assessment & Penetration Testing'
      },
      {
        id: 'cs-8',
        question: 'What is the principle of least privilege?',
        options: [
          'Giving all employees administrator rights',
          'Restricting user and process access rights to the bare minimum permissions necessary to perform their specific jobs',
          'Minimizing cloud server costs',
          'Removing all passwords'
        ],
        correctAnswerIndex: 1,
        explanation: 'Least privilege limits lateral movement if an account or container is compromised.',
        skillTag: 'Security Compliance (SOC2/ISO27001)'
      },
      {
        id: 'cs-9',
        question: 'What is a DDoS (Distributed Denial of Service) attack?',
        options: [
          'Deleting database tables',
          'Flooding a target system with massive traffic from multiple compromised sources to overwhelm resources and crash services',
          'Stealing encryption keys',
          'Installing ransomware'
        ],
        correctAnswerIndex: 1,
        explanation: 'DDoS exhausts bandwidth or server connections, mitigated by CDNs and rate limiters.',
        skillTag: 'Network Security & Firewalls'
      },
      {
        id: 'cs-10',
        question: 'What is a firewall?',
        options: [
          'A physical wall made of concrete to prevent server fires',
          'A network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules',
          'An antivirus scanner for USB drives',
          'A password encryption algorithm'
        ],
        correctAnswerIndex: 1,
        explanation: 'Firewalls act as barriers between trusted internal networks and untrusted external networks.',
        skillTag: 'Network Security & Firewalls'
      }
    ],
    defaultProjects: [
      {
        id: 'p-cs-1',
        title: 'Security Vulnerability Scanner & Incident Response Playbook',
        problem: 'Security teams need automated port scanning and threat log analysis to detect anomalies.',
        difficulty: 'Advanced',
        skills: ['Network Security & Firewalls', 'Vulnerability Assessment & Penetration Testing', 'Python / Bash Scripting'],
        techStack: ['Python', 'Nmap API', 'FastAPI', 'React', 'Tailwind CSS'],
        milestones: ['Automated Nmap network scanner wrapper', 'Log parser for brute-force detection', 'Incident alerting webhook integration', 'Security audit reporting dashboard'],
        expectedOutput: 'Web application scanning network targets and generating vulnerability remediation reports.',
        portfolioValue: 'Showcases cybersecurity acumen, penetration testing, and defensive engineering.'
      }
    ]
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    category: 'Infrastructure & DevOps',
    description: 'Bridge development and operations by automating CI/CD pipelines, container orchestration, and system reliability.',
    salaryRange: '$120,000 - $175,000',
    demandScore: 95,
    requiredSkills: [
      { name: 'CI/CD Pipelines (GitHub Actions/Jenkins)', weight: 5 },
      { name: 'Docker & Kubernetes', weight: 5 },
      { name: 'Terraform & IaC', weight: 4 },
      { name: 'Linux & Bash Scripting', weight: 4 },
      { name: 'Monitoring & Observability (Prometheus/Grafana)', weight: 4 },
      { name: 'Cloud Platforms (AWS/GCP)', weight: 4 },
      { name: 'Git & Version Control', weight: 3 }
    ],
    keyResponsibilities: [
      'Build and maintain robust CI/CD deployment pipelines for automated testing and releases',
      'Manage container clusters using Kubernetes, Helm, and Docker',
      'Implement comprehensive monitoring, alerting, and logging with Prometheus and Grafana',
      'Automate infrastructure provisioning and disaster recovery workflows'
    ],
    entryRequirements: [
      'Strong background in Linux system administration and Bash/Python scripting',
      'Hands-on experience with Docker containerization and Kubernetes orchestration',
      'Familiarity with CI/CD tools (GitHub Actions, GitLab CI, Jenkins)',
      'Understanding of observability, metrics, and incident management'
    ],
    builtInQuestions: [
      {
        id: 'do-1',
        question: 'What is Prometheus and Grafana used for in DevOps?',
        options: [
          'Writing frontend CSS animations',
          'Prometheus collects and stores time-series metrics; Grafana visualizes those metrics in dashboards',
          'Managing relational database backups',
          'Compiling TypeScript code'
        ],
        correctAnswerIndex: 1,
        explanation: 'Prometheus + Grafana is the gold standard for cloud-native monitoring and observability.',
        skillTag: 'Monitoring & Observability (Prometheus/Grafana)'
      },
      {
        id: 'do-2',
        question: 'What is a Helm chart in Kubernetes?',
        options: [
          'A steering wheel for docker containers',
          'A package manager for Kubernetes that defines, installs, and upgrades even the most complex K8s applications',
          'A security firewall rule',
          'A database indexing tool'
        ],
        correctAnswerIndex: 1,
        explanation: 'Helm uses charts to template Kubernetes manifests for easy deployment and versioning.',
        skillTag: 'Docker & Kubernetes'
      },
      {
        id: 'do-3',
        question: 'What is blue-green deployment?',
        options: [
          'Deploying code only on Mondays and Fridays',
          'A release technique that uses two identical production environments (Blue and Green) to achieve zero-downtime deployments by switching router traffic',
          'A color scheme for terminal windows',
          'Encrypting database backups'
        ],
        correctAnswerIndex: 1,
        explanation: 'Blue-green eliminates downtime and enables instant rollbacks if issues occur.',
        skillTag: 'CI/CD Pipelines'
      },
      {
        id: 'do-4',
        question: 'What is a GitOps workflow?',
        options: [
          'Using Git for photo storage',
          'An operational framework that takes DevOps best practices and applies them to containerized infrastructure using Git as the single source of truth',
          'Running git push without passwords',
          'Merging branches automatically'
        ],
        correctAnswerIndex: 1,
        explanation: 'GitOps synchronizes declarative infrastructure definitions directly from Git repositories to clusters.',
        skillTag: 'Git & Version Control'
      },
      {
        id: 'do-5',
        question: 'What does container image layer caching do in Docker builds?',
        options: [
          'Deletes old images to save disk space',
          'Speeds up build times by reusing cached layers that have not changed since the previous build',
          'Encrypts container filesystems',
          'Allocates more RAM to running containers'
        ],
        correctAnswerIndex: 1,
        explanation: 'Layer caching avoids rebuilding unchanged instruction layers.',
        skillTag: 'Docker & Kubernetes'
      },
      {
        id: 'do-6',
        question: 'What is canary deployment?',
        options: [
          'Testing code in a coal mine simulator',
          'A technique where a new software version is rolled out to a small subset of users before making it available to everyone',
          'Deploying applications on bird-themed servers',
          'Backing up databases hourly'
        ],
        correctAnswerIndex: 1,
        explanation: 'Canary releases detect bugs with minimal user blast radius.',
        skillTag: 'CI/CD Pipelines'
      },
      {
        id: 'do-7',
        question: 'What is the purpose of a Kubernetes Liveness Probe?',
        options: [
          'To check if the container is listening on HTTP ports',
          'To know when to restart a container if the internal application process has deadlocked or crashed',
          'To measure network bandwidth',
          'To encrypt database traffic'
        ],
        correctAnswerIndex: 1,
        explanation: 'Liveness probes restart unhealthy containers automatically.',
        skillTag: 'Docker & Kubernetes'
      },
      {
        id: 'do-8',
        question: 'What is infrastructure drift?',
        options: [
          'When cloud servers physically move locations',
          'The discrepancy between the actual state of production infrastructure and the desired state defined in configuration or code',
          'Slow internet connection speeds',
          'Database query latency spikes'
        ],
        correctAnswerIndex: 1,
        explanation: 'Drift occurs when manual changes bypass IaC, resolved by terraform plan audits.',
        skillTag: 'Terraform & IaC'
      },
      {
        id: 'do-9',
        question: 'What is a load average in Linux system monitoring?',
        options: [
          'The total weight of server hardware',
          'The average number of processes that are either in a runnable or uninterruptable state over a given time period (1, 5, 15 minutes)',
          'Network packet loss percentage',
          'Free disk space ratio'
        ],
        correctAnswerIndex: 1,
        explanation: 'Load average reflects CPU queue demand.',
        skillTag: 'Linux & Bash Scripting'
      },
      {
        id: 'do-10',
        question: 'What is an immutable infrastructure pattern?',
        options: [
          'Infrastructure that is never allowed to be accessed',
          'An approach where servers are never modified after creation; instead, they are replaced entirely with new updated instances for every deployment',
          'Databases that cannot be queried',
          'Read-only git repositories'
        ],
        correctAnswerIndex: 1,
        explanation: 'Immutable infrastructure prevents configuration drift and ensures consistent deployments.',
        skillTag: 'Terraform & IaC'
      }
    ],
    defaultProjects: [
      {
        id: 'p-do-1',
        title: 'Zero-Downtime GitOps CI/CD Pipeline with Kubernetes & Prometheus',
        problem: 'Development teams need fully automated deployment pipelines with real-time health alerts.',
        difficulty: 'Advanced',
        skills: ['CI/CD Pipelines (GitHub Actions/Jenkins)', 'Docker & Kubernetes', 'Monitoring & Observability (Prometheus/Grafana)'],
        techStack: ['GitHub Actions', 'Kubernetes', 'Helm', 'Prometheus', 'Grafana', 'Docker'],
        milestones: ['Multi-stage CI/CD pipeline with test & security scans', 'Helm chart packaging for microservices', 'Prometheus alerting rules & Grafana metrics dashboard', 'Automated canary rollout verification'],
        expectedOutput: 'Fully automated deployment pipeline with real-time observability dashboards.',
        portfolioValue: 'Demonstrates elite DevOps, automation, and observability engineering.'
      }
    ]
  },
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    category: 'Software Engineering',
    description: 'Design, code, test, and maintain scalable software systems across various domains and tech stacks.',
    salaryRange: '$110,000 - $165,000',
    demandScore: 95,
    requiredSkills: [
      { name: 'Data Structures & Algorithms', weight: 5 },
      { name: 'System Design', weight: 5 },
      { name: 'JavaScript / Python / Java', weight: 5 },
      { name: 'Object-Oriented Programming', weight: 4 },
      { name: 'Databases & SQL', weight: 4 },
      { name: 'Git & Version Control', weight: 3 },
      { name: 'Unit Testing & TDD', weight: 3 }
    ],
    keyResponsibilities: [
      'Write clean, maintainable, and efficient code following software engineering best practices',
      'Design scalable system architectures and data models',
      'Conduct code reviews, write unit/integration tests, and debug complex production issues',
      'Collaborate with product and design teams to deliver robust features'
    ],
    entryRequirements: [
      'Degree in Computer Science or equivalent problem-solving proficiency',
      'Strong command of data structures, algorithms, and object-oriented principles',
      'Experience with at least one major programming language (Python, Java, TypeScript, C++)',
      'Familiarity with databases, version control, and testing frameworks'
    ],
    builtInQuestions: [
      {
        id: 'se-1',
        question: 'What is the time complexity of searching for an element in a balanced Binary Search Tree (BST)?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswerIndex: 1,
        explanation: 'Balanced BSTs halve the search space at each step, yielding logarithmic time complexity.',
        skillTag: 'Data Structures & Algorithms'
      },
      {
        id: 'se-2',
        question: 'What is polymorphism in Object-Oriented Programming?',
        options: [
          'Having multiple database tables',
          'The ability of different classes to respond to the same message or method call in different ways',
          'Encrypting data multiple times',
          'Running multiple threads simultaneously'
        ],
        correctAnswerIndex: 1,
        explanation: 'Polymorphism allows interface-based programming and method overriding.',
        skillTag: 'Object-Oriented Programming'
      },
      {
        id: 'se-3',
        question: 'What is the difference between a process and a thread?',
        options: [
          'A process has its own independent memory space; threads share the same memory space of their parent process',
          'Threads are slower than processes',
          'Processes can only run on Linux',
          'There is no difference'
        ],
        correctAnswerIndex: 0,
        explanation: 'Processes are isolated, whereas threads within a process share memory for fast communication.',
        skillTag: 'System Design'
      },
      {
        id: 'se-4',
        question: 'What is Test-Driven Development (TDD)?',
        options: [
          'Writing tests after deploying to production',
          'A software development process where you write automated unit tests defining desired behavior before writing the actual implementation code',
          'Manual QA testing by users',
          'Performance benchmarking'
        ],
        correctAnswerIndex: 1,
        explanation: 'TDD follows the Red-Green-Refactor cycle to ensure clean, testable code.',
        skillTag: 'Unit Testing & TDD'
      },
      {
        id: 'se-5',
        question: 'What is a hash collision in data structures?',
        options: [
          'When two computers crash simultaneously',
          'When two different keys hash to the same index array location',
          'When database indexes are corrupted',
          'Network packet loss'
        ],
        correctAnswerIndex: 1,
        explanation: 'Hash collisions are handled via chaining or open addressing in hash tables.',
        skillTag: 'Data Structures & Algorithms'
      },
      {
        id: 'se-6',
        question: 'What is the Singleton design pattern?',
        options: [
          'A pattern for a single database record',
          'A software design pattern that restricts the instantiation of a class to one single object instance',
          'A function with only one parameter',
          'A single-page React app'
        ],
        correctAnswerIndex: 1,
        explanation: 'Singleton ensures global point of access for shared services like configuration managers.',
        skillTag: 'Object-Oriented Programming'
      },
      {
        id: 'se-7',
        question: 'What is database normalization?',
        options: [
          'Backing up databases every night',
          'The process of structuring relational database tables to reduce data redundancy and improve data integrity',
          'Encrypting user passwords',
          'Sorting rows alphabetically'
        ],
        correctAnswerIndex: 1,
        explanation: 'Normalization organizes columns and tables into normal forms (1NF, 2NF, 3NF).',
        skillTag: 'Databases & SQL'
      },
      {
        id: 'se-8',
        question: 'What is a RESTful API constraint regarding statelessness?',
        options: [
          'Servers must never store any data',
          'Each request from client to server must contain all the information necessary to understand and process the request',
          'Clients must use static IP addresses',
          'Databases must be read-only'
        ],
        correctAnswerIndex: 1,
        explanation: 'Statelessness ensures servers do not rely on stored session context from previous requests.',
        skillTag: 'System Design'
      },
      {
        id: 'se-9',
        question: 'What is the purpose of Git rebase?',
        options: [
          'To delete a repository permanently',
          'To integrate changes from one branch onto another by moving or combining a sequence of commits to a new base commit',
          'To reset password credentials',
          'To tag release versions'
        ],
        correctAnswerIndex: 1,
        explanation: 'Rebasing creates a clean, linear project commit history.',
        skillTag: 'Git & Version Control'
      },
      {
        id: 'se-10',
        question: 'What is Big O notation used for?',
        options: [
          'Measuring physical file size in megabytes',
          'Describing the asymptotic performance or complexity of an algorithm in terms of input size growth',
          'Calculating server power consumption',
          'Formatting JSON logs'
        ],
        correctAnswerIndex: 1,
        explanation: 'Big O classifies algorithms by time and space efficiency as input scales.',
        skillTag: 'Data Structures & Algorithms'
      }
    ],
    defaultProjects: [
      {
        id: 'p-se-1',
        title: 'Algorithmic Problem Solver & System Design Visualizer',
        problem: 'Engineers need interactive visualizations of data structures and algorithms to master technical interviews.',
        difficulty: 'Intermediate',
        skills: ['Data Structures & Algorithms', 'System Design', 'JavaScript / Python / Java'],
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
        milestones: ['Interactive sorting & pathfinding visualizer', 'Data structure simulator (Trees & Graphs)', 'System design architecture diagram builder', 'Performance complexity benchmarking dashboard'],
        expectedOutput: 'An interactive web application demonstrating algorithms and system architecture concepts.',
        portfolioValue: 'Showcases deep computer science fundamentals and algorithmic proficiency.'
      }
    ]
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Data & Analytics',
    description: 'Transform raw data into compelling dashboards, actionable business metrics, and strategic insights.',
    salaryRange: '$85,000 - $130,000',
    demandScore: 91,
    requiredSkills: [
      { name: 'Advanced SQL', weight: 5 },
      { name: 'Excel & Google Sheets', weight: 5 },
      { name: 'Data Visualization (Tableau/PowerBI)', weight: 5 },
      { name: 'Python or R (Pandas)', weight: 4 },
      { name: 'Statistics & Business Metrics', weight: 4 },
      { name: 'Data Cleaning & ETL', weight: 4 },
      { name: 'Communication & Storytelling', weight: 3 }
    ],
    keyResponsibilities: [
      'Write complex SQL queries to extract and aggregate business data',
      'Build interactive executive dashboards in Tableau or Power BI',
      'Analyze KPIs, conversion funnels, and user retention cohorts',
      'Present actionable data insights to cross-functional stakeholders'
    ],
    entryRequirements: [
      'Proficiency in advanced SQL (Window functions, CTEs, Joins)',
      'Strong experience with visualization tools (Tableau, Power BI, or Looker)',
      'Familiarity with data manipulation in Python (Pandas) or Excel',
      'Strong business acumen and ability to translate data into strategic recommendations'
    ],
    builtInQuestions: [
      {
        id: 'da-1',
        question: 'What is a SQL Common Table Expression (CTE)?',
        options: [
          'A physical table stored on disk',
          'A temporary result set defined within the execution scope of a single SELECT, INSERT, UPDATE, or DELETE statement using WITH',
          'A database backup routine',
          'An encrypted column'
        ],
        correctAnswerIndex: 1,
        explanation: 'CTEs improve query readability and modularity, often replacing complex subqueries.',
        skillTag: 'Advanced SQL'
      },
      {
        id: 'da-2',
        question: 'What is a Window Function in SQL?',
        options: [
          'A function that opens desktop windows',
          'A function that performs a calculation across a set of table rows that are somehow related to the current row (e.g. OVER (PARTITION BY ...))',
          'A query filter for date ranges',
          'A database security firewall'
        ],
        correctAnswerIndex: 1,
        explanation: 'Window functions allow running totals, rankings, and moving averages without collapsing rows.',
        skillTag: 'Advanced SQL'
      },
      {
        id: 'da-3',
        question: 'What is cohort analysis in business analytics?',
        options: [
          'Comparing two different database engines',
          'Grouping users by shared characteristics or acquisition time periods to track their behavior over time',
          'Encrypting user passwords',
          'Testing server latency'
        ],
        correctAnswerIndex: 1,
        explanation: 'Cohort analysis reveals user retention and churn trends across specific sign-up batches.',
        skillTag: 'Statistics & Business Metrics'
      },
      {
        id: 'da-4',
        question: 'What is the difference between correlation and causation?',
        options: [
          'They mean the exact same thing',
          'Correlation indicates a statistical relationship between two variables, while causation means one variable directly causes the other to occur',
          'Causation can be calculated in Excel; correlation cannot',
          'Correlation only applies to graphs'
        ],
        correctAnswerIndex: 1,
        explanation: 'Mistaking correlation for causation is a classic data analysis fallacy.',
        skillTag: 'Statistics & Business Metrics'
      },
      {
        id: 'da-5',
        question: 'What is an ETL pipeline?',
        options: [
          'Encryption, Transmission, and Logging',
          'Extract, Transform, Load; the process of gathering data from sources, cleaning it, and loading it into a data warehouse',
          'Error Testing Library',
          'Executive Table Layout'
        ],
        correctAnswerIndex: 1,
        explanation: 'ETL pipelines ingest and prepare raw data for analytical reporting.',
        skillTag: 'Data Cleaning & ETL'
      },
      {
        id: 'da-6',
        question: 'What is a VLOOKUP or XLOOKUP used for in spreadsheet software?',
        options: [
          'To create 3D charts',
          'To search for a value in the leftmost column of a table and return a value in the same row from another column',
          'To check spelling errors',
          'To format currency cells'
        ],
        correctAnswerIndex: 1,
        explanation: 'Lookup formulas connect and retrieve matching data across spreadsheet tables.',
        skillTag: 'Excel & Google Sheets'
      },
      {
        id: 'da-7',
        question: 'What is data visualization best practice for categorical comparisons?',
        options: [
          'Pie charts with 20 slices',
          'Bar charts or column charts, which allow easy visual length comparisons',
          'Randomly colored point scatters',
          'Raw text tables only'
        ],
        correctAnswerIndex: 1,
        explanation: 'Bar charts make comparing discrete categories intuitive and precise.',
        skillTag: 'Data Visualization (Tableau/PowerBI)'
      },
      {
        id: 'da-8',
        question: 'What is data cleaning in analytics workflows?',
        options: [
          'Washing laptop screens',
          'Detecting and correcting corrupt, inaccurate, duplicate, or incomplete records from a dataset',
          'Deleting database backups',
          'Minimizing CSV file sizes'
        ],
        correctAnswerIndex: 1,
        explanation: 'Data cleaning ensures analyses are based on accurate, reliable inputs.',
        skillTag: 'Data Cleaning & ETL'
      },
      {
        id: 'da-9',
        question: 'What is a KPI (Key Performance Indicator)?',
        options: [
          'Kernel Processing Interrupt',
          'A measurable value that demonstrates how effectively a company is achieving key business objectives',
          'Key Programming Identifier',
          'Keyboard Protocol Interface'
        ],
        correctAnswerIndex: 1,
        explanation: 'KPIs quantify business success and track strategic health.',
        skillTag: 'Statistics & Business Metrics'
      },
      {
        id: 'da-10',
        question: 'What is data skew in SQL queries or data warehouses?',
        options: [
          'Charts leaning to the left',
          'When data is unevenly distributed across partitions or join keys, causing some nodes to process 99% of the work while others sit idle',
          'Typo errors in SQL keywords',
          'Incorrect date formatting'
        ],
        correctAnswerIndex: 1,
        explanation: 'Data skew creates performance bottlenecks in large distributed analytical databases.',
        skillTag: 'Advanced SQL'
      }
    ],
    defaultProjects: [
      {
        id: 'p-da-1',
        title: 'Executive Business Intelligence & KPI Analytics Dashboard',
        problem: 'Management needs real-time visibility into sales funnels, regional revenue, and customer cohorts.',
        difficulty: 'Beginner',
        skills: ['Advanced SQL', 'Data Visualization (Tableau/PowerBI)', 'Excel & Google Sheets'],
        techStack: ['Python', 'Pandas', 'Plotly / Recharts', 'Streamlit', 'SQL'],
        milestones: ['SQL data extraction & cohort aggregation', 'ETL script for data cleaning', 'Interactive dashboard with metric filters', 'Business insights executive summary report'],
        expectedOutput: 'Interactive BI dashboard displaying revenue trends, conversion funnels, and customer retention.',
        portfolioValue: 'Demonstrates data storytelling, SQL proficiency, and executive dashboard design.'
      }
    ]
  }
];

export const DEFAULT_INTERVIEW_QUESTIONS = [
  {
    id: 'iq-1',
    question: 'Explain how you would design a scalable URL shortener service like TinyURL handling 100M requests daily.',
    type: 'Technical' as const,
    topic: 'System Design',
    sampleKeyPoints: [
      'Traffic estimation (QPS calculation for reads vs writes)',
      'Database choice (NoSQL like Cassandra or DynamoDB for horizontal write throughput)',
      'Base62 encoding algorithm for short URL generation',
      'Caching layer with Redis for hot URLs to minimize database hits'
    ]
  },
  {
    id: 'iq-2',
    question: 'Tell me about a time when you had a major disagreement with a teammate over a technical approach. How did you resolve it?',
    type: 'Behavioral' as const,
    topic: 'Collaboration & Conflict Resolution',
    sampleKeyPoints: [
      'Active listening and understanding the other engineer\'s perspective',
      'Focusing on objective metrics, benchmarks, or user data rather than personal preference',
      'Proposing a time-boxed proof-of-concept (PoC) to evaluate both approaches',
      'Reaching consensus and documenting the final decision'
    ]
  },
  {
    id: 'iq-3',
    question: 'What is the difference between process and component re-rendering in React, and how do you optimize performance?',
    type: 'Technical' as const,
    topic: 'Frontend Architecture',
    sampleKeyPoints: [
      'Understanding React reconciliation and virtual DOM diffing',
      'Using React.memo for pure functional components',
      'Using useCallback and useMemo hooks to memoize callbacks and expensive computations',
      'Lifting state appropriately to avoid unnecessary top-level re-render cascades'
    ]
  },
  {
    id: 'iq-4',
    question: 'Describe a situation where a project deadline was at risk due to unexpected scope creep. How did you handle it?',
    type: 'Behavioral' as const,
    topic: 'Project Management & Agility',
    sampleKeyPoints: [
      'Transparent communication with stakeholders early on',
      'Prioritizing features using MoSCoW (Must have, Should have, Could have, Won\'t have)',
      'Negotiating scope trade-offs or phased rollouts',
      'Delivering MVP core value on time while scheduling deferred features for v2'
    ]
  },
  {
    id: 'iq-5',
    question: 'Explain how vector embeddings and cosine similarity enable semantic search in RAG systems.',
    type: 'Technical' as const,
    topic: 'Artificial Intelligence & GenAI',
    sampleKeyPoints: [
      'Converting text chunks into high-dimensional numerical vectors using embedding models',
      'Storing vectors in specialized vector databases (Chroma, Pinecone, pgvector)',
      'Calculating cosine similarity between user query vector and document vectors',
      'Retrieving top-k semantic matches to provide context to LLMs'
    ]
  }
];
