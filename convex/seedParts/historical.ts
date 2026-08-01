import type { ProposedEntity } from "../lib/types";

export const HISTORICAL_PEOPLE: Array<ProposedEntity> = [
  {
    slug: "alan-turing",
    name: "Alan Turing",
    type: "person",
    summary:
      "British mathematician who formalized computation, proposed the imitation game, and asked whether machines could think — decades before the field had a name.",
    tags: ["foundations", "turing-test", "computability"],
    contentMarkdown: `In 1950, while working at the University of Manchester, Alan Turing published a paper in *Mind* that opened with a deceptively simple question: "Can machines think?" Rather than argue philosophy forever, he proposed a practical test — the [[turing-test]] — and spent the rest of the essay dismantling every obvious objection. That paper, [[computing-machinery-and-intelligence]], became the founding document of artificial intelligence as a serious intellectual project, even though Turing himself would not live to see the field named.

Years earlier, during World War II, Turing had done work of a different kind of urgency: breaking Enigma at Bletchley Park. His 1936 paper on computable numbers had already given the world the abstract notion of a universal machine — the theoretical ancestor of every digital computer and, eventually, every [[foundation-model]] trained on one.

## Key contributions

- Proposed the [[turing-test]] in [[computing-machinery-and-intelligence]] (1950)
- Formalized computation via the Turing machine, underpinning all modern computing
- Asked whether machine intelligence was achievable in principle, not only in science fiction
- His wartime codebreaking demonstrated that machines could outperform humans at defined cognitive tasks

## The ghost at every table

When [[john-mccarthy]] convened the [[dartmouth-conference-1956]] workshop six years later, the attendees were explicitly trying to answer the question Turing had posed. Hints of his influence surface everywhere in today's debates — from whether [[chatgpt]] passes a modern [[turing-test]] to whether [[agi]] requires something beyond statistical pattern matching.`,
  },
  {
    slug: "john-mccarthy",
    name: "John McCarthy",
    type: "person",
    summary:
      "Stanford computer scientist who coined the term 'artificial intelligence' and co-organized the 1956 Dartmouth workshop that launched the field.",
    tags: ["foundations", "dartmouth", "lisp"],
    contentMarkdown: `Someone had to name the thing before anyone could build it. In 1956, John McCarthy — then a young professor at [[dartmouth-college]] — proposed calling the summer workshop "the Dartmouth Summer Research Project on Artificial Intelligence," coining the phrase that would label an entire industry for the next seventy years. The [[dartmouth-conference-1956]] brought together [[marvin-minsky]], Claude Shannon, Nathaniel Rochester, and others to pursue a bold thesis: that every aspect of learning or intelligence could, in principle, be simulated by a machine.

McCarthy spent the rest of his career at [[stanford-university]] and [[mit]], inventing Lisp — the programming language that would dominate AI research for decades — and pushing logical approaches to reasoning that defined early [[symbolic-ai]]. He was skeptical of neural networks long before that skepticism had a name, favoring explicit knowledge representation over opaque statistical learning.

## Key contributions

- Coined the term "artificial intelligence" at the [[dartmouth-conference-1956]]
- Invented Lisp, the dominant language of early AI research
- Championed [[symbolic-ai]] and logical reasoning approaches
- Proposed the "advice taker" concept, an early vision of general-purpose intelligent systems

## From summer workshop to Silicon Valley

The optimism of 1956 — that a summer of brainstorming might crack intelligence — looks naive in hindsight, especially after the [[ai-winter]] decades that followed. But McCarthy's naming and framing gave researchers a shared mission that outlasted every funding cycle, eventually connecting to the statistical revolution led by [[geoffrey-hinton]] and the [[imagenet-alexnet-2012]] breakthrough he helped supervise.`,
  },
  {
    slug: "marvin-minsky",
    name: "Marvin Minsky",
    type: "person",
    summary:
      "MIT cognitive scientist who co-founded the AI lab, built early neural networks, and later wrote the book that helped trigger the first AI winter.",
    tags: ["foundations", "mit", "symbolic-ai"],
    contentMarkdown: `Marvin Minsky arrived at [[dartmouth-conference-1956]] already convinced that minds were machines — and that building one was an engineering problem, not a philosophical impossibility. At [[mit]], he co-founded what became the MIT Computer Science and Artificial Intelligence Laboratory, a forge for generations of researchers who would later populate labs from [[deepmind]] to [[openai]].

Minsky's relationship with neural networks was complicated. He built some of the earliest learning machines, including the SNARC system, yet became famous for a very different contribution: co-authoring *Perceptrons* with Seymour Papert in 1969, a book that demonstrated severe limitations of single-layer [[perceptron]] networks. The work is widely credited with helping trigger the first [[ai-winter]] by drying up funding for connectionist research — a drought that lasted until [[backpropagation]] and [[geoffrey-hinton]]'s revival work in the 1980s.

## Key contributions

- Co-founded the MIT AI Lab, one of the world's great research institutions
- Co-authored [[perceptrons-book-1969]], reshaping funding and research priorities for a decade
- Built early neural network hardware (SNARC) before turning toward [[symbolic-ai]]
- Mentored researchers across robotics, vision, and cognitive science

## The skeptic who started as a believer

Minsky's arc — from neural network pioneer to perceptron critic to advocate of "society of mind" theories — mirrors the field's own pendulum swing between connectionist and symbolic approaches, a tension still visible in debates over whether [[transformer]]-based [[foundation-model]]s represent genuine understanding or sophisticated pattern matching.`,
  },
  {
    slug: "frank-rosenblatt",
    name: "Frank Rosenblatt",
    type: "person",
    summary:
      "Cornell psychologist who invented the perceptron in 1957, sparking the first wave of neural network optimism — and controversy.",
    tags: ["foundations", "perceptron", "neural-networks"],
    contentMarkdown: `In 1957, Frank Rosenblatt built a machine that could learn to recognize simple patterns — not by being programmed with rules, but by adjusting the strength of connections between simulated neurons. He called it the [[perceptron]], and when he demonstrated it to the press at Cornell, the New York Times reported that the Navy had funded an electronic brain that would soon walk, talk, see, and reproduce. The hype was premature, but the core idea was not: a trainable [[artificial-neural-network]] that learned from examples.

Rosenblatt's perceptron could only solve linearly separable problems — a limitation that [[marvin-minsky]] and Seymour Papert would later formalize in [[perceptrons-book-1969]], contributing to the first [[ai-winter]]. Rosenblatt died in 1971, before [[backpropagation]] made multi-layer networks practical and long before [[alexnet]] proved that scaled-up descendants of his idea could see better than any hand-crafted system.

## Key contributions

- Invented the [[perceptron]] (1957), the first practical learning algorithm for neural networks
- Demonstrated that machines could learn classification without explicit programming
- Sparked the first public excitement — and backlash — around machine "brains"
- His work is the direct ancestor of modern [[convolutional-neural-network]]s and [[transformer]]s

## Seeds of the deep learning boom

Every GPU-trained network in the world — from [[alexnet]] to [[gpt-4]] — runs on the same basic principle Rosenblatt proposed: adjust connection weights to reduce error. The seventy years between his Navy-funded demo and [[imagenet-alexnet-2012]] were mostly about finally having enough data, compute, and algorithms to make that simple idea work at scale.`,
  },
  {
    slug: "andrew-barto",
    name: "Andrew Barto",
    type: "person",
    summary:
      "University of Massachusetts professor who co-developed reinforcement learning theory with Richard Sutton, earning the 2024 Turing Award.",
    tags: ["reinforcement-learning", "turing-award", "research"],
    contentMarkdown: `While frontier labs today train chatbots with [[rlhf]], the underlying mathematics of learning from reward signals was largely worked out decades earlier in academic obscurity. Andrew Barto, at the University of Massachusetts Amherst, spent his career alongside [[richard-sutton]] developing temporal difference learning and other core [[reinforcement-learning]] algorithms — ideas that would eventually power [[alphago]], [[o1]]-style reasoning models, and robotic control systems worldwide.

Barto and Sutton's textbook *Reinforcement Learning: An Introduction* became the standard reference for the field, training researchers who later built systems at [[deepmind]] and [[openai]]. In March 2025, the pair received the 2024 ACM Turing Award — recognition that arrived decades after their foundational work, much like the belated vindication of [[geoffrey-hinton]]'s neural network advocacy.

## Key contributions

- Co-developed temporal difference learning and foundational RL algorithms with [[richard-sutton]]
- Co-authored the standard reinforcement learning textbook used across academia
- Shared the 2024 Turing Award for developing RL's conceptual and algorithmic foundations
- Mentored generations of researchers who carried RL into industry labs

## The quiet math behind the hype

When [[david-silver]]'s AlphaGo defeated Lee Sedol at [[alphago-lee-sedol-2016]], the applause was for deep learning — but the self-play loop underneath was pure [[reinforcement-learning]], Barto and Sutton's intellectual legacy finally visible on a world stage.`,
  },
];

export const HISTORICAL_PRODUCTS: Array<ProposedEntity> = [
  {
    slug: "alexnet",
    name: "AlexNet",
    type: "product",
    summary:
      "The 2012 convolutional neural network that crushed ImageNet and convinced the world that deep learning on GPUs actually worked.",
    tags: ["deep-learning", "computer-vision", "imagenet"],
    contentMarkdown: `Two consumer [[nvidia]] GPUs in a graduate student's bedroom were not supposed to beat an entire field of hand-engineered computer vision systems. Yet in September 2012, a deep [[convolutional-neural-network]] called AlexNet — built by [[alex-krizhevsky]] with [[ilya-sutskever]] and supervised by [[geoffrey-hinton]] — cut ImageNet error rates nearly in half, a margin so shocking that skeptics could no longer dismiss neural networks as a dead end. The moment is recorded as [[imagenet-alexnet-2012]].

AlexNet's architecture was not exotic: stacked convolutional layers, ReLU activations, dropout regularization, and GPU training via Krizhevsky's cuda-convnet code. The revolution was in the combination — enough data from [[fei-fei-li]]'s ImageNet ([[imagenet-created-2009]]), enough compute, and enough conviction from the Toronto lab that had kept the faith through the long [[ai-winter]].

## What made it different

- Trained on two GTX 580 GPUs — consumer hardware, not a supercomputer
- Reduced top-5 ImageNet error from ~26% to ~15%, a leap unheard of in the competition
- Used ReLU activations and dropout, techniques that became standard in every subsequent CNN
- Its authors were acquired by [[google]] within months via DNNresearch

## The fuse it lit

Without AlexNet, the timelines for [[deepmind-acquired-2014]], [[openai-founded-2015]], [[tensorflow]], and eventually [[chatgpt-launch-2022]] look entirely different. It is the single product most historians cite as the start of the modern deep learning industry.`,
  },
  {
    slug: "lenet",
    name: "LeNet",
    type: "product",
    summary:
      "Yann LeCun's 1990s convolutional network that read millions of bank checks — proof that neural networks could work in production long before ImageNet.",
    tags: ["computer-vision", "cnn", "deployment"],
    contentMarkdown: `Long before [[imagenet-alexnet-2012]] made headlines, a small [[convolutional-neural-network]] was quietly reading handwritten digits on millions of American bank checks every day. [[yann-lecun]] built LeNet at AT&T [[bell-labs]] in the 1990s, deploying it commercially at a scale few researchers ever achieve — and then watched the wider field ignore neural networks for another fifteen years.

LeNet's architecture — convolutional layers, subsampling, fully connected classifiers — is recognizably the ancestor of [[alexnet]], [[bert]]'s vision cousins, and every modern image classifier. LeCun had proven the concept worked; the world simply was not ready until GPUs and ImageNet arrived.

## Why it mattered

- First widely deployed commercial [[convolutional-neural-network]] system
- Processed handwritten check amounts for NCR and banks across the United States
- Demonstrated that neural networks could exceed hand-crafted feature engineering in practice
- Its architecture directly inspired the deep CNNs that won [[imagenet-alexnet-2012]]

## Patience rewarded

When [[yann-lecun]] shared the [[turing-award-2018]] with [[geoffrey-hinton]] and [[yoshua-bengio]], LeNet was the proof that he had been right since the check-reading days — the industry just needed [[cuda]], ImageNet, and AlexNet to catch up.`,
  },
  {
    slug: "tensorflow",
    name: "TensorFlow",
    type: "product",
    summary:
      "Google's open-source deep learning framework, released in 2015, that made large-scale neural network training accessible to millions of developers.",
    tags: ["framework", "google", "open-source"],
    contentMarkdown: `When [[google]] open-sourced TensorFlow in November 2015, the deep learning world finally had a shared toolkit built by the same engineers who had scaled neural networks across thousands of machines inside Google Brain. [[jeff-dean]] and the Brain team had spent years building internal infrastructure; TensorFlow was the public release of that stack — graph-based computation, automatic differentiation, and distributed training on [[cuda]]-accelerated [[nvidia]] GPUs.

For a few years, TensorFlow dominated industry and academia alike. Researchers training successors to [[alexnet]], companies building on [[bert]], and startups prototyping before the [[chatgpt-launch-2022]] era almost all touched TensorFlow at some point. Its static computation graphs eventually felt cumbersome compared to PyTorch's imperative style, but its impact on democratizing deep learning is hard to overstate.

## What it enabled

- Open-source training framework from [[google]] Brain, launched November 2015
- Distributed training across CPU and GPU clusters using [[cuda]]
- Powered research that led to [[bert]], [[gemini]]'s predecessors, and countless industry deployments
- TensorBoard and the SavedModel format became standard tooling in ML pipelines

## The infrastructure layer

TensorFlow and [[pytorch]] together form the software layer between [[cuda]] hardware and models like [[gpt-4]] — unglamorous but essential, much like the role [[hugging-face]] plays today for model distribution.`,
  },
  {
    slug: "pytorch",
    name: "PyTorch",
    type: "product",
    summary:
      "Meta FAIR's dynamic deep learning framework that became the research community's default after its 2016 release.",
    tags: ["framework", "meta", "open-source"],
    contentMarkdown: `Researchers wanted to experiment fast — change a line of code, run it immediately, inspect tensors in a debugger. TensorFlow's graph construction felt like compiling a program; PyTorch felt like writing one. Released by [[meta]]'s FAIR lab in 2016, PyTorch's define-by-run model won the hearts of academia and, eventually, much of industry, becoming the default framework for training everything from [[stable-diffusion]] fine-tunes to frontier [[foundation-model]] research.

The framework's success owed much to [[yann-lecun]]'s FAIR culture and researchers like Soumith Chintala, who prioritized developer experience. By the time [[openai]] and [[anthropic]] were training [[gpt-4]]-class models, PyTorch had largely supplanted TensorFlow in frontier research — though both still depend on [[nvidia]]'s [[cuda]] underneath.

## Why researchers switched

- Dynamic computation graphs: write code, run it, debug naturally
- Strong [[meta]] FAIR backing and open-source community growth
- Became the default for papers implementing [[transformer]] architectures after [[attention-is-all-you-need]]
- torch.nn and distributed training tools scaled from laptops to thousand-GPU clusters

## The researcher's choice

If TensorFlow industrialized deep learning inside [[google]], PyTorch democratized it for the global research community — the framework most likely used to implement the [[llama]] fine-tune running on your laptop today.`,
  },
  {
    slug: "gpt-2",
    name: "GPT-2",
    type: "product",
    summary:
      "OpenAI's 2019 language model whose fluent text generation was considered too risky to release fully at first.",
    tags: ["language-model", "openai", "gpt"],
    contentMarkdown: `In February 2019, [[openai]] published a blog post with an unusual admission: they were afraid of their own model. [[gpt-2]] could generate news articles, stories, and forum posts fluent enough to be mistaken for human writing — and OpenAI initially withheld the full 1.5-billion-parameter weights, releasing smaller versions while they studied misuse risks. The staged release was controversial, but the underlying research, led by [[alec-radford]], proved that scaling [[transformer]]-based language models produced qualitatively new capabilities.

GPT-2 was the bridge between academic curiosity and the consumer earthquake of [[chatgpt-launch-2022]]. Its recipe — unsupervised pretraining on web text, then task-specific fine-tuning — became the template for every major [[foundation-model]] that followed, from [[claude]] to [[gemini]] to [[llama]].

## What it demonstrated

- Coherent multi-paragraph text generation from a simple prompt
- Few-shot learning without task-specific training, foreshadowing [[gpt-3-release-2020]]
- Lead author [[alec-radford]]'s generative pre-training approach became the "GPT" recipe
- OpenAI's cautious release strategy foreshadowed later [[alignment]] debates

## The preview of ChatGPT

Anyone who read GPT-2 samples in 2019 and was not unsettled was not paying attention. Three years later, the same architecture with more scale and [[rlhf]] polish became [[chatgpt]] — and the world noticed.`,
  },
];

export const HISTORICAL_CONCEPTS: Array<ProposedEntity> = [
  {
    slug: "turing-test",
    name: "Turing Test",
    type: "concept",
    summary:
      "Alan Turing's 1950 proposal for judging machine intelligence by whether a human evaluator can distinguish it from a person in conversation.",
    tags: ["foundations", "philosophy", "evaluation"],
    contentMarkdown: `Instead of asking "can machines think?" directly, [[alan-turing]] proposed a game in [[computing-machinery-and-intelligence]]: put a machine and a human behind a screen, let an evaluator chat with both, and if the evaluator cannot reliably tell which is which, the machine has passed the test. The [[turing-test]] was never meant as a rigorous scientific benchmark — Turing himself acknowledged its imperfections — but it gave the field a concrete target and a cultural reference point that persists seventy-five years later.

Modern systems like [[chatgpt]] periodically spark headlines claiming the test has been passed, followed by immediate pushback: critics argue that mimicry is not understanding, that the test says nothing about reasoning or [[alignment]], and that [[agi]] requires capabilities no chat transcript can measure. Yet the test's longevity reveals something important: humans judge intelligence socially, through interaction, not through benchmark scores alone.

## Core idea

- Proposed by [[alan-turing]] in 1950 as the "imitation game"
- Judges intelligence by conversational indistinguishability from a human
- Influenced the founding mission of the [[dartmouth-conference-1956]] workshop
- Still referenced in debates over whether [[foundation-model]]s "truly" understand language

## Limitations everyone now cites

The test conflates fluency with comprehension, ignores embodiment and perception, and can be gamed by systems optimized for deception rather than truth — concerns that [[anthropic]]'s [[constitutional-ai]] and [[alignment]] research explicitly try to address.`,
  },
  {
    slug: "perceptron",
    name: "Perceptron",
    type: "concept",
    summary:
      "Frank Rosenblatt's 1957 learning algorithm for single-layer neural networks — the ancestor of every modern deep learning system.",
    tags: ["neural-networks", "foundations", "learning"],
    contentMarkdown: `The [[perceptron]] is almost insultingly simple: a weighted sum of inputs passed through a threshold function, adjusted when the answer is wrong. [[frank-rosenblatt]] showed in 1957 that such a device could learn to classify patterns without being explicitly programmed — the seed of every [[artificial-neural-network]] built since, from [[lenet]] to [[alexnet]] to [[gpt-4]].

The limitation is equally famous: a single-layer perceptron cannot learn XOR or any non-linearly-separable function. [[marvin-minsky]] and Seymour Papert proved this rigorously in [[perceptrons-book-1969]], helping trigger the first [[ai-winter]] by convincing funders that neural networks were a dead end. They were wrong about the dead end — they were right about single layers. Multi-layer networks trained with [[backpropagation]] solved the problem two decades later.

## How it works

- Inputs multiplied by learned weights, summed, compared to a threshold
- Weights updated when the perceptron misclassifies an example
- Single-layer version limited to linearly separable problems
- Multi-layer descendants trained with [[backpropagation]] power modern [[foundation-model]]s

## From Rosenblatt to AlexNet

The seventy-year arc from Rosenblatt's Navy demo to [[imagenet-alexnet-2012]] is the story of the same idea — learn from data — finally given enough layers, data, and [[nvidia]] GPU compute to work.`,
  },
  {
    slug: "artificial-neural-network",
    name: "Artificial Neural Network",
    type: "concept",
    summary:
      "Computing systems inspired by biological neurons, trained by adjusting connection weights — the substrate of all modern deep learning.",
    tags: ["neural-networks", "deep-learning", "foundations"],
    contentMarkdown: `An [[artificial-neural-network]] is a graph of simple units — artificial neurons — connected by weighted edges. Show it examples, measure the error, and adjust the weights using [[backpropagation]] until the network gets better at the task. That loop, proposed in various forms since the [[perceptron]], is the engine behind [[alexnet]], [[bert]], [[gpt-4]], [[alphafold]], and essentially every system in this wiki.

The idea draws loose inspiration from biology — neurons firing, synapses strengthening — but modern networks bear only a metaphorical resemblance to brains. What matters practically is that large networks trained on large datasets exhibit capabilities their designers did not explicitly program, a phenomenon central to [[scaling-laws]] and [[agi]] debates.

## Key milestones

- [[frank-rosenblatt]]'s [[perceptron]] (1957) proved trainable pattern recognition was possible
- [[backpropagation-paper-1986]] made multi-layer training practical
- [[lenet]] (1990s) and [[alexnet]] (2012) proved commercial-scale vision was achievable
- [[transformer]]-based networks scaled language modeling to [[foundation-model]] scale

## Not a brain, but not nothing

Critics from the [[symbolic-ai]] tradition argued neural networks were mere curve-fitting; proponents point to [[alphago-lee-sedol-2016]]'s Move 37 and [[chatgpt]]'s emergent reasoning as evidence of something richer. The truth remains contested — and commercially irrelevant to the billions spent on [[nvidia-h100]] clusters training the next generation.`,
  },
  {
    slug: "reinforcement-learning",
    name: "Reinforcement Learning",
    type: "concept",
    summary:
      "Learning paradigm where an agent improves by trial and error, receiving rewards or penalties — the math behind AlphaGo and RLHF.",
    tags: ["learning", "reinforcement-learning", "foundations"],
    contentMarkdown: `An agent acts in an environment, receives a reward signal, and adjusts its behavior to maximize cumulative reward over time. That is [[reinforcement-learning]] in one sentence — a framework developed over decades by [[richard-sutton]] and [[andrew-barto]], formalized in their textbook, and eventually deployed at world-changing scale by [[david-silver]]'s AlphaGo team at [[deepmind]].

RL today appears in two very different guises. At [[deepmind]], it produced [[alphago]] and game-playing agents that discovered strategies no human had conceived. At [[openai]] and [[anthropic]], variants of RL — especially [[rlhf]] — teach language models to be helpful and harmless rather than merely predictive. The math is related; the applications could hardly look more different.

## Foundations

- Temporal difference learning developed by [[andrew-barto]] and [[richard-sutton]]
- Sutton's essay "The Bitter Lesson" argues general methods plus compute beat hand-engineering
- 2024 Turing Award recognized Barto and Sutton for these contributions
- Self-play RL in [[alphago]] and reasoning RL in [[o1]] represent modern frontiers

## Reward is enough?

Whether RL alone can reach [[agi]] — as Sutton argues — or whether it must be combined with large-scale pretraining on human data remains one of the field's liveliest theoretical debates, playing out in labs from [[openai]] to [[safe-superintelligence]].`,
  },
  {
    slug: "ai-winter",
    name: "AI Winter",
    type: "concept",
    summary:
      "Periods of reduced funding and interest in AI research, most famously after the 1969 Perceptrons book and again in the late 1980s.",
    tags: ["history", "funding", "hype-cycle"],
    contentMarkdown: `Twice — and almost a third time — the AI field watched its funding dry up, its conferences shrink, and its promises become punchlines. The first [[ai-winter]] followed [[perceptrons-book-1969]], when [[marvin-minsky]] and Seymour Papert showed that single-layer [[perceptron]] networks could not solve hard problems, convincing agencies that neural network research was a waste of money. Connectionist researchers like [[geoffrey-hinton]] kept working anyway, refining [[backpropagation]] in academic obscurity.

A second winter hit in the late 1980s when expert systems failed to deliver on extravagant claims. Through both droughts, a small community sustained the belief that neural networks would eventually work if given enough data and compute — a conviction vindicated at [[imagenet-alexnet-2012]] and again at [[chatgpt-launch-2022]].

## The winters in brief

- **First winter (~1969–1980s):** Triggered by [[perceptrons-book-1969]]; [[symbolic-ai]] dominated funding
- **Second winter (~1987–1993):** Expert system bubble burst; Lisp machines failed commercially
- **The long thaw:** [[backpropagation-paper-1986]], [[lenet]], GPU compute, and ImageNet prepared the spring

## Lessons for today

Every [[agi]] hype cycle raises the question of whether another winter is coming. [[geoffrey-hinton]]'s 2023 warnings and [[yoshua-bengio]]'s safety advocacy suggest the next downturn might be driven not by technical failure but by societal backlash — a different kind of cold season.`,
  },
  {
    slug: "symbolic-ai",
    name: "Symbolic AI",
    type: "concept",
    summary:
      "The GOFAI tradition: intelligence as manipulation of explicit symbols and rules, dominant from the 1950s until statistical learning rose.",
    tags: ["foundations", "knowledge-representation", "history"],
    contentMarkdown: `If neural networks learn patterns from data, [[symbolic-ai]] tries to program intelligence directly — encoding knowledge as facts and rules, manipulating logical symbols, building expert systems that reason step by step. This was the mainstream from the [[dartmouth-conference-1956]] through the 1980s, championed by [[john-mccarthy]] and [[marvin-minsky]] at [[mit]] and [[stanford-university]].

Expert systems briefly made symbolic AI commercially viable: MYCIN diagnosed blood infections, XCON configured computer orders. Then the approach hit a wall — brittle rules, expensive knowledge engineering, no graceful handling of ambiguity. Statistical methods and neural networks, dismissed for decades, surged back with [[imagenet-alexnet-2012]] and have dominated since.

## Characteristics

- Explicit knowledge representation (facts, rules, ontologies)
- Logical inference and search rather than gradient descent
- Lisp and Prolog as primary implementation languages
- Expert systems as the main commercial application in the 1980s

## Not quite dead

Modern [[foundation-model]]s reintroduce symbols through text, and hybrids combining neural networks with structured reasoning are an active research area at [[google]], [[deepmind]], and [[openai]]. The [[symbolic-ai]] versus connectionist war may end in a truce neither side expected.`,
  },
];

export const HISTORICAL_EVENTS: Array<ProposedEntity> = [
  {
    slug: "computing-machinery-and-intelligence",
    name: "Computing Machinery and Intelligence (1950)",
    type: "event",
    summary:
      "Alan Turing's Mind paper proposing the imitation game — the founding document of artificial intelligence as a field.",
    tags: ["paper", "1950", "turing", "milestone"],
    contentMarkdown: `The October 1950 issue of *Mind* carried a paper that would outlive almost every technical system built in its era. [[alan-turing]]'s "Computing Machinery and Intelligence" did not describe a working AI — it described how you might recognize one if it existed. The [[turing-test]], the "imitation game," and a patient rebuttal of nine objections to machine intelligence gave researchers a research program for the next seventy-five years.

Turing speculated about memory capacity, learning, and even "child machines" that could be educated — ideas that map eerily onto modern discussions of [[foundation-model]] training, fine-tuning, and [[alignment]]. He died in 1954, four years before the term "artificial intelligence" would be coined at [[dartmouth-conference-1956]].

## What the paper established

- The [[turing-test]] as a practical criterion for machine intelligence
- The argument that digital computers could, in principle, simulate any discrete-state machine — including a brain
- A framework for debating machine intelligence without resolving philosophy first
- Anticipation of learning systems and memory-limited "universal" machines

## Still cited, still argued about

Every major AI product — from [[chatgpt]] to [[claude]] to [[gemini]] — revives the question Turing posed: is fluent conversation evidence of thought, or merely evidence of a very good statistical model?`,
  },
  {
    slug: "dartmouth-conference-1956",
    name: "Dartmouth Conference (1956)",
    type: "event",
    summary:
      "The 1956 summer workshop where John McCarthy coined 'artificial intelligence' and launched the field as a named research program.",
    tags: ["milestone", "1956", "foundations", "dartmouth"],
    contentMarkdown: `Eight weeks in the summer of 1956, a farmhouse conference room in New Hampshire, and a proposal written with almost reckless optimism: "every aspect of learning or any other feature of intelligence can in principle be so precisely described that a machine can be made to simulate it." [[john-mccarthy]] chose the name — artificial intelligence — and convened [[marvin-minsky]], Claude Shannon, Nathaniel Rochester, and a handful of others for the [[dartmouth-conference-1956]].

They did not solve intelligence that summer. They did name the quest, split it into subproblems (language, abstraction, self-improvement), and set a tone of ambitious confidence that would alternate with [[ai-winter]] disillusionment for the next seven decades. The workshop is the conventional birth date of AI as a field.

## Who was there

- [[john-mccarthy]] — organizer, coiner of "AI," inventor of Lisp
- [[marvin-minsky]] — future MIT AI Lab co-founder
- Claude Shannon — information theory pioneer
- Nathaniel Rochester — IBM engineer, co-author of the proposal

## From farmhouse to frontier labs

The distance from Dartmouth's 1956 optimism to [[openai-founded-2015]]'s AGI mission and [[deepseek-r1-shock-2025]]'s efficiency shock is measured in funding cycles, winter thaws, and one [[imagenet-alexnet-2012]] moment that finally made the original promise feel plausible.`,
  },
  {
    slug: "perceptrons-book-1969",
    name: "Perceptrons Book (1969)",
    type: "event",
    summary:
      "Minsky and Papert's book demonstrating perceptron limitations, widely credited with triggering the first AI winter.",
    tags: ["book", "1969", "perceptron", "ai-winter"],
    contentMarkdown: `[[marvin-minsky]] and Seymour Papert's *Perceptrons* was not an attack on neural networks so much as a mathematical proof of what single-layer [[perceptron]] systems could not do — and a warning against the hype [[frank-rosenblatt]]'s demonstrations had generated. The book showed that without hidden layers, perceptrons could not learn non-linearly separable functions like XOR, implying that the "brain models" of the 1960s were fundamentally limited.

Funding agencies listened. Connectionist research withered; [[symbolic-ai]] and expert systems absorbed the money and attention for the next decade. [[geoffrey-hinton]] and others continued neural network work in exile from the mainstream — work that would eventually produce [[backpropagation-paper-1986]] and, decades later, [[alexnet]].

## Impact

- Formalized limitations of single-layer [[perceptron]] networks
- Contributed to the first [[ai-winter]] by shifting research funding toward symbolic approaches
- Later criticized for discouraging multi-layer network research that [[backpropagation]] would enable
- [[marvin-minsky]]'s reputation as both neural pioneer and perceptron critic stems largely from this book

## The winter before the spring

Without the long drought that followed, it is arguable whether [[imagenet-alexnet-2012]] would have felt as revolutionary — or whether [[geoffrey-hinton]]'s decades of persistence would have been possible without the small community that kept connectionism alive when fashion turned against it.`,
  },
  {
    slug: "backpropagation-paper-1986",
    name: "Backpropagation Paper (1986)",
    type: "event",
    summary:
      "Hinton, Rumelhart, and Williams's Nature paper that made training multi-layer neural networks practical and revived connectionism.",
    tags: ["paper", "1986", "backpropagation", "milestone"],
    contentMarkdown: `In 1986, a paper in *Nature* by David Rumelhart, [[geoffrey-hinton]], and Ronald Williams showed how to train multi-layer networks efficiently using [[backpropagation]] — propagating error signals backward through the network to adjust weights layer by layer. The technique was not entirely new, but this paper made it work convincingly on hard problems, answering the challenge [[perceptrons-book-1969]] had posed: hidden layers could learn non-linear features if you had the right training algorithm.

The result reopened a door [[marvin-minsky]] had helped close. Hinton's Toronto lab, [[yann-lecun]]'s work on [[lenet]] at [[bell-labs]], and [[yoshua-bengio]]'s sequence modeling in [[montreal]] all built on this foundation through the long years before [[cuda]] and ImageNet made scale possible.

## What changed

- Demonstrated practical training of multi-layer [[artificial-neural-network]]s
- Revived connectionist research after the first [[ai-winter]]
- Enabled [[convolutional-neural-network]]s, recurrent networks, and eventually [[transformer]]s
- Direct intellectual ancestor of [[alexnet]], [[bert]], and every modern [[foundation-model]]

## The algorithm everything still uses

[[backpropagation]] remains the training engine for essentially every neural network in production — a 1986 idea powering 2025's [[gpt-5]] training runs on [[nvidia-h100]] clusters.`,
  },
  {
    slug: "tensorflow-released-2015",
    name: "TensorFlow Released (2015)",
    type: "event",
    summary:
      "Google open-sourced TensorFlow in November 2015, democratizing large-scale deep learning training worldwide.",
    tags: ["release", "2015", "google", "framework"],
    contentMarkdown: `Three years after [[imagenet-alexnet-2012]] proved deep learning worked, [[google]] handed the world the tools to replicate it at scale. In November 2015, [[jeff-dean]] and the Google Brain team open-sourced [[tensorflow]] — a framework born from internal infrastructure that had already trained systems across thousands of machines. Suddenly, a graduate student with a [[nvidia]] GPU could use some of the same machinery as one of the world's richest research labs.

TensorFlow's release accelerated everything: [[bert]], image classifiers, speech systems, and the industrial AI deployments that preceded the [[chatgpt-launch-2022]] consumer wave. Its graph-based model felt heavyweight to researchers who later adopted [[pytorch]], but its impact on making deep learning mainstream is undeniable.

## Context

- Built on Google Brain infrastructure co-founded by [[jeff-dean]] and [[andrew-ng]]
- Launched when [[cuda]]-accelerated GPU training was becoming standard practice
- Competed with Theano and Caffe before [[pytorch]] became the research favorite
- Helped standardize distributed training patterns used in modern [[foundation-model]] work

## The tooling revolution

Frameworks are the unsexy layer between hardware ([[nvidia]], [[cuda]]) and models ([[gpt-4]], [[gemini]]). TensorFlow's 2015 release was the moment that layer became public infrastructure.`,
  },
  {
    slug: "pytorch-released-2016",
    name: "PyTorch Released (2016)",
    type: "event",
    summary:
      "Meta FAIR open-sourced PyTorch in 2016; its dynamic graphs soon became the research community's default framework.",
    tags: ["release", "2016", "meta", "framework"],
    contentMarkdown: `Researchers had been duct-taping together NumPy and [[cuda]] calls long enough. In 2016, [[meta]]'s FAIR lab — under the research culture shaped by [[yann-lecun]] — released [[pytorch]], a Python-first framework with dynamic computation graphs that let you write neural network code the way you write ordinary programs: run a line, see a result, debug immediately.

PyTorch won the research community first, then industry. By the time [[attention-is-all-you-need]] appeared in 2017, implementing a [[transformer]] in PyTorch was becoming the default path — and when [[llama-open-weights-2023]] flooded [[hugging-face]] with fine-tunes, most were PyTorch checkpoints.

## Why it spread

- Define-by-run dynamic graphs matched how researchers actually experiment
- Strong FAIR backing from [[meta]] and [[yann-lecun]]'s open-science culture
- torch.distributed scaled from single GPUs to massive clusters
- Eventually overtook [[tensorflow]] as the dominant framework in academic papers

## Still underneath everything

Whether you fine-tune [[llama]], train a [[stable-diffusion]] LoRA, or read a frontier lab paper, you are almost certainly touching PyTorch — the 2016 release that became the research world's shared language.`,
  },
];

export const HISTORICAL_PLACES: Array<ProposedEntity> = [
  {
    slug: "mit",
    name: "MIT",
    type: "place",
    summary:
      "Massachusetts Institute of Technology — home of the AI Lab, Marvin Minsky, and decades of symbolic and connectionist research.",
    tags: ["place", "academia", "research-hub"],
    contentMarkdown: `The MIT Computer Science and Artificial Intelligence Laboratory is one of the places where the field was literally invented. [[marvin-minsky]] co-founded the AI Lab in 1959; [[john-mccarthy]] spent formative years here developing Lisp and logical AI. For decades, [[mit]] was the gravitational center of [[symbolic-ai]] — expert systems, robotics, computer vision — even as neural network researchers like [[frank-rosenblatt]] worked elsewhere.

MIT's influence did not end with the [[symbolic-ai]] era. Modern robotics, computational biology, and alignment-flavored research continue to flow from Cambridge into industry labs. The institution's tension between rigorous engineering and ambitious intelligence claims mirrors the field's own swings between hype and [[ai-winter]].

## Legacy nodes

- MIT AI Lab co-founded by [[marvin-minsky]] (1959)
- [[john-mccarthy]] developed Lisp and early AI programs here
- Training ground for researchers who later shaped [[deepmind]], [[openai]], and robotics startups
- Continues active research in AI safety, robotics, and cognitive science

## East Coast anchor

Alongside [[stanford-university]] on the West Coast and [[toronto]]/[[montreal]] in Canada, MIT forms one of the three great academic pillars of AI history — the place where [[dartmouth-conference-1956]]'s optimism first became an institution.`,
  },
  {
    slug: "bell-labs",
    name: "Bell Labs",
    type: "place",
    summary:
      "AT&T's legendary research lab where Yann LeCun built LeNet and deployed neural networks commercially in the 1990s.",
    tags: ["place", "research", "industry-lab"],
    contentMarkdown: `Before Silicon Valley owned AI, Bell Labs owned invention. The AT&T research division — birthplace of the transistor, the laser, and information theory — was also where [[yann-lecun]] built [[lenet]] in the 1990s, deploying [[convolutional-neural-network]]s to read handwritten checks at a scale no academic lab could match. It was proof that neural networks worked in production, years before [[imagenet-alexnet-2012]] convinced the wider world.

Bell Labs represented a model of corporate research that barely exists today: long time horizons, deep budgets, and permission to pursue ideas without quarterly product pressure. When AT&T restructured, much of that culture dispersed — LeCun eventually landed at [[meta]] via NYU, carrying LeNet's lessons forward.

## What happened here

- [[yann-lecun]] developed and deployed [[lenet]] for check reading
- Claude Shannon's information theory originated in this research culture
- Demonstrated commercial viability of [[artificial-neural-network]]s in the 1990s
- Legacy of industry labs that incubate ideas decades before product cycles catch up

## The road to FAIR

LeCun's path from Bell Labs to Facebook/Meta's FAIR — and from [[lenet]] to championing [[llama-open-weights-2023]] — traces back to lessons learned reading checks in a lab that no longer exists in its original form.`,
  },
  {
    slug: "dartmouth-college",
    name: "Dartmouth College",
    type: "place",
    summary:
      "New Hampshire college where the 1956 summer workshop coined 'artificial intelligence' and launched the field.",
    tags: ["place", "academia", "foundations"],
    contentMarkdown: `Hanover, New Hampshire is an unlikely birthplace for a global technology revolution, yet it was on this campus that [[john-mccarthy]] organized the [[dartmouth-conference-1956]] — the eight-week summer workshop that named artificial intelligence and set its early research agenda. McCarthy was on Dartmouth's faculty; [[marvin-minsky]] traveled from [[mit]]; Claude Shannon came from Bell Labs.

The college itself did not become an AI powerhouse like [[stanford-university]] or [[mit]]. Its role is symbolic but foundational: the place where a field got its name and its first burst of organized optimism, before the long path through [[ai-winter]], [[backpropagation-paper-1986]], and [[imagenet-alexnet-2012]] to the present moment.

## Historical significance

- Host of the [[dartmouth-conference-1956]] summer workshop
- [[john-mccarthy]] coined "artificial intelligence" here
- Proposal document set the field's early research agenda
- Remains a reference point in every AI history timeline

## The name that stuck

Seventy years later, every headline about [[chatgpt]], [[deepseek-r1]], or [[agi]] still uses the phrase McCarthy invented in a Dartmouth proposal — a remarkable longevity for a summer project's branding.`,
  },
];

export const HISTORICAL_ENTITIES: Array<ProposedEntity> = [
  ...HISTORICAL_PEOPLE,
  ...HISTORICAL_PRODUCTS,
  ...HISTORICAL_CONCEPTS,
  ...HISTORICAL_EVENTS,
  ...HISTORICAL_PLACES,
];
