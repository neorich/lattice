import { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'decision-making',
    name: 'Decision Making',
    description: 'Frameworks for making better choices under uncertainty.',
    gradient: 'from-blue-500 via-indigo-500 to-violet-600',
    models: [
      { 
        id: 'first-principles', 
        name: 'First Principles', 
        shortDescription: 'Breaking a problem down to the basic elements and building up from there.',
        content: {
          definition: "Deconstructing a problem into its fundamental truths and building a solution from scratch, rather than reasoning by analogy.",
          analogy: "A Chef vs. A Cook. A cook follows a recipe. A chef understands ingredients and flavor profiles to create something new.",
          analogyIcon: "ChefHat",
          visualColor: "bg-orange-500",
          origin: "Aristotle coined the term 'first basis from which a thing is known.' It was later popularized in modern tech by Elon Musk to explain how SpaceX reduced rocket costs by 90%.",
          howToUse: [
            "Identify your current assumptions.",
            "Break the problem down into fundamental truths.",
            "Create a new solution from scratch using those truths."
          ],
          examples: [
            "**SpaceX:** Instead of accepting that rockets are expensive (Analogy), Musk calculated the cost of raw materials—aluminum, titanium, copper, and carbon fiber—was only 2% of a rocket's price. He built them in-house.",
            "**Cooking:** Instead of asking 'What existing dish can I make?' (Analogy), look at your fridge ingredients and ask 'What flavor profiles combine well chemically?' (First Principles)."
          ],
          quote: "I think it's important to reason from first principles rather than by analogy."
        }
      },
      { 
        id: 'opportunity-cost', 
        name: 'Opportunity Cost', 
        shortDescription: 'The value of the next best alternative foregone.',
        content: {
          definition: "The true cost of something is not just the money you spend, but what you give up to get it. Every choice implies a sacrifice of another choice.",
          analogy: "The Fork in the Road. You cannot take both paths. Walking down one means 'paying' the cost of never seeing the other.",
          analogyIcon: "Split",
          visualColor: "bg-pink-500",
          origin: "Introduced by Austrian economist Friedrich von Wieser in 1914. It is the foundation of modern economic theory—resources are scarce, so every decision is a trade-off.",
          howToUse: [
            "Identify the hidden 'unseen' alternative.",
            "Ask 'If I didn't do this, what would I do with this time/money?'",
            "Compare the value of the choice vs. the value of the alternative."
          ],
          examples: [
            "**Free College:** Even if tuition is $0, the opportunity cost is the 4 years of salary and work experience you miss out on while studying.",
            "**Queuing:** Waiting 30 minutes for a free $5 burger. If your time is worth $20/hour, you just 'paid' $10 for a free burger."
          ],
          quote: "The cost of something is what you give up to get it."
        }
      },
      { 
        id: 'map-territory', 
        name: 'The Map is Not the Territory', 
        shortDescription: 'The model of reality is not reality itself.',
        content: {
          definition: "A map is a reduction of what it represents. If the map were perfect, it would be the size of the territory itself. Never confuse the model for the reality.",
          analogy: "The Menu vs. The Meal. You cannot eat the menu. It just points you to the food.",
          analogyIcon: "Map",
          visualColor: "bg-teal-500",
          origin: "Coined by Alfred Korzybski in 1931. He noticed that during WWI, soldiers would sometimes follow maps into trenches that didn't exist, leading to disaster.",
          howToUse: [
            "Remember that metrics (GDP, IQ, BMI) are just maps, not the reality.",
            "Update your map when it conflicts with the terrain.",
            "Don't optimize for the metric at the expense of the goal."
          ],
          examples: [
            "**GPS:** If your GPS says there is a road, but you see a lake, trust your eyes (Territory), not the GPS (Map).",
            "**Resume:** A resume (Map) describes a candidate, but the actual interview and work trial (Territory) reveal their true skill."
          ],
          quote: "The map appears to us more real than the land."
        }
      },
      { 
        id: 'probabilistic-thinking', 
        name: 'Probabilistic Thinking', 
        shortDescription: 'Estimating the likelihood of outcomes instead of thinking in binary terms.',
        content: {
          definition: "Trying to estimate the likelihood of any specific outcome coming to pass. The future is not deterministic (will happen / won't happen), but a distribution of possibilities.",
          analogy: "The Poker Player. A pro doesn't know the next card, but they bet based on the mathematical odds of winning.",
          analogyIcon: "Dices",
          visualColor: "bg-indigo-500",
          origin: "Roots in the correspondence between Pierre de Fermat and Blaise Pascal (1654), which laid the foundation for probability theory to solve gambling disputes.",
          howToUse: [
            "Stop saying 'I know' or 'It will happen'.",
            "Start saying 'I am 80% confident'.",
            "Update your probabilities as new information arrives (Bayesian Updating)."
          ],
          examples: [
            "**Weather:** '30% chance of rain' doesn't mean the meteorologist is wrong if it doesn't rain. It means in 3 out of 10 similar days, it rained.",
            "**Startups:** A VC knows 90% of startups fail. They invest in 10, knowing one success will cover the losses of the others."
          ],
          quote: "It is a truth very certain that, when it is not in our power to determine what is true, we ought to follow what is most probable."
        }
      },
      { 
        id: 'second-order-thinking', 
        name: 'Second-Order Thinking', 
        shortDescription: 'Considering the consequences of the consequences.',
        content: {
          definition: "Thinking beyond the immediate results of an action to consider the long-term effects. Asking 'And then what?'",
          analogy: "Dominoes. First-order thinking is pushing the first domino. Second-order thinking is knowing which pattern will fall 10 steps later.",
          analogyIcon: "LayoutList",
          visualColor: "bg-emerald-500",
          origin: "Popularized by Howard Marks and Ray Dalio. Marks noted that 'First-level thinking is simplistic and superficial... Second-level thinking is deep, complex, and convoluted.'",
          howToUse: [
            "Ask 'And then what?' after making a decision.",
            "Think across time: 10 minutes, 10 months, 10 years.",
            "Identify if the immediate gain causes long-term pain."
          ],
          examples: [
            "**Antibiotics:** Taking them cures the infection (1st order), but overuse creates resistant superbugs (2nd order).",
            "**Rent Control:** Caps rent prices making housing affordable now (1st order), but discourages building new apartments, causing a shortage later (2nd order)."
          ]
        }
      },
      { 
        id: 'inversion', 
        name: 'Inversion', 
        shortDescription: 'Thinking forward and backward; avoiding stupidity vs seeking brilliance.',
        content: {
          definition: "Instead of trying to solve a problem directly, focus on what you want to avoid. It is easier to avoid stupidity than to be brilliant.",
          analogy: "The Reverse Gear. Sometimes the only way to get a car out of a tight spot is to go backward before going forward.",
          analogyIcon: "Undo2",
          visualColor: "bg-cyan-500",
          origin: "Carl Gustav Jacobi, a German mathematician, often solved difficult problems by following the maxim: 'man muss immer umkehren' (one must always turn back).",
          howToUse: [
            "Define the worst possible outcome.",
            "List the steps that would guarantee that failure.",
            "Do the opposite."
          ],
          examples: [
            "**Health:** Instead of asking 'How do I become an athlete?', ask 'How do I ruin my health?' (Sit all day, eat sugar). Avoid those.",
            "**Relationships:** Instead of 'How do I find the perfect partner?', ask 'What destroys a relationship?' (Dishonesty, contempt). Don't do those."
          ],
          quote: "Invert, always invert."
        }
      },
    ]
  },
  {
    id: 'systems-thinking',
    name: 'Systems Thinking',
    description: 'Understanding how parts influence one another within a whole.',
    gradient: 'from-emerald-400 via-teal-500 to-cyan-600',
    models: [
      { 
        id: 'incentives', 
        name: 'Incentives (Cobra Effect)', 
        shortDescription: 'You get what you reward, not necessarily what you want.',
        content: {
          definition: "Creatures respond to rewards. If the incentive structure is flawed, people will game the system, often leading to unintended negative consequences.",
          analogy: "Rat Farming. If you pay people for dead rats to reduce the population, they will breed rats to sell them to you.",
          analogyIcon: "Rat",
          visualColor: "bg-yellow-600",
          origin: "Originates from British colonial rule in India. The government offered a bounty for every dead cobra. Locals began breeding cobras for the income. When the bounty stopped, they released the snakes, increasing the population.",
          howToUse: [
            "Trace the money/reward.",
            "Ask 'How would a selfish person game this rule?'",
            "Align incentives so the selfish behavior benefits the group."
          ],
          examples: [
            "**Sales:** If you pay software developers by lines of code written, they will write verbose, bloated code.",
            "**Wells Fargo:** Employees were incentivized to open new accounts. They opened millions of fake accounts to hit targets, destroying the bank's reputation."
          ],
          quote: "Show me the incentive and I will show you the outcome."
        }
      },
      { 
        id: 'entropy', 
        name: 'Entropy', 
        shortDescription: 'The tendency of things to move from order to disorder.',
        content: {
          definition: "The universe trends toward chaos. Without constant energy input, systems degrade, organizations crumble, and rooms get messy.",
          analogy: "The Sandcastle. You spend hours building it (ordering the sand), but one wave (chaos) destroys it. It never rebuilds itself.",
          analogyIcon: "Wind",
          visualColor: "bg-stone-500",
          origin: "The Second Law of Thermodynamics. Formulated by Rudolf Clausius in 1850, defining the unavailability of a system's thermal energy for conversion into mechanical work.",
          howToUse: [
            "Accept that maintenance is not optional.",
            "Apply energy early to fix small problems before they become big chaos.",
            "Simplify systems—complex systems have more ways to break (high entropy)."
          ],
          examples: [
            "**Business:** A company culture doesn't stay 'good' on its own. It requires constant reinforcement (energy) or it becomes toxic.",
            "**Relationships:** A marriage requires constant effort. If you leave it alone, it doesn't stay the same; it falls apart."
          ],
          quote: "Chaos is the natural state. Order requires energy."
        }
      },
      { 
        id: 'leverage', 
        name: 'Leverage', 
        shortDescription: 'Achieving a huge output with a small input.',
        content: {
          definition: "Tools that amplify your effort. In the modern age, code and media are 'permissionless leverage'—they work for you while you sleep.",
          analogy: " The Crowbar. With a crowbar, a weak person can lift a heavy rock. With code, one person can serve millions.",
          analogyIcon: "Hammer",
          visualColor: "bg-purple-500",
          origin: "Archimedes, the ancient Greek mathematician, famously illustrated the mechanical advantage of the lever.",
          howToUse: [
            "Identify where 1 hour of work = 1 hour of output (low leverage).",
            "Move to tasks where 1 hour of work = 100+ hours of output (high leverage).",
            "Use Code, Capital, Labor, or Media."
          ],
          examples: [
            "**Coding:** You write a script once (input), and it runs forever without you (output).",
            "**Podcasting:** You record once, and millions can listen to it at any time."
          ],
          quote: "Give me a lever long enough and a fulcrum on which to place it, and I shall move the world."
        }
      },
      { 
        id: 'feedback-loops', 
        name: 'Feedback Loops', 
        shortDescription: 'Mechanisms that self-regulate systems (positive and negative loops).',
        content: {
          definition: "A system structure where output from one node is returned as input to the same node.",
          analogy: "Thermostat vs. Microphone. A thermostat is a balancing loop (stabilizes). A microphone near a speaker is a reinforcing loop (screeching noise).",
          analogyIcon: "RefreshCw",
          visualColor: "bg-sky-500",
          origin: "Central to Control Theory and Cybernetics (Norbert Wiener, 1948). Used to describe how biological and mechanical systems maintain homeostasis.",
          howToUse: [
            "Identify if a system is stabilizing (balancing) or compounding (reinforcing).",
            "Add friction to bad reinforcing loops.",
            "Remove friction from good reinforcing loops."
          ],
          examples: [
            "**Panic Buying:** People see empty shelves, so they buy more, which makes shelves emptier (Reinforcing).",
            "**Sweating:** Body heats up -> Sweat glands activate -> Body cools down (Balancing)."
          ]
        }
      },
      { 
        id: 'bottlenecks', 
        name: 'Theory of Constraints', 
        shortDescription: 'Identifying the limiting factor that stands in the way of achieving a goal.',
        content: {
          definition: "A chain is no stronger than its weakest link. Improving non-bottlenecks is a waste of time.",
          analogy: "The Hourglass. No matter how much sand you put in the top, the flow is determined by the width of the narrowest part.",
          analogyIcon: "Hourglass",
          visualColor: "bg-amber-500",
          origin: "Introduced by Eliyahu Goldratt in his 1984 business novel 'The Goal'. It revolutionized supply chain management.",
          howToUse: [
            "Identify the constraint (the slowest part).",
            "Focus all resources on widening that constraint.",
            "Don't worry about other parts until the constraint is fixed."
          ],
          examples: [
            "**Traffic:** Expanding a 4-lane highway into 6 lanes is useless if it funnels into a 1-lane bridge (the bottleneck).",
            "**Business:** If you have great sales but poor delivery, hiring more salespeople will just break your delivery system faster."
          ]
        }
      },
      { 
        id: 'critical-mass', 
        name: 'Critical Mass', 
        shortDescription: 'The tipping point where a system becomes self-sustaining.',
        content: {
          definition: "The minimum amount of something required to start or maintain a venture.",
          analogy: "Nuclear Reaction. You need enough material for the reaction to sustain itself.",
          analogyIcon: "TrendingUp",
          visualColor: "bg-red-500",
          origin: "Originally a physics term for nuclear fission. Adopted in sociology to describe the point where a new idea or product becomes self-sustaining in a population.",
          howToUse: [
            "Identify the threshold needed for success.",
            "Push hard early to reach the threshold.",
            "Once reached, let momentum take over."
          ],
          examples: [
            "**Social Apps:** WhatsApp needs your friends to be on it to be useful. It needs a critical mass of users.",
            "**Habits:** Doing a habit for 60 days is hard work. After that, it becomes automatic (critical mass reached)."
          ]
        }
      },
    ]
  },
  {
    id: 'psychology',
    name: 'Psychology & Bias',
    description: 'Understanding how our brains work and where they fail us.',
    gradient: 'from-pink-500 via-rose-500 to-red-600',
    models: [
      { 
        id: 'confirmation-bias', 
        name: 'Confirmation Bias', 
        shortDescription: 'The tendency to search for information that confirms one’s prior beliefs.',
        content: {
          definition: "Our brains are wired to ignore evidence that contradicts what we already think and cling to evidence that supports it.",
          analogy: "The Filter Bubble. It's like wearing red glasses; everything looks red, so you think the world is red.",
          analogyIcon: "Glasses",
          visualColor: "bg-indigo-500",
          origin: "First observed by Greek historians like Thucydides, but formally experimented on by Peter Wason in the 1960s.",
          howToUse: [
            "Actively look for evidence that proves you WRONG.",
            "Ask 'What would have to happen for me to change my mind?'",
            "Diversify your information sources."
          ],
          examples: [
            "**Politics:** Watching only news channels that align with your party and thinking the other side is 'brainwashed'.",
            "**Dating:** Ignoring 'red flags' because you really want the person to be 'the one'."
          ]
        }
      },
      { 
        id: 'hanlons-razor', 
        name: "Hanlon's Razor", 
        shortDescription: 'Never attribute to malice that which is adequately explained by stupidity.',
        content: {
          definition: "Most bad things happen because of neglect, ignorance, or incompetence, not because of an evil plot.",
          analogy: "The Clumsy Waiter. He didn't spill the soup to ruin your shirt; he just tripped.",
          analogyIcon: "Smile",
          visualColor: "bg-yellow-500",
          origin: "Attributed to Robert J. Hanlon in a submission to a joke book in 1980, though similar sentiments exist in works by Goethe and Einstein.",
          howToUse: [
            "Don't take things personally.",
            "Assume the other person is tired, stressed, or untrained.",
            "React with help rather than anger."
          ],
          examples: [
            "**Traffic:** The person who cut you off probably didn't see you (stupidity/neglect), they aren't out to get you (malice).",
            "**Tech:** The website is down because of a bad update, not because the company hates you."
          ]
        }
      },
      { 
        id: 'sunk-cost', 
        name: 'Sunk Cost Fallacy', 
        shortDescription: 'Continuing a behavior as a result of previously invested resources.',
        content: {
          definition: "Throwing good money after bad. Making decisions based on past costs rather than future utility.",
          analogy: "Spilled Milk. You can't un-spill it. Decisions should be based on the future, not the past.",
          analogyIcon: "Trash2",
          visualColor: "bg-stone-500",
          origin: "A fundamental concept in Economics and Behavioral Psychology. It explains why humans are loss-averse rather than value-maximizing.",
          howToUse: [
            "Ignore the past investment (time or money).",
            "Ask 'If I started today with zero investment, would I still do this?'",
            "Be willing to quit early."
          ],
          examples: [
            "**Bad Movies:** Finishing a terrible movie because you paid for the ticket. You lose time AND money.",
            "**Projects:** Continuing a failing project because 'we've already spent $1 million'."
          ]
        }
      },
      { 
        id: 'circle-competence', 
        name: 'Circle of Competence', 
        shortDescription: 'Know what you know, and more importantly, what you do not know.',
        content: {
          definition: "Success comes from acting within the area where you have an edge. The size of the circle matters less than knowing its boundaries.",
          analogy: "The Home Court. You play best on the court you practiced on. Step outside, and you are an amateur.",
          analogyIcon: "CircleDot",
          visualColor: "bg-fuchsia-500",
          origin: "Developed by Warren Buffett and Charlie Munger in their shareholder letters to describe their investment strategy.",
          howToUse: [
            "Define exactly what you are good at.",
            "Play games within that circle.",
            "Say 'I don't know' immediately when stepping outside."
          ],
          examples: [
            "**Warren Buffett:** He invests only in businesses he understands (Coke, Insurance) and ignores tech stocks he doesn't, avoiding massive losses.",
            "**Sports:** A pro swimmer doesn't try to compete in the NBA just because they are an 'athlete'."
          ],
          quote: "You don't have to be an expert on every company. You only have to be able to evaluate companies within your circle of competence."
        }
      },
      { 
        id: 'spotlight-effect', 
        name: 'Spotlight Effect', 
        shortDescription: 'Overestimating how much people notice you.',
        content: {
          definition: "We tend to believe we are being noticed more than we really are. Everyone is actually the main character in their own movie, not yours.",
          analogy: "The Stage. You feel like you are center stage with a spotlight, but the audience is looking at their phones.",
          analogyIcon: "Sun",
          visualColor: "bg-orange-400",
          origin: "Coined by psychologists Thomas Gilovich and Kenneth Savitsky. In a famous 2000 study, they made students wear embarrassing Barry Manilow t-shirts.",
          howToUse: [
            "Realize nobody cares as much as you do.",
            "Stop holding back out of fear of embarrassment.",
            "Wear the shirt you like."
          ],
          examples: [
            "**Stain on Shirt:** You think everyone sees the coffee stain. In reality, most people won't even look at you.",
            "**Public Speaking:** You think the audience sees your hands shaking. They are actually just listening to your words."
          ]
        }
      },
    ]
  },
  {
    id: 'productivity',
    name: 'Productivity',
    description: 'Tools for optimizing output and managing time.',
    gradient: 'from-orange-500 via-amber-500 to-yellow-500',
    models: [
      { 
        id: 'activation-energy', 
        name: 'Activation Energy', 
        shortDescription: 'The energy required to start a reaction is often higher than the energy to maintain it.',
        content: {
          definition: "The hardest part of any task is starting. Once you overcome the initial friction, momentum carries you forward.",
          analogy: "Rolling a Boulder. Pushing a boulder from a standstill is exhausting. Keeping it rolling is easy.",
          analogyIcon: "Zap",
          visualColor: "bg-yellow-400",
          origin: "Svante Arrhenius (1889) defined this in chemistry as the energy provided to a chemical system to result in a potential reaction.",
          howToUse: [
            "Reduce the friction to start (e.g., put gym clothes out the night before).",
            "Use the '2-minute rule': Just do the first 2 minutes.",
            "Don't worry about finishing, just worry about starting."
          ],
          examples: [
            "**Writing:** The blank page is scary. Writing one sentence breaks the tension.",
            "**Gym:** Driving to the gym is the hard part. Once you are there, working out happens naturally."
          ]
        }
      },
      { 
        id: 'pareto-principle', 
        name: 'Pareto Principle (80/20)', 
        shortDescription: '80% of effects come from 20% of causes.',
        content: {
          definition: "The relationship between input and output is rarely 1:1. A few key inputs create most of the results.",
          analogy: "The Vital Few. In a garden, 20% of the pods contain 80% of the peas.",
          analogyIcon: "PieChart",
          visualColor: "bg-blue-500",
          origin: "Vilfredo Pareto (1906) observed that 80% of the land in Italy was owned by 20% of the population. He later found this ratio appeared everywhere.",
          howToUse: [
            "Identify the top 20% of tasks that yield 80% of value.",
            "Ruthlessly eliminate or delegate the bottom 80%.",
            "Focus on high-leverage activities."
          ],
          examples: [
            "**Wardrobe:** You wear 20% of your clothes 80% of the time.",
            "**Bugs:** 20% of the bugs cause 80% of the crashes."
          ]
        }
      },
      { 
        id: 'parkinsons-law', 
        name: "Parkinson's Law", 
        shortDescription: 'Work expands to fill the time available for its completion.',
        content: {
          definition: "If you give yourself a week to do a two-hour task, the task will become complex enough to fill the week.",
          analogy: "Gas in a Container. Gas expands to fill whatever space you give it.",
          analogyIcon: "Clock",
          visualColor: "bg-red-500",
          origin: "Cyril Northcote Parkinson (1955). He noted that as the British Empire shrank, the number of employees in the Colonial Office increased.",
          howToUse: [
            "Set aggressively short deadlines.",
            "Restrict time to force focus and simplicity.",
            "Don't wait until the last minute; move the last minute closer."
          ],
          examples: [
            "**Vacation:** You get more done in the day before vacation than in the previous three weeks combined.",
            "**Meetings:** A 1 hour meeting takes 1 hour. A 15 minute meeting takes 15 minutes."
          ]
        }
      },
      { 
        id: 'compound-interest', 
        name: 'Compounding', 
        shortDescription: 'Small, consistent actions leading to massive results over time.',
        content: {
          definition: "Consistency matters more than intensity. Returns on investment generate their own returns.",
          analogy: "The Snowball. A small snowball rolling down a hill picks up more snow with every turn.",
          analogyIcon: "TrendingUp",
          visualColor: "bg-green-500",
          origin: "While the concept is ancient, the mathematical formalization of compound interest is credited to 17th-century mathematicians like Jacob Bernoulli.",
          howToUse: [
            "Be patient; the early results are invisible.",
            "Don't interrupt the process.",
            "Focus on small, daily habits."
          ],
          examples: [
            "**Knowledge:** Reading 20 pages a day is 30 books a year.",
            "**Health:** Eating 100 fewer calories a day is 10 lbs lost in a year."
          ],
          quote: "Compound interest is the eighth wonder of the world."
        }
      },
      { 
        id: 'regret-minimization', 
        name: 'Regret Minimization', 
        shortDescription: 'Projecting yourself to age 80 to make big life decisions.',
        content: {
          definition: "When making a big decision, project yourself to the end of your life and look back. Choose the path that minimizes future regret.",
          analogy: "The Time Travel Telescope. Looking back from the future clears up the confusion of the present.",
          analogyIcon: "Telescope",
          visualColor: "bg-rose-500",
          origin: "Popularized by Jeff Bezos when describing his decision to quit his job at a hedge fund to start Amazon in 1994.",
          howToUse: [
            "Imagine you are 80 years old.",
            "Ask: 'Will I regret not doing this?'",
            "Ignore short-term embarrassment or fear."
          ],
          examples: [
            "**Jeff Bezos:** He quit a high-paying job to start Amazon because he knew at 80 he wouldn't regret trying and failing, but he would regret never trying.",
            "**Asking someone out:** The pain of rejection lasts moments. The regret of 'what if' lasts a lifetime."
          ]
        }
      },
    ]
  }
];