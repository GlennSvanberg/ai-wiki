import type { ProposedEntity } from "../lib/types";

export const PRODUCTS: Array<ProposedEntity> = [
  {
    slug: "gpt-4",
    name: "GPT-4",
    type: "product",
    summary:
      "OpenAI's multimodal frontier model family that set the bar for reasoning, coding, and instruction-following before GPT-5.",
    tags: ["language-model", "openai", "multimodal", "frontier"],
    contentMarkdown: `On a March evening in 2023, [[openai]] flipped a switch and quietly changed what people expected a machine to be able to do. [[gpt-4]] could read a photo of a fridge and suggest dinner, pass a simulated bar exam in the 90th percentile, and hold a coherent conversation across dozens of turns — capabilities that felt like science fiction just months after [[gpt-3-release-2020]] and the [[chatgpt-launch-2022]] frenzy.

## What made it different

- First OpenAI model with reliable multimodal input, reading both text and images
- Dramatically stronger reasoning and instruction-following than GPT-3.5
- Became the engine behind [[chatgpt]]'s biggest capability jump and countless enterprise products

## Under the hood

GPT-4 is built on the [[transformer]] architecture and rides the [[scaling-laws]] curve that [[openai]] researchers like [[jared-kaplan]] had mapped out years earlier. [[ilya-sutskever]] and [[andrej-karpathy]] shaped its training during their time at the lab, while [[sam-altman]] and [[greg-brockman]] pitched it as a general-purpose [[foundation-model]] platform rather than a single product.

## Legacy

GPT-4 triggered a genuine arms race: [[claude]], [[gemini]], and [[llama]] all raced to match or beat its benchmarks within a year. Though eclipsed by reasoning-first [[o1]] and the [[gpt-5]] generation, GPT-4 remains the reference point people mean when they say "the ChatGPT moment got real."`,
  },
  {
    slug: "claude",
    name: "Claude",
    type: "product",
    summary:
      "Anthropic's assistant and model family, known for long context, safety framing, and Constitutional AI training.",
    tags: ["language-model", "anthropic", "assistant", "safety"],
    contentMarkdown: `A group of researchers walked out of [[openai]] in 2021 convinced that safety couldn't be an afterthought bolted onto a race for capability. Two years later they shipped [[claude]] — an assistant named, fittingly, after Claude Shannon, the father of information theory. It arrived weeks after [[gpt-4]] and immediately became the "thoughtful sibling" in the [[chatgpt]]-versus-everyone-else story documented at [[claude-launch-2023]].

## How it's trained differently

- Trained with [[constitutional-ai]] — models critique and revise their own answers against a written set of principles
- Layered with [[rlhf]] for helpfulness on top of that constitutional grounding
- Built around [[alignment]] research shaped by interpretability work from [[chris-olah]]

## The people behind it

Founders [[dario-amodei]] and [[daniela-amodei]] — a sister-and-brother team who both led teams at [[openai]] — built [[anthropic]] around the bet that scaling and safety research had to grow together. Long context windows made Claude a favorite for legal review, research synthesis, and coding — often alongside tools like [[cursor]] and [[github-copilot]].

## Ecosystem

[[anthropic]] leans on [[amazon]]'s cloud muscle while competing head-on with [[google]], [[microsoft]], and [[meta]] for developer mindshare, proving that "the safety lab" could also ship a genuinely popular product.`,
  },
  {
    slug: "chatgpt",
    name: "ChatGPT",
    type: "product",
    summary:
      "OpenAI's conversational product that brought LLMs to hundreds of millions of users after its November 2022 launch.",
    tags: ["consumer", "openai", "assistant", "chatbot"],
    contentMarkdown: `[[openai]] shipped [[chatgpt]] on November 30, 2022, with a blog post so understated it barely hinted at what was coming. Five days later it had a million users; within two months it was the fastest-growing consumer application in history — a moment now remembered as [[chatgpt-launch-2022]]. Overnight, a research demo became a verb.

## Under the hood, over time

- Launched on a fine-tuned GPT-3.5 model, quickly upgraded to [[gpt-4]]
- Later gained reasoning modes via [[o1]] and eventually [[gpt-5]]-family models
- Added plugins, custom GPTs, voice, and [[dalle]]-powered image generation

## Why it landed so hard

[[sam-altman]] has said the launch surprised even OpenAI's own team — it wasn't meant to be the "big" release. But it forced a "code red" at [[google]], accelerated investment at [[microsoft]] and [[meta]], and pulled [[amazon]] deeper into the AI race almost overnight.

## The competitive wave it created

ChatGPT normalized the idea of an everyday [[foundation-model]] assistant, clearing the runway for [[claude]], [[gemini]], [[perplexity-answer-engine]], and [[grok]]. Despite growing competition from developers building directly on APIs, it remains the single most recognizable face of the entire generative AI boom.`,
  },
  {
    slug: "gpt-5",
    name: "GPT-5",
    type: "product",
    summary:
      "OpenAI's post-GPT-4 frontier model generation, including variants like GPT-5.6 Sol aimed at advanced reasoning and agentic work.",
    tags: ["language-model", "openai", "frontier", "reasoning"],
    contentMarkdown: `By the time [[gpt-5]] arrived, the question was no longer "can a model hold a conversation" but "can it plan, use tools, and finish a multi-step job without hand-holding." Variants like GPT-5.6 Sol were built for exactly that — deep reasoning and agentic execution rather than single clever replies.

## What's new since GPT-4

- Continued scaling of [[transformer]]-based [[foundation-model]]s, layered with lessons from [[o1]]'s chain-of-thought training
- Stronger tool use and longer autonomous task chains
- Tuned variants optimized for coding, math, and multimodal understanding

## The field it competes in

GPT-5 trades blows with [[claude]]'s Opus and Fable lines, [[gemini]] 3.x, [[llama]] 4, and [[grok]] 4.5 on benchmark after benchmark, with the gaps between labs often measured in weeks rather than years.

## The infrastructure underneath

None of it runs without serious hardware: clusters built from [[nvidia-h100]] GPUs, [[cuda]] software stacks, and [[microsoft]] Azure capacity secured through [[openai]]'s long-standing partnership.

## Why people care

GPT-5 embodies the industry's bet that [[scaling-laws]] combined with post-training techniques like [[rlhf]] and reinforcement fine-tuning can keep delivering real gains on the road toward [[agi]] — a goal [[sam-altman]] discusses openly, even as [[alignment]] researchers keep urging caution.`,
  },
  {
    slug: "gemini",
    name: "Gemini",
    type: "product",
    summary:
      "Google's multimodal model family replacing PaLM across Search, Workspace, and the Gemini app.",
    tags: ["language-model", "google", "multimodal", "frontier"],
    contentMarkdown: `Google had spent years running two AI research empires in parallel — Google Brain and [[deepmind]] in London. The [[chatgpt-launch-2022]] shock forced a merger, and out of that union, formalized in the [[google-deepmind-merge-2023]], came [[gemini]]: the model meant to prove Google hadn't lost its AI crown, following the earlier bridge model [[palm]].

## Built to be multimodal from day one

- Announced as [[google]]'s answer to [[gpt-4]] and [[chatgpt]], succeeding the earlier [[palm]] and [[bert]] eras
- Native text, image, audio, and video understanding rather than bolted-on modalities
- Powers the Gemini app, Search AI features, Workspace, and cloud APIs

## DeepMind's fingerprints

Gemini inherits research DNA from [[deepmind]]'s [[alphago]] and [[alphafold]] work, plus decades of Google [[transformer]] research tracing back to [[attention-is-all-you-need]]. Early DeepMind thinkers [[shane-legg]] and [[mustafa-suleyman]] helped shape the culture that now ships Gemini, under CEO [[demis-hassabis]] and Alphabet chief [[sundar-pichai]].

## The competitive squeeze

Gemini fights [[openai]] and [[anthropic]] for developer attention while open-weights pressure comes from [[meta]]'s [[llama]] and [[mistral-ai]]. Regulation like the [[eu-ai-act]] adds another layer Google has to navigate in Europe that few rivals face at the same scale.`,
  },
  {
    slug: "llama",
    name: "Llama",
    type: "product",
    summary:
      "Meta's open-weights language model family whose 2023 release reshaped the open-source AI ecosystem.",
    tags: ["language-model", "meta", "open-weights", "foundation-model"],
    contentMarkdown: `In February 2023, [[llama]] leaked onto 4chan as a torrent file days after [[meta]] shared it with approved researchers. Instead of fighting the leak, [[mark-zuckerberg]] leaned in — a few months later Meta officially released the weights, a moment now remembered as [[llama-open-weights-2023]], and open-source AI had its breakout star.

## The open bet

- Downloadable weights that anyone can run, fine-tune, and study — a direct challenge to closed rivals
- Championed publicly by [[yann-lecun]] as an alternative to locked-down [[openai]] and [[google]] stacks
- Spawned a wave of derivatives and fine-tunes hosted on [[hugging-face]]

## Under the hood

Llama uses [[transformer]] architectures, with larger variants increasingly leaning on [[mixture-of-experts]] designs. Training rides the same [[scaling-laws]] curve as its closed competitors, powered by [[cuda]]-accelerated GPUs from [[nvidia]].

## What it changed

Llama pressured [[openai]], [[anthropic]], and [[google]] on both pricing and transparency, and its success set the stage for the even bigger shock of [[deepseek-r1]] two years later — proof that open weights can reshape the balance of power in AI almost as fast as a single model release.`,
  },
  {
    slug: "grok",
    name: "Grok",
    type: "product",
    summary:
      "xAI's conversational model integrated with X, positioned as a less filtered alternative to mainstream assistants.",
    tags: ["language-model", "xai", "assistant", "frontier"],
    contentMarkdown: `[[elon-musk]] named it after a word coined in a 1961 science fiction novel meaning "to understand something so thoroughly you become one with it." [[grok]] is the assistant [[xai]] built after Musk's public break with [[openai]], designed with a personality that leans witty, unfiltered, and plugged directly into the live firehose of X.

## What sets it apart

- Real-time awareness of what's happening on X, unlike models trained purely on static web data
- Positioned as less restricted in tone than [[chatgpt]] or [[claude]]
- Grok 4.5-generation models power both the X app and xAI's developer API

## The infrastructure behind it

Training happens on [[colossus]], one of the largest GPU clusters ever assembled, built from [[nvidia-h100]] hardware. Musk has repeatedly framed raw compute scale as xAI's core advantage over [[openai]] and [[anthropic]].

## A rivalry, not just a product

xAI pulled researchers from [[deepmind]], [[openai]], and academia, and Grok's trajectory is inseparable from Musk's public feud with [[sam-altman]]. It now competes directly with [[gemini]], [[gpt-5]], and [[deepseek-r1]] as [[xai]] chases [[agi]] at [[colossus]]-scale.`,
  },
  {
    slug: "deepseek-r1",
    name: "DeepSeek R1",
    type: "product",
    summary:
      "DeepSeek's reasoning-focused model family whose 2025 release shocked markets with frontier performance at lower cost.",
    tags: ["language-model", "deepseek", "reasoning", "open-weights"],
    contentMarkdown: `In January 2025, a paper from a relatively obscure Hangzhou lab wiped hundreds of billions of dollars off [[nvidia]]'s market cap in a single trading day. [[deepseek-r1]], from a company founded by hedge-fund quant [[liang-wenfeng]], claimed frontier-level reasoning trained for a fraction of what US labs reportedly spent — a moment now known as the [[deepseek-r1-shock-2025]].

## Why it rattled the industry

- Matched or approached [[openai]]-class reasoning on math, coding, and logic benchmarks
- Built on the earlier DeepSeek-V3 model lineage plus reinforcement learning techniques echoing [[o1]]
- Released with open weights, unlike its closed US rivals

## Reading the shock correctly

DeepSeek R1 challenged assumptions baked into [[scaling-laws]] thinking — that only labs with the deepest pockets and the most [[nvidia-h100]] chips could lead — and did so despite US export controls on advanced hardware to China.

## Ripple effects

Like [[llama]] before it, DeepSeek's open release accelerated replication on [[hugging-face]] and forced responses from [[google]], [[meta]], and [[anthropic]]. It also sharpened geopolitical debate over [[alibaba]], [[baidu]], [[bytedance]], and [[tencent]]'s place in a global AI race increasingly shaped by [[alignment]] concerns and rules like the [[eu-ai-act]].`,
  },
  {
    slug: "qwen",
    name: "Qwen",
    type: "product",
    summary:
      "Alibaba's Qwen model family spanning language, vision, and code models competitive in open and API markets.",
    tags: ["language-model", "alibaba", "multimodal", "open-weights"],
    contentMarkdown: `While Western headlines fixated on [[openai]] and [[deepseek-r1]], [[alibaba]] was quietly building one of the strongest open-weight model families to come out of China. [[qwen]] spans text, vision, audio, and coding variants, and consistently ranks near the top of open leaderboards next to [[llama]] and [[deepseek-r1]].

## Where it shows up

- Deeply integrated into Alibaba Cloud services across Asia
- Open checkpoints on [[hugging-face]] that fuel a fine-tuning ecosystem similar to the one sparked by [[llama-open-weights-2023]]
- Strong multilingual performance that supports Alibaba's global commerce and cloud customers

## Under the hood

Qwen models mix [[transformer]] backbones with [[mixture-of-experts]] designs, trained with compute budgets informed by the same [[scaling-laws]] research everyone else follows.

## A crowded neighborhood

Qwen shares the domestic stage with [[baidu]]'s Ernie, [[bytedance]] models, and [[tencent]] offerings, while competing globally against [[google]]'s [[gemini]] and [[openai]]'s [[chatgpt]] — a reminder that the model race is being run on at least two continents at once.`,
  },
  {
    slug: "alphago",
    name: "AlphaGo",
    type: "product",
    summary:
      "DeepMind's Go-playing system that defeated Lee Sedol in 2016, a landmark in reinforcement learning and AI public awareness.",
    tags: ["reinforcement-learning", "deepmind", "game-playing", "milestone"],
    contentMarkdown: `Go was supposed to be AI's Everest — a game with more possible positions than atoms in the observable universe, one that experts insisted would keep machines humbled for decades. Then, in a Seoul hotel conference room in March 2016, [[deepmind]]'s [[alphago]] beat world champion Lee Sedol in the match remembered as [[alphago-lee-sedol-2016]]. Its 37th move in game two was so strange that commentators assumed it was a mistake — it wasn't.

## How it worked

- Combined deep neural networks with Monte Carlo tree search, rather than brute-force calculation
- Trained through self-play, refining its own strategy over millions of games
- Predates the [[transformer]]-centric [[foundation-model]] era but shares its ambition toward [[agi]]

## The team

[[demis-hassabis]] and [[shane-legg]] led the effort at [[deepmind]], following the lab's [[deepmind-acquired-2014]] purchase by [[google]] — a bet that paid off spectacularly in both prestige and technical groundwork for later projects like [[alphafold]] and [[gemini]].

## Why it still matters

AlphaGo is taught in AI history courses alongside [[imagenet-alexnet-2012]] as one of the two or three moments that convinced the public — not just researchers — that something genuinely new was happening in machine intelligence.`,
  },
  {
    slug: "alphafold",
    name: "AlphaFold",
    type: "product",
    summary:
      "DeepMind's protein structure prediction system that solved a grand challenge in computational biology.",
    tags: ["science", "deepmind", "biology", "breakthrough"],
    contentMarkdown: `For fifty years, biologists treated the "protein folding problem" — predicting a protein's 3D shape from its amino acid sequence — as one of biology's great unsolved puzzles, requiring years of lab work per structure. In 2020, [[deepmind]]'s [[alphafold]] entered the CASP14 competition and effectively ended the puzzle, hitting near-experimental accuracy across the board.

## Why it was different

- Solved a problem with obvious real-world stakes: drug design, disease research, enzyme engineering
- Used deep learning architectures built on ideas related to [[attention]], plus specialized structural modules
- Released predicted structures for nearly every known protein, openly, accelerating research worldwide

## The team and the timing

Built under [[demis-hassabis]]'s leadership following the success of [[alphago]], AlphaFold showed [[deepmind]] could do more than win games — it could produce Nobel-caliber science.

## What it says about AI's range

AlphaFold sits in a direct line from [[deepmind-acquired-2014]] through the [[google-deepmind-merge-2023]], proof that the same lab chasing chat assistants like [[gemini]] can also hand biologists a tool that reshapes their entire field — a very different kind of impact than [[chatgpt]] or [[gpt-4]].`,
  },
  {
    slug: "dalle",
    name: "DALL-E",
    type: "product",
    summary:
      "OpenAI's text-to-image model family that popularized prompt-based image generation alongside diffusion research.",
    tags: ["image-generation", "openai", "multimodal", "creative"],
    contentMarkdown: `Named as a pun on Salvador Dalí and Pixar's WALL-E, [[dalle]] debuted in 2021 producing images nobody had ever seen before: an avocado-shaped armchair, a snail made of a harp. It was whimsical proof that language models could paint as well as they could talk, and it evolved fast — DALL-E 2 refined realism, and DALL-E 3 landed directly inside [[chatgpt]].

## How it generates images

- Combines [[transformer]]-style sequence modeling with techniques from the [[diffusion-model]] family
- Paired with safety filters and [[rlhf]]-style preference tuning to steer outputs
- Builds on generative research advanced elsewhere by [[stability-ai]]'s [[stable-diffusion]]

## The market it opened

DALL-E's success drew immediate rivals — [[midjourney-image]], [[stable-diffusion]], and Google's Imagen — into a full-blown creative-AI race. [[sam-altman]] repeatedly framed image generation as a core [[openai]] pillar alongside text, not a side project.

## The bigger conversation

Text-to-image models reshaped design, marketing, and entertainment workflows almost overnight, while forcing the same copyright and [[alignment]] questions that text-based [[foundation-model]]s were already wrestling with.`,
  },
  {
    slug: "sora",
    name: "Sora",
    type: "product",
    summary:
      "OpenAI's text-to-video model demonstrating high-fidelity synthetic video from natural language prompts.",
    tags: ["video-generation", "openai", "multimodal", "generative"],
    contentMarkdown: `When [[openai]] posted its first [[sora]] clips in February 2024 — a woman walking through a neon-lit Tokyo street, entirely synthetic — the internet spent days arguing about whether it was real. That confusion was the point: Sora extended the generative lineage of [[dalle]] from still images into coherent, temporally consistent motion.

## The technical leap

- Uses diffusion-transformer architectures, blending [[diffusion-model]] research with [[transformer]] sequence modeling
- Maintains object permanence and physics-like consistency across many seconds of footage
- Demands enormous compute, trained on [[nvidia-h100]]-class hardware

## Why it's a bigger deal than it looks

Convincing synthetic video raises immediate stakes for misinformation, film and TV labor, and platform trust — concerns that echo through comparable projects at [[google]], [[meta]], and [[bytedance]]. [[openai]] staged a slow, limited rollout specifically to work through those risks before wider release.

## Where it fits

Sora slots into [[openai]]'s broader multimodal roadmap alongside [[gpt-5]] and [[chatgpt]], reinforcing the idea that a truly general assistant eventually needs to see and create in every medium, not just text.`,
  },
  {
    slug: "midjourney-image",
    name: "Midjourney",
    type: "product",
    summary:
      "Independent research lab's image generation product known for distinctive aesthetic quality via Discord.",
    tags: ["image-generation", "midjourney", "creative", "consumer"],
    contentMarkdown: `There's no app, no polished landing page — for years the only way to use [[midjourney-image]] was to type slash-commands into a Discord server crowded with strangers' prompts scrolling past in real time. That deliberately scrappy distribution, from the small independent lab led by David Holz, didn't stop it from becoming a genuine cultural phenomenon among artists and designers.

## What made it stand out

- A recognizable, painterly aesthetic that set it apart from [[dalle]] and [[stable-diffusion]] outputs
- Built by [[midjourney]], a company that stayed deliberately small compared to [[openai]] or [[stability-ai]]
- Rapid version releases that competed openly on beauty and prompt adherence

## The technology

Under the hood it's part of the same [[diffusion-model]] family as its rivals — latent diffusion refined through relentless iteration rather than a single dramatic architectural leap.

## Where it sits today

Midjourney, open [[stable-diffusion]] tools, and [[openai]]'s in-app image features via [[chatgpt]] together defined the 2022–2025 wave of generative art — three very different distribution models converging on the same underlying breakthrough.`,
  },
  {
    slug: "stable-diffusion",
    name: "Stable Diffusion",
    type: "product",
    summary:
      "Open-weights image diffusion model from Stability AI that democratized local and customizable image generation.",
    tags: ["image-generation", "stability-ai", "open-weights", "diffusion"],
    contentMarkdown: `In August 2022, [[stability-ai]] did something no major image-generation lab had done before: it handed the actual model weights to the public. Overnight, [[stable-diffusion]] turned from a research demo into something anyone with a decent gaming GPU could run at home, fork, and remix without asking permission.

## Why "open" changed everything

- Weights hosted on [[hugging-face]] spawned thousands of community fine-tunes and tools
- Ran locally on consumer [[nvidia]] GPUs via [[cuda]]-accelerated pipelines
- Became, in the words of many developers, "the Linux of image AI"

## Competing on openness, not just quality

Stable Diffusion went head to head with closed rivals [[dalle]] and [[midjourney-image]], as well as [[google]]'s own image models, trading the polish of a managed product for total user control.

## The bigger pattern

Its release paralleled [[llama-open-weights-2023]] in proving that open distribution can accelerate innovation faster than any single company can — while also surfacing the same copyright, safety, and [[alignment]] debates that later showed up in the [[eu-ai-act]], and outliving [[stability-ai]]'s own turbulent corporate history.`,
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    type: "product",
    summary:
      "AI pair programmer built on OpenAI Codex and later models, integrated into VS Code and GitHub.",
    tags: ["coding", "microsoft", "openai", "developer-tools"],
    contentMarkdown: `Ask most developers when AI first felt genuinely useful at their day job, and many will point not to [[chatgpt]] but to a gray, ghost-text autocomplete that appeared in their editor years earlier. [[github-copilot]], built on [[openai]] Codex and later [[gpt-4]]-class models, turned "autocomplete" into something closer to a junior pair programmer typing alongside you.

## The alliance behind it

- Distributed through [[microsoft]]'s GitHub, powered by [[openai]] models
- A flagship proof point for the broader [[microsoft]]–[[openai]] partnership, championed publicly by [[satya-nadella]]
- Expanded from single-line suggestions to full chat and agentic coding workflows

## Who it competes with

Copilot now faces [[cursor]] from [[anysphere]], [[amazon]]'s CodeWhisperer, and coding features baked directly into [[google]]'s [[gemini]] — with figures like [[andrej-karpathy]] publicly debating how far this kind of assistance can actually go.

## Why it matters beyond convenience

Copilot normalized AI inside professional software engineering, raising real questions about licensing, code security, and whether a [[foundation-model]] can truly reason about a large, tangled codebase — questions that later reasoning models like [[o1]] and [[gpt-5]] are still working to answer.`,
  },
  {
    slug: "cursor",
    name: "Cursor",
    type: "product",
    summary:
      "AI-native code editor from Anysphere that embeds frontier models for chat, edit, and agentic coding.",
    tags: ["coding", "anysphere", "ide", "agent"],
    contentMarkdown: `Instead of bolting an AI chat panel onto an existing editor, a small team led by [[michael-truell]] decided to rebuild the editor itself around the assumption that a language model would be reading and writing every file. The result, [[cursor]] from [[anysphere]], embeds [[gpt-4]], [[claude]], and other frontier models directly into inline edits, codebase-wide chat, and multi-file agentic changes.

## The core bet

- The IDE itself should be redesigned for LLM agents, not just extended with a plugin
- Users can switch between [[openai]], [[anthropic]], and other model providers depending on the task
- Competes directly with [[github-copilot]], Windsurf, and plain VS Code plus API keys

## Riding the same wave

Cursor benefits from the exact [[foundation-model]] arms race driving improvements in [[gpt-5]], [[claude]], and [[gemini]] — every time a frontier lab ships a smarter coding model, Cursor's product gets better without changing a line of its own code.

## Part of a bigger startup moment

[[anysphere]] represents the wave of developer-tool startups that rode [[chatgpt-launch-2022]]-era demand, alongside [[perplexity-answer-engine]] in search and [[scale-ai]] in data infrastructure — proof that application-layer companies can thrive even as model providers compete underneath them.`,
  },
  {
    slug: "perplexity-answer-engine",
    name: "Perplexity",
    type: "product",
    summary:
      "AI-native answer engine combining search, citations, and conversational follow-up against Google.",
    tags: ["search", "perplexity", "answer-engine", "consumer"],
    contentMarkdown: `[[aravind-srinivas]] bet that people didn't actually want ten blue links — they wanted an answer, with receipts. [[perplexity-answer-engine]], the product from [[perplexity]], retrieves live web sources, cites them inline next to every claim, and lets users keep asking follow-up questions the way they would with [[chatgpt]], directly challenging [[google]]'s decades-old search format.

## How it actually works

- Orchestrates retrieval-augmented generation on top of [[foundation-model]] APIs from [[openai]], [[anthropic]], and others
- Prioritizes verifiable, sourced answers over pure conversational fluency
- Offers follow-up questions and threaded research sessions rather than a single query box

## Funding a challenger to Google

[[perplexity]] raised significant venture capital in the wake of [[chatgpt-launch-2022]], betting that the disruption to how people find information was just beginning — while also navigating publisher deals and copyright tensions similar to those facing [[gemini]] and regulators writing the [[eu-ai-act]].

## The fight over the web's front door

Perplexity now competes with [[google]], [[microsoft]]'s Bing/Copilot, [[openai]]'s own search features, and [[xai]]'s Grok with its live X integration — all racing to become the first place people go instead of a search bar.`,
  },
  {
    slug: "bert",
    name: "BERT",
    type: "product",
    summary:
      "Google's 2018 bidirectional transformer model that established pretrain-finetune NLP paradigms before the LLM era.",
    tags: ["language-model", "google", "nlp", "pretraining"],
    contentMarkdown: `Long before anyone said "LLM" in casual conversation, [[google]] quietly reshaped natural language processing with a model that read sentences in both directions at once instead of left to right. [[bert]] (Bidirectional Encoder Representations from Transformers) arrived in 2018, and within a year it was powering a meaningful share of Google Search queries.

## The core idea

- Encoder-only [[transformer]] stack trained with masked language modeling
- Built directly on the architecture introduced in [[attention-is-all-you-need]]
- Proved that large-scale pretraining, then light fine-tuning, could beat hand-engineered NLP systems

## Its quiet revolution

BERT transformed search ranking, text classification, and enterprise NLP pipelines years before generative chat products existed, directly influencing the design choices behind [[gpt-3-release-2020]] and later [[llama]].

## Why it faded from headlines

Generative models eventually took over open-ended conversation, but BERT never really left — it's still embedded deep in [[google]] infrastructure, a quiet reminder that scale plus [[attention]] wins, a lesson [[openai]] and [[deepmind]] both extended much further.`,
  },
  {
    slug: "o1",
    name: "o1",
    type: "product",
    summary:
      "OpenAI's reasoning model family trained with reinforcement learning to think step-by-step on hard problems.",
    tags: ["language-model", "openai", "reasoning", "rl"],
    contentMarkdown: `Internally, [[openai]] called it "Strawberry." Publicly, it shipped as [[o1]] in September 2024 — a model deliberately designed to pause, work through a problem in private, and only then answer, rather than blurting out the first plausible-sounding response the way [[gpt-4]]-style chat models tend to.

## Why "thinking longer" helps

- Spends extra inference-time compute on internal [[chain-of-thought]] reasoning before responding
- Targets math, science, and coding problems where earlier models plateaued
- Related in spirit to reinforcement learning techniques later scaled by [[deepseek-r1]]

## The people and the shift

[[ilya-sutskever]]'s research direction at [[openai]] helped push the field toward reasoning-first models, a pivot that competitors quickly followed with [[claude]] reasoning modes and [[gemini]] thinking variants.

## A new scaling axis

o1 moved the industry's attention from pure pretraining scale toward test-time compute — how much thinking a model does per question — a shift with real [[alignment]] implications studied closely at [[anthropic]] and [[safe-superintelligence]], and one that the [[deepseek-r1-shock-2025]] proved could be replicated more cheaply than expected.`,
  },
  {
    slug: "colossus",
    name: "Colossus",
    type: "product",
    summary:
      "xAI's Memphis-based GPU training cluster built to train Grok at unprecedented scale.",
    tags: ["infrastructure", "xai", "compute", "training"],
    contentMarkdown: `A former Electrolux appliance factory on the outskirts of Memphis, Tennessee, doesn't sound like the birthplace of a frontier AI model — but that's exactly where [[xai]] assembled [[colossus]], reportedly wiring up over a hundred thousand [[nvidia-h100]] GPUs in a matter of months to train [[grok]].

## Scale as strategy

- [[elon-musk]] has repeatedly promoted Colossus as among the largest single AI training clusters ever built
- Embodies the broader compute arms race among [[openai]], [[google]], [[meta]], [[anthropic]], and [[xai]]
- Requires not just GPUs but massive networking and power infrastructure to keep them fed

## The supply chain behind it

[[nvidia]] under [[jensen-huang]] supplies the H100s and their successors; [[cuda]] software stitches thousands of chips into one training run. [[amd]] competes for alternative hardware deals elsewhere at [[meta]] and [[microsoft]].

## What it says about the industry

Colossus is a reminder that in the [[gpt-5]] and [[grok]] 4.5 era, leadership depends as much on data-center engineering as on algorithms — echoing [[openai]]'s reliance on [[microsoft]] Azure and [[google]]'s custom TPU program.`,
  },
  {
    slug: "nvidia-h100",
    name: "NVIDIA H100",
    type: "product",
    summary:
      "NVIDIA's Hopper-generation datacenter GPU that became the default accelerator for frontier LLM training.",
    tags: ["hardware", "nvidia", "gpu", "datacenter"],
    contentMarkdown: `For a couple of years, the [[nvidia-h100]] was less a product than a rumor — labs whispered about waitlists, resellers flipped chips at double list price, and "how many H100s do you have" became a genuine measure of AI-industry status. Launched in 2022 on [[nvidia]]'s Hopper architecture, it quickly became the workhorse behind [[gpt-4]], [[llama]], [[claude]], [[gemini]], and [[deepseek-r1]].

## Why demand outran supply

- [[jensen-huang]] bet on AI-optimized silicon years before most competitors took the market seriously
- Every major lab — [[openai]], [[google]], [[meta]], [[xai]] (via [[colossus]]), [[anthropic]] — depends on H100 clusters
- Fabrication and packaging bottlenecks kept supply tight through 2023–2025

## The software moat

Raw silicon isn't enough — H100 performance relies on [[cuda]], cuDNN, and NCCL libraries that lock developers into [[nvidia]]'s ecosystem and make switching to [[amd]] ROCm genuinely difficult.

## The geopolitics of a chip

US export controls restrict H100 shipments to China, shaping how [[deepseek]] and [[alibaba]]'s [[qwen]] team have to train models — and the [[deepseek-r1-shock-2025]] reopened the debate over whether those restrictions actually slow rivals down or simply push them toward more efficient training methods.`,
  },
  {
    slug: "kimi",
    name: "Kimi",
    type: "product",
    summary:
      "Moonshot AI's long-context assistant and model family popular in China for document-heavy tasks.",
    tags: ["language-model", "moonshot-ai", "assistant", "long-context"],
    contentMarkdown: `While most chatbots choke on anything longer than a few pages, [[kimi]] built its entire reputation on swallowing whole novels, legal contracts, and research papers in one go. The assistant and model brand from [[moonshot-ai]] became a breakout hit in China largely on the strength of its million-token context claims.

## What draws users in

- Extremely long context windows built for document analysis and research work
- Strong bilingual performance across Chinese and English
- A genuine differentiator against long-context modes in [[claude]] and [[gemini]]

## Riding China's AI wave

[[moonshot-ai]] competes alongside [[baidu]], [[alibaba]], and [[bytedance]] in one of the world's most crowded consumer AI markets, with pricing and capability pressure coming from both [[llama]] and [[deepseek-r1]].

## The bigger pattern

Kimi shows how regional assistants adopt the same [[transformer]]-based [[foundation-model]] playbook that [[openai]] popularized after [[chatgpt-launch-2022]], then adapt it for local language, regulation, and reading habits.`,
  },
  {
    slug: "doubao",
    name: "Doubao",
    type: "product",
    summary:
      "ByteDance's consumer AI assistant and underlying model family integrated across TikTok's parent ecosystem.",
    tags: ["language-model", "bytedance", "assistant", "consumer"],
    contentMarkdown: `Buried inside the company that owns TikTok is one of the most-used chatbots on the planet by raw user count. [[doubao]] is [[bytedance]]'s flagship AI assistant and model family, quietly serving hundreds of millions of people across China — a reminder that global AI headlines don't always capture where the actual usage is.

## Distribution as a superpower

- Embedded directly across ByteDance's family of apps, leveraging recommendation-engine expertise most labs don't have
- Competes with [[kimi]], [[qwen]], [[deepseek-r1]], and Western products like [[chatgpt]] and [[gemini]]
- Showcases China's ability to deploy consumer AI at truly enormous scale

## The technology underneath

Doubao models use [[transformer]] architectures trained with [[scaling-laws]]-scale compute on [[nvidia]] hardware where it's available, with heavy investment in multimodal and video understanding adjacent to research behind [[sora]].

## Where it fits

Doubao sits in the middle of the [[bytedance]]–[[tencent]]–[[alibaba]] battle for domestic AI dominance, even as global labs chase [[agi]] with systems like [[gpt-5]] and [[claude]].`,
  },
  {
    slug: "cuda",
    name: "CUDA",
    type: "product",
    summary:
      "NVIDIA's parallel computing platform and programming model underpinning virtually all deep learning training.",
    tags: ["software", "nvidia", "gpu", "infrastructure"],
    contentMarkdown: `In 2006, [[nvidia]] made a bet that looked strange at the time: let developers program its gaming GPUs for general-purpose computing, years before anyone needed that for machine learning. [[cuda]] (Compute Unified Device Architecture) sat mostly dormant for half a decade — and then deep learning arrived and needed exactly what CUDA offered.

## The moat nobody saw coming

- Parallel computing platform that lets GPUs run general-purpose workloads, not just render graphics
- PyTorch and TensorFlow default to CUDA backends, locking developers into [[nvidia]]'s ecosystem
- Underpins training of [[gpt-4]], [[llama]], [[gemini]], and nearly every modern [[foundation-model]]

## Built over decades

[[jensen-huang]] invested in CUDA long before AI was a business case, and that patience became a two-decade head start that [[amd]] and custom silicon at [[google]] (TPU) and [[amazon]] (Trainium) still haven't fully closed.

## Where it goes next

Without CUDA, the deep-learning surge from [[imagenet-alexnet-2012]] through [[chatgpt-launch-2022]] would have lacked accessible tooling. As models like [[o1]] and [[deepseek-r1]] demand more inference-time compute, CUDA is evolving for serving as much as training — keeping [[nvidia]] central even as algorithmic efficiency improves.`,
  },
  {
    slug: "whisper",
    name: "Whisper",
    type: "product",
    summary:
      "OpenAI's open-source speech recognition model trained on hundreds of thousands of hours of multilingual audio.",
    tags: ["speech-recognition", "openai", "open-weights", "multimodal"],
    contentMarkdown: `While most of the world's attention was on chat, [[openai]] quietly released a model that could transcribe practically any language, accent, or noisy recording it was thrown at — and gave the weights away for free. [[whisper]] was trained on roughly 680,000 hours of audio scraped from the web, an enormous and unusually diverse dataset for speech recognition at the time.

## Why it stood out

- Handles dozens of languages and messy real-world audio far better than prior open speech systems
- Released as open weights rather than a locked-down API, unlike most [[openai]] flagship products
- Became a default building block for captioning, voice assistants, and transcription tools industry-wide

## Quietly foundational

Whisper's release predates the flashier [[multimodal-ai]] push of [[gpt-4]] and [[sora]], but it laid essential groundwork for voice features later folded directly into [[chatgpt]].

## Its place in the ecosystem

Because it's open, Whisper spread far beyond [[openai]]'s own products — into research pipelines, startups, and hobbyist projects hosted on [[hugging-face]], proving that not every meaningful [[openai]] release needs to be a headline-grabbing chatbot.`,
  },
  {
    slug: "palm",
    name: "PaLM",
    type: "product",
    summary:
      "Google's large language model that bridged the BERT era and the Gemini era, previewing chain-of-thought reasoning.",
    tags: ["language-model", "google", "foundation-model", "historical"],
    contentMarkdown: `Before [[gemini]] existed, there was [[palm]] — a 540-billion-parameter model [[google]] unveiled in 2022 that could explain jokes, solve math word problems, and write code, quietly previewing capabilities that would soon define the entire industry. It arrived in the strange in-between period after [[bert]] but before the public fully grasped what [[chatgpt]] was about to unleash.

## What PaLM proved early

- One of the first large models to demonstrate strong [[chain-of-thought]] reasoning when prompted step by step
- Showed multi-task, few-shot capability at a scale that validated [[scaling-laws]] research
- Trained across Google's TPU infrastructure rather than [[nvidia]] GPUs

## The bridge model

PaLM sat between two eras: it inherited [[transformer]] research going back to [[attention-is-all-you-need]] and [[bert]], while directly informing the architecture and ambitions behind [[gemini]] after the [[google-deepmind-merge-2023]].

## Why it's easy to forget

PaLM never had a consumer chat interface to rival [[chatgpt]], so it stayed mostly in the background — but for anyone tracing how [[google]] got from search-engine NLP to a genuine [[gpt-4]] competitor, PaLM is the missing link.`,
  },
];

export const CONCEPTS: Array<ProposedEntity> = [
  {
    slug: "transformer",
    name: "Transformer",
    type: "concept",
    summary:
      "Neural architecture based on self-attention that replaced RNNs and underpins virtually all modern LLMs.",
    tags: ["architecture", "attention", "deep-learning", "nlp"],
    contentMarkdown: `Every chatbot you've ever talked to, from [[chatgpt]] to [[claude]] to [[gemini]], traces its lineage back to a single 2017 paper with an almost cocky title: [[attention-is-all-you-need]]. The [[transformer]] it introduced threw out recurrence entirely and replaced it with [[attention]], letting models process entire sequences in parallel instead of one word at a time.

## Why it took over

- Trains far faster than older recurrent networks because it doesn't process tokens sequentially
- Scales predictably with more data and parameters, matching the pattern later formalized as [[scaling-laws]]
- Works for language, images, audio, and protein structures alike

## From research paper to industry standard

[[google]]'s own [[bert]] and [[openai]]'s GPT series proved transformers could dominate NLP outright. Today [[gpt-4]], [[claude]], [[gemini]], [[llama]], and [[deepseek-r1]] are all transformer descendants, mostly decoder-only variants tuned for generation rather than classification.

## Scaling it further

Large models increasingly pair the transformer backbone with [[mixture-of-experts]] routing to control compute costs, as seen in [[gemini]] and [[qwen]]. Every milestone from [[gpt-3-release-2020]] to [[chatgpt-launch-2022]] rests on this single architectural bet — arguably the most consequential eight pages in recent computing history.`,
  },
  {
    slug: "rlhf",
    name: "RLHF",
    type: "concept",
    summary:
      "Reinforcement Learning from Human Feedback — aligning models with human preferences via reward modeling.",
    tags: ["alignment", "training", "safety", "fine-tuning"],
    contentMarkdown: `A raw, freshly pretrained language model is a strange creature — technically fluent but with no real sense of what a *good* answer looks like. [[rlhf]] is the process that turns that raw capability into something genuinely helpful, using human thumbs-up and thumbs-down signals to teach a model what people actually want.

## The basic recipe

- Pretrain a [[transformer]] on raw text at massive scale
- Collect human comparisons between candidate responses
- Train a reward model from those comparisons, then optimize the language model against it with reinforcement learning

## Where it came from

[[openai]] popularized RLHF for language models, with [[john-schulman]] and colleagues advancing the policy-optimization methods underneath it. [[anthropic]] took the idea further by layering [[constitutional-ai]] on top for [[claude]].

## Its limits

RLHF measurably improves user satisfaction with [[chatgpt]], [[claude]], and [[gpt-4]], but it doesn't guarantee truthfulness or [[alignment]] on its own. [[geoffrey-hinton]] and [[yoshua-bengio]] have both argued that complementary safety research remains essential as models push closer to [[agi]] — and reasoning models like [[o1]] extend the same idea to entire chains of thought, not just final answers.`,
  },
  {
    slug: "constitutional-ai",
    name: "Constitutional AI",
    type: "concept",
    summary:
      "Anthropic's method for training AI systems using explicit principles and AI-generated critiques.",
    tags: ["alignment", "anthropic", "safety", "training"],
    contentMarkdown: `Instead of paying armies of human raters to grade every possible response a model could give, [[anthropic]] tried something different: write down a constitution of explicit principles, then let the model critique and revise its own answers against that document. [[constitutional-ai]] became the backbone of how [[claude]] learns to behave, working alongside more conventional [[rlhf]].

## How the loop works

- The model generates an initial response
- It then critiques that response against constitutional principles
- It revises accordingly — scaling oversight without a proportional army of human labelers

## Why Anthropic built it this way

[[dario-amodei]] and [[daniela-amodei]] founded [[anthropic]] specifically to prioritize safety research after leaving [[openai]], and constitutional AI operationalizes that mission, drawing on interpretability thinking from researchers like [[chris-olah]].

## Ripples beyond one company

The idea has become a reference point in industry discussions of scalable oversight, relevant to how [[gpt-5]] and [[gemini]] approach their own safety training, and to how regulators drafting the [[eu-ai-act]] think about accountability as labs race toward [[agi]].`,
  },
  {
    slug: "scaling-laws",
    name: "Scaling Laws",
    type: "concept",
    summary:
      "Empirical finding that model performance improves predictably with compute, parameters, and data.",
    tags: ["training", "compute", "research", "scaling"],
    contentMarkdown: `Physicists are used to finding clean power laws in nature; it turned out language models hide one too. [[scaling-laws]] describe a strikingly predictable relationship between a model's loss and the compute, parameters, and data thrown at it — and once labs like [[openai]] and [[deepmind]] trusted that curve, "just build it bigger" became a genuinely defensible research strategy.

## The research behind the bet

- Quantified in landmark work involving [[jared-kaplan]] at [[openai]], among others
- Justified massive investment in [[nvidia-h100]] clusters and trillion-token datasets for models like [[gpt-4]] and [[gpt-5]]
- Turned model training from guesswork into something closer to engineering forecasting

## Where the curve gets complicated

The [[deepseek-r1-shock-2025]] rattled the assumption that only labs with maximum compute could lead, while techniques like [[mixture-of-experts]] and inference-time reasoning in [[o1]] opened up entirely new scaling dimensions beyond raw pretraining.

## The stakes

Scaling laws underpin the business models of [[microsoft]], [[nvidia]], and every major cloud provider — and they fuel an ongoing argument among [[geoffrey-hinton]], [[yann-lecun]], and [[demis-hassabis]] about whether scale alone can ever reach [[agi]], or whether something structurally new is still missing.`,
  },
  {
    slug: "mixture-of-experts",
    name: "Mixture of Experts",
    type: "concept",
    summary:
      "Architecture activating sparse expert subnetworks per token, enabling larger models without proportional compute.",
    tags: ["architecture", "efficiency", "scaling", "sparse"],
    contentMarkdown: `A trillion-parameter model doesn't have to use all trillion parameters on every single word — that's the deceptively simple insight behind [[mixture-of-experts]] (MoE). Each input token gets routed to just a handful of specialized "expert" subnetworks, letting a model grow enormous without a proportional explosion in compute cost.

## Where it shows up

- Used in [[google]]'s [[gemini]], [[mistral-ai]] models, [[qwen]], and [[deepseek-r1]]
- Extends the standard [[transformer]] blueprint with sparse, conditional activation
- Lets labs push toward trillion-parameter scale while staying within [[nvidia-h100]] cluster budgets

## The trade-offs nobody advertises

MoE complicates training stability and load balancing across GPUs, and it makes interpretability harder — a real concern for [[alignment]] researchers at [[anthropic]] and [[safe-superintelligence]] trying to understand what a model is actually doing internally.

## Why it matters right now

MoE sits alongside dense architectures in both the [[llama]] and [[gpt-5]] generations, reflecting an industry-wide tension between raw capability, serving cost, and the open competitive pressure that followed [[llama-open-weights-2023]].`,
  },
  {
    slug: "attention",
    name: "Attention",
    type: "concept",
    summary:
      "Mechanism letting models weigh relationships between tokens, core to transformers and modern deep learning.",
    tags: ["architecture", "transformer", "deep-learning", "mechanism"],
    contentMarkdown: `Picture reading a long sentence and instinctively knowing which earlier word a pronoun refers to — that instinct is exactly what [[attention]] mechanisms give neural networks. Scaled dot-product attention, introduced in [[attention-is-all-you-need]], lets a model dynamically decide which parts of an input actually matter for predicting the next token.

## The 2017 breakthrough

- Vaswani et al. at [[google]], including [[aidan-gomez]], showed attention alone could replace recurrence entirely
- Note: [[ilya-sutskever]] was not an author on that paper, despite sometimes being associated with it
- Multi-head attention let models track several different relationships between tokens at once

## Where it shows up today

Variants of attention — cross-attention, sparse attention, multi-head attention — appear across [[bert]], [[gpt-4]], [[gemini]], and even [[alphafold]]'s structural predictions. Researchers like [[chris-olah]] have spent years trying to visualize exactly what these attention patterns actually learn.

## Why it's the load-bearing idea

Without attention, the entire [[foundation-model]] era — from [[gpt-3-release-2020]] through [[chatgpt-launch-2022]] — simply wouldn't exist in anything like its current form.`,
  },
  {
    slug: "agi",
    name: "AGI",
    type: "concept",
    summary:
      "Artificial General Intelligence — systems matching or exceeding human capability across cognitive tasks.",
    tags: ["safety", "futures", "research", "goals"],
    contentMarkdown: `Every frontier lab's mission statement seems to circle back to the same three letters. [[agi]] — Artificial General Intelligence — means AI with broad, human-level or better capability across essentially any cognitive task, not a narrow specialist like [[alphago]] or a single-purpose classifier. It's the explicit stated goal of [[openai]], [[deepmind]], [[xai]], and [[safe-superintelligence]].

## Nobody agrees on the timeline

- [[sam-altman]] and [[demis-hassabis]] describe gradual capability jumps through systems like [[gpt-5]]
- [[yann-lecun]] argues current [[transformer]]-based approaches lack the world models needed for true AGI
- The definition itself shifts depending on who's arguing and what they're trying to fund

## The safety side of the story

[[geoffrey-hinton]]'s warnings, amplified after his [[hinton-nobel-2024]] recognition, and ongoing [[alignment]] research at [[anthropic]] both stress that AGI without robust control could be catastrophic. The [[openai-board-crisis-2023]] was, at its core, a fight over how fast to commercialize on the road there.

## A policy problem, not just a research one

Governments respond with frameworks like the [[eu-ai-act]] even as labs build [[colossus]]-scale compute for [[grok]] and [[gemini]] — AGI is simultaneously a technical target and one of the defining geopolitical questions of the decade.`,
  },
  {
    slug: "alignment",
    name: "Alignment",
    type: "concept",
    summary:
      "Ensuring AI systems pursue intended goals and remain safe as capabilities grow toward AGI.",
    tags: ["safety", "ethics", "research", "rlhf"],
    contentMarkdown: `The uncomfortable question underneath the entire AI boom is simple to ask and brutally hard to answer: how do you make sure an increasingly capable system actually wants what you want it to want? That's [[alignment]] — research spanning [[rlhf]], interpretability, and governance, all aimed at keeping [[foundation-model]]s helpful, honest, and harmless as they approach [[agi]].

## Who's been shouting about it longest

- [[dario-amodei]] built [[anthropic]] almost entirely around alignment as a founding thesis
- [[ilya-sutskever]] left [[openai]] to co-found [[safe-superintelligence]] with alignment as its sole mission
- [[helen-toner]]'s board role and departure featured directly in the [[openai-board-crisis-2023]]

## The toolbox

Techniques include [[constitutional-ai]], scalable oversight, red-teaming, and mechanistic interpretability work led by researchers like [[chris-olah]] — all layered on top of the same training pipelines that produced [[claude]] and [[gpt-4]]. Reasoning models like [[o1]] introduce entirely new failure modes that alignment researchers are still learning to study.

## Where regulation fits in

The [[eu-ai-act]] codifies some safety obligations, but as labs race to ship [[gpt-5]], [[deepseek-r1]], and [[gemini]], alignment remains fundamentally unsolved — a live experiment running in production since [[chatgpt-launch-2022]].`,
  },
  {
    slug: "foundation-model",
    name: "Foundation Model",
    type: "concept",
    summary:
      "Large pretrained model adaptable to many downstream tasks via fine-tuning or prompting.",
    tags: ["paradigm", "pretraining", "llm", "transfer"],
    contentMarkdown: `Stanford researchers coined the term in 2021 to describe something genuinely new: a single model, trained once on broad data at massive scale, that could then be adapted to wildly different downstream tasks with a bit of fine-tuning or even just clever prompting. A [[foundation-model]] became the defining paradigm of the era that opened with [[gpt-3-release-2020]].

## The idea in practice

- One base model serving as the substrate for countless applications, rather than training from scratch each time
- Extends [[bert]]'s pretrain-then-adapt lesson from classification into open-ended generation
- Examples span [[gpt-4]], [[claude]], [[gemini]], [[llama]], [[qwen]], and [[deepseek-r1]]

## An entire economy built on top

[[hugging-face]] hosts thousands of foundation-model derivatives; [[openai]] and [[anthropic]] sell direct API access; [[meta]]'s open-weight [[llama]] fuels an ecosystem of startups including [[cursor]] and [[perplexity-answer-engine]].

## Who controls the substrate

Because training a genuine foundation model requires enormous compute, the field concentrates real power among labs with access to [[nvidia-h100]] clusters — [[openai]], [[google]], [[xai]] — while raising [[alignment]] and copyright questions that regulation like the [[eu-ai-act]] is only beginning to address.`,
  },
  {
    slug: "diffusion-model",
    name: "Diffusion Model",
    type: "concept",
    summary:
      "Generative models that learn to denoise data iteratively, dominating image and video synthesis.",
    tags: ["generative", "images", "video", "architecture"],
    contentMarkdown: `The trick behind almost every AI-generated image you've seen is oddly counterintuitive: take a clear picture, gradually bury it under noise until it's pure static, teach a network to reverse that process step by step — then run the tape backwards starting from random noise. [[diffusion-model]]s power [[stable-diffusion]], [[dalle]], [[midjourney-image]], and video systems like [[sora]].

## Why it beat earlier approaches

- Delivers far more stable, high-quality outputs than the generative adversarial networks that came before, captured in the earlier idea of a [[generative-adversarial-network]]
- [[stability-ai]]'s decision to open-source [[stable-diffusion]] paralleled the [[llama-open-weights-2023]] moment for generative art
- Now increasingly combined with [[transformer]] backbones in so-called DiT architectures

## Shared infrastructure with the LLM world

Modern diffusion systems train on the same [[cuda]] and [[nvidia-h100]] infrastructure powering text-based [[foundation-model]] labs at [[openai]] and [[google]] — the compute arms race isn't just about chatbots.

## The uncomfortable trade-off

Diffusion enables genuine creativity, but the same technology enables convincing misinformation, and policy responses overlap heavily with [[alignment]] discourse and rules like the [[eu-ai-act]] that increasingly touch the multimedia features inside [[gemini]] and [[chatgpt]].`,
  },
  {
    slug: "backpropagation",
    name: "Backpropagation",
    type: "concept",
    summary:
      "The algorithm that lets errors flow backward through a neural network, enabling nearly all deep learning training.",
    tags: ["training", "deep-learning", "algorithm", "foundational"],
    contentMarkdown: `Every single model in this wiki — [[gpt-4]], [[gemini]], [[alphafold]], all of them — is trained using the same core algorithmic trick that a small team formalized in a 1986 paper: run an error backward through the network, layer by layer, adjusting each connection just slightly to make the next prediction a bit better. [[backpropagation]] is unglamorous, decades old, and completely indispensable.

## Why it took years to matter

- Popularized in a landmark 1986 paper co-authored by [[geoffrey-hinton]]
- Fell out of fashion during the "AI winter" when networks were too shallow and data too scarce to show its full power
- Only became transformative once GPUs and internet-scale data arrived decades later

## The engine under the hood

Combined with the chain rule from calculus, backpropagation computes exactly how much each individual weight in a network contributed to an error, then nudges it in the right direction — millions or billions of times per training run, powering everything from [[convolutional-neural-network]] vision systems to modern [[transformer]]s.

## Its quiet legacy

Backpropagation is the reason [[geoffrey-hinton]] is often called a "godfather of deep learning," and it remains the training engine underneath [[rlhf]], [[scaling-laws]]-driven pretraining, and essentially every [[foundation-model]] built since.`,
  },
  {
    slug: "convolutional-neural-network",
    name: "Convolutional Neural Network",
    type: "concept",
    summary:
      "Neural architecture using sliding filters to detect visual patterns, foundational to modern computer vision.",
    tags: ["architecture", "computer-vision", "deep-learning", "foundational"],
    contentMarkdown: `In the late 1980s, [[yann-lecun]] built a network that could read handwritten zip codes for the US Postal Service — not by memorizing every possible digit shape, but by learning small, reusable visual filters that slide across an image looking for edges, curves, and textures. That architecture, the [[convolutional-neural-network]] (CNN), became the backbone of computer vision for the next three decades.

## Why the "sliding filter" idea works

- Filters detect the same pattern (an edge, a corner) no matter where it appears in an image
- Dramatically fewer parameters than a fully connected network looking at raw pixels
- Layers of filters build from simple edges up to complex objects like faces or road signs

## From zip codes to ImageNet

CNNs stayed a research curiosity until [[imagenet-alexnet-2012]], when a deep CNN trained on GPUs crushed the competition and set off the modern deep learning boom, drawing on [[fei-fei-li]]'s dataset created at [[imagenet-created-2009]].

## Where they stand today

Vision [[transformer]]s and multimodal systems have absorbed much of what CNNs used to do exclusively, but the architecture remains foundational — and [[yann-lecun]]'s invention of it is a core reason he shares the [[turing-award-2018]] with [[geoffrey-hinton]] and [[yoshua-bengio]].`,
  },
  {
    slug: "generative-adversarial-network",
    name: "Generative Adversarial Network",
    type: "concept",
    summary:
      "A pair of dueling neural networks — generator and discriminator — that popularized realistic AI-generated images.",
    tags: ["generative", "architecture", "images", "historical"],
    contentMarkdown: `The story goes that [[ian-goodfellow]] came up with the idea during a late-night argument in a Montreal bar in 2014 — what if two neural networks competed against each other, one forging fake images and the other trying to catch the forgeries? Both would get better through the contest. The result, the [[generative-adversarial-network]] (GAN), became the first generative architecture to produce genuinely convincing synthetic images.

## The forger-versus-detective setup

- A generator network creates fake samples from random noise
- A discriminator network tries to tell real samples from fakes
- Both networks improve together through this adversarial training loop

## Why they eventually lost ground

GANs were notoriously unstable to train and prone to "mode collapse," where the generator finds a narrow trick that fools the discriminator without producing real diversity. The [[diffusion-model]] approach that powers [[stable-diffusion]] and [[dalle]] largely superseded GANs by offering more stable training and higher fidelity.

## Why they still matter

[[ian-goodfellow]]'s invention proved that generative image synthesis was possible at all, directly inspiring the wave of research that eventually produced [[midjourney-image]] and modern video systems like [[sora]] — GANs opened the door that diffusion models later walked through.`,
  },
  {
    slug: "retrieval-augmented-generation",
    name: "Retrieval-Augmented Generation",
    type: "concept",
    summary:
      "Technique that gives a language model access to external documents at query time instead of relying purely on memorized weights.",
    tags: ["architecture", "search", "grounding", "technique"],
    contentMarkdown: `A [[foundation-model]] memorizes an enormous amount during training, but it's frozen the moment training ends — it can't know about yesterday's news or your company's internal wiki. [[retrieval-augmented-generation]] (RAG) sidesteps that limitation by giving a model an open-book exam instead of asking it to recall everything from memory: fetch relevant documents first, then generate an answer grounded in them.

## The basic pipeline

- A query triggers a search over an external knowledge base or the live web
- Retrieved documents get stuffed into the model's context alongside the original question
- The model generates its answer citing or drawing directly from that retrieved material

## Where it shows up most visibly

[[perplexity-answer-engine]] is essentially RAG built into a consumer product — real-time web retrieval paired with inline citations. Enterprise chatbots use the same pattern to answer questions about private documents that were never part of any model's training data.

## Why it matters for trust

RAG reduces hallucination and lets answers stay current without retraining, which is exactly why it's become a default architecture pattern layered on top of [[gpt-4]], [[claude]], and [[gemini]] APIs across the industry — grounding is often more valuable than raw model size.`,
  },
  {
    slug: "chain-of-thought",
    name: "Chain of Thought",
    type: "concept",
    summary:
      "Prompting and training technique where a model reasons step by step before answering, improving accuracy on complex problems.",
    tags: ["reasoning", "prompting", "technique", "research"],
    contentMarkdown: `In 2022, researchers stumbled onto something almost too simple to believe: if you just ask a large language model to "think step by step" before giving its final answer, its accuracy on math and logic problems jumps dramatically — for free, with no retraining required. [[chain-of-thought]] turned out to be one of the highest-leverage discoveries of the entire [[foundation-model]] era.

## From a prompting trick to a training target

- Started as a prompting technique applied to models like [[palm]] and early GPT systems
- Evolved into an explicit training objective in reasoning models like [[o1]]
- [[deepseek-r1]] later showed reinforcement learning could teach chain-of-thought reasoning even more efficiently

## Why it works

Breaking a problem into intermediate steps mirrors how humans avoid careless mistakes on hard problems — it turns out transformers benefit from the same discipline, effectively using extra generated tokens as scratch space to think.

## Where it's headed

Chain-of-thought reasoning underlies the entire shift toward "test-time compute" scaling discussed alongside [[scaling-laws]], and it raises new [[alignment]] questions: if a model reasons in a hidden chain before answering, can anyone actually verify that reasoning is honest?`,
  },
  {
    slug: "multimodal-ai",
    name: "Multimodal AI",
    type: "concept",
    summary:
      "Systems that process and generate across multiple input types — text, images, audio, and video — rather than one at a time.",
    tags: ["architecture", "multimodal", "paradigm", "vision"],
    contentMarkdown: `For years, AI systems lived in silos — one model for text, a separate one for images, another for speech. That started to break down as labs realized a single [[transformer]]-based architecture could learn to read, see, and hear at once. [[multimodal-ai]] describes exactly that convergence: models like [[gpt-4]] and [[gemini]] that take in images and text together, or [[sora]] that generates entire video scenes from a written prompt.

## Why unifying modalities matters

- A photo of a whiteboard, a spoken question, and a line of code can all become tokens in the same underlying sequence
- Removes the need to stitch together separate specialized models with fragile handoffs
- Lets a single system reason across text, vision, and audio simultaneously rather than in isolation

## The building blocks that made it possible

Multimodal systems lean on [[whisper]] for audio, [[diffusion-model]] techniques for image and video generation, and the same [[attention]] mechanisms that made text-only transformers work in the first place.

## Where the frontier is heading

[[gemini]] was explicitly designed multimodal from the ground up rather than retrofitted, and OpenAI's roadmap connecting [[dalle]], [[whisper]], and [[sora]] into [[chatgpt]] shows every major lab converging on the same bet: the next leap in [[foundation-model]] capability comes from combining senses, not just adding parameters.`,
  },
  {
    slug: "open-weights",
    name: "Open Weights",
    type: "concept",
    summary:
      "The practice of publicly releasing a trained model's parameters, allowing anyone to run, study, or fine-tune it.",
    tags: ["open-source", "distribution", "policy", "ecosystem"],
    contentMarkdown: `There's a meaningful difference between an "open" AI company and one that actually publishes its models' weights — the literal billions of numbers that make a trained network work. [[open-weights]] releases let anyone download those numbers, run the model locally, and fine-tune it without asking permission or paying an API fee, in sharp contrast to closed systems accessible only through a hosted endpoint.

## The moments that defined the movement

- [[meta]]'s [[llama-open-weights-2023]] release turned open weights from a niche researcher practice into a mainstream industry strategy
- [[stability-ai]]'s [[stable-diffusion]] did the same for image generation a year earlier
- The [[deepseek-r1-shock-2025]] proved open weights could also mean frontier-level reasoning, not just "good enough" performance

## Why labs choose to open up

Open weights build developer goodwill, accelerate community fine-tuning distributed through [[hugging-face]], and let companies like [[mistral-ai]] and [[alibaba]] (with [[qwen]]) compete on trust and transparency rather than raw benchmark scores alone.

## The tension it creates

Every open release pressures closed labs like [[openai]] and [[anthropic]] on pricing, while raising governance questions that regulators writing the [[eu-ai-act]] are still working through — once weights are public, there's no way to recall a model that's later misused.`,
  },
];

export const EVENTS: Array<ProposedEntity> = [
  {
    slug: "attention-is-all-you-need",
    name: "Attention Is All You Need",
    type: "event",
    summary:
      "The 2017 Google paper introducing the Transformer architecture, authored by Vaswani et al. including Aidan Gomez.",
    tags: ["paper", "2017", "transformer", "milestone"],
    contentMarkdown: `Eight Google Brain researchers submitted a paper in 2017 with a title that read almost like a boast: [[attention-is-all-you-need]]. It turned out not to be an exaggeration. By stripping away recurrence entirely and relying purely on [[attention]], the paper handed the field an architecture — the [[transformer]] — that within a decade would underpin nearly every meaningful AI product on Earth.

## What the paper actually showed

- [[attention]] alone, without any recurrent connections, could beat the best machine translation systems of the time
- Introduced scaled dot-product attention and multi-head attention as reusable building blocks
- Authored by Vaswani, Shazeer, and colleagues at [[google]], including [[aidan-gomez]] — note that [[ilya-sutskever]] was **not** an author on this paper

## The aftermath

[[google]]'s own [[bert]] validated encoder-based transformers; [[openai]]'s GPT line validated decoder-only transformers scaled per [[scaling-laws]]. This single paper is the genealogical root of [[gpt-3-release-2020]], [[chatgpt-launch-2022]], and the current [[gpt-5]] era.

## Its place in history

Often cited alongside [[imagenet-alexnet-2012]] as one of deep learning's true turning points, this paper connects [[google]]'s internal research culture directly to the consumer AI products built years later at [[openai]], [[anthropic]], and [[deepmind]] via [[gemini]].`,
  },
  {
    slug: "imagenet-created-2009",
    name: "ImageNet Created (2009)",
    type: "event",
    summary:
      "Fei-Fei Li's creation of the ImageNet dataset, a massive labeled image collection that made modern computer vision benchmarks possible.",
    tags: ["dataset", "2009", "computer-vision", "milestone"],
    contentMarkdown: `Before there could be a breakthrough at [[imagenet-alexnet-2012]], someone first had to build the dataset that made it possible — a slow, unglamorous, multi-year effort that few people took seriously at the time. [[imagenet-created-2009]] refers to [[fei-fei-li]]'s creation of ImageNet, a dataset that eventually spanned millions of labeled images across thousands of categories.

## An idea peers doubted

- Li's premise was that better data, not just better algorithms, was the missing piece in computer vision
- The team used Amazon Mechanical Turk to crowdsource labeling at a scale nobody had attempted before
- Many colleagues reportedly saw the project as a distraction from "real" research at the time

## The payoff, three years later

ImageNet's annual competition became the proving ground where [[geoffrey-hinton]]'s student Alex Krizhevsky, working with [[ilya-sutskever]], demonstrated the power of deep [[convolutional-neural-network]]s at [[imagenet-alexnet-2012]] — a result that simply couldn't have happened without Li's dataset already sitting there, waiting to be used.

## The longer legacy

[[fei-fei-li]]'s insistence on data as a first-class research problem now looks prophetic given how central [[scaling-laws]] and dataset size have become to every [[foundation-model]] built since, from [[bert]] through [[gpt-4]] and [[gemini]].`,
  },
  {
    slug: "imagenet-alexnet-2012",
    name: "ImageNet AlexNet (2012)",
    type: "event",
    summary:
      "Alex Krizhevsky's 2012 ImageNet win that launched the deep learning revolution and modern AI industry.",
    tags: ["milestone", "2012", "deep-learning", "computer-vision"],
    contentMarkdown: `For years, the annual ImageNet competition built on [[fei-fei-li]]'s dataset from [[imagenet-created-2009]] had been won by incremental improvements to hand-engineered computer vision techniques. Then in 2012, a deep [[convolutional-neural-network]] trained on consumer GPUs didn't just win — it crushed the error rate of every prior approach by a shocking margin, an event now remembered simply as [[imagenet-alexnet-2012]].

## The people in the room

- [[geoffrey-hinton]] supervised the work alongside his student Alex Krizhevsky
- [[ilya-sutskever]] co-authored the AlexNet paper, years before co-founding [[openai]]
- The result convinced the field that neural networks genuinely scale with data and [[nvidia]] GPU compute

## Why it mattered so much

This wasn't an incremental win — it was the moment skeptics of deep learning ran out of arguments. It foreshadowed the industry's later dependence on [[cuda]]-accelerated training that would become standard practice within a decade.

## What followed

Without this moment, the timelines for [[deepmind-acquired-2014]], [[openai-founded-2015]], and eventually [[chatgpt-launch-2022]] would likely look very different. [[geoffrey-hinton]]'s later [[turing-award-2018]] and [[hinton-nobel-2024]] both trace directly back to the credibility this result earned him.`,
  },
  {
    slug: "deepmind-acquired-2014",
    name: "DeepMind Acquired (2014)",
    type: "event",
    summary:
      "Google's approximately $500M acquisition of DeepMind, bringing Hassabis's lab into Big Tech.",
    tags: ["acquisition", "2014", "google", "deepmind"],
    contentMarkdown: `A small London research lab with no shipped product and a bold mission to "solve intelligence" managed to convince [[google]] to pay roughly half a billion dollars for it — one of the largest AI acquisitions of its era at a time when most of the industry still saw deep learning as a research curiosity. [[deepmind-acquired-2014]] brought [[demis-hassabis]], [[shane-legg]], and [[mustafa-suleyman]] and their London lab into [[sundar-pichai]]'s expanding empire.

## Why Google made the move

- Coming just two years after [[imagenet-alexnet-2012]] proved deep learning's real-world value
- Positioned Google to lead the coming wave rather than react to it
- Bought not just technology but a team with an explicit long-horizon research culture

## What the deal set in motion

The acquisition directly preceded [[alphago-lee-sedol-2016]] and [[alphafold]], and eventually [[gemini]] itself after the later [[google-deepmind-merge-2023]] folded DeepMind into Google's core AI strategy.

## A talent template

[[deepmind]] alumni later scattered across the industry, shaping [[openai]], [[anthropic]], and [[inflection-ai]] (co-founded by [[mustafa-suleyman]]). The deal also set a precedent that [[microsoft]] would later echo with its own deep partnership structure around [[openai]].`,
  },
  {
    slug: "openai-founded-2015",
    name: "OpenAI Founded (2015)",
    type: "event",
    summary:
      "Sam Altman, Greg Brockman, Ilya Sutskever, and others launch OpenAI as a nonprofit AI research lab.",
    tags: ["founding", "2015", "openai", "milestone"],
    contentMarkdown: `Over dinner in Silicon Valley in 2015, a group that included [[sam-altman]], [[greg-brockman]], [[ilya-sutskever]], and [[elon-musk]] agreed on something unusual for the industry at the time: they'd start a nonprofit lab explicitly dedicated to making sure [[agi]] benefited humanity, rather than concentrating power in one company. [[openai-founded-2015]] began as a deliberate open counterweight to [[google]]'s growing dominance through [[deepmind]].

## The founding promise, and how it changed

- Started as an open, nonprofit research effort with no product roadmap
- Later restructured into a capped-profit company once training frontier models required serious capital
- Shipped [[gpt-3-release-2020]], [[chatgpt-launch-2022]], [[gpt-4]], [[o1]], and [[gpt-5]] under leaders including [[andrej-karpathy]], [[john-schulman]], and [[mira-murati]]

## The departures that shaped the industry

[[elon-musk]] left and later founded [[xai]], home to [[grok]] and [[colossus]]. [[ilya-sutskever]] eventually exited to found [[safe-superintelligence]] after the tensions of the [[openai-board-crisis-2023]]. [[dario-amodei]] and [[daniela-amodei]] left even earlier to start [[anthropic]] and build [[claude]].

## The origin story of an entire wave

OpenAI's 2015 founding is the root of the whole consumer AI moment, from [[chatgpt]] to the industry reactions it triggered at [[google]] ([[gemini]]) and [[meta]] ([[llama-open-weights-2023]]).`,
  },
  {
    slug: "alphago-lee-sedol-2016",
    name: "AlphaGo vs. Lee Sedol (2016)",
    type: "event",
    summary:
      "DeepMind's AlphaGo defeats Go champion Lee Sedol 4-1, a global watershed for AI capabilities.",
    tags: ["milestone", "2016", "deepmind", "reinforcement-learning"],
    contentMarkdown: `Millions of people around the world tuned in to watch a board game — something that hadn't happened for a chess match in decades — because everyone sensed something historic was about to happen. Over five games in Seoul, [[deepmind]]'s [[alphago]] beat world champion Lee Sedol four games to one, an event now remembered as [[alphago-lee-sedol-2016]].

## Why this game, specifically

- Go has more possible board positions than atoms in the observable universe, long considered beyond brute-force computation
- [[demis-hassabis]] led [[deepmind]] through the challenge following the lab's [[deepmind-acquired-2014]] acquisition by [[google]]
- The victory validated deep reinforcement learning as a path distinct from the [[transformer]]-centric [[foundation-model]] approach that would dominate later

## The moment that convinced the public

Unlike academic papers or benchmark scores, this was a live, human-vs-machine spectacle the entire world could watch and understand — it did more for public AI awareness than almost anything before it, paving cultural ground for later shocks like [[chatgpt-launch-2022]] and [[deepseek-r1-shock-2025]].

## Its place in the canon

Alongside [[imagenet-alexnet-2012]] and [[attention-is-all-you-need]], this match is one of the handful of moments referenced constantly in discussions of [[agi]] and [[alignment]] — proof that AI capability can leap forward in a single, unmistakable event.`,
  },
  {
    slug: "gpt-3-release-2020",
    name: "GPT-3 Release (2020)",
    type: "event",
    summary:
      "OpenAI's release of GPT-3 demonstrated few-shot learning at scale, previewing the LLM era.",
    tags: ["release", "2020", "openai", "language-model"],
    contentMarkdown: `Give a model a handful of examples in its prompt — no retraining, no fine-tuning — and watch it generalize to a brand-new task on the spot. That was the trick [[openai]] showed off with a 175-billion-parameter [[transformer]] in 2020, an event now known as [[gpt-3-release-2020]], and it quietly validated everything [[scaling-laws]] research had been predicting.

## The context behind the release

- Led by [[sam-altman]], [[ilya-sutskever]], and [[greg-brockman]] amid deepening [[microsoft]] partnership talks
- [[jared-kaplan]]'s scaling research directly informed the training decisions behind the model
- API access to GPT-3 spawned an entire wave of early AI-powered startups

## The rough edges nobody could ignore

GPT-3 hallucinated confidently and lacked meaningful guardrails — problems that wouldn't be seriously addressed until [[rlhf]] shaped [[chatgpt]] and [[gpt-4]] two years later. Rivals including [[google]] and [[cohere]] accelerated their own [[foundation-model]] programs in direct response.

## Why it mattered

GPT-3 proved language models could function as genuine general-purpose platforms rather than narrow tools, setting the stage for [[claude]], [[gemini]], [[llama]], and the entire AI economy — including the surging demand for [[nvidia-h100]] chips — that followed.`,
  },
  {
    slug: "chatgpt-launch-2022",
    name: "ChatGPT Launch (2022)",
    type: "event",
    summary:
      "OpenAI releases ChatGPT to the public in November 2022, reaching 100M users faster than any prior app.",
    tags: ["launch", "2022", "openai", "consumer"],
    contentMarkdown: `[[openai]] posted a research-preview blog with the modest title "ChatGPT: Optimizing Language Models for Dialogue" in late November 2022. Nobody on the team seemed to expect what happened next. Within two months, [[chatgpt]] reached 100 million users — faster than TikTok, faster than Instagram, faster than anything before it — a moment now known simply as [[chatgpt-launch-2022]].

## The industry earthquake it caused

- [[sundar-pichai]] reportedly declared a "code red" inside [[google]], accelerating what would become [[gemini]]
- [[microsoft]] deepened its bet on [[openai]], weaving Copilot across Office and [[github-copilot]]
- [[mark-zuckerberg]] responded with an aggressive open-weights strategy that led to [[llama-open-weights-2023]]

## The people who suddenly became famous

[[sam-altman]] became the public face of the entire AI industry almost overnight, while researchers like [[andrej-karpathy]] and [[mira-murati]] became household names in tech circles for their roles building the product. The sudden pressure to move fast intensified the [[alignment]] debates that later surfaced in the [[openai-board-crisis-2023]].

## The dividing line

ChatGPT's launch marks the moment AI stopped being a specialist tool and became an everyday [[foundation-model]] assistant — spawning [[claude]] via [[claude-launch-2023]], [[perplexity-answer-engine]], [[grok]], and global rivals like [[kimi]] and [[doubao]].`,
  },
  {
    slug: "claude-launch-2023",
    name: "Claude Launch (2023)",
    type: "event",
    summary:
      "Anthropic publicly launches Claude in March 2023, positioning it as a safety-focused alternative to ChatGPT and GPT-4.",
    tags: ["launch", "2023", "anthropic", "claude"],
    contentMarkdown: `Weeks after [[gpt-4]] stole headlines, a quieter announcement arrived from a lab that had spent two years deliberately staying out of the spotlight. [[claude-launch-2023]] marks [[anthropic]]'s public release of [[claude]], introducing a model built explicitly around [[constitutional-ai]] rather than pure capability chasing.

## Why the timing mattered

- Arrived directly in the shadow of [[chatgpt-launch-2022]] and the [[gpt-4]] release, when public appetite for alternatives was already high
- Gave [[dario-amodei]] and [[daniela-amodei]] a chance to prove that a safety-first founding thesis could still ship a genuinely competitive product
- Positioned Claude immediately as the "thoughtful" option in an increasingly crowded field

## What made Claude distinct from day one

Long context handling and a deliberately careful tone set Claude apart from [[chatgpt]] at launch, appealing early to researchers, lawyers, and developers who valued caution as much as raw capability.

## The competitive landscape it entered

Claude's launch came just months before [[google]] would answer with [[gemini]] via [[gemini-launch-2023]], setting up the three-way [[openai]]-[[anthropic]]-[[google]] rivalry that continues to define the [[foundation-model]] market today.`,
  },
  {
    slug: "gemini-launch-2023",
    name: "Gemini Launch (2023)",
    type: "event",
    summary:
      "Google unveils Gemini in December 2023 as its unified, natively multimodal answer to GPT-4 and ChatGPT.",
    tags: ["launch", "2023", "google", "gemini"],
    contentMarkdown: `On December 6, 2023, [[google]] released a slick demo video showing [[gemini]] responding fluidly to spoken questions, sketches, and images in real time — a presentation later scrutinized for how it was edited, but one that still announced clearly that [[google]] intended to fight for AI leadership on its own terms. [[gemini-launch-2023]] came just over a year after [[chatgpt-launch-2022]] forced Google's hand.

## Why this launch felt different

- The first major model built after the [[google-deepmind-merge-2023]] fully combined [[deepmind]] and Google Brain research
- Positioned as natively multimodal from the start, succeeding the earlier bridge model [[palm]]
- Directly targeted [[gpt-4]] and [[chatgpt]] on reasoning and multimodal benchmarks

## The people behind the announcement

[[demis-hassabis]] and [[sundar-pichai]] jointly framed Gemini as proof that Google's decades of [[transformer]] research, dating back to [[attention-is-all-you-need]], could still translate into a genuine frontier product rather than just academic papers.

## What it set in motion

Gemini's launch, arriving months after [[claude-launch-2023]], completed the modern three-way rivalry between [[openai]], [[anthropic]], and [[google]] — with [[meta]]'s open [[llama]] and [[mistral-ai]] pressing from the open-weights side ever since.`,
  },
  {
    slug: "turing-award-2018",
    name: "Turing Award (2018)",
    type: "event",
    summary:
      "Geoffrey Hinton, Yann LeCun, and Yoshua Bengio share the Turing Award for deep learning foundations.",
    tags: ["award", "2018", "deep-learning", "pioneers"],
    contentMarkdown: `Computing's equivalent of the Nobel Prize went, in 2018, to three researchers who had spent much of the 1980s and '90s working on neural networks while most of the field had written them off. The [[turing-award-2018]] honored [[geoffrey-hinton]], [[yann-lecun]], and [[yoshua-bengio]] — quickly nicknamed the "Godfathers of Deep Learning" — for the conceptual and engineering breakthroughs that made the current AI boom possible.

## What each contributed

- [[geoffrey-hinton]]'s work on [[backpropagation]] underpinned the eventual breakthrough at [[imagenet-alexnet-2012]]
- [[yann-lecun]] advanced [[convolutional-neural-network]]s and now serves as Chief AI Scientist at [[meta]]
- [[yoshua-bengio]] contributed foundational work on representation learning and later became one of the field's loudest safety advocates

## Recognition that kept compounding

Hinton went on to win the Nobel Prize in Physics at [[hinton-nobel-2024]] for closely related work — an almost unheard-of double honor for the same body of research.

## Why it still matters

The 2018 Turing Award effectively canonized the deep learning stack that [[transformer]] models would soon extend, drawing a direct line from [[attention-is-all-you-need]] to [[gpt-4]], [[gemini]], and [[deepseek-r1]] — and all three laureates now comment publicly on [[agi]] risk and [[alignment]], often disagreeing sharply with each other.`,
  },
  {
    slug: "hinton-nobel-2024",
    name: "Hinton Nobel Prize (2024)",
    type: "event",
    summary:
      "Geoffrey Hinton wins the Nobel Prize in Physics for foundational work on neural networks and AI.",
    tags: ["award", "2024", "hinton", "safety"],
    contentMarkdown: `A physics prize for work on neural networks raised eyebrows — but the Nobel committee's reasoning was that Hinton's methods for training artificial networks, drawing on ideas from statistical physics, genuinely reshaped machine learning. [[hinton-nobel-2024]] gave [[geoffrey-hinton]] the 2024 Nobel Prize in Physics, a recognition that landed six years after his [[turing-award-2018]].

## A prize with a twist

- Honored foundational work enabling machine learning with artificial neural networks
- Arrived while Hinton was actively warning the public about existential risk from advanced AI
- Made him one of the very few researchers to hold both a Turing Award and a Nobel Prize

## Speaking out after leaving Google

Since departing [[google]], Hinton has become one of the loudest voices warning about [[agi]] risk, joining [[yoshua-bengio]] in that stance while sharply disagreeing with [[yann-lecun]]'s more optimistic outlook — a debate that carries extra weight given [[openai]]'s continued push with [[gpt-5]] and [[o1]].

## The moment it landed in

The prize arrived amid the market turmoil of the [[deepseek-r1-shock-2025]] and ongoing debate over [[alignment]], the [[eu-ai-act]], and whether [[scaling-laws]] alone will eventually produce superintelligence — proof that even the field's most decorated pioneer now urges caution, a tension also visible in [[anthropic]]'s [[constitutional-ai]] and the fallout from the [[openai-board-crisis-2023]].`,
  },
  {
    slug: "openai-board-crisis-2023",
    name: "OpenAI Board Crisis (2023)",
    type: "event",
    summary:
      "OpenAI's board briefly fires Sam Altman in November 2023, triggering corporate and safety drama.",
    tags: ["corporate", "2023", "openai", "governance"],
    contentMarkdown: `On a Friday afternoon in November 2023, [[openai]]'s board fired CEO [[sam-altman]] with a terse statement citing a loss of confidence in his candor. What followed was five of the strangest days in tech history: nearly all of OpenAI's staff threatened to resign, [[microsoft]] scrambled to offer Altman a job, and by Wednesday he was reinstated with a mostly new board. The [[openai-board-crisis-2023]] became a case study in AI governance under pressure.

## The safety fault line underneath it

- Board member [[helen-toner]] represented [[alignment]]-focused governance concerns clashing with rapid commercialization of [[chatgpt]], [[gpt-4]], and the then-upcoming [[o1]]
- [[ilya-sutskever]]'s role in the ouster drew intense scrutiny before his eventual departure to found [[safe-superintelligence]]
- The crisis exposed a structural tension between OpenAI's nonprofit mission and its capped-profit reality

## What changed afterward

[[greg-brockman]] briefly resigned in solidarity before returning as governance was reformed; [[mira-murati]] served as interim CEO during the chaos and eventually left the company the following year. [[microsoft]]'s roughly $13 billion investment gave it enormous, if informal, leverage throughout.

## The lasting question

The episode remains the defining case study in [[agi]]-company governance, one that [[anthropic]], [[xai]], and [[google]] (with [[gemini]]) all watched closely without ever fully resolving the underlying safety-versus-speed tradeoff themselves.`,
  },
  {
    slug: "llama-open-weights-2023",
    name: "Llama Open Weights (2023)",
    type: "event",
    summary:
      "Meta's official open release of Llama 2 weights reshapes the open-source AI ecosystem.",
    tags: ["release", "2023", "meta", "open-weights"],
    contentMarkdown: `After [[llama]] leaked as a torrent file earlier in 2023, [[meta]] faced a choice: fight the leak, or embrace it. [[mark-zuckerberg]] chose the second path, officially releasing Llama 2's weights for commercial use — a moment now remembered as [[llama-open-weights-2023]] — and framed [[open-weights]] as Meta's answer to closed stacks at [[openai]] and [[google]].

## The boom that followed almost immediately

- Developers flooded [[hugging-face]] with fine-tunes and derivatives within days
- [[mistral-ai]] and others built entire commercial businesses on top of the open ecosystem it validated
- [[yann-lecun]] used the moment to champion open science publicly against proprietary [[gpt-4]] and [[claude]]

## Why Meta made this bet

Open weights pressured API pricing across the industry and accelerated global adoption in a way a closed release never could have — a strategy that set precedent for the openness later shown by [[stable-diffusion]] in imagery and foreshadowed the even bigger shock of [[deepseek-r1-shock-2025]].

## A defining 2023 moment

Alongside [[chatgpt-launch-2022]], this release enabled a wave of startups — [[cursor]], [[perplexity-answer-engine]] — and researchers without frontier-scale training budgets to build genuinely competitive products on top of borrowed foundations.`,
  },
  {
    slug: "deepseek-r1-shock-2025",
    name: "DeepSeek R1 Shock (2025)",
    type: "event",
    summary:
      "DeepSeek's R1 model release roils markets with frontier reasoning at dramatically lower reported cost.",
    tags: ["release", "2025", "deepseek", "geopolitics"],
    contentMarkdown: `On a Monday in late January 2025, [[nvidia]]'s stock dropped by the largest single-day dollar amount in US market history. The cause was a research paper, not a product recall: [[deepseek]]'s open-weights [[deepseek-r1]] appeared to rival [[o1]] and [[gpt-5]]-class reasoning at a fraction of the reported training cost, and investors immediately questioned whether the industry's compute-spending assumptions still held. The episode became known as the [[deepseek-r1-shock-2025]].

## Where it came from

- Built by [[liang-wenfeng]]'s Hangzhou lab, itself a spinoff of a quantitative hedge fund
- Achieved strong results despite US export limits restricting access to [[nvidia-h100]] chips
- Directly challenged the narrative that only [[openai]], [[google]], and [[anthropic]] could realistically lead the frontier

## How the industry reacted

[[sam-altman]], [[demis-hassabis]], and [[jensen-huang]] all responded publicly within days. [[meta]]'s [[llama]] team and [[mistral-ai]] suddenly faced fiercer open-source competition, while [[hugging-face]] saw download traffic spike dramatically as developers rushed to try the new weights themselves.

## The bigger questions it raised

The shock intensified US–China AI rivalry, reopened core [[scaling-laws]] debates about whether efficiency can substitute for raw compute, and sharpened concerns about whether [[alignment]] and safety research can keep pace with capability — echoing worries voiced around [[hinton-nobel-2024]] and embedded in the ongoing [[eu-ai-act]] rulemaking.`,
  },
  {
    slug: "google-deepmind-merge-2023",
    name: "Google DeepMind Merge (2023)",
    type: "event",
    summary:
      "Google combines DeepMind and Google Brain into Google DeepMind, unifying its AI research under Hassabis.",
    tags: ["corporate", "2023", "google", "deepmind"],
    contentMarkdown: `For years, [[google]] ran two separate AI research empires that occasionally competed as much as they collaborated — Google Brain and the London-based [[deepmind]], acquired back in [[deepmind-acquired-2014]]. In 2023, with [[chatgpt-launch-2022]] still reverberating through the industry, Google finally combined them into a single organization: Google DeepMind, led by [[demis-hassabis]]. That reorganization is now known as the [[google-deepmind-merge-2023]].

## Why the timing wasn't a coincidence

- [[chatgpt-launch-2022]] and [[microsoft]]'s deepening [[openai]] alliance threatened Google's core search and cloud dominance directly
- Running parallel research teams had become a competitive liability rather than a source of internal healthy competition
- Unification was explicitly designed to ship [[gemini]] faster against [[gpt-4]] and [[claude]]

## Blending two very different cultures

The merge absorbed both organizations' research traditions under [[demis-hassabis]]'s leadership, though [[mustafa-suleyman]] had already left DeepMind years earlier for [[inflection-ai]] and later [[microsoft]].

## What it became

Google DeepMind is now the institutional umbrella for [[gemini]], for [[alphafold]]'s continuing scientific work, and for TPU-based training infrastructure — Google's consolidated answer to the competitive pressure created by [[openai-founded-2015]] and [[meta]]'s [[llama-open-weights-2023]].`,
  },
  {
    slug: "eu-ai-act",
    name: "EU AI Act",
    type: "event",
    summary:
      "European Union's comprehensive AI regulation establishing risk tiers and obligations for foundation models.",
    tags: ["regulation", "policy", "europe", "governance"],
    contentMarkdown: `While Silicon Valley labs raced to ship ever-larger models, European regulators spent years quietly drafting the first comprehensive legal framework anywhere in the world specifically for AI. The [[eu-ai-act]], finalized in 2024 and phased into force afterward, sorts AI systems into risk tiers, imposes real obligations on general-purpose and [[foundation-model]] providers, and outright bans certain practices like manipulative biometric surveillance.

## Who has to comply

- [[openai]] ([[chatgpt]], [[gpt-5]]), [[google]] ([[gemini]]), and [[anthropic]] ([[claude]]) all fall within its scope
- Extends to [[meta]]'s [[llama]] and even Chinese labs like [[deepseek]] and [[alibaba]] ([[qwen]]) if their models are deployed inside the EU
- Applies extraterritorially, similar to how GDPR reshaped global data practices years earlier

## The themes running through it

Transparency requirements, copyright provisions, biometric restrictions, and special "systemic risk" labels for the largest models mirror public [[alignment]] concerns long voiced by [[geoffrey-hinton]] and [[yoshua-bengio]]. Industry groups lobbied hard throughout the drafting process, with figures like [[jack-clark]] engaging directly on policy from inside a frontier lab.

## Its influence beyond Europe

The Act is already shaping US and UK policy conversations, proving that regulation is now a core variable — alongside [[scaling-laws]] and [[nvidia-h100]] compute — that every lab has to factor into how it ships [[o1]], [[deepseek-r1]], and multimodal tools like [[sora]] and [[dalle]].`,
  },
];

export const PLACES: Array<ProposedEntity> = [
  {
    slug: "san-francisco",
    name: "San Francisco",
    type: "place",
    summary:
      "Fog-shrouded Bay Area city that became the undisputed capital of the generative AI boom.",
    tags: ["place", "bay-area", "hub", "startups"],
    contentMarkdown: `Drive down a few blocks of San Francisco's Mission or SoMa districts and you'll pass the headquarters of an improbable share of the companies in this entire wiki. What had been a city better known for social media startups and ride-sharing apps became, almost overnight after [[chatgpt-launch-2022]], the undisputed capital of generative AI.

## Who calls it home

- [[openai]], the company that started the current AI wave, is headquartered here
- [[anthropic]] and [[anysphere]] (makers of [[cursor]]) both operate out of the city as well
- [[scale-ai]] and numerous smaller AI startups cluster in the same few neighborhoods

## Why the city, specifically

San Francisco already had deep venture capital networks, a dense supply of engineers from nearby [[stanford-university]] and Berkeley, and a cultural appetite for big, speculative technology bets — all conditions that made it the natural landing spot once large language models needed serious capital and talent fast.

## A city transformed twice

San Francisco had already been reshaped once by the smartphone and social-media era; the AI boom triggered a second wave of office leases, eye-watering compensation packages, and a fresh crop of ambitious founders chasing [[agi]] just a short walk from where [[sam-altman]] and [[ilya-sutskever]] first built [[chatgpt]].`,
  },
  {
    slug: "london",
    name: "London",
    type: "place",
    summary:
      "Home of DeepMind, the research lab whose King's Cross headquarters produced AlphaGo and AlphaFold.",
    tags: ["place", "europe", "deepmind", "research-hub"],
    contentMarkdown: `In an unassuming building near King's Cross station, a company founded in 2010 quietly built some of the most consequential AI systems of the decade — years before most of the world had heard the term "large language model." [[london]] is where [[deepmind]] took root, and it remains the intellectual home of Google's frontier AI research even after the company's acquisition by an American tech giant.

## Why DeepMind chose London

- Access to strong academic pipelines from UK universities and a distinct research culture from Silicon Valley
- Founders [[demis-hassabis]] and [[shane-legg]] built the lab explicitly around long-horizon scientific ambition rather than quick product cycles
- Remained a semi-independent research hub even after [[deepmind-acquired-2014]] brought [[google]]'s resources to bear

## What came out of that building

[[alphago]]'s historic 2016 match and [[alphafold]]'s protein-folding breakthrough were both developed here, proving a European lab could out-innovate much larger, better-funded American competitors on pure research ambition.

## London's role today

Even after the [[google-deepmind-merge-2023]] folded DeepMind into a larger Google AI structure under [[demis-hassabis]], London remains a genuine counterweight to the [[san-francisco]]-centric gravity of the rest of the AI industry — proof that frontier research doesn't have to happen in the Bay Area.`,
  },
  {
    slug: "toronto",
    name: "Toronto",
    type: "place",
    summary:
      "Canadian city where Geoffrey Hinton's lab kept neural networks alive through the field's coldest years.",
    tags: ["place", "canada", "deep-learning", "research-hub"],
    contentMarkdown: `Through the 1990s and 2000s, when most of the AI field had written off neural networks as a dead end, one university lab in [[toronto]] kept working on them anyway. [[geoffrey-hinton]]'s presence at the University of Toronto turned the city into an unlikely stronghold for deep learning during exactly the years it was least fashionable to study.

## A quiet hub with outsized influence

- The University of Toronto lab produced the AlexNet breakthrough at [[imagenet-alexnet-2012]], with [[ilya-sutskever]] as a co-author
- The Vector Institute for Artificial Intelligence later formalized the city's research strength
- [[aidan-gomez]], co-author of [[attention-is-all-you-need]], co-founded his own company, [[cohere]], in the city

## Why "Toronto" became shorthand in AI circles

Researchers sometimes half-jokingly refer to a "Toronto mafia" of AI talent — Hinton's students and collaborators who went on to shape [[openai]], [[google]] Brain, and countless startups, proof that a single sustained research bet in one city can ripple across the entire global industry for decades.

## Its place in the bigger story

Toronto sits alongside [[montreal]] as one of Canada's two great deep-learning hubs, together producing an outsized share of the researchers behind the [[turing-award-2018]] and the technical lineage running through [[transformer]] models used everywhere today.`,
  },
  {
    slug: "montreal",
    name: "Montreal",
    type: "place",
    summary:
      "Quebec city and home to Mila, Yoshua Bengio's influential AI research institute.",
    tags: ["place", "canada", "mila", "research-hub"],
    contentMarkdown: `Just a few hundred kilometers from [[toronto]], another Canadian city built its own deep-learning powerhouse around a different member of the same small founding generation. [[montreal]] is home to Mila, the Quebec AI Institute, where [[yoshua-bengio]] has spent decades advancing both the technical and safety sides of the field.

## What makes Mila distinct

- One of the largest academic deep-learning research concentrations in the world
- Closely tied to [[yoshua-bengio]]'s dual focus on foundational research and [[alignment]] advocacy
- Fed talent and ideas into the sequence-modeling and generative research that underpins today's [[transformer]] and [[diffusion-model]] work

## A different flavor of influence

Where [[toronto]]'s research culture fed heavily into industry labs, Montreal's Mila has stayed more consistently academic, with [[yoshua-bengio]] becoming one of the most outspoken advocates for AI safety governance, supporting frameworks like the [[eu-ai-act]] well before most of his peers.

## Part of a national story

Montreal and Toronto together explain why Canada, despite its much smaller tech industry than the US, produced two of the three [[turing-award-2018]] laureates and a disproportionate share of the researchers who shaped [[backpropagation]]-era deep learning into the [[foundation-model]] era we have today.`,
  },
  {
    slug: "beijing",
    name: "Beijing",
    type: "place",
    summary:
      "China's political and technological capital, home to major AI labs including Baidu and academic research hubs.",
    tags: ["place", "china", "ai-capital", "research-hub"],
    contentMarkdown: `Search engines, cloud platforms, and increasingly frontier AI labs all cluster in the same sprawling city that has served as China's political and technological center of gravity for decades. [[beijing]] anchors much of China's AI ambitions, hosting research labs, university programs, and corporate headquarters that compete directly with [[san-francisco]]'s dominance in the West.

## Who operates here

- [[baidu]], often described as China's Google, is headquartered in the city and develops its ERNIE model family
- Leading Chinese universities feed a steady pipeline of AI researchers into both domestic labs and Western companies
- Government AI policy and regulation largely originate from Beijing, shaping how companies across the country deploy models

## The bigger competitive picture

While [[deepseek]] made global headlines from Hangzhou and [[alibaba]] and [[bytedance]] operate primarily from other Chinese cities, Beijing remains the political center where national AI strategy gets set — directly affecting how companies navigate chip export controls on hardware like the [[nvidia-h100]].

## A counterweight to the West

Beijing's role in China's AI ecosystem mirrors what [[san-francisco]] represents in the US or what [[paris]] represents for European ambitions — a reminder that the [[foundation-model]] race is being run simultaneously across several very different political and cultural centers of gravity.`,
  },
  {
    slug: "paris",
    name: "Paris",
    type: "place",
    summary:
      "French capital and home to Mistral AI, Europe's most prominent open-weight frontier lab.",
    tags: ["place", "europe", "mistral-ai", "research-hub"],
    contentMarkdown: `While the loudest AI headlines came out of California, a small team of former DeepMind and Meta researchers quietly built Europe's most credible frontier AI lab in the heart of [[paris]]. The city has become a genuine hub for European AI ambition, anchored by [[mistral-ai]] and a broader push for continental "AI sovereignty."

## The lab that put Paris on the map

- [[mistral-ai]], founded by [[arthur-mensch]] in 2023, is headquartered in the city
- Positions itself as a third pole in the [[foundation-model]] race alongside US labs [[openai]] and [[anthropic]]
- Releases open-weight models that plug directly into the ecosystem shaped by [[llama-open-weights-2023]]

## Why location matters here

Being based in Paris rather than [[san-francisco]] puts Mistral closer to European regulators actively shaping the [[eu-ai-act]], and gives the company a natural pitch to European enterprises and governments wary of depending entirely on American cloud providers.

## A symbol as much as a headquarters

Paris now represents Europe's broader bet that it doesn't want to be a passive consumer of AI built entirely in the US or China — a position that puts [[mistral-ai]] in direct, deliberate contrast with both [[llama]]'s Silicon Valley origins and [[qwen]]'s roots in [[beijing]].`,
  },
  {
    slug: "stanford-university",
    name: "Stanford University",
    type: "place",
    summary:
      "Northern California university whose faculty and alumni — from Fei-Fei Li to Andrej Karpathy — shaped modern AI research.",
    tags: ["place", "academia", "research-hub", "silicon-valley"],
    contentMarkdown: `A short drive down the peninsula from [[san-francisco]] sits the university whose faculty and graduates seem to show up at the center of almost every major AI story of the last two decades. [[stanford-university]] built ImageNet, popularized the very term "[[foundation-model]]," and trained a striking number of the researchers now running frontier labs.

## The people who passed through

- [[fei-fei-li]] built ImageNet here, directly enabling the breakthrough at [[imagenet-alexnet-2012]]
- [[andrej-karpathy]] earned his PhD at Stanford under Li before helping found [[openai]]
- [[andrew-ng]] taught here before co-founding Google Brain and later popularizing AI education worldwide

## More than just a feeder school

Stanford's Institute for Human-Centered AI has become one of the most-cited sources for tracking industry trends, funding, and research output — a rare academic institution that manages to stay genuinely relevant to conversations happening inside [[openai]], [[google]], and [[anthropic]] in real time.

## Its gravitational pull on Silicon Valley

Stanford's proximity to [[san-francisco]] and the broader Bay Area venture capital ecosystem means its research doesn't stay academic for long — ideas developed on campus routinely become the technical or conceptual seeds behind products shipped by companies just a few miles away.`,
  },
];
