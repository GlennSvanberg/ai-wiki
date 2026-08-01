import type { ProposedEntity } from "../lib/types";

export const PEOPLE: Array<ProposedEntity> = [
  {
    slug: "geoffrey-hinton",
    name: "Geoffrey Hinton",
    type: "person",
    summary:
      "British-Canadian computer scientist and 'godfather of AI' who spent decades pushing neural networks into the mainstream, then walked away from Google to warn the world about the technology he helped build.",
    tags: ["deep-learning", "turing-award", "nobel-prize"],
    contentMarkdown: `In May 2023, Geoffrey Hinton quietly resigned from Google, then let a New York Times reporter break the news that one of the fathers of deep learning had decided the technology he'd spent fifty years building might be more dangerous than he once believed. It was a strange final act for a man who, in the 1980s, was mocked by mainstream AI researchers for insisting that neural networks — then dismissed as a discredited 1960s idea — were the path forward.

Hinton's stubbornness paid off. Working through what insiders call the long "AI winter," he refined backpropagation and other training techniques that let networks of artificial neurons learn from data, ideas that decades later would underpin every [[foundation-model]] built by [[openai]], [[google]], and [[anthropic]]. At the University of Toronto he built a lab that became a magnet for talent, training students like [[ilya-sutskever]] and advising the [[imagenet-alexnet-2012]] breakthrough alongside [[alex-krizhevsky]] that convinced the world deep learning actually worked.

## Key contributions

- Helped revive neural networks from academic obscurity by refining backpropagation and related training methods
- Advised the team behind AlexNet, the 2012 ImageNet-winning network built with his students [[alex-krizhevsky]] and [[ilya-sutskever]]
- Shared the [[turing-award-2018]] with [[yann-lecun]] and [[yoshua-bengio]] for deep learning's conceptual foundations
- Received the [[hinton-nobel-2024]] in Physics for neural-network research that predated the current AI boom by decades

## From true believer to Cassandra

Hinton split his time between [[toronto]] and Google's Mountain View campus for a decade, mentoring engineers who carried his ideas into production systems. But watching the pace of progress in large language models unsettled him, and in 2023 he left Google specifically so he could speak freely about the risks of the technology he had helped invent — a reversal that made him one of the most quoted voices in [[agi]] and [[alignment]] debates, standing at times alongside former student [[yoshua-bengio]] and in tension with more optimistic peers like [[yann-lecun]].`,
  },
  {
    slug: "yann-lecun",
    name: "Yann LeCun",
    type: "person",
    summary:
      "French-American computer scientist who invented convolutional neural networks reading bank checks in the 1990s and now leads AI research at Meta while publicly sparring with fellow 'godfathers' over AI risk.",
    tags: ["deep-learning", "computer-vision", "turing-award"],
    contentMarkdown: `By the mid-1990s, a small neural network called LeNet was quietly reading the handwritten numbers on millions of American bank checks, deployed without most customers ever knowing an AI was involved. Its creator, Yann LeCun, had built it at AT&T Bell Labs using an architecture he called convolutional neural networks — a design borrowed loosely from how the visual cortex processes images, and one that would sit on the margins of the research literature for another fifteen years before exploding into the foundation of modern computer vision.

LeCun spent the quiet years between check-reading and the ImageNet revolution mostly overlooked by a field infatuated with other statistical methods, sustained by a small community that included [[yoshua-bengio]] and [[geoffrey-hinton]]. When the field flipped in 2012 after [[imagenet-alexnet-2012]], LeCun's convolutional approach was vindicated almost overnight, and Facebook came calling: he was hired to build FAIR (Facebook AI Research), now folded into [[meta]], where he remains Chief AI Scientist.

## Key contributions

- Invented convolutional neural networks (CNNs), the backbone of modern image recognition
- Shared the [[turing-award-2018]] with [[geoffrey-hinton]] and [[yoshua-bengio]]
- Built FAIR into a top research lab, later steering Meta's open-weight [[llama]] strategy
- Championed self-supervised and energy-based learning as alternatives to pure scaling

## The skeptic among godfathers

Unlike Hinton and Bengio, LeCun has become a prominent voice for AI optimism, arguing that today's large language models are a dead end on the road to real intelligence and that open research — embodied by [[llama-open-weights-2023]] — is safer than concentrating power in a few closed labs like [[openai]] and [[google]]'s [[gemini]] effort. The disagreement has turned three men once celebrated together for a single Turing Award into some of the most visible opposing voices in the [[alignment]] debate.`,
  },
  {
    slug: "yoshua-bengio",
    name: "Yoshua Bengio",
    type: "person",
    summary:
      "Canadian AI pioneer and Mila founder who co-invented key deep learning techniques before becoming the most outspoken 'godfather of AI' warning of catastrophic risk.",
    tags: ["deep-learning", "turing-award", "ai-safety"],
    contentMarkdown: `Unlike his fellow Turing laureates, Yoshua Bengio never left academia for a corporate lab — he built his own gravitational center instead. From a modest office in [[montreal]], he grew Mila into one of the largest concentrations of deep learning researchers on the planet, training generations of scientists (including [[ian-goodfellow]], who conceived of generative adversarial networks as Bengio's student) while staying close enough to the mathematics to keep publishing foundational work into his sixties.

That steadiness makes his transformation since 2023 more striking. Bengio went from a researcher who rarely commented on policy to arguably the most publicly alarmed of the three godfathers, signing open letters, briefing legislators, and leading international scientific assessments of frontier AI risk — a shift he has described as a moral obligation once he became convinced that systems approaching [[agi]] could pose genuinely catastrophic dangers.

## Key contributions

- Co-developed sequence modeling and attention concepts that anticipated the [[transformer]] era
- Advised [[ian-goodfellow]] during the invention of generative adversarial networks
- Shared the [[turing-award-2018]] with [[geoffrey-hinton]] and [[yann-lecun]]
- Leads international scientific assessments of frontier AI risk, feeding into frameworks like the [[eu-ai-act]]

## The conscience of the field

Bengio's advocacy places him in an unusual position relative to his own scientific lineage: former students and collaborators now build the very systems — at [[openai]], [[deepmind]], and [[anthropic]] — that he warns could be dangerous if [[alignment]] research doesn't keep pace. He remains close with Hinton in outlook but more institutionally engaged, treating AI safety as a research program rather than a personal warning.`,
  },
  {
    slug: "fei-fei-li",
    name: "Fei-Fei Li",
    type: "person",
    summary:
      "Stanford computer scientist who spent years and her own reputation building ImageNet, the dataset that proved deep learning could see.",
    tags: ["computer-vision", "imagenet", "stanford"],
    contentMarkdown: `In 2007, most of Fei-Fei Li's colleagues thought her new project was a career risk: rather than inventing a clever algorithm, she wanted to label millions of images by hand, across thousands of categories, using crowdsourced workers on Amazon Mechanical Turk. Grant reviewers were skeptical, and building ImageNet took years of unglamorous, largely unfunded labor before it became a public benchmark. Then in 2012, a team from [[toronto]] — [[geoffrey-hinton]], [[ilya-sutskever]], and [[alex-krizhevsky]] — trained a network called AlexNet on Li's dataset and shattered every previous record at [[imagenet-alexnet-2012]], instantly validating a decade of unfashionable bets on both sides.

That single benchmark became the spark that reignited the entire field, sending "deep learning" from a niche academic phrase into an industry-defining strategy. Li went on to lead Stanford's AI lab, serve as Chief Scientist of AI at [[google]] Cloud, and later co-found [[world-labs]] to pursue what she calls "spatial intelligence" — AI systems that understand three-dimensional space the way humans do.

## Key contributions

- Built ImageNet, the large-scale labeled dataset that enabled the [[imagenet-alexnet-2012]] breakthrough
- Directed the Stanford AI Lab and helped found Stanford's Institute for Human-Centered AI
- Served as Chief Scientist of AI/ML at [[google]] Cloud
- Co-founded [[world-labs]] to build spatial and world models

## A different kind of legacy

Where many pioneers are remembered for algorithms, Li is remembered for infrastructure and scale — proof that data, not just architecture, could unlock progress. That lesson now underpins the data pipelines behind every [[foundation-model]], from [[gpt-4]] to [[gemini]], and her advocacy for human-centered, diverse AI development continues from her base at [[stanford-university]].`,
  },
  {
    slug: "andrew-ng",
    name: "Andrew Ng",
    type: "person",
    summary:
      "Stanford professor and serial founder who scaled Google Brain, led AI at Baidu, and taught more people machine learning than perhaps anyone else alive.",
    tags: ["machine-learning", "education", "google-brain"],
    contentMarkdown: `Long before "AI" was a boardroom buzzword, Andrew Ng was quietly proving a simple, expensive idea at Google: if you throw enough cheap commodity computers at a neural network and let it watch millions of YouTube video frames, it will teach itself to recognize a cat without anyone ever labeling one. The 2012 "cat neuron" experiment, run inside the Google Brain team Ng co-founded, became one of the field's most famous demonstrations that scale itself could produce capability — a principle that later hardened into today's [[scaling-laws]].

Ng's other legacy runs in parallel to his research: as a Stanford professor, he recorded an online machine learning course that, through Coursera (which he co-founded) and later DeepLearning.AI, trained millions of engineers who now work across [[openai]], [[google]], and countless startups. He later led AI strategy at [[baidu]] during China's early deep learning push, competing directly with the American labs he had helped seed with talent.

## Key contributions

- Co-founded Google Brain, an early proving ground for large-scale neural network training
- Popularized machine learning education through Coursera and DeepLearning.AI, reaching millions of students
- Led AI Group at [[baidu]], shaping China's early enterprise AI deployments
- Founded Landing AI to bring deep learning to industrial and enterprise settings

## The multiplier effect

Few individuals have influenced as many practicing engineers directly; Ng's genuine impact is less a single invention than an entire generation of practitioners who learned the field from him before going on to build the products — from [[chatgpt]] to [[github-copilot]] — that now define it.`,
  },
  {
    slug: "ian-goodfellow",
    name: "Ian Goodfellow",
    type: "person",
    summary:
      "Machine learning researcher who invented generative adversarial networks (GANs) after a late-night pub argument, reshaping generative AI.",
    tags: ["generative-ai", "gans", "deep-learning"],
    contentMarkdown: `The origin story of generative adversarial networks has become AI folklore: in 2014, at a Montreal pub celebrating a friend's PhD defense, Ian Goodfellow got into an argument about whether a neural network could learn to generate convincing fake images. He went home still irritated by the debate, wrote the core algorithm before going to bed, and had a working prototype by morning. GANs pitted two networks against each other — one generating fakes, one trying to catch them — and the adversarial tug-of-war produced startlingly realistic synthetic images almost overnight.

Goodfellow developed the idea as a PhD student under [[yoshua-bengio]] in [[montreal]], then carried it through stints at [[google]] Brain, [[openai]], and [[apple]], while also co-authoring the *Deep Learning* textbook that became a standard reference for the field alongside research from [[geoffrey-hinton]] and [[yann-lecun]]'s labs.

## Key contributions

- Invented generative adversarial networks (GANs) as a PhD student under [[yoshua-bengio]]
- Co-authored the widely used *Deep Learning* textbook
- Advanced adversarial robustness and security research applicable to model safety
- Held research roles at [[google]], [[openai]], and [[apple]]

## From GANs to diffusion

GANs dominated image generation for half a decade before being overtaken by diffusion-based approaches used in [[stable-diffusion]], [[dalle]], and [[midjourney-image]] — but the adversarial training intuition Goodfellow popularized still echoes through robustness and [[alignment]] research at labs like [[anthropic]] and [[openai]] today.`,
  },
  {
    slug: "sam-altman",
    name: "Sam Altman",
    type: "person",
    summary:
      "OpenAI's CEO, who survived being fired by his own board in a single chaotic weekend and turned a nonprofit research lab into the company behind ChatGPT.",
    tags: ["openai", "startups", "chatgpt"],
    contentMarkdown: `On the afternoon of Friday, November 17, 2023, Sam Altman was on a video call for an unrelated event when he was asked to join another call in a few minutes. On that call, OpenAI's board told him he was fired, effective immediately, with almost no explanation given. What followed was one of the strangest five days in Silicon Valley history: employees threatened mass resignation, [[microsoft]]'s [[satya-nadella]] offered to hire the entire company, and by Tuesday, Altman was back in the CEO's chair with most of the board replaced — an episode now remembered simply as the [[openai-board-crisis-2023]].

That crisis was almost a footnote compared to what Altman had already built. Since taking OpenAI from a nonprofit research curiosity to the company behind [[chatgpt]], [[gpt-4]], and [[gpt-5]], he'd forged the deep partnership with [[microsoft]] that funded the compute for those models and steered OpenAI's uneasy transition toward a more conventional, capped-profit corporate structure.

## Key contributions

- Scaled [[openai]] from nonprofit lab to consumer AI giant via [[chatgpt-launch-2022]]
- Negotiated the multi-billion-dollar [[microsoft]] partnership underwriting OpenAI's compute needs
- Survived removal and reinstatement during the [[openai-board-crisis-2023]]
- Presided over the departures of co-founders including [[ilya-sutskever]] and [[mira-murati]]

## President of Y Combinator turned AI kingmaker

Before OpenAI, Altman ran Y Combinator, backing hundreds of startups; that network now shadows the AI industry, as former colleagues and rivals — from [[elon-musk]]'s [[xai]] to [[anthropic]]'s [[dario-amodei]] — compete for the same [[nvidia]]-powered compute Altman has spent years securing.`,
  },
  {
    slug: "ilya-sutskever",
    name: "Ilya Sutskever",
    type: "person",
    summary:
      "Co-inventor of AlexNet and OpenAI's former chief scientist who left to found Safe Superintelligence after a failed attempt to remove Sam Altman.",
    tags: ["openai", "deep-learning", "ai-safety"],
    contentMarkdown: `In the fall of 2012, a young PhD student named Ilya Sutskever spent nights training a neural network called AlexNet on two GPUs crammed into fellow student [[alex-krizhevsky]]'s bedroom at his parents' house, under the supervision of [[geoffrey-hinton]] at the University of Toronto. When it crushed every other entry at the [[imagenet-alexnet-2012]] competition, Hinton later joked that "Ilya thought we should do it, Alex made it work" — a line that captures Sutskever's role throughout his career as the researcher with the conviction to bet everything on scale before anyone else believed it would work.

That conviction carried him to [[google]] Brain, then to co-found [[openai]] at its [[openai-founded-2015]] launch alongside [[sam-altman]] and [[greg-brockman]], where as chief scientist he pushed relentlessly for bigger models, culminating in [[gpt-3-release-2020]] and [[gpt-4]]. In 2023 he was one of the board members who voted to remove Altman during the [[openai-board-crisis-2023]] — a decision he later publicly regretted — and within a year he had left OpenAI entirely.

## Key contributions

- Co-built AlexNet with [[alex-krizhevsky]] under [[geoffrey-hinton]], igniting the deep learning boom
- Pioneered sequence-to-sequence learning at [[google]] Brain, a precursor to modern language modeling
- Served as Chief Scientist at [[openai]] through [[gpt-3-release-2020]] and [[gpt-4]]
- Founded [[safe-superintelligence]] in 2024 with a single-minded focus on safety over products

## A clean break

Sutskever's new venture, SSI, is deliberately structured to ship no products until it believes it has solved safe superintelligence — a stark contrast to the commercial pressure he watched build at [[openai]], and a reunion of sorts with the caution long preached by his mentor [[geoffrey-hinton]].`,
  },
  {
    slug: "greg-brockman",
    name: "Greg Brockman",
    type: "person",
    summary:
      "OpenAI co-founder and president who left Stripe at the height of its success to bet his career on deep learning.",
    tags: ["openai", "engineering", "startups"],
    contentMarkdown: `When Greg Brockman told colleagues at Stripe he was leaving to chase artificial general intelligence, it looked like walking away from a sure thing: he was CTO of one of Silicon Valley's most successful startups, years before its eventual outsized valuation. Brockman's bet was that deep learning, still a niche academic pursuit outside a few labs, would become the most important technology of his lifetime — and he wanted to build the infrastructure for it from day one.

He got that chance at [[openai]]'s [[openai-founded-2015]] founding, working alongside [[ilya-sutskever]], [[sam-altman]], and early researchers including [[john-schulman]] and [[andrej-karpathy]]. Brockman's engineering discipline, honed at Stripe, showed up in OpenAI's approach to training infrastructure: the massive GPU clusters, data pipelines, and reliability systems that let the lab actually ship models like [[gpt-3-release-2020]] rather than merely publish papers about them.

## Key contributions

- Co-founded [[openai]] and built its core training and deployment infrastructure
- Brought production engineering rigor from his time as Stripe's CTO
- Helped scale compute for [[gpt-4]], [[gpt-5]], and the [[chatgpt-launch-2022]] rollout
- Remained a close partner to [[sam-altman]] through the [[openai-board-crisis-2023]]

## The infrastructure believer

While researchers like [[ilya-sutskever]] pushed the scientific frontier, Brockman made sure OpenAI had the [[nvidia-h100]]-powered clusters and systems engineering to actually train and serve those models at scale — unglamorous work that nonetheless determined whether breakthroughs like [[chatgpt]] could reach hundreds of millions of users without falling over.`,
  },
  {
    slug: "mira-murati",
    name: "Mira Murati",
    type: "person",
    summary:
      "Engineer who rose to CTO of OpenAI, briefly served as interim CEO during its board crisis, and later founded Thinking Machines Lab.",
    tags: ["openai", "product-engineering", "startups"],
    contentMarkdown: `For a few surreal days in November 2023, Mira Murati was the CEO of OpenAI — not because she sought the job, but because the board needed someone to run the company after firing [[sam-altman]] and before [[greg-brockman]] and much of the staff threatened to walk out in protest. It was a strange coda to a role she had built quietly over five years: joining OpenAI in 2018 as a product-minded engineer and rising to CTO, where she oversaw the technical execution behind [[chatgpt]] and multimodal features in [[gpt-4]] without ever seeking the public spotlight that surrounded [[sam-altman]] and [[ilya-sutskever]].

After the crisis subsided and Altman was reinstated, Murati stayed for several more months before departing in 2024 to found [[thinking-machines-lab]], joining a wave of senior OpenAI alumni — including [[john-schulman]] and later advisor [[alec-radford]] — striking out to build new research organizations outside their old employer's shadow.

## Key contributions

- Led product engineering for [[chatgpt]] and multimodal capabilities in [[gpt-4]]
- Served as interim CEO during the [[openai-board-crisis-2023]]
- Oversaw the shipping discipline that turned OpenAI's research into consumer products
- Founded [[thinking-machines-lab]] to pursue new AI research directions

## Bridging research and product

Murati's specific talent — translating raw model capability into something shippable — is a skill increasingly in demand across the industry, as Thinking Machines competes for talent and attention alongside [[openai]], [[anthropic]], and [[safe-superintelligence]].`,
  },
  {
    slug: "andrej-karpathy",
    name: "Andrej Karpathy",
    type: "person",
    summary:
      "AI educator and engineer who was a founding OpenAI member, led Tesla's Autopilot vision team, and now teaches AI from first principles at Eureka Labs.",
    tags: ["deep-learning", "tesla", "education"],
    contentMarkdown: `Long before he became one of the most widely watched AI educators on the internet, Andrej Karpathy was a Stanford PhD student under [[fei-fei-li]] writing a blog post titled "The Unreasonable Effectiveness of Recurrent Neural Networks" — an accessible, code-heavy explanation of a niche architecture that quietly built him a following years before most people had heard of deep learning. That same gift for explanation later made his from-scratch coding livestreams, walking through how to build a language model line by line, essential viewing for a generation of engineers entering the field.

Karpathy's career has zigzagged between research and applied engineering: a founding member of [[openai]] at its [[openai-founded-2015]] launch, then director of AI at Tesla building the computer vision stack for Autopilot, then briefly back at OpenAI in 2023 before leaving to found Eureka Labs, an AI-native education company.

## Key contributions

- Founding member of [[openai]], working on early generative models
- Led Tesla's Autopilot computer vision and neural network architecture team
- Produced widely used deep learning courses and "build it from scratch" tutorials
- Founded Eureka Labs to reimagine AI-native education

## The translator

Karpathy's real influence may be as a bridge: he has explained [[attention]], [[transformer]] internals, and [[rlhf]] to millions of engineers who never had access to a lab like [[fei-fei-li]]'s at [[stanford-university]], turning insider knowledge from [[openai]] and Tesla into public curriculum.`,
  },
  {
    slug: "john-schulman",
    name: "John Schulman",
    type: "person",
    summary:
      "OpenAI co-founder and reinforcement learning researcher whose RLHF techniques taught language models to behave like helpful assistants rather than raw text predictors.",
    tags: ["reinforcement-learning", "rlhf", "openai"],
    contentMarkdown: `Before ChatGPT could hold a conversation, it first had to unlearn the habits of a raw text predictor — happy to complete a sentence with whatever statistically followed, useful or not. The technique that fixed this, reinforcement learning from human feedback, was developed largely under John Schulman, who joined [[openai]] from UC Berkeley's robotics labs as a co-founder and brought with him proximal policy optimization (PPO), an algorithm he'd designed for training robots that turned out to be exactly what was needed to fine-tune massive language models on human preferences.

Schulman's post-training team effectively decided how [[chatgpt]] and [[gpt-4]] "felt" to talk to — polite, cautious, instruction-following — turning [[rlhf]] into an industry standard so quickly that competitors including [[anthropic]] (with its own [[constitutional-ai]] variant) and [[google]]'s [[gemini]] team adopted comparable approaches within a couple of years.

## Key contributions

- Co-founded [[openai]] and developed proximal policy optimization (PPO)
- Built the [[rlhf]] pipeline that shaped [[chatgpt]] and [[gpt-4]] behavior
- Advanced reward modeling techniques central to modern [[alignment]] practice
- Briefly joined [[anthropic]] in 2024 before returning to independent alignment research

## Quiet architect of "helpfulness"

Unlike the more public co-founders around him — [[sam-altman]], [[greg-brockman]], [[ilya-sutskever]] — Schulman's impact is felt more than seen: nearly every large language model users interact with today, across [[openai]], [[anthropic]], and [[meta]], carries some descendant of the RLHF recipe he helped pioneer.`,
  },
  {
    slug: "dario-amodei",
    name: "Dario Amodei",
    type: "person",
    summary:
      "Physicist-turned-researcher who led OpenAI's scaling research before co-founding Anthropic to build safety-focused models like Claude.",
    tags: ["anthropic", "ai-safety", "claude"],
    contentMarkdown: `Dario Amodei's path into AI began not with computer science but with physics, and it shows in the way he thinks about neural networks: as systems whose behavior can be predicted from simple scaling relationships, the way physicists predict material properties from a handful of variables. That instinct produced some of the most influential scaling laws research in the field while he was VP of Research at [[openai]], demonstrating that bigger models trained on more data reliably got better in predictable ways — a finding that reshaped how every major lab planned its next training run.

In 2021, Amodei left OpenAI along with his sister [[daniela-amodei]] and colleagues including [[jared-kaplan]] and [[jack-clark]], convinced that safety needed to be a company's founding premise rather than an afterthought. The result was [[anthropic]], built explicitly to research and deploy powerful models — culminating in the [[claude]] family — while investing heavily in interpretability work led by researchers like [[chris-olah]].

## Key contributions

- Co-authored foundational [[scaling-laws]] research while VP of Research at [[openai]]
- Co-founded [[anthropic]] with [[daniela-amodei]], [[jared-kaplan]], and [[jack-clark]]
- Championed [[constitutional-ai]] as an alignment technique for training [[claude]]
- Advocates for "responsible scaling" policies gating capability increases on safety evidence

## Betting the company on caution

Anthropic's existence is essentially Amodei's scaling-laws insight paired with a wager that safety-first development can still compete commercially against [[openai]], [[google]]'s [[gemini]], and [[meta]]'s [[llama]] — a bet still being tested in the market.`,
  },
  {
    slug: "daniela-amodei",
    name: "Daniela Amodei",
    type: "person",
    summary:
      "Anthropic's co-founder and president, who left an OpenAI policy role to build the operational backbone of a company built around AI safety.",
    tags: ["anthropic", "operations", "ai-safety"],
    contentMarkdown: `While her brother [[dario-amodei]] became one of the most publicly quoted voices on AI scaling and risk, Daniela Amodei took on the less visible but equally essential job of making [[anthropic]] actually function — hiring, operations, partnerships, and the day-to-day culture of a company trying to prove that safety-mindedness and rapid product development aren't mutually exclusive. Her background in [[openai]] policy and safety roles gave her a front-row seat to the tensions that eventually convinced the Amodei siblings, along with [[jared-kaplan]] and [[jack-clark]], to leave and start over in 2021.

As president, Daniela has overseen Anthropic's growth from a small research team into a company with major cloud partnerships, including significant investment from [[amazon]], while shepherding [[claude]]'s deployment as a genuine alternative to [[chatgpt]] and [[gemini]] in both consumer and enterprise markets.

## Key contributions

- Co-founded [[anthropic]] with [[dario-amodei]], [[jared-kaplan]], and [[jack-clark]]
- Built Anthropic's operational, hiring, and partnership infrastructure from the ground up
- Managed teams at [[openai]] before departing to help start Anthropic
- Shapes the company's responsible scaling and deployment policies

## The builder behind the mission

Where much of Anthropic's public narrative centers on research and safety philosophy, Daniela's operational work — striking deals with [[amazon]] and [[google]], scaling the org responsibly — determines whether that philosophy can actually survive contact with a fiercely competitive market against [[openai]] and [[meta]].`,
  },
  {
    slug: "jared-kaplan",
    name: "Jared Kaplan",
    type: "person",
    summary:
      "Physicist-turned-Anthropic-cofounder whose scaling laws research became an unofficial playbook for how every major AI lab plans its training runs.",
    tags: ["scaling-laws", "anthropic", "research"],
    contentMarkdown: `Jared Kaplan came to AI research from theoretical physics, and it was that background — comfort with power laws and predictable relationships between quantities — that let him see something that had eluded much of the machine learning field: model performance improved in remarkably smooth, predictable curves as you added more parameters, data, and compute. The scaling laws papers he co-authored gave labs something close to an oracle, letting them predict a giant model's capabilities before spending months and millions of dollars training it.

That work, done partly at [[openai]], became foundational to how [[openai]], [[anthropic]] (which Kaplan co-founded alongside [[dario-amodei]], [[daniela-amodei]], and [[jack-clark]] in 2021), and rivals including [[google]] and [[deepseek]] justify enormous compute investments — from [[nvidia-h100]] GPU clusters to the training runs behind [[gpt-4]], [[claude]], and [[llama]].

## Key contributions

- Co-authored landmark neural scaling laws papers linking model size, data, and compute to performance
- Co-founded [[anthropic]] with [[dario-amodei]], [[daniela-amodei]], and [[jack-clark]]
- Informed compute-optimal training strategy across the industry
- Bridged theoretical physics intuition with empirical deep learning research

## The economics of "bigger is better"

Scaling laws effectively turned AI training into an engineering discipline with predictable returns on investment, a shift that helped justify the eye-watering budgets behind models like [[gemini]], [[deepseek-r1]], and [[gpt-5]], and that Kaplan continues to refine at Anthropic alongside colleagues like [[chris-olah]].`,
  },
  {
    slug: "jack-clark",
    name: "Jack Clark",
    type: "person",
    summary:
      "Former tech journalist turned Anthropic co-founder and policy lead, best known for the Import AI newsletter that tracks the industry he now helps shape.",
    tags: ["ai-policy", "anthropic", "governance"],
    contentMarkdown: `Before he was writing AI policy from inside frontier labs, Jack Clark was writing about them from the outside, as a journalist covering the field's earliest breakthroughs. That reporter's instinct for pattern-spotting across research papers never left him: his long-running Import AI newsletter, which he has kept writing since well before co-founding [[anthropic]], remains one of the more widely read digests connecting obscure papers to the industry's broader trajectory toward [[agi]].

Clark's journalism background gave him an unusual credential for the role he later took at [[openai]], leading policy, before departing in 2021 with [[dario-amodei]], [[daniela-amodei]], and [[jared-kaplan]] to help found [[anthropic]]. There, he has continued straddling the line between technical fluency and public communication, briefing policymakers on frontier model capabilities while still publishing weekly analysis of the field.

## Key contributions

- Co-founded [[anthropic]] with [[dario-amodei]], [[daniela-amodei]], and [[jared-kaplan]]
- Led policy at [[openai]] before Anthropic's founding
- Authors the long-running Import AI newsletter tracking frontier AI research
- Advocates for institutional oversight of [[agi]]-scale systems

## Translator between labs and lawmakers

Clark's dual fluency in research and policy has made him a recurring voice connecting frontier lab activity — from [[gpt-4]] to [[claude]] to [[gemini]] — to governance frameworks like the [[eu-ai-act]], as well as to geopolitical competition involving labs such as [[deepseek]] and hardware makers like [[nvidia]].`,
  },
  {
    slug: "demis-hassabis",
    name: "Demis Hassabis",
    type: "person",
    summary:
      "Chess prodigy and video game designer turned neuroscientist who co-founded DeepMind and now leads Google's combined AI research effort.",
    tags: ["deepmind", "reinforcement-learning", "nobel-adjacent"],
    contentMarkdown: `Before he was designing neural networks, Demis Hassabis was designing video games: a chess prodigy by age four and master by thirteen, he worked as lead AI programmer on the classic simulation game Theme Park while still a teenager, then went on to found his own studio, Elixir Studios. It was an unusual runway into AI research — most of his peers came from pure computer science — and it left him with an intuition for building systems that could plan, strategize, and improvise inside constrained rule-based worlds, exactly the ingredients that would later define [[alphago]] and [[alphafold]].

Hassabis returned to academia for a PhD in neuroscience before co-founding [[deepmind]] with [[shane-legg]] and [[mustafa-suleyman]] in London in 2010, betting that understanding the human brain and building artificial intelligence were deeply intertwined problems. [[google]] acquired the company in [[deepmind-acquired-2014]], and Hassabis has run it ever since, through its [[google-deepmind-merge-2023]] combination with Google Brain into a single research organization behind [[gemini]].

## Key contributions

- Co-founded [[deepmind]] in [[london]], acquired by [[google]] in [[deepmind-acquired-2014]]
- Led [[alphago-lee-sedol-2016]], the first program to beat a top professional Go player
- Directed [[alphafold]], solving the decades-old protein structure prediction problem
- Oversees [[gemini]] development after the [[google-deepmind-merge-2023]] reorganization

## Games as a training ground for intelligence

Hassabis has consistently argued that mastering games — Go, StarCraft (via colleagues [[david-silver]] and [[oriol-vinyals]]), protein folding — builds toward general intelligence, a philosophy now competing directly against [[openai]] and [[anthropic]] for the lead in the race toward [[agi]].`,
  },
  {
    slug: "mustafa-suleyman",
    name: "Mustafa Suleyman",
    type: "person",
    summary:
      "DeepMind co-founder turned Inflection AI founder who now runs Microsoft's consumer AI division after one of the more unusual talent deals in the industry.",
    tags: ["deepmind", "microsoft", "ai-products"],
    contentMarkdown: `Mustafa Suleyman's route into AI ran through community organizing and human rights work, not a computer science lab — he co-founded a telephone counseling service as a teenager and worked on conflict resolution before joining childhood friend [[demis-hassabis]] and [[shane-legg]] to found [[deepmind]] in [[london]] in 2010. That background shaped his role at DeepMind: less on the algorithms, more on applied products and the ethical and policy questions raised by increasingly capable systems, work that continued after [[google]]'s [[deepmind-acquired-2014]] acquisition.

After leaving Google, Suleyman founded [[inflection-ai]] and built Pi, a personal AI assistant, before Microsoft effectively absorbed the company's talent (though not its corporate shell) in a 2024 deal that made headlines as a template for how big tech could acquire AI startups' people and technology without a traditional acquisition. He now runs Microsoft AI, deepening the company's existing [[openai]] partnership with in-house consumer products.

## Key contributions

- Co-founded [[deepmind]] with [[demis-hassabis]] and [[shane-legg]]
- Founded [[inflection-ai]] and built the Pi conversational assistant
- Joined Microsoft as CEO of Microsoft AI after Inflection's talent was absorbed
- Shapes [[microsoft]]'s consumer AI strategy alongside its Copilot and [[openai]] partnerships

## A recurring pattern

Suleyman's Microsoft deal foreshadowed a wave of similar "reverse acquihires" across the industry, echoed a few months later when [[google]] struck a similar arrangement to bring back [[noam-shazeer]] from Character.AI.`,
  },
  {
    slug: "sundar-pichai",
    name: "Sundar Pichai",
    type: "person",
    summary:
      "Google and Alphabet CEO who bet the company's future on AI, merging DeepMind and Google Brain to build Gemini.",
    tags: ["google", "ceo", "gemini"],
    contentMarkdown: `Sundar Pichai arrived at Google in 2004 to work on the toolbar, a modest beginning for someone who would eventually decide the company should reorganize its entire AI research operation around a single existential priority. By late 2022, ChatGPT's sudden popularity had triggered what internal reports called a "code red" at Google — a company that had invented much of the underlying research, including the [[transformer]] architecture behind [[attention-is-all-you-need]], watching a smaller rival ship the product first.

Pichai's response was structural: in 2023 he merged [[deepmind]] and Google Brain into a single unit under [[demis-hassabis]], the [[google-deepmind-merge-2023]], concentrating the company's AI talent behind one model family, [[gemini]], built to compete directly with [[gpt-4]], [[claude]], and [[llama]]. He also doubled down on custom TPU chips as an alternative to depending entirely on [[nvidia]]'s [[nvidia-h100]] GPUs and [[cuda]] ecosystem.

## Key contributions

- Became Google CEO in 2015 and Alphabet CEO in 2019
- Ordered the [[google-deepmind-merge-2023]] unifying Google's AI research under one roof
- Launched [[gemini]] as Google's answer to [[chatgpt]] and [[claude]]
- Invested in TPU infrastructure to diversify away from [[nvidia]] dependence

## Racing from behind

Pichai's tenure now hinges on whether Google, despite inventing foundational research like [[bert]] and the transformer itself, can out-execute faster-moving rivals [[openai]] and [[anthropic]] — all while fending off open-weight pressure from [[meta]]'s [[llama-open-weights-2023]] and regulatory scrutiny under frameworks like the [[eu-ai-act]].`,
  },
  {
    slug: "shane-legg",
    name: "Shane Legg",
    type: "person",
    summary:
      "DeepMind co-founder and Chief AGI Scientist who coined the modern use of the term AGI years before most researchers took the concept seriously.",
    tags: ["deepmind", "agi", "research"],
    contentMarkdown: `In the early 2000s, when most AI researchers were still allergic to grand claims after decades of overpromising and underdelivering, Shane Legg was already using the term "artificial general intelligence" in his academic work and helping popularize it as a serious research target rather than science fiction shorthand. That long-term, almost contrarian focus on building genuinely general systems — rather than narrow tools — became the founding thesis of [[deepmind]], which he co-founded with [[demis-hassabis]] and [[mustafa-suleyman]] in [[london]] in 2010.

Legg has stayed at the company through its entire evolution, from a scrappy startup through its [[deepmind-acquired-2014]] acquisition by [[google]] and its later merger with Google Brain, now serving as Chief AGI Scientist at Google DeepMind — a title that makes explicit the long-range bet he was making back when "AGI" sounded eccentric.

## Key contributions

- Co-founded [[deepmind]] with [[demis-hassabis]] and [[mustafa-suleyman]]
- Helped popularize the modern usage of the term "AGI" as a serious research goal
- Shaped [[deepmind]]'s research culture around long-horizon reinforcement learning and generality
- Continues guiding [[google]]'s AGI research strategy post-[[deepmind-acquired-2014]]

## The quiet theorist

Legg has generally stayed out of the public eye compared to co-founder [[demis-hassabis]], but his early predictions about AGI timelines are frequently cited in debates now playing out publicly among figures like [[geoffrey-hinton]] and [[yoshua-bengio]] about how close, and how risky, that goal actually is.`,
  },
  {
    slug: "jensen-huang",
    name: "Jensen Huang",
    type: "person",
    summary:
      "NVIDIA's co-founder and CEO, who built a gaming chip company in a Denny's booth and turned it into the essential hardware supplier for the entire AI industry.",
    tags: ["nvidia", "gpus", "hardware"],
    contentMarkdown: `In 1993, Jensen Huang co-founded NVIDIA over meetings at a Denny's diner in East San Jose, aiming squarely at video game graphics — a business with no obvious connection to artificial intelligence. For two decades that's exactly what NVIDIA was: a gaming GPU company competing with ATI (later AMD, run by Huang's distant cousin [[lisa-su]]) for graphics card market share. The pivot came when researchers noticed that GPUs, built to handle thousands of parallel pixel calculations, were also extraordinarily good at the matrix math underlying neural networks.

Huang leaned into that discovery aggressively, building [[cuda]], a software layer that made NVIDIA chips usable for general computation, and investing years before deep learning was commercially proven. That bet made NVIDIA the default hardware for training [[gpt-4]], [[claude]], [[gemini]], [[llama]], and [[deepseek-r1]], with chips like the [[nvidia-h100]] becoming so sought-after that access to them became a geopolitical issue.

## Key contributions

- Co-founded NVIDIA in 1993 and built it into the dominant AI accelerator supplier
- Created the [[cuda]] software ecosystem that made GPUs usable for deep learning
- Launched the [[nvidia-h100]] and successor chips powering frontier model training
- Expanded into AI cloud and networking infrastructure for hyperscale data centers

## The industry's chokepoint

Every major lab — [[openai]], [[anthropic]], [[google]], [[meta]], [[xai]], [[deepseek]] — depends on NVIDIA hardware, giving Huang's product roadmap and keynote announcements outsized influence over the pace of progress toward [[agi]] across the entire field.`,
  },
  {
    slug: "satya-nadella",
    name: "Satya Nadella",
    type: "person",
    summary:
      "Microsoft's CEO who bet billions on OpenAI and offered to hire the company wholesale during its 2023 leadership crisis.",
    tags: ["microsoft", "ceo", "cloud"],
    contentMarkdown: `When OpenAI's board fired [[sam-altman]] on a Friday afternoon in November 2023, Satya Nadella found out shortly beforehand and spent the chaotic weekend that followed doing something few tech CEOs had ever seriously contemplated: publicly offering to hire the entire company, board be damned, if OpenAI's structure couldn't accommodate keeping its own CEO. The gambit worked as leverage, and within days Altman was reinstated — a vivid demonstration of how central OpenAI had become to Microsoft's strategy, and how much power that dependency gave Nadella.

That relationship began years earlier, when Nadella committed billions of dollars to Azure hosting and OpenAI's compute needs, a bet that paid off as [[chatgpt]] and [[gpt-4]] made generative AI the industry's defining trend. Nadella then folded those capabilities directly into Microsoft's own products through [[github-copilot]] and Microsoft 365 Copilot, while also hiring [[mustafa-suleyman]] to build an in-house consumer AI division as insurance against overreliance on any single partner.

## Key contributions

- Negotiated Microsoft's multi-billion-dollar partnership and Azure hosting deal with [[openai]]
- Publicly intervened to help resolve the [[openai-board-crisis-2023]]
- Launched [[github-copilot]] and Microsoft 365 Copilot as flagship AI products
- Hired [[mustafa-suleyman]] to lead an independent Microsoft AI consumer strategy

## Hedging a massive bet

Nadella's strategy — deep partnership with [[openai]] plus growing in-house capability — positions Microsoft against [[google]]'s [[gemini]] and [[amazon]]'s cloud AI push while managing the risk of depending so heavily on a single, occasionally chaotic partner.`,
  },
  {
    slug: "mark-zuckerberg",
    name: "Mark Zuckerberg",
    type: "person",
    summary:
      "Meta's CEO, who pivoted from the metaverse to a massive open-source AI bet by releasing the Llama model family for free.",
    tags: ["meta", "open-source", "llama"],
    contentMarkdown: `Having spent billions rebranding his company around a virtual-reality "metaverse" that struggled to find mainstream traction, Mark Zuckerberg made a very different kind of AI bet in 2023: give the technology away. Rather than compete purely on closed, proprietary models like [[openai]]'s [[gpt-4]] or [[anthropic]]'s [[claude]], Meta released [[llama]]'s weights openly to researchers and companies at [[llama-open-weights-2023]], a decision that reshaped the competitive landscape almost overnight by giving startups, researchers, and even rival labs a capable free alternative to build on.

The strategy leaned on Meta's long-standing FAIR research lab, originally built under [[yann-lecun]], and on Zuckerberg's willingness to spend enormous sums on GPU clusters to train models competitive with the best closed systems. Distribution ran largely through [[hugging-face]], turning Llama into the default base for a huge share of the open-source AI ecosystem, including projects from [[mistral-ai]].

## Key contributions

- Released [[llama]] as an open-weight model family, reshaping [[foundation-model]] competition
- Built FAIR into a top research organization under [[yann-lecun]]
- Committed massive capital to GPU infrastructure to keep Llama competitive
- Positioned Meta as the open-source counterweight to closed labs

## Open source as strategy, not charity

By giving Llama away, Zuckerberg didn't just win goodwill — he pressured proprietary labs on pricing and made Meta central to an ecosystem that now includes [[deepseek-r1]] and countless fine-tunes built by developers who might otherwise never afford frontier-scale models.`,
  },
  {
    slug: "elon-musk",
    name: "Elon Musk",
    type: "person",
    summary:
      "Serial entrepreneur who co-founded OpenAI to counter Google's AI dominance, then years later founded a rival, xAI, after a public falling out.",
    tags: ["xai", "openai", "tesla"],
    contentMarkdown: `Elon Musk's involvement in founding [[openai]] in 2015 was driven largely by alarm: [[google]] had just acquired [[deepmind]] in [[deepmind-acquired-2014]], and Musk worried that advanced AI concentrated inside a single profit-driven giant posed an unacceptable risk. His solution was to help fund and launch a nonprofit lab explicitly committed to developing AI safely and openly — a mission statement that would later look ironic once OpenAI restructured toward a capped-profit model and Musk himself departed after disagreements over the company's direction and control.

Years later, watching [[chatgpt]] become a cultural phenomenon under [[sam-altman]], Musk founded [[xai]] to build [[grok]], integrating it tightly with X (formerly Twitter) and pursuing the same frontier-model race he had once tried to prevent from concentrating in a single lab's hands — this time as a direct competitor rather than a funder from the sidelines.

## Key contributions

- Co-founded [[openai]] at its [[openai-founded-2015]] launch as a nonprofit counterweight to [[google]]
- Founded [[xai]] and launched [[grok]], integrated with the X platform
- Pursued a public feud and lawsuit against [[openai]] and [[sam-altman]] over its direction
- Applies AI research to Tesla Autopilot and Optimus robotics development

## From founder to rival

Musk's trajectory from OpenAI co-founder to one of its loudest public critics has made him a recurring, often combative voice in [[agi]] and [[alignment]] debates, frequently sparring publicly with [[sam-altman]] over the very mission he helped set in motion.`,
  },
  {
    slug: "lisa-su",
    name: "Lisa Su",
    type: "person",
    summary:
      "AMD's CEO, who revived a struggling chipmaker and turned it into NVIDIA's chief rival in AI accelerators — while being a distant cousin of NVIDIA's own CEO.",
    tags: ["amd", "semiconductors", "hardware"],
    contentMarkdown: `One of the stranger footnotes in the AI hardware race is that its two biggest chip rivals are distantly related: Lisa Su, CEO of AMD, and [[jensen-huang]], CEO of NVIDIA, share Taiwanese roots and a confirmed family connection — Su has described them as "distant relatives" — yet lead companies locked in fierce competition for the same data-center customers. Su's path to that rivalry began with a turnaround: when she became CEO in 2014, AMD was widely written off against Intel on the CPU side, let alone as a credible AI accelerator maker.

She rebuilt the company's chip lineup from the ground up, first with the Zen CPU architecture and then with MI300-series AI accelerators explicitly positioned as an alternative to NVIDIA's dominant [[nvidia-h100]] and successor GPUs. By securing partnerships with [[microsoft]], [[meta]], and major cloud providers, Su gave hyperscalers building [[colossus]]-scale training clusters a genuine second source, reducing their total dependence on a single supplier.

## Key contributions

- Revived AMD through the Zen CPU architecture before pivoting into AI accelerators
- Launched MI300-series GPUs to compete directly with [[nvidia]] in data centers
- Secured AI hardware partnerships with major cloud providers and hyperscalers
- Positioned AMD as critical supply-chain diversification amid GPU shortages

## Second source, first mover mindset

As demand for training compute for models like [[llama]] and [[claude]] outstrips supply, Su's AMD increasingly matters not because it beats NVIDIA outright, but because it exists at all as a credible alternative.`,
  },
  {
    slug: "andy-jassy",
    name: "Andy Jassy",
    type: "person",
    summary:
      "Amazon's CEO and AWS's original architect, who bet big on Anthropic to keep the cloud giant competitive in the AI era.",
    tags: ["amazon", "aws", "cloud"],
    contentMarkdown: `Andy Jassy built AWS almost from scratch inside Amazon, turning an internal infrastructure project into the company's most profitable division and the backbone of cloud computing for much of the internet — a track record that made him the natural successor to Jeff Bezos as Amazon's CEO in 2021. When generative AI reshaped the competitive landscape a few years later, Jassy faced a familiar strategic question: build in-house or bet on a partner, the same choice [[satya-nadella]] had already made with [[openai]].

Jassy chose both. AWS committed billions of dollars to [[anthropic]], securing preferred access to [[claude]] models for AWS customers through the Bedrock platform, while simultaneously investing in custom silicon — Trainium and Inferentia chips — to reduce Amazon's dependence on [[nvidia]] GPUs for both training and inference workloads across its cloud business.

## Key contributions

- Built AWS from its earliest infrastructure projects into Amazon's most profitable division
- Led Amazon's major investment in and partnership with [[anthropic]]
- Positioned Bedrock as an enterprise-friendly, multi-model AI service on AWS
- Invested in custom AI chips to diversify away from [[nvidia]] dependence

## The cloud war's third front

Jassy's Amazon now competes with [[microsoft]] Azure ([[openai]] models) and [[google]] Cloud ([[gemini]]) for enterprise AI workloads, with the Anthropic partnership serving as Amazon's answer to its rivals' own frontier-lab alliances.`,
  },
  {
    slug: "arthur-mensch",
    name: "Arthur Mensch",
    type: "person",
    summary:
      "DeepMind alumnus who co-founded Mistral AI from Paris to build a European alternative to American and Chinese frontier labs.",
    tags: ["mistral-ai", "europe", "open-weights"],
    contentMarkdown: `When Arthur Mensch left [[google]] DeepMind in 2023 to co-found [[mistral-ai]], the pitch to investors was unusual for the frontier AI race: build a serious competitor to [[openai]] and [[meta]] not from Silicon Valley but from [[paris]], with an explicitly European identity and regulatory posture at a time when the [[eu-ai-act]] was actively being negotiated. The bet paid off quickly — Mistral raised enormous seed funding on the strength of Mensch's research pedigree and released competitive open-weight models within months, directly rivaling [[meta]]'s [[llama]].

Mensch built the company with colleagues who, like him, had cut their teeth at [[google]] DeepMind and elsewhere, distributing Mistral's models through [[hugging-face]] to plug directly into the open-weights ecosystem that [[llama-open-weights-2023]] had helped create — while also offering commercial APIs aimed at European enterprises wary of relying entirely on American infrastructure.

## Key contributions

- Co-founded [[mistral-ai]] as a [[paris]]-based frontier AI lab
- Released efficient open-weight models competing directly with [[llama]]
- Built a European AI champion navigating the [[eu-ai-act]] regulatory environment
- Distributed models through [[hugging-face]], reinforcing the open-weights ecosystem

## Between open and closed

Mistral occupies a deliberate middle ground: more open than [[gpt-4]] or [[claude]], more commercially focused than fully open community projects, giving Mensch's company a distinct lane in a market otherwise dominated by [[openai]], [[anthropic]], and [[meta]].`,
  },
  {
    slug: "aidan-gomez",
    name: "Aidan Gomez",
    type: "person",
    summary:
      "The youngest co-author of the Transformer paper that reshaped AI, who went on to found Cohere and build language models for enterprise.",
    tags: ["transformer", "cohere", "nlp"],
    contentMarkdown: `Aidan Gomez was still an undergraduate intern at [[google]] Brain when he joined a small team of researchers writing what would become one of the most cited papers in computer science history: "Attention Is All You Need," the 2017 paper that introduced the [[transformer]] architecture now underlying essentially every modern large language model. Working alongside lead author [[ashish-vaswani]] and co-authors including [[noam-shazeer]], Gomez helped formalize the [[attention]] mechanism that let models process entire sequences in parallel rather than one token at a time — a shift that made today's scale of training even possible.

Rather than stay in pure research, Gomez co-founded [[cohere]] to focus squarely on enterprise customers, betting that businesses wanted reliable, customizable language models and retrieval systems more than consumer chat products like [[chatgpt]]. That positioning let Cohere carve out a lane distinct from the consumer-facing battles between [[openai]], [[anthropic]], and [[google]].

## Key contributions

- Co-authored [[attention-is-all-you-need]] at [[google]] Brain, introducing the [[transformer]] architecture
- Co-founded [[cohere]], focused on enterprise language models and retrieval systems
- Advanced embedding and retrieval-augmented techniques for business applications
- Helped popularize the [[attention]] mechanism now standard across the industry

## From landmark paper to enterprise pragmatism

Unlike some Transformer co-authors who stayed in pure research or moved between big labs, Gomez chose enterprise infrastructure — a quieter but commercially durable niche powering the [[foundation-model]] stack from behind the scenes.`,
  },
  {
    slug: "clement-delangue",
    name: "Clément Delangue",
    type: "person",
    summary:
      "Hugging Face's co-founder, who pivoted a failed chatbot app into the open platform that now hosts most of the world's AI models.",
    tags: ["hugging-face", "open-source", "ml-platform"],
    contentMarkdown: `Hugging Face started as something almost nobody remembers today: a consumer chatbot app aimed at teenagers, named after the emoji, that never found a real audience. Clément Delangue and his co-founders, including [[thomas-wolf]], had built genuinely useful natural language tools to power that failed product, and rather than abandon the technology, they open-sourced it — a pivot that turned a dead-end consumer app into the infrastructure layer for the entire open AI ecosystem.

That platform grew as [[thomas-wolf]]'s Transformers library made it trivially easy to download and run cutting-edge models, and Hugging Face became the default distribution point for everything from [[meta]]'s [[llama]] to [[mistral-ai]]'s releases to [[stable-diffusion]] checkpoints. Delangue steered the company to stay neutral ground — hosting models from competitors [[openai]], [[google]], and independent researchers alike — rather than picking a side in the [[foundation-model]] race.

## Key contributions

- Co-founded [[hugging-face]], now the central hub for open model and dataset distribution
- Pivoted from a failed consumer chatbot into open-source ML infrastructure
- Built partnerships with [[meta]], [[mistral-ai]], and thousands of independent contributors
- Positioned Hugging Face as neutral infrastructure amid competing frontier labs

## The GitHub of AI

Delangue's platform now plays a role for machine learning similar to what GitHub plays for code — a role that became especially consequential once [[llama-open-weights-2023]] made open models a serious alternative to closed offerings from [[openai]] and [[anthropic]].`,
  },
  {
    slug: "thomas-wolf",
    name: "Thomas Wolf",
    type: "person",
    summary:
      "Hugging Face co-founder and science lead whose Transformers library became the standard way the industry actually runs AI models.",
    tags: ["hugging-face", "open-source", "transformers"],
    contentMarkdown: `When Thomas Wolf and his co-founders pivoted [[hugging-face]] away from its original failed chatbot app, Wolf took on the job of building something less flashy but ultimately more consequential: a clean, well-documented open-source library implementing the [[transformer]] architecture and its many variants, so that any researcher or engineer could load a pretrained model in a few lines of code instead of reimplementing complex architectures from academic papers. That library, simply called Transformers, became the connective tissue of the entire open AI ecosystem.

Wolf's implementation work meant that models from wildly different sources — [[google]]'s [[bert]], [[meta]]'s [[llama]], [[mistral-ai]]'s releases, countless fine-tunes of [[stable-diffusion]] — could all be run, compared, and combined through a shared interface, dramatically lowering the barrier to entry for anyone trying to build on frontier research rather than starting from scratch.

## Key contributions

- Co-founded [[hugging-face]] with [[clement-delangue]]
- Created and led the Transformers library, now an industry-standard implementation layer
- Enabled rapid, reproducible adoption of architectures from [[bert]] to modern LLMs
- Champions open science and reproducibility in AI research

## Infrastructure as advocacy

By making state-of-the-art architectures freely runnable, Wolf's work quietly counterbalances the pull toward closed APIs from [[openai]]'s [[chatgpt]] and [[anthropic]]'s [[claude]], and underpins tools ranging from research prototypes to production systems like [[perplexity-answer-engine]].`,
  },
  {
    slug: "aravind-srinivas",
    name: "Aravind Srinivas",
    type: "person",
    summary:
      "Perplexity's CEO, who left research roles at Google, OpenAI, and DeepMind to build an AI-native search engine that challenges Google itself.",
    tags: ["perplexity", "search", "startups"],
    contentMarkdown: `Aravind Srinivas had already worked inside three of the most prestigious AI research organizations on the planet — [[google]], [[openai]], and [[deepmind]] — before deciding the most interesting problem left to solve wasn't a bigger model, but a better way to search the web with one. The result, [[perplexity]], combined large language models with real-time retrieval to answer questions directly and cite sources, betting that users were tired of scrolling through ten blue links to find an answer a model could just synthesize for them.

That bet put Srinivas in the unusual position of competing directly with [[google]], the company that effectively invented modern web search, while also depending on models from [[openai]], [[anthropic]], and [[meta]]'s [[llama]] to power Perplexity's own answer engine — a company built on top of, and in competition with, the same labs simultaneously.

## Key contributions

- Co-founded [[perplexity]] and built the [[perplexity-answer-engine]]
- Combined large language models with real-time web retrieval for cited answers
- Raised significant funding to challenge incumbent search
- Demonstrated consumer demand for AI-native, citation-backed search products

## Search's uncomfortable disruptor

Perplexity's rise pressures both [[google]] (via [[gemini]]-powered search features) and [[openai]] (via [[chatgpt]] search) to move faster, making Srinivas one of the few founders genuinely threatening the search business model from outside the largest labs.`,
  },
  {
    slug: "michael-truell",
    name: "Michael Truell",
    type: "person",
    summary:
      "Anysphere's co-founder and CEO, who built the Cursor AI code editor that spread through professional developer teams by word of mouth.",
    tags: ["cursor", "anysphere", "developer-tools"],
    contentMarkdown: `Michael Truell and his co-founders started [[anysphere]] with a specific, almost contrarian bet: that the best way to bring AI into software development wasn't a plugin bolted onto an existing editor, but a full code editor rebuilt from the ground up around AI-native workflows. The resulting product, [[cursor]], forked the open-source foundation of VS Code and layered in deep model integration, letting developers generate, refactor, and navigate code with a fluency that plugin-based competitors struggled to match.

Rather than competing head-on with entrenched incumbents through marketing budgets, Truell's team let Cursor spread through developer word of mouth, quietly becoming a daily tool inside many professional engineering teams and drawing on models from [[openai]] and [[anthropic]] under the hood for its code generation and agentic features.

## Key contributions

- Co-founded [[anysphere]] and built [[cursor]] as an AI-native code editor
- Integrated [[gpt-4]], [[claude]], and other [[foundation-model]] APIs into daily developer workflows
- Grew adoption largely organically among professional software teams
- Advanced agentic coding workflows beyond simple autocomplete

## Reshaping how code gets written

[[cursor]] now sits alongside Microsoft-backed [[github-copilot]] as one of the two dominant approaches to AI-assisted programming, with Truell's product distinguished by its from-scratch, editor-level integration rather than an add-on approach.`,
  },
  {
    slug: "alexandr-wang",
    name: "Alexandr Wang",
    type: "person",
    summary:
      "Scale AI's founder, who dropped out of MIT at nineteen to build the data-labeling infrastructure that trains frontier AI models.",
    tags: ["scale-ai", "data", "infrastructure"],
    contentMarkdown: `Alexandr Wang dropped out of MIT at nineteen to found [[scale-ai]], betting correctly that as AI models grew more capable, the bottleneck wouldn't be algorithms but data — specifically, the enormous volumes of accurately labeled and human-annotated examples needed to train and fine-tune them. That bet turned Scale into an essential, if largely invisible, supplier to nearly every major AI lab, providing the annotation and evaluation infrastructure behind [[rlhf]] pipelines and safety red-teaming for models built at [[openai]], [[meta]], and [[google]], as well as U.S. government AI programs.

Wang's timing made him one of the youngest self-made billionaires in tech, riding the same [[scaling-laws]]-driven boom in demand for high-quality training data that pushed compute spending higher across the industry — a business model built specifically on making other companies' models better rather than shipping a model of his own.

## Key contributions

- Founded [[scale-ai]] to provide training data, annotation, and RLHF infrastructure
- Supplied data services to [[openai]], [[meta]], [[google]], and government AI programs
- Built evaluation and red-teaming infrastructure used across the industry
- Became one of the youngest self-made billionaires through Scale's growth

## The picks-and-shovels play

As models scale under [[scaling-laws]] pressure, the quality of Wang's data pipelines increasingly shapes [[alignment]] and [[constitutional-ai]] outcomes at [[anthropic]] and [[openai]] just as much as any architectural innovation.`,
  },
  {
    slug: "liang-wenfeng",
    name: "Liang Wenfeng",
    type: "person",
    summary:
      "Quant-fund founder who redirected his firm's compute toward AI research, then stunned global markets when DeepSeek's R1 model matched Western frontier labs at a fraction of the cost.",
    tags: ["deepseek", "china", "reasoning-models"],
    contentMarkdown: `On a Monday in January 2025, roughly a trillion dollars evaporated from U.S. tech stocks in a single trading session, with [[nvidia]] alone losing hundreds of billions in market value — not because of a war or a rate hike, but because a relatively obscure Chinese lab had released a reasoning model that appeared to match American frontier systems at a fraction of the training cost. That lab, [[deepseek]], was founded by Liang Wenfeng, a quantitative hedge fund manager who had quietly redirected his firm's substantial GPU stockpile from trading algorithms toward AI research years before most competitors took the pivot seriously.

Liang's [[deepseek-r1]] release, and the market panic now remembered as the [[deepseek-r1-shock-2025]], forced a reassessment across the industry: if a comparatively resource-constrained Chinese lab could achieve near-frontier performance, the assumed moat around massive compute spending at [[openai]], [[anthropic]], and [[google]] looked considerably shakier than believed.

## Key contributions

- Founded [[deepseek]] as a spinoff of his High-Flyer quantitative trading fund
- Led development of [[deepseek-r1]], triggering the [[deepseek-r1-shock-2025]] market reaction
- Released efficient, competitively performing open models via [[hugging-face]]
- Demonstrated that near-frontier results were achievable with fewer resources than assumed

## A geopolitical flashpoint

DeepSeek's efficiency intensified rivalry with [[openai]]'s [[o1]] and [[gpt-5]], [[google]]'s [[gemini]], and China's own [[alibaba]] ([[qwen]]), while raising fresh questions in Washington about the effectiveness of export controls on [[nvidia-h100]]-class chips.`,
  },
  {
    slug: "chris-olah",
    name: "Chris Olah",
    type: "person",
    summary:
      "Interpretability researcher who treats neural networks like specimens to be dissected, hoping to understand from the inside why they behave as they do.",
    tags: ["interpretability", "anthropic", "research"],
    contentMarkdown: `Chris Olah's early work reads more like visual art criticism than machine learning: intricate, often beautiful visualizations of what individual neurons inside image classifiers seemed to be looking for, published as interactive essays that made the normally opaque internals of a neural network feel almost like a specimen under a microscope. That aesthetic sensibility for making the invisible visible became the foundation of interpretability as a serious subfield, one aimed at answering a question increasingly urgent as models grow more capable: not just what a model outputs, but why.

Olah carried that research focus through stints at [[google]] Brain and [[openai]] before joining [[anthropic]], where he now leads interpretability work aimed squarely at [[claude]] — mapping "circuits" of neurons that correspond to specific concepts or behaviors, research that Anthropic treats as core infrastructure for its [[constitutional-ai]] safety approach rather than a side project.

## Key contributions

- Pioneered feature visualization and circuit-level analysis of neural networks
- Leads interpretability research at [[anthropic]] focused on [[claude]] models
- Published widely read essays connecting visualization techniques to model understanding
- Connects mechanistic transparency directly to [[alignment]] and safety practice

## Why interpretability matters now

As labs including [[openai]], [[deepmind]], and [[anthropic]] push toward more autonomous, [[agi]]-adjacent systems, Olah's argument — that we should be able to inspect a model's internal reasoning, not just its outputs — has moved from a niche academic interest to a central safety concern.`,
  },
  {
    slug: "helen-toner",
    name: "Helen Toner",
    type: "person",
    summary:
      "AI policy researcher whose critical writing about OpenAI's safety culture, as a sitting board member, helped trigger the company's chaotic November 2023 leadership crisis.",
    tags: ["ai-policy", "governance", "openai"],
    contentMarkdown: `Helen Toner's day job was studying AI governance at Georgetown's Center for Security and Emerging Technology, but her seat on [[openai]]'s nonprofit board put her at the center of the industry's most dramatic boardroom drama when, in late 2023, the board voted to remove [[sam-altman]] as CEO. Reports later suggested that friction over a paper Toner had co-authored — one that implicitly contrasted OpenAI's safety communications unfavorably with [[anthropic]]'s more cautious approach — contributed to the breakdown in trust between Altman and several board members.

The [[openai-board-crisis-2023]] that followed became one of the most closely watched corporate governance stories in tech history: Altman was fired, employees threatened to quit en masse, [[microsoft]] offered to absorb the company, and within five days Altman was reinstated with Toner and most of the old board gone. The episode crystallized a tension that runs through the entire industry — how do you govern an organization whose stated mission is safety when it's also racing competitors on product speed?

## Key contributions

- Served on [[openai]]'s nonprofit board overseeing its capped-profit structure
- Directs research on AI governance at Georgetown's Center for Security and Emerging Technology
- Played a central role in the events leading to the [[openai-board-crisis-2023]]
- Continues advocating for stronger institutional oversight of frontier AI labs

## A cautionary tale in governance

Toner's experience is frequently cited in policy circles alongside advocacy from [[yoshua-bengio]] and [[anthropic]] as evidence that nonprofit oversight structures alone may not be enough to constrain commercial pressure at [[agi]]-focused labs.`,
  },
  {
    slug: "alex-krizhevsky",
    name: "Alex Krizhevsky",
    type: "person",
    summary:
      "Graduate student who trained AlexNet on two GPUs in his bedroom, then watched the resulting ImageNet win ignite the modern deep learning boom.",
    tags: ["deep-learning", "computer-vision", "imagenet"],
    contentMarkdown: `The network that arguably kicked off the modern AI boom was trained not in a corporate lab but in Alex Krizhevsky's childhood bedroom at his parents' house, on two consumer NVIDIA GPUs, because that's what a University of Toronto graduate student could actually get his hands on in 2012. Krizhevsky had already written cuda-convnet, code for training small convolutional networks on a single GPU; his labmate [[ilya-sutskever]] convinced him to scale it up and point it at [[fei-fei-li]]'s newly available ImageNet dataset, with their advisor [[geoffrey-hinton]] serving as principal investigator.

The resulting network, AlexNet, crushed the competition at [[imagenet-alexnet-2012]] by a margin so large that skeptics of deep learning struggled to dismiss it. Hinton later summarized the trio's roles with characteristic bluntness: "Ilya thought we should do it, Alex made it work, and I got the Nobel Prize." The three quickly incorporated a startup, DNNresearch, which [[google]] acquired within months, bringing all three researchers in-house.

## Key contributions

- Built AlexNet, the convolutional network that won [[imagenet-alexnet-2012]] by a landmark margin
- Wrote cuda-convnet, early GPU training code that made large-scale CNN training feasible
- Co-founded DNNresearch with [[ilya-sutskever]] and [[geoffrey-hinton]], acquired by [[google]] in 2013
- Created the widely used CIFAR-10 and CIFAR-100 benchmark datasets

## Stepping back from the spotlight

Unlike his co-authors, Krizhevsky moved away from AI research after leaving Google in 2017, making him one of the field's most consequential researchers despite a comparatively low public profile in the years since — a quiet counterpoint to [[toronto]] labmates [[ilya-sutskever]] and [[geoffrey-hinton]], who remained at the center of the field's biggest stories.`,
  },
  {
    slug: "noam-shazeer",
    name: "Noam Shazeer",
    type: "person",
    summary:
      "Transformer co-author and Mixture-of-Experts pioneer who left Google to found Character.AI, then returned in a $2.7 billion deal that made headlines as a new kind of AI acquihire.",
    tags: ["transformer", "mixture-of-experts", "google"],
    contentMarkdown: `Noam Shazeer spent nearly two decades at [[google]] quietly shaping some of its most important internal AI systems before co-authoring "Attention Is All You Need" alongside [[ashish-vaswani]] and [[aidan-gomez]] in 2017 — the paper that introduced the [[transformer]] architecture now underlying essentially every large language model built since, including Google's own [[gemini]]. He also pushed forward [[mixture-of-experts]] techniques, letting models grow enormously in parameter count while activating only a fraction of them per query, a trick that later became standard across the industry's largest models.

Frustrated that Google was slow to ship the conversational AI he believed his research made possible, Shazeer left in 2021 to co-found Character.AI, building a chatbot platform that let users converse with AI personas at massive scale. In August 2024, Google paid $2.7 billion for a non-exclusive license to Character.AI's technology and, more importantly to Google, rehired Shazeer directly into Google DeepMind's research team — a deal widely described as a "reverse acquihire" designed to bring back the talent it had lost.

## Key contributions

- Co-authored [[attention-is-all-you-need]], introducing the [[transformer]] architecture
- Pioneered [[mixture-of-experts]] techniques for scaling model capacity efficiently
- Co-founded Character.AI, building large-scale conversational AI personas
- Returned to [[google]] DeepMind in 2024 via a $2.7 billion licensing and hiring deal

## The talent Google couldn't afford to lose

Shazeer's return, alongside similar deals for talent at other startups, signaled how aggressively big labs would pay to reclaim researchers whose ideas had already reshaped the field once — a pattern echoed months later when [[microsoft]] absorbed [[mustafa-suleyman]]'s team from [[inflection-ai]].`,
  },
  {
    slug: "ashish-vaswani",
    name: "Ashish Vaswani",
    type: "person",
    summary:
      "Lead author of the paper that introduced the Transformer architecture, who later left Google to chase his own AI startups.",
    tags: ["transformer", "attention", "google-brain"],
    contentMarkdown: `Ashish Vaswani's frustration with recurrent neural networks — slow to train because they process text one token at a time — led him and a small team at [[google]] Brain to ask whether sequence order could be handled differently, without recurrence at all, using only an attention mechanism to let every token look directly at every other token. The resulting 2017 paper, "Attention Is All You Need," listed Vaswani as lead author alongside collaborators including [[noam-shazeer]] and [[aidan-gomez]], and introduced the [[transformer]] architecture that would go on to underlie [[gpt-4]], [[bert]], [[gemini]], [[llama]], and effectively every major language model that followed.

Vaswani left Google in 2021 to co-found Adept AI, aiming to build AI agents that could operate software directly, before departing again to start Essential AI with fellow Transformer co-author Niki Parmar, pursuing open frontier-model research explicitly modeled on the transparency of labs like [[deepseek]].

## Key contributions

- Lead author of [[attention-is-all-you-need]], introducing the [[transformer]] architecture
- Advanced sequence modeling research at [[google]] Brain before the Transformer breakthrough
- Co-founded Adept AI, focused on AI agents that operate software
- Co-founded Essential AI to pursue open frontier AI research

## An architecture bigger than its authors

The Transformer paper's eight authors have scattered across the industry — into [[cohere]], startups, and hardware research teams — but Vaswani's early conviction that attention alone was "all you need" remains the substrate underneath nearly the entire generative AI wave, including work from former co-authors [[noam-shazeer]] and [[aidan-gomez]].`,
  },
  {
    slug: "jeff-dean",
    name: "Jeff Dean",
    type: "person",
    summary:
      "Legendary Google engineer whose systems work — from MapReduce to distributed neural network training — quietly built the infrastructure the entire AI industry now runs on.",
    tags: ["google", "systems", "google-brain"],
    contentMarkdown: `Long before deep learning became fashionable, Jeff Dean was already a Google institution, having co-designed foundational systems like MapReduce, BigTable, and Spanner that let the company process data at a scale no one else could match. When Google decided to seriously invest in neural networks around 2011, Dean was a natural choice to lead the effort, co-founding Google Brain and building the distributed training systems that let networks with far more parameters than anyone had previously trained actually run across thousands of machines.

That infrastructure work made him a natural mentor and collaborator across nearly every major Google AI project since, including early work with [[andrew-ng]] on Brain and later systems engineering that would eventually support [[bert]], TensorFlow, and the training runs behind [[gemini]]. In 2023, as Google merged [[deepmind]] and Google Brain into a single organization, Dean was elevated to Chief Scientist across both Google DeepMind and Google Research, working alongside [[demis-hassabis]] and technical co-leads including [[oriol-vinyals]] and [[noam-shazeer]] on Gemini itself.

## Key contributions

- Co-designed MapReduce, BigTable, and Spanner, foundational large-scale systems at [[google]]
- Co-founded Google Brain and built its distributed neural network training infrastructure
- Co-created TensorFlow, one of the most widely used deep learning frameworks
- Serves as Chief Scientist for Google DeepMind and Google Research, co-leading [[gemini]]

## The engineer behind the engineers

Dean's reputation as a near-mythical systems engineer inside Google (the subject of endless internal in-jokes) reflects a real pattern: much of the industry's ability to train models at [[scaling-laws]]-driven scale traces back to infrastructure decisions he made years before anyone called it AI.`,
  },
  {
    slug: "alec-radford",
    name: "Alec Radford",
    type: "person",
    summary:
      "Low-profile OpenAI researcher who was lead author on GPT-1 and GPT-2 and helped build CLIP, DALL-E, and Whisper before leaving to research independently.",
    tags: ["openai", "gpt", "nlp"],
    contentMarkdown: `Alec Radford has one of the most consequential and least publicly recognized track records in AI research: as lead author on OpenAI's original 2018 paper on generative pre-training, he essentially wrote the recipe — train a large transformer on unlabeled text, then fine-tune it for specific tasks — that became "GPT," a naming convention now recognized worldwide. He followed it with GPT-2 the next year, whose surprisingly fluent text generation was initially considered risky enough that [[openai]] staged its release, and later contributed to CLIP, DALL-E, and the Whisper speech recognition model, giving him first-author or lead credit on an unusually large share of the lab's most influential papers.

Radford's earlier, almost accidental discovery — a single neuron inside a smaller language model that had learned to track sentiment purely from predicting the next character in Amazon reviews — reportedly helped convince [[ilya-sutskever]] that scaling up pretraining could produce genuinely useful internal representations, feeding directly into the thinking behind GPT itself. He left OpenAI in December 2024 to pursue independent research, later advising [[mira-murati]]'s [[thinking-machines-lab]].

## Key contributions

- Lead author of the original GPT and GPT-2 papers at [[openai]]
- Contributed to CLIP, DALL-E, and the Whisper speech recognition model
- Discovered an unsupervised "sentiment neuron," an early signal that pretraining could learn rich representations
- Left [[openai]] in 2024 to pursue independent research and advise [[thinking-machines-lab]]

## Famous among researchers, invisible to the public

Radford rarely gives interviews or courts attention, yet his authorship runs through nearly every major OpenAI release from 2018 through 2024 — a reminder that some of the field's biggest breakthroughs, unlike those of more public figures such as [[sam-altman]] or [[andrej-karpathy]], have quiet, publicity-shy authors.`,
  },
  {
    slug: "jan-leike",
    name: "Jan Leike",
    type: "person",
    summary:
      "OpenAI's former superalignment co-lead, who resigned publicly in 2024 saying safety had 'taken a backseat to shiny products,' then joined Anthropic within days.",
    tags: ["ai-safety", "alignment", "anthropic"],
    contentMarkdown: `On May 17, 2024, Jan Leike posted a short thread on X that sent a shockwave through the AI safety community: "Over the past years, safety culture and processes have taken a backseat to shiny products," he wrote, resigning from [[openai]] just two days after his co-lead, [[ilya-sutskever]], had announced his own departure. Leike had spent a year co-running OpenAI's Superalignment team, formed specifically to solve the technical problem of controlling AI systems that might eventually surpass human intelligence — work he said had been starved of the compute and organizational priority it needed.

Within two weeks, OpenAI had dissolved the Superalignment team entirely and Leike had announced he was joining [[anthropic]] to continue similar research on scalable oversight and weak-to-strong generalization, becoming one of several senior alignment-focused researchers to make that same move from [[openai]] to [[anthropic]] over the following two years — a pattern that echoed the very departures, including [[dario-amodei]] and [[daniela-amodei]]'s original 2021 exit, that had founded Anthropic in the first place.

## Key contributions

- Co-led [[openai]]'s Superalignment team alongside [[ilya-sutskever]]
- Publicly resigned in 2024, citing deprioritization of safety work
- Joined [[anthropic]] to lead research on scalable oversight and alignment
- Helped popularize public, candid departures as a form of safety advocacy

## An unusually loud exit

Most departing researchers leave quietly; Leike's public criticism made his resignation a flashpoint in ongoing debates about whether commercial pressure at frontier labs is compatible with the safety missions they publicly commit to, a tension also raised by [[helen-toner]] during the [[openai-board-crisis-2023]].`,
  },
  {
    slug: "david-silver",
    name: "David Silver",
    type: "person",
    summary:
      "DeepMind's reinforcement learning lead, whose AlphaGo program produced a move against Lee Sedol that no human had ever conceived of.",
    tags: ["reinforcement-learning", "deepmind", "alphago"],
    contentMarkdown: `In the second game of AlphaGo's 2016 match against world champion Lee Sedol, the program played a move — Move 37 — so unconventional that professional commentators initially assumed it was a mistake, only to watch it become the pivot point of a won game. That moment, engineered by David Silver's reinforcement learning group at [[deepmind]], became one of the most-replayed clips in AI history: proof that a system trained largely through self-play could discover genuinely novel strategies rather than simply imitating human experts, at [[alphago-lee-sedol-2016]].

Silver had joined [[deepmind]] early, co-leading the project that first combined deep learning with reinforcement learning to master Atari games directly from raw pixels, before scaling that approach into AlphaGo and then AlphaZero, which learned chess, shogi, and Go from nothing but the rules, discarding all human game data. He has remained a professor at University College London throughout, splitting time between academia and DeepMind under CEO [[demis-hassabis]].

## Key contributions

- Led the AlphaGo project, culminating in [[alphago-lee-sedol-2016]]
- Developed AlphaZero, which mastered chess, shogi, and Go purely through self-play
- Co-led early deep reinforcement learning work on Atari game-playing from pixels
- Co-authored the influential "Reward is Enough" hypothesis on reinforcement learning and general intelligence

## Self-play as a path to novelty

Silver's central insight — that letting a system play against itself, rather than imitate humans, can produce strategies beyond human intuition — now shapes reasoning-focused training approaches used well beyond games, including in some of the techniques behind reasoning models like [[o1]] and colleague [[oriol-vinyals]]'s AlphaStar.`,
  },
  {
    slug: "richard-sutton",
    name: "Richard Sutton",
    type: "person",
    summary:
      "Reinforcement learning's founding theorist, whose decades of foundational work with Andrew Barto earned him the 2024 Turing Award.",
    tags: ["reinforcement-learning", "turing-award", "research"],
    contentMarkdown: `Richard Sutton has spent nearly fifty years pursuing what was, for most of that time, a deeply unfashionable idea: that intelligence could emerge from an agent learning through trial and error, maximizing a reward signal, without needing hand-built rules for every specific ability like perception or language. Beginning in the late 1970s as a student under Andrew Barto, Sutton helped formalize temporal difference learning and other core reinforcement learning algorithms, publishing the field-defining textbook *Reinforcement Learning: An Introduction* that trained generations of researchers, including many who later built systems like [[alphago]] at [[deepmind]], where Sutton himself worked as a Distinguished Research Scientist for several years.

His 2019 essay "The Bitter Lesson" became one of the most cited pieces of AI commentary of the decade, arguing bluntly that general methods leveraging computation — search and learning — consistently beat approaches built on human domain knowledge, a thesis that anticipated the [[scaling-laws]] era before most of the industry embraced it. In March 2025, Sutton and Barto were jointly awarded the 2024 ACM Turing Award for developing reinforcement learning's conceptual and algorithmic foundations.

## Key contributions

- Co-developed temporal difference learning and core reinforcement learning algorithms with Andrew Barto
- Authored the standard reinforcement learning textbook used across the field
- Wrote "The Bitter Lesson," an influential essay on scale over hand-engineered knowledge
- Won the 2024 ACM Turing Award jointly with Andrew Barto

## A patient theorist, vindicated

Sutton spent most of his career at the University of Alberta, largely outside the commercial AI industry, making his eventual Turing Award recognition — alongside contemporaries like [[geoffrey-hinton]] and [[yoshua-bengio]] — a rare case of theoretical patience paying off decades later, and a direct influence on reinforcement learning practitioners like [[david-silver]] at [[deepmind]].`,
  },
  {
    slug: "oriol-vinyals",
    name: "Oriol Vinyals",
    type: "person",
    summary:
      "DeepMind VP of Research who built an AI that reached Grandmaster level at StarCraft II and now co-leads the Gemini project.",
    tags: ["deepmind", "reinforcement-learning", "gemini"],
    contentMarkdown: `Oriol Vinyals joined Google Brain in 2013 and moved to DeepMind three years later, but the project that made his name outside the research community was AlphaStar, an AI agent that learned to play StarCraft II — a real-time strategy game requiring long-term planning, imperfect information, and split-second execution across an enormous action space — well enough to reach Grandmaster rank against professional human players, a result covered on the front of Nature and treated as a benchmark harder in some ways than the board games [[david-silver]]'s AlphaGo had already conquered.

Vinyals had already left a mark on the field before AlphaStar, co-developing sequence-to-sequence learning techniques and contributing research to [[alphafold]]'s protein-folding breakthrough. He now serves as VP of Research at [[deepmind]] and co-technical lead of [[gemini]] alongside [[jeff-dean]] and [[noam-shazeer]], overseeing the research direction for Google's flagship model family under CEO [[demis-hassabis]].

## Key contributions

- Led the AlphaStar project, reaching Grandmaster level at StarCraft II
- Co-developed sequence-to-sequence learning, an early precursor to modern language modeling
- Contributed to [[alphafold]]'s protein structure prediction research
- Serves as co-technical lead of [[gemini]] alongside [[jeff-dean]]

## From games to Gemini

Vinyals' career traces the field's broader arc: starting with narrow, spectacular game-playing demonstrations alongside colleague [[david-silver]], and ending up steering one of the handful of models, alongside [[gpt-4]] and [[claude]], competing to define general-purpose AI.`,
  },
];
