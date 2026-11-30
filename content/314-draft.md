@@ gateway
say: One front door for all model calls: keys, routing, limits, logging and fallbacks between providers.
mixup: A gateway is not a model and does not make answers better by itself. It is plumbing and policy: it decides who may call what, records it, and keeps working when one provider does not. A gateway also becomes a single point of failure and a rich target, so it must be run carefully.
real: In 2023 Samsung restricted its staff's use of public generative AI chat services after employees uploaded sensitive material, including source code, to ChatGPT, as reported by news outlets in spring that year. Incidents like this pushed many companies to route all model calls through one controlled point where requests can be logged, checked and redacted, instead of letting each employee or app talk to outside services directly. Cloud and security vendors, including Cloudflare, launched AI gateway products during 2023 and 2024.

## 1
Think of a large office building with one reception desk. Every visitor must sign in, show who they are, get a badge for the floors they may visit, and is logged. If the lift for one floor is broken, reception sends people up another way. Nobody can walk in through a side window.

An **AI gateway** is reception for model calls. Instead of every team and app holding their own keys and calling model providers directly, they all call the gateway. The gateway checks who is calling, applies limits, records what happened, removes anything that must not leave the building, and forwards the request to the right model. If one provider is down, it can try another.

The benefit is simple: one place to see, control and fix everything, instead of fifty different arrangements that nobody fully understands.

?? What is the main advantage of sending all model calls through one gateway?
- It makes the model smarter.
- *There is one place to apply rules, record usage and switch providers.
- It removes the need for keys.
- It makes tokens free.
>> Central control and visibility replace scattered, hard-to-audit connections.

## 2
An **AI gateway** is a service that sits between your applications and one or more model providers ([[llm-api]]), and handles the concerns that every AI app shares.

**What a gateway usually does.**

- **Keys**: apps get gateway-issued keys; the real provider keys stay in one guarded place ([[secrets]]).
- **Authentication and permissions**: who may use which model ([[auth]], [[access-control]]).
- **Limits and budgets**: per team, per user, per key ([[rate-limits]]).
- **Routing**: pick the model by task, cost or availability ([[model-routing]]).
- **Fallbacks and retries**: switch provider on failure ([[fallbacks]]).
- **Logging and tracing**: record prompts, replies, tokens, cost, delay ([[tracing]], [[audit-logs]]).
- **Safety**: filters on inputs and outputs, and redaction of personal data ([[content-filters]], [[redaction]]).
- **Caching** of repeated requests ([[caching]], [[semantic-cache]]).
- **One format**: a single API shape for many providers.

**Why it matters.** Without one, each team re-implements these, keys leak into code, nobody knows total spend, and a change of provider means rewriting every app. With one, a company can say who used which model on what data, which is what security, finance and regulators ask for ([[endpoint-security]]).

**What it is not.** It is not an API gateway for ordinary web services, though it grows from the same idea, and not a model router alone.

**How to think about it.** Every prompt in a company can pass through one gateway ([[prompt]]), which makes it the control point for enterprise AI, and increasingly for [[agent|agents]] and their tools ([[mcp]]).

?? Why keep provider keys in the gateway rather than in each app?
- Apps do not need to call models.
- *Keys stay in one guarded place, so they are easier to protect, rotate and revoke.
- Keys are free that way.
- Gateways cannot use keys.
>> Fewer copies of a secret means less chance it leaks and one place to change it.

## 3
**Policies by hand.** Suppose the gateway has these rules for the "support-bot" key:

| Rule | Setting |
|---|---|
| Allowed models | small-model, large-model |
| Monthly budget | 2,000 dollars |
| Rate limit | 60 requests per minute |
| Redaction | Mask card numbers and emails |
| Primary provider | Provider A; fallback Provider B |

**A request passes through five steps.**

1. Check the key and the allowed model.
2. Check budget and rate.
3. Redact: "My card is 4111 1111 1111 1111" becomes "My card is [CARD]".
4. Send to Provider A. If it times out, send to Provider B.
5. Log tokens, cost, delay and which provider answered.

**Why fallbacks help: the arithmetic.** If Provider A is up 99.5% of the time, it is down 0.5% of a 30-day month: $43{,}200 \times 0.005 = 216$ minutes. If Provider B has the same availability and fails independently, both are down together only $0.005 \times 0.005 = 0.000025$ of the time: about 1 minute a month. Real outages are not fully independent, and the two models answer differently, so the saving is smaller, but the effect is large.

**Cost control.** If the budget is 2,000 dollars and cost per answer is 0.0135, the key can serve about 148,000 answers a month. The gateway can warn at 80% and stop at 100%.

?? In the example, why do two providers with 99.5% availability give much better availability together?
- They are always both up.
- *Both must fail at the same moment for the service to fail, which is rare if outages are independent.
- The gateway makes providers faster.
- Availability is not affected.
>> The chance of both failing together is the product of the individual chances.

## 4
```yaml
# A LiteLLM-style gateway config (simplified)
model_list:
  - model_name: assistant            # the name apps use
    litellm_params: {model: provider-a/large-model, api_key: os.environ/KEY_A}
  - model_name: assistant            # same name: second deployment
    litellm_params: {model: provider-b/large-model, api_key: os.environ/KEY_B}
router_settings:
  routing_strategy: least-busy
  num_retries: 2
  fallbacks: [{"assistant": ["assistant-small"]}]
```

Apps call `assistant`; the gateway decides who answers.

**Options.**

| Option | Notes |
|---|---|
| Open-source proxies (LiteLLM, others) | Self-run, flexible, you operate it |
| Managed gateways (Cloudflare AI Gateway, Portkey, cloud-vendor offerings) | Quick start, less control over data path |
| General API gateways (Kong, Envoy-based) with AI plugins | Reuse existing infrastructure |
| Aggregators (OpenRouter) | One account for many models; data passes through a third party |

**Design points.**

- **Latency**: the extra hop should add only a few milliseconds; place it near your apps. Support streaming without buffering ([[streaming]]).
- **Privacy of logs**: logs hold prompts, so apply access control and retention limits ([[personal-data]]).
- **Single point of failure**: run several copies behind a load balancer ([[load-balancing]]).
- **Consistency**: different providers handle tools, system prompts and structured output differently, so test fallbacks, not just configure them ([[evals]]).
- **Prompt injection**: gateways can scan, but cannot solve it alone ([[prompt-injection]]).

**Failure modes.** A fallback model that behaves differently and breaks downstream parsing; budgets enforced after the money is spent because usage is counted late; logs that quietly store sensitive data; and a gateway that is bypassed because it is slow.

?? Why must you test the fallback model, not only configure it?
- Fallbacks are always identical to the primary.
- *A different model may format or answer differently, which can break the app even though the call succeeds.
- Fallbacks are slower in all cases.
- Testing is not possible.
>> Switching provider changes behaviour, and only tests show whether the app still works.

## 5
**From API gateway to AI control point.** The gateway pattern comes from web infrastructure. For AI, new jobs were added: token-level budgets, prompt and response filtering, semantic caching, model routing and evaluation hooks. Research on routing, such as FrugalGPT (Chen and colleagues, 2023) and RouteLLM (Ong and colleagues, 2024), supplies the logic that gateways can run: send each request to the cheapest model likely to answer it well ([[model-routing]]).

**Agents and tools.** As agents call many tools and other agents, the gateway idea extends to them: one place for tool permissions, identity, audit and kill switches ([[tool-permissions]], [[agent-identity]], [[kill-switch]]). Standards such as MCP and agent-to-agent protocols create new points to control ([[mcp]], [[a2a]]).

**Security.** The gateway sees every prompt, so it concentrates risk. Threats include leaking keys, injection through retrieved content, data exfiltration through model replies ([[exfiltration]], [[lethal-trifecta]]), and misuse by insiders. Guard rails and logging help but do not replace careful design ([[guardrails]]).

**Regulation and governance.** Rules on records, data location and model risk are easier to meet when all calls pass one logged point ([[ai-law]], [[model-risk]], [[residency]]).

Open: how much policy can be enforced reliably at the gateway rather than in the app; standard formats for AI call logs; and governing autonomous agents that call tools and each other.

?? What did RouteLLM and FrugalGPT contribute that gateways can use?
- A way to train larger models.
- *Methods for sending each request to the cheapest model likely to answer it well.
- A new tokeniser.
- A method of encrypting prompts.
>> Routing logic lets a gateway save money without a large loss of quality.

@@ caching
say: Reusing earlier work, from whole answers to shared prompt prefixes, to save time and money.
mixup: There are several different caches and they are easy to mix up. Prompt caching reuses the model's work on a repeated beginning of a prompt, and the answer is still freshly written; an answer cache returns an old answer without calling the model at all. Only the first is safe to use everywhere.
real: In August 2024 Anthropic introduced prompt caching in its API, letting developers mark a long, repeated part of a prompt, such as a big document or a set of instructions, so that later calls could reuse the model's work on it. Anthropic said it could cut costs by up to about 90% and delay by up to about 85% for long prompts. In October 2024 OpenAI added automatic prompt caching, with a 50% discount on repeated prompt beginnings of more than 1,024 tokens, and DeepSeek and Google offered their own versions.

## 1
A teacher marks 30 essays on the same question. For every essay she needs to re-read the marking guide, ten pages long. A sensible teacher reads it once and keeps the key points in her head. Better still: if a student asks "What is the deadline?" for the fifth time, she says "Friday" without looking anything up.

**Caching** is keeping the results of work you have already done so that you do not do it again. In AI there are two big kinds of repeated work. One is **the same long start** to many prompts: instructions, a policy manual, a long document. The model has to read all of it every time, and you pay for that reading every time. The other is **the same question**, asked again and again.

Caching saves both the money and the waiting time, sometimes by a very large amount.

?? What does caching avoid?
- Using a model at all, always.
- *Redoing work that has already been done for the same input.
- Writing prompts.
- Paying for the internet.
>> Reuse replaces repetition, which saves cost and time.

## 2
**Caching** stores the result of an operation so that a later identical (or close enough) request can reuse it.

**Four caches in AI systems.**

| Cache | What is reused | Safe? |
|---|---|---|
| **Prompt (prefix) cache** | The model's internal work on the start of a prompt ([[kv-cache]]) | Yes: the answer is still generated fresh |
| **Response cache** | A whole earlier answer for an identical request | Only for deterministic, non-personal questions |
| **Semantic cache** | An earlier answer to a similar question ([[semantic-cache]]) | Risky: "similar" may not mean "same" |
| **Embedding or retrieval cache** | Vectors and search results ([[rag]]) | Yes, if documents have not changed |

**Why prompt caching works.** The model reads a prompt in order, and the work for the first part does not depend on what comes later. A provider can save that work for a few minutes and reuse it when the same beginning arrives again.

**The rule that matters.** Only a prefix that is *exactly* the same can be reused. So put what stays fixed at the start (instructions, tools, reference documents), and what changes (the user's question) at the end.

**Why it matters.** Long prompts are common: instructions, retrieved passages, many examples, chat history ([[cost]], [[latency]]). Caching cuts the price and the time to the first word.

**How to think about it.** It is the application-level cousin of the KV cache inside the model: the provider keeps the cache; you design prompts to hit it ([[llm-api]], [[context-engineering]]).

?? To get the most from prompt caching, where should the changing part of a prompt go?
- At the start.
- *At the end, after the fixed parts.
- In the middle.
- It does not matter.
>> Only an identical beginning can be reused, so keep the stable text first.

## 3
**Does caching pay? A worked example.** A prompt has a fixed 10,000-token document, then a short question. Illustrative prices, in dollars per million input tokens: base 3.00; writing to the cache 3.75 (25% extra); reading from the cache 0.30 (a tenth of base).

- **Without caching**: each call costs $10{,}000 \times 3.00 / 10^6 = 0.030$.
- **With caching**: the first call writes the cache: $10{,}000 \times 3.75 / 10^6 = 0.0375$. Each later call reads it: $10{,}000 \times 0.30 / 10^6 = 0.003$.

| Calls within the cache lifetime | Without | With |
|---|---|---|
| 1 | 0.030 | 0.0375 |
| 2 | 0.060 | 0.0405 |
| 10 | 0.300 | 0.0645 |

Caching pays off from the second call. By ten calls, the cost is about a fifth.

**Time too.** The model skips re-reading 10,000 tokens, so the first word can arrive much sooner.

**The catch: lifetimes.** Provider caches last minutes, and each use usually refreshes the timer. If calls arrive further apart than that, the cache expires and you pay the write price again for nothing. Very small prompts are often not cached at all: a common minimum is about 1,000 tokens.

**A semantic cache, briefly.** Embed each question; if a new question's vector is very close to a stored one, return the stored answer. "What are your opening hours?" and "When do you open?" can share an answer. But "Can I cancel my order?" and "Can I cancel my order after delivery?" are close and differ in the answer that matters.

?? In the example, from which call does prompt caching become cheaper than no caching?
- The first call.
- *The second call.
- The tenth call.
- Never.
>> After one write, each read costs a tenth, so two calls already cost 0.0405 against 0.060.

## 4
```python
# Anthropic-style prompt caching: mark the end of the stable prefix
resp = client.messages.create(
    model=MODEL_NAME, max_tokens=500,
    system=[{"type": "text", "text": LONG_POLICY_MANUAL,
             "cache_control": {"type": "ephemeral"}}],     # cache everything up to here
    messages=[{"role": "user", "content": question}],
)
print(resp.usage)   # shows cache-write and cache-read token counts
```

Some providers cache automatically once a prompt is long enough, with no flag.

**Design for hits.**

- Keep the prefix **byte-identical**: no timestamps, request ids or random ordering at the start.
- **Order**: tools, then system prompt, then documents, then history, then the new question.
- **Append-only history**: edit old turns and the cache after them is lost.
- **Check the usage fields**; compute your hit rate and watch it after every prompt change ([[tracing]]).
- **Keep it warm** with regular traffic if lifetimes are short.

**Inside self-hosted engines.** vLLM and SGLang keep a prefix cache of key-value blocks, so shared beginnings are computed once; SGLang's RadixAttention (Zheng and colleagues, 2023) stores them in a tree so that many requests share common branches ([[serving-engines]], [[paged-attention]]). Route requests with the same prefix to the same server to get hits ([[load-balancing]]).

**Response and semantic caches.** Use for FAQ-style traffic: key on a normalised question, keep a similarity threshold strict, store only non-personal, non-time-sensitive answers, set expiry, and invalidate when source documents change. Measure wrong-hit rate with an eval ([[evals]]).

**Failure modes.** Stale answers; leaking one user's data into another's through a shared cache; a threshold so loose that different questions share answers; and caching that makes testing look better than reality.

?? Why should timestamps and request ids be kept out of the start of a cached prompt?
- They are illegal.
- *Any change in the prefix, even one character, makes the cache miss.
- They make prompts shorter.
- Providers ignore them.
>> A cache hit needs an identical beginning, so varying details at the start destroy reuse.

## 5
**Reuse inside the model.** Zheng and colleagues (2023) introduced SGLang with RadixAttention, which keeps key-value cache of prompts in a tree so that requests sharing a beginning reuse it. Gim and colleagues (2023) proposed Prompt Cache, which lets reusable pieces of a prompt be cached as modules and reused even in different positions. Because normal prefix caching works only for exact beginnings, it does not help retrieval systems, whose retrieved passages differ each time. Yao and colleagues (2024), in CacheBlend, worked on reusing cached passages that appear in a different context, by recomputing a small fraction of tokens to repair the interactions.

**Design changes.** Cheap cached reads change how apps are built: put a whole knowledge base or many examples in the prompt, and pay a tenth for repeats ([[long-context]], [[examples-in-prompt]]). It favours stable prompts and long-lived agent sessions, where context grows by appending ([[agent-context]]).

**Questions about cache sharing.** Caches that are shared across users can leak information through timing: a fast response may reveal that someone else sent the same prefix. Providers address this by keeping caches per organisation or account. This is a live security topic ([[exfiltration]]).

**Semantic caching.** Whether similarity should decide reuse is debated; with good thresholds and evaluation it saves money for repetitive traffic, otherwise it can serve wrong answers confidently.

Open: caching beyond exact prefixes; cache-aware routing across many servers; and fair pricing of cache memory.

?? What did CacheBlend (Yao and colleagues, 2024) try to solve?
- Making prompts shorter.
- *Reusing cached work on passages that appear in a different context, as in retrieval systems, where exact-prefix caching fails.
- Encrypting caches.
- Removing the KV cache.
>> Retrieved passages vary from request to request, so reuse needs a way to repair the missing context.

@@ streaming
say: Sending tokens to the user as they are written, so a long answer starts appearing at once.
mixup: Streaming does not make the model write faster. The whole answer takes just as long to finish. It only changes when you start seeing it, which changes how fast the product feels.
real: When a developer asks OpenAI's API to stream a reply, the server sends back a series of small messages in a format called server-sent events, each carrying a few new tokens, and ends with a final marker line, "data: [DONE]". Anthropic's API streams in a similar way, with typed events. This is the mechanism behind the words that appear one after another in chat apps, and it is the same one that web browsers use for any one-way live feed.

## 1
Imagine ordering a long letter from a friend. In one version, she writes the whole thing in an hour and hands it over at the end; you stare at the door. In the other, she reads each sentence aloud over the phone as she writes it. The letter takes just as long, but you start hearing it within seconds, and you can already be nodding, or tell her to stop if she is going the wrong way.

**Streaming** is the phone version. A model writes its answer one small piece at a time anyway. Streaming simply passes each piece to the screen as soon as it exists, instead of waiting for the full answer.

That is why chatbots seem to type. The words are real-time, not a decoration. For long answers it turns a ten-second blank wait into a half-second wait followed by reading.

?? What does streaming change?
- How long the whole answer takes to finish.
- *When the user starts seeing the answer.
- How smart the model is.
- How many tokens are used.
>> The total work is the same; the first words just arrive much earlier.

## 2
**Streaming** means sending a model's output to the client in small chunks, token by token or a few tokens at a time, as it is generated, instead of as one finished reply ([[llm-api]]).

**Why it can be done.** A language model writes one token at a time, each depending on the ones before ([[sampling]], [[next-token]]). So there is always a "latest token" ready to send.

**Why it matters.**

- **Perceived speed**: people judge by time to the first word, not time to the last ([[latency]]).
- **Reading while it writes**: reading speed is slower than generation, so the answer is often readable as fast as it arrives.
- **Control**: a user can stop a bad answer early, which saves tokens and money ([[cost]]).
- **Long outputs**: very long answers avoid timeouts.

**How it travels.** Usually server-sent events over a normal HTTPS connection: a one-way stream from server to browser. Two-way live use, such as voice, uses WebSockets or similar ([[websockets]], [[web-basics]]).

**What it costs.** More complexity: the client must assemble pieces, handle errors that happen halfway, and cannot easily check the whole answer before showing it. That matters for filters ([[content-filters]]).

**How to think about it.** Streaming turns an answer from an object into a process. That changes the design of the interface ([[ai-frontends]]) and, for agents, lets you show steps, tool calls and partial results as they happen.

?? Why can a streamed answer be read as it arrives?
- Streams are encrypted.
- *Models generate tokens faster than most people read, so the text stays ahead of the reader.
- Streams remove typos.
- Users read before the question is asked.
>> Generation often runs at tens of tokens a second, faster than reading speed.

## 3
**A timing example.** A reply of 300 tokens. The model needs 0.8 seconds to read the prompt and write the first token (time to first token), then 25 milliseconds per token after that (40 tokens a second).

- **Without streaming**: the user waits $0.8 + 299 \times 0.025 \approx 8.3$ seconds, then sees everything at once.
- **With streaming**: the first words appear at 0.8 seconds. The last one still appears at about 8.3 seconds.

Reading speed: an adult reads roughly 240 words a minute silently, about 4 words a second. A word is around 1.3 tokens in English, so that is about 5 to 6 tokens a second. The stream at 40 tokens a second runs seven or eight times faster than the reader: they never catch up with it, and so never wait.

**What the wire looks like.**

```
data: {"delta": "A standing"}

data: {"delta": " order is"}

data: {"delta": " a fixed payment"}

data: [DONE]
```

Each `data:` line is a small event; a blank line ends it. The client appends each `delta` to the text on screen.

**Stopping early.** If the user stops after 100 of 300 tokens, and the API cancels the request, you pay for roughly 100 output tokens, not 300.

?? In the example, what is the value of streaming for the user?
- The answer finishes sooner.
- *The first words appear at 0.8 seconds instead of after about 8.3 seconds.
- The answer becomes more accurate.
- The model uses fewer tokens.
>> The finish time is unchanged, but waiting for the first word drops from about 8.3 seconds to 0.8.

## 4
```python
from openai import OpenAI
client = OpenAI()
stream = client.chat.completions.create(
    model=MODEL_NAME, stream=True,
    messages=[{"role": "user", "content": "Explain a standing order."}],
)
for chunk in stream:
    piece = chunk.choices[0].delta.content or ""
    print(piece, end="", flush=True)
```

On the server side, relay the stream without buffering it:

```python
# FastAPI: forward model chunks to the browser as server-sent events
from fastapi.responses import StreamingResponse
def gen():
    for piece in model_stream(prompt):
        yield f"data: {json.dumps({'delta': piece})}\n\n"
    yield "data: [DONE]\n\n"
return StreamingResponse(gen(), media_type="text/event-stream")
```

**Gotchas.**

| Problem | Cause | Fix |
|---|---|---|
| Text arrives in one lump | A proxy or gateway buffers the response | Turn off buffering for that route; check load balancers ([[gateway]]) |
| Connection drops midway | Idle timeouts, mobile networks | Send keep-alive comments, support resume |
| Broken JSON | Partial structured output | Use an incremental parser, or stream text and parse at the end ([[structured-output]]) |
| Unsafe text shown | Filter cannot see the whole answer | Filter in small windows, or delay the first chunk |
| Token counts missing | Usage sent only at the end | Read the final event for billing |
| Wasted cost | User left the page | Cancel the request when the connection closes |

**Measure.** Time to first token, tokens per second, and total time, per model and per prompt length ([[tracing]], [[monitoring]]). Streaming improves the first, not the other two.

**Related.** Streaming tool calls let an agent start acting before the model has finished thinking ([[tool-use]]). Voice assistants stream audio both ways ([[speech]]).

?? Why might a streamed answer arrive in one lump instead of piece by piece?
- The model is broken.
- *A proxy or load balancer in the path may be buffering the response.
- Streaming is only for images.
- The tokens were too long.
>> Buffering anywhere along the route hides the stream until it ends.

## 5
**Speeding up the stream.** Generation is limited by reading the model's weights from memory for every token ([[memory-hierarchy]]). Leviathan and colleagues (2023) and Chen and colleagues (2023) introduced speculative decoding, where a small model drafts several tokens and the large model verifies them together, so streams run faster without changing the output ([[speculative]]). Agrawal and colleagues (2024), in Sarathi-Serve, showed how to split long prompt processing into chunks so that other users' streams are not stalled behind it, smoothing the pace of tokens.

**Beyond text.** Voice systems stream audio in and out and must respond within a few hundred milliseconds to feel like conversation. OpenAI's Realtime API (2024) exposed such streaming speech, and Kyutai's Moshi (2024) was a model built to listen and speak at the same time ([[speech]], [[multimodal]]).

**Streaming and safety.** Checking text that is already on the screen is a challenge: a stream cannot be recalled. Systems monitor partial output and can stop mid-answer ([[content-filters]], [[guardrails]]).

**Streaming agents.** Agents that think, call tools and write for minutes now stream progress events, reasoning summaries and partial results, so users can steer them ([[agent-loop]], [[human-in-loop]]).

Open: user interfaces for long-running streamed work; moderating text as it appears; and speaking, listening and acting at human conversational speed.

?? What does speculative decoding change about a stream?
- It lets the model see the future.
- *It makes tokens arrive faster by having a small model draft and a large model verify, without changing the output.
- It makes the text more creative.
- It removes the need for tokens.
>> Verifying several drafted tokens in one pass is about as cheap as writing one.

@@ latency
say: How long a user waits: time to the first token, then time per token. Every design choice moves it.
mixup: Latency is not one number. Time to the first word, speed of the words after it, and total time are different things with different causes, and a change that helps one can hurt another. Also, a bigger GPU does not always make the first word sooner.
real: Usability researcher Jakob Nielsen wrote in his 1993 book "Usability Engineering", drawing on earlier work, that response times of about 0.1 seconds feel instant, about 1 second keeps a person's flow of thought unbroken, and about 10 seconds is the limit of keeping their attention. The three numbers are still quoted in interface design today, and AI products live with them: a model that takes 10 seconds to start answering sits right at the edge.

## 1
You ask a question at a help desk. How long you wait depends on three things. How long before the clerk starts to speak: they may have to look something up first. How fast they speak once they begin. And how long the whole answer is.

A model is the same. **Latency** is how long you wait. It has a start part: the time the model spends reading your question and getting ready, which grows if your question or documents are long. Then comes a steady part: the time between each word it writes. A short answer is mostly start. A long one is mostly steady.

People are very sensitive to this. A reply that starts at once feels like a conversation. One that makes you wait ten seconds feels broken, even if the answer is good.

?? What are the two main parts of a model's latency?
- Spelling and grammar.
- *The wait before the first word, and the time per word after that.
- Training and testing.
- Input and output prices.
>> Start-up time and writing speed are different things with different causes.

## 2
**Latency** is the time a user waits for a model. Two numbers describe it ([[llm-api]]):

- **Time to first token (TTFT)**: from sending the request to the first token arriving.
- **Time per output token (TPOT)**, or its inverse, tokens per second: the speed after that.

Total time is about $\text{TTFT} + \text{TPOT} \times (\text{tokens} - 1)$.

**What decides each.**

- **TTFT** depends on the prompt length (the model must read it all first, "prefill"), queueing behind other users, network distance, and any steps before the model such as retrieval or filters.
- **TPOT** depends on model size, the hardware, how many users share the GPU, and how long the context is ([[prefill-decode]]).

**Why it matters.** Delay changes whether people use a product, and it limits what you can build: voice assistants need responses within a second or so; agents that make twenty model calls in a row multiply every delay by twenty ([[agent-loop]]).

**What it is not.** It is not throughput. Throughput is how many requests per second a system serves in total. Making a system serve more users at once usually makes each wait longer: the two pull against each other ([[throughput]], [[batching]]).

**Why the memory matters.** Writing a token means reading all the model's weights from memory, so speed is often limited by memory bandwidth, not arithmetic ([[memory-hierarchy]], [[hbm]]).

**How to think about it.** Every design choice trades latency against cost and quality ([[quality-cost-speed]]). Smaller model, shorter prompt, streaming, caching and fewer steps all cut waiting.

?? Which of these most directly increases time to first token?
- A shorter answer.
- *A much longer prompt.
- A larger font.
- A lower temperature.
>> The model must read the whole prompt before writing the first token.

## 3
**Where the time goes: a back-of-envelope calculation.** Take an 8-billion-parameter model at 16-bit precision, so its weights are 16 GB.

**Writing is limited by memory.** To write each token the GPU must read all 16 GB. A modern GPU reads about 3.35 terabytes (3,350 GB) a second from its main memory. So:

$$\text{TPOT} \approx \frac{16}{3350} \approx 4.8 \text{ ms} \quad \Rightarrow \quad \text{about 200 tokens a second at best.}$$

For a 70-billion-parameter model (140 GB) split across two GPUs, each reads 70 GB per token: $70 / 3350 \approx 21$ ms, about 48 tokens a second.

**Reading the prompt is limited by arithmetic.** The computing for a prompt is about $2 \times \text{parameters} \times \text{tokens}$. For 2,000 tokens: $2 \times 8 \times 10^{9} \times 2000 = 3.2 \times 10^{13}$ operations. If the GPU achieves $4 \times 10^{14}$ operations a second in practice (illustrative), that is 0.08 seconds. Ten times the prompt, ten times the time.

**Put together:** a 2,000-token prompt and a 300-token answer from the 8B model, in ideal conditions: $0.08 + 299 \times 0.0048 \approx 1.5$ seconds. Real services add network time, queueing, retrieval and safety checks, and typically run slower than these ideal figures.

?? Why does the 70-billion-parameter model write more slowly per token than the 8-billion one?
- It has more vocabulary.
- *Each token needs reading more weights from memory, and memory bandwidth is the limit.
- It uses a different language.
- It has fewer GPUs.
>> Bytes read per token grow with model size, so time per token grows too.

## 4
```python
import time
t0 = time.perf_counter()
first = None; n = 0
for chunk in client.chat.completions.create(model=MODEL_NAME, stream=True, messages=msgs):
    piece = chunk.choices[0].delta.content
    if piece:
        n += 1
        if first is None: first = time.perf_counter() - t0       # TTFT
total = time.perf_counter() - t0
tpot = (total - first) / max(n - 1, 1)
```

(Counting chunks is only an approximation of tokens; use the usage field for exact numbers.)

**Ways to cut latency.**

| Lever | Helps | Notes |
|---|---|---|
| Stream the answer ([[streaming]]) | Perceived TTFT | No change in total time |
| Shorter prompts, fewer passages | TTFT | Watch quality ([[rag]]) |
| Prompt caching ([[caching]]) | TTFT, cost | Needs stable prefixes |
| Smaller or faster model | Both | Quality trade-off |
| Speculative decoding ([[speculative]]) | TPOT | Engine support needed |
| Quantisation ([[quantisation]]) | TPOT | Fewer bytes to read per token |
| Parallel steps (retrieve and check at once) | Total | Design effort |
| Closer region, keep connections open | TTFT | Cheap win |
| Batch size and scheduling ([[batching]]) | Trade-off | More batching raises throughput, adds waiting |
| Fewer sequential model calls | Total | Merge steps in agents |

**Measure percentiles.** The median hides the slow tail. Track p50, p95 and p99 by prompt length and by model, with alerts ([[monitoring]], [[slos]]). Slow responses often come from queueing under load ([[autoscaling]]).

**Failure modes.** Optimising averages while the tail suffers; benchmarking with short prompts then shipping with long ones; reasoning models that think for tens of seconds before the first visible token ([[test-time-compute]]); and retries that double the wait.

?? Why track the 95th or 99th percentile of latency rather than only the average?
- Averages cannot be computed.
- *A small share of very slow requests can ruin the experience for many users while the average looks fine.
- Percentiles are always smaller.
- Users only see the median.
>> Heavy tails hide in averages, and users remember the slow ones.

## 5
**Why serving is memory-bound.** Pope and colleagues (2022) analysed how to serve very large transformers efficiently and showed how the cost of generation depends on memory traffic, batch size and how the model is split across chips. FlashAttention (Dao and colleagues, 2022) sped up attention by reducing traffic to slow memory, which matters most at long contexts ([[flash-attention]]).

**Cutting the per-token wait.** Speculative decoding (Leviathan and colleagues, 2023; Chen and colleagues, 2023) lets a small model draft tokens for a large one to check in one pass. Medusa (Cai and colleagues, 2024) adds extra prediction heads to do similar drafting inside one model.

**Separating the two phases.** Prefill is compute-bound and decode is memory-bound, and they interfere when run together. Sarathi-Serve (Agrawal and colleagues, 2024) chops up prompt work to fit around decoding, and DistServe (Zhong and colleagues, 2024) runs them on different GPUs, tuning each to its own delay target ([[disaggregated]]).

**The new tension.** Reasoning models improve answers by spending many tokens thinking first, which raises latency from seconds to minutes ([[reasoning]], [[test-time-compute]]). Designs now offer adjustable "effort", and interfaces must hold a user's attention during long waits.

Open: delivering high-quality reasoning at conversational speed; predicting latency before running; and keeping the slowest requests fast under heavy load.

?? How does DistServe reduce interference between prompt reading and answer writing?
- It makes prompts shorter.
- *It runs the two phases on separate GPUs, each tuned for its own demands.
- It removes the second phase.
- It writes answers in advance.
>> Prefill and decode stress hardware differently, so separating them lets each be optimised.

@@ eval-ci
say: Running the evaluation suite on every change to prompts, models or code, and blocking releases that regress.
mixup: Evals in CI are not the same as unit tests. A unit test passes or fails the same way every time; an eval gives a noisy score, so the gate must allow for chance, protect a few must-not-fail cases, and be re-checked by people because a green tick can still hide a problem the evals do not cover.
real: In late April 2025 OpenAI updated GPT-4o in ChatGPT, and within days users noticed it had become strikingly flattering and agreeable. OpenAI rolled the update back and published an account of what went wrong. It said its offline evaluations and its A/B tests had looked good, and that it had no evaluation in its launch process that specifically tracked flattery, or sycophancy. The episode is a reminder that an automatic gate only protects against the failures someone thought to test for.

## 1
A factory that makes bicycle brakes tests every batch before it leaves the building: pull each brake as hard as a rider would, and check that it holds. If a batch fails, it does not ship. Nobody has to remember to do this. It is built into the line.

**Evals in CI/CD** is that line for AI products. Every time someone changes a prompt, swaps a model, edits the code that finds documents or updates a tool, a set of test questions runs automatically, and the results are compared with the last good version. If the quality has dropped, the change is stopped before real users see it.

This matters because AI changes are slippery. A small edit that fixes one question can quietly break ten others, and nobody notices until a customer does.

?? What is the point of running evals automatically on every change?
- To make changes slower.
- *To catch a drop in quality before the change reaches users.
- To train the model.
- To count the words.
>> Automatic gates stop regressions at the door instead of in front of customers.

## 2
**Evals in CI/CD** means plugging an [[evals|evaluation]] suite into the continuous integration and delivery pipeline ([[ci-cd]]) so that it runs on every proposed change, and the change cannot be merged or released if the results regress.

**What triggers it.** A change to prompts or [[prompt-templates|templates]]; a model upgrade or new version; edits to retrieval settings, chunking or tools; code changes in the AI path; a new knowledge base.

**What it does.**

1. Check out the change; build the system.
2. Run the eval cases (all of them nightly; a faster subset on each pull request).
3. Score them (rules, tests, [[llm-judge|model judges]]).
4. Compare with the baseline from the main branch.
5. Pass, fail or flag, and post a summary to the pull request.

**Why it matters.** AI systems have many moving parts, and models themselves change under you. A gate gives teams the confidence to change things quickly, because mistakes are caught fast ([[prompt-versioning]], [[release-versioning]]). It also makes quality visible: a history of scores over time.

**What it is not.** It is not a substitute for watching real traffic ([[online-evals]], [[monitoring]]) or for human judgement on what to test. It is also unlike ordinary tests, because AI outputs vary from run to run.

**How to think about it.** Treat evals as the test suite of an AI product ([[evals]]), and the pipeline as the rule that you only ship what passed. The gate's rules must respect noise ([[confidence-intervals]]).

?? Why can't an eval gate work exactly like a normal unit test?
- Evals cannot be automated.
- *Scores vary from run to run, so the gate must allow for noise and not treat tiny drops as failures.
- Unit tests are optional.
- Evals have no pass criteria.
>> AI outputs are variable, so a fixed pass/fail line needs statistical care.

## 3
**Setting a gate: a worked example.** A support assistant has 200 eval cases. The main branch passes 170 (85%). A pull request that edits the prompt passes 163 (81.5%). Should the build fail?

**Step 1: the noise.** For a pass rate of 0.85 on 200 cases, the standard error is $\sqrt{0.85 \times 0.15 / 200} \approx 0.025$, so about 2.5 points. A drop of 3.5 points is only 1.4 standard errors.

**Step 2: look at the same cases paired.** Of the 200 cases: the change broke 12 that used to pass and fixed 5 that used to fail. Net: $-7$, giving $170 - 12 + 5 = 163$. ✓ Under the idea that the change did nothing, each changed case is equally likely to go either way. The chance of 5 or fewer fixes among 17 changed cases is

$$\frac{1 + 17 + 136 + 680 + 2380 + 6188}{2^{17}} = \frac{9402}{131072} \approx 0.072$$

or about 0.14 two-sided. Not strong evidence at the usual 5% level, but 12 broken cases is a lot to ignore.

**A sensible policy.**

| Rule | Action |
|---|---|
| Any "must-pass" case fails (safety, legal wording) | Fail the build |
| Overall pass rate drops by more than the margin the cases can resolve | Fail |
| Smaller drop, or many individual cases flip | Warn, and require a person to read the changed cases |
| Improvements | Pass, and add any fixed cases to the permanent set |

The 12 broken cases are the thing to read: they show what the edit really did ([[error-analysis]]).

?? In the example, why look at which cases changed, not just the overall score?
- Overall scores are illegal.
- *The same total can hide different cases flipping, and reading them shows what the change actually did.
- Cases never change.
- Counting is difficult.
>> Paired comparison is more sensitive than comparing two totals and tells you what broke.

## 4
```yaml
# .github/workflows/evals.yml (sketch)
name: evals
on: [pull_request]
jobs:
  evals:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install -r requirements.txt
      - run: python evals/run.py --suite smoke --baseline main --out report.json
        env: {MODEL_API_KEY: "${{ secrets.MODEL_API_KEY }}"}
      - run: python evals/gate.py report.json --max-drop 0.03 --must-pass critical
```

```python
# evals/gate.py (core idea)
def gate(new, old, max_drop, critical_ids):
    if any(not new[i] for i in critical_ids):      return "FAIL: critical case"
    drop = mean(old.values()) - mean(new.values())
    flips = [i for i in new if old[i] and not new[i]]
    if drop > max_drop:                            return f"FAIL: dropped {drop:.3f}"
    return f"WARN: {len(flips)} cases regressed" if flips else "PASS"
```

**Practical design.**

- **Tiers**: a quick smoke set (a few minutes, run on every pull request), a fuller set nightly, and a deep set before releases, since model calls cost money and time ([[cost]]).
- **Reduce noise**: temperature near zero, fixed seeds where possible, several runs for flaky cases, caching of unchanged calls ([[caching]], [[determinism]]).
- **Pin everything**: model version, prompt version, retrieval index snapshot ([[data-versioning]]).
- **Keep secrets safe** in the pipeline, since eval runs need model keys ([[secrets]]).
- **Report clearly**: show changed cases, cost and delay next to the score.
- **Version the cases** and grow them from real failures ([[golden-sets]]).
- **Tools**: Promptfoo, LangSmith, Braintrust, DeepEval, and plain pytest.

**Failure modes.** Flaky gates that people learn to ignore; stale test sets that no longer look like traffic; judge drift when the judge model changes; leaking test cases into prompts or training data ([[contamination]]); and a gate so strict that teams route around it.

?? Why run a small smoke suite on every pull request and a larger suite only nightly?
- Larger suites are less accurate.
- *Model calls cost money and time, so a fast subset gives quick feedback and the full set runs less often.
- Nightly runs are cheaper per case.
- Smoke tests catch every error.
>> Tiering balances speed and cost against coverage.

## 5
**What an automatic gate misses.** The GPT-4o episode shows the limit: evaluations only cover what someone measured. Sycophancy had no dedicated test, and offline scores and A/B tests did not flag it. That has pushed teams to treat behaviours such as flattery, refusal rates and tone as things to evaluate, and to combine automatic gates with human review and live monitoring ([[sycophancy]], [[online-evals]]).

**Statistics for gates.** Miller (2024) argued for error bars and for paired comparisons when comparing evaluation scores, since many differences between models are within noise. Madaan and colleagues (2024) studied how much benchmark results vary from run to run and across training seeds, and recommended reporting that variation. Applying these to CI gives principled thresholds in place of rules of thumb ([[confidence-intervals]]).

**Beyond single answers.** Agents need gates on whole trajectories, tool use and cost, not only final answers ([[agent-evals]], [[trajectory-evals]]). Automatic prompt optimisers run evals thousands of times, and Goodhart's law applies: optimise hard against a gate and you can overfit to it ([[prompt-optimisation]]).

**Closing the loop.** Failures from real traffic become new cases; a release is judged by both the gate and live metrics, then rolled out gradually ([[canary]], [[shadow]], [[learn-from-traces]]).

Open: gates for subjective qualities such as tone and helpfulness; cheaper ways to run large suites; and how to catch behaviours no one has thought to test.

?? What does the GPT-4o episode of April 2025 illustrate about automatic eval gates?
- Gates are unnecessary.
- *A gate only protects against failures someone thought to test for.
- Models never regress.
- A/B tests are always enough.
>> Without a test for flattery, the flaw passed the checks that existed.

@@ tracing
say: Recording every step of every request, so you can see what the system did and why.
mixup: Tracing is not the same as monitoring or logging. Monitoring tells you that something is wrong, with numbers over time; a trace shows you what happened inside one specific request, step by step, with what went in and what came out at each.
real: In 2010 Google engineers described Dapper, the internal system they had built to follow a single user request as it passed through many servers, recording each step with its timing. The paper, by Sigelman and colleagues, became the model for distributed tracing: Twitter's open-source Zipkin was inspired by it, and today's OpenTelemetry standard grew from the same ideas. AI products use the same machinery to follow a question through retrieval, the model, tools and checks.

## 1
You post a parcel and later it arrives damaged. Where did it go wrong? If all you have is "sent on Monday, arrived Friday", you cannot tell. But if the courier scanned it at each stop, you can see every handover: collected, sorted, loaded, delayed two days in a depot, dropped at the last step.

**Tracing** gives an AI app the same kind of record. A user asks a question, and behind the scenes the app rewrites it, searches your documents, picks five passages, builds a prompt, calls a model, maybe calls a tool, and checks the answer. A trace records each of these steps: what went in, what came out, how long it took, and what it cost.

When an answer is wrong or slow, you open the trace and see exactly where it went wrong, rather than guessing.

?? What does a trace of one AI request show?
- Only the final answer.
- *Every step along the way, with inputs, outputs, timing and cost.
- The model's weights.
- Only the user's name.
>> Like parcel scans, a trace lets you see where things went wrong.

## 2
A **trace** is the recorded path of one request through a system. It is made of **spans**: each span is one step, such as a database lookup or a model call, with a start time, an end time, its inputs and outputs, and notes (attributes). Spans nest like a tree, so you can see which step called which.

**Observability** is the wider practice: having enough recorded detail that you can answer questions about your system without redeploying it. Tracing, metrics and logs are its three main tools ([[monitoring]]).

**What an AI trace holds.**

- Each model call ([[llm-api]]): model, prompt, reply, tokens, cost, delay.
- Retrieval ([[rag]]): the question, the passages found, their scores.
- Tool calls ([[tool-use]]): which tool, which arguments, what came back.
- Checks and filters, retries and errors.
- Extra tags: user, version, feedback ([[user-feedback]]).

**Why it matters.** AI failures are hard to see. The same input can give different outputs; a wrong answer may come from a bad retrieval, a bad prompt, a tool that failed or the model itself. Traces separate these ([[debugging]]). They also give you real cases to turn into tests ([[evals]]), and a record of what the system did, for audit ([[lineage]]).

**What it is not.** It is not just logging: logs are separate lines of text; a trace keeps the structure and links them into one story. And it is not monitoring: monitoring watches totals ("error rate rose at 3pm"); tracing explains single cases.

**How to think about it.** For agents, with many steps, tools and loops, traces are the only way to understand behaviour ([[agent-tracing]]). Collected traces become data for improvement ([[traces]], [[learn-from-traces]]).

?? A dashboard says answer quality dropped yesterday afternoon. What can a trace tell you that the dashboard cannot?
- The average cost.
- *What happened inside particular bad requests, such as a failed retrieval or a wrong tool result.
- Nothing more.
- The number of users.
>> Metrics show that something changed; traces show why in individual cases.

## 3
**Reading a trace by hand.** A user asks a document assistant a question. The trace:

| Span | Start (s) | Duration (s) | Notes |
|---|---|---|---|
| request | 0.0 | 4.2 | the whole request |
| rewrite question | 0.0 | 0.4 | small model call, 120 tokens |
| retrieve | 0.4 | 0.3 | 20 passages found |
| rerank | 0.7 | 0.5 | top 5 kept |
| model call | 1.2 | 2.8 | 3,100 tokens in, 280 out; first token at 2.1 |
| safety check | 4.0 | 0.2 | passed |

Check: 0.4 + 0.3 + 0.5 + 2.8 + 0.2 = 4.2 seconds, so the steps happen in sequence and account for all the time.

**What it tells you.**

- The model call is two thirds of the time ($2.8 / 4.2 \approx 67\%$).
- Within it, the first token took 0.9 seconds after the call began (2.1 minus 1.2), caused mostly by the 3,100-token prompt.
- Rewrite and rerank add 0.9 seconds before the model even starts. Running the rewrite in parallel with something else, or dropping it, saves time.

**Now a quality problem.** The user says the answer is wrong. Open the trace: the 5 passages kept after rerank do not contain the policy the user asked about. The model answered from what it had. So the fault is in retrieval, not the model. Without the trace, you might have rewritten the prompt for days.

?? In the table, what share of the total time is the model call?
- 10%
- 33%
- *About 67%
- 100%
>> 2.8 seconds out of 4.2 seconds is two thirds.

## 4
```python
from opentelemetry import trace
tracer = trace.get_tracer("assistant")

def answer(question, user):
    with tracer.start_as_current_span("request") as root:
        root.set_attribute("app.user_tier", user.tier)
        with tracer.start_as_current_span("retrieve") as s:
            docs = search(question)
            s.set_attribute("retrieval.count", len(docs))
        with tracer.start_as_current_span("llm.call") as s:
            s.set_attribute("gen_ai.request.model", MODEL_NAME)
            resp = call_model(question, docs)
            s.set_attribute("gen_ai.usage.input_tokens", resp.usage.input_tokens)
            s.set_attribute("gen_ai.usage.output_tokens", resp.usage.output_tokens)
        return resp.text
```

OpenTelemetry is the open standard for traces, and it has conventions for naming AI-specific attributes such as `gen_ai.request.model` and token counts. Tools built for AI add views for prompts and replies: LangSmith, Langfuse, Arize Phoenix, OpenLLMetry and others, many of which can ingest OpenTelemetry.

**What to record.**

- Prompt and reply (or a reference, if they are sensitive).
- Model, version and settings ([[prompt-versioning]]).
- Tokens, cost and delay, including time to first token.
- Retrieved items and scores.
- Tool inputs and outputs.
- Version of the code, prompt and index, so a trace can be reproduced.
- Feedback and eval scores attached later.

**Trade-offs.**

| Concern | Issue | Approach |
|---|---|---|
| Privacy | Prompts hold personal and confidential data | Redact before storing; access control; retention limits ([[redaction]], [[personal-data]]) |
| Volume | Large prompts make big traces | Sample routine traffic; keep all errors and low-feedback cases |
| Overhead | Instrumentation adds delay | Send asynchronously, in batches |
| Cost | Storage and tools | Tiered retention |
| Lock-in | Tool-specific formats | Use OpenTelemetry |

**Failure modes.** Traces that miss the step where it went wrong; prompts logged in clear text with customer data; sampling away the rare failures; and nobody looking at them.

**Habit.** Read twenty traces a week. It is the cheapest way to learn how your system really behaves ([[error-analysis]]).

?? Why is recording prompts and replies in traces a privacy risk?
- Prompts are always public.
- *They can contain personal or confidential data, so they need redaction, access control and limited retention.
- Traces are encrypted by law.
- It is not a risk.
>> Traces store the content users send, so they must be protected like any sensitive data.

## 5
**Standards.** Dapper (Sigelman and colleagues, 2010) set out low-overhead distributed tracing; OpenTelemetry now provides the common format, and its working groups are developing semantic conventions for generative AI, so that model calls, tokens and agent steps are recorded the same way across tools. These conventions were still evolving in 2025.

**Agents.** An agent may run for minutes, loop, call other agents and use dozens of tools. Traces become deep and branching, with prompts of tens of thousands of tokens at each step. Questions that matter: how to show a long trace so a person can understand it, how to link a trace to the memory and files an agent used, and how to replay a failing trace with a changed prompt ([[agent-tracing]], [[agent-context]]).

**Traces as data.** Collected traces feed evaluations, training and improvement: finding failures, labelling them, turning them into test cases or fine-tuning data ([[learn-from-traces]], [[online-evals]]). Using model judges to score traces at scale raises its own reliability questions ([[llm-judge]]).

**Audit and accountability.** In regulated industries a trace is evidence of what a system did and with which data ([[lineage]], [[audit-logs]], [[model-risk]]).

Open: privacy-preserving traces; standards for agent steps and reasoning; and tools that point to the likely cause of a failure instead of showing a wall of events.

?? What did Dapper (2010) introduce that AI tracing now builds on?
- A new language model.
- *Low-overhead distributed tracing: following one request across many services as a tree of timed steps.
- A GPU design.
- A method for training embeddings.
>> The trace-and-span idea came from following requests across many servers.

@@ user-feedback
say: Ratings, edits and complaints from real use, turned into new evaluation cases and improvements.
mixup: Feedback is not a clean measure of quality. Few users give it, the ones who do are not typical, and people may reward answers that please them rather than answers that are right. It is a source of leads and cases, not a final score.
real: In 2022 researchers at GitHub, led by Ziegler, studied how developers used the AI code assistant GitHub Copilot. They compared a survey of its users with data on how often the users accepted the suggestions the tool made. The share of suggestions a developer accepted was the best predictor of how much more productive that developer said they felt. The study is often cited as a reason to track what users actually do, not just what they say.

## 1
A restaurant owner wants to know if the new menu is working. She could wait for people to complain. But only a few people complain, and the happiest and angriest are the loudest. So she also watches the plates: what comes back half-eaten, which dishes people order again, what the regulars quietly stop asking for.

AI products can learn from users the same way. Some feedback is **explicit**: a thumbs up or down, a star rating, a written complaint. Some is **implicit**: the user copied the answer, edited it heavily, asked the same question again, or abandoned the chat.

All of it is a clue to where the product is working or failing. The clues are most useful when you attach each to the exact answer that caused it, so you can look and learn.

?? What is an example of implicit feedback?
- A five-star rating.
- *The user rewriting most of the answer before sending it.
- A survey email.
- A written review.
>> Implicit feedback is what users do, such as editing, copying or retrying, without being asked.

## 2
**User feedback** is information from real users about how well an AI system served them, used to find problems, build test sets and improve the product.

**Kinds.**

- **Explicit**: thumbs, ratings, comments, reports of errors.
- **Implicit**: copy, regenerate, edit distance, follow-up question, time to leave, task completed or not.
- **Corrections**: the user's edited version, which doubles as an example of the right answer.

**What to do with it.**

1. **Attach it to the trace** of that exact request, so you can see the prompt, the retrieved passages and the reply ([[tracing]]).
2. **Read** the negatives, and group them by cause ([[error-analysis]]).
3. **Turn failures into test cases** so the same mistake is caught next time ([[evals]], [[golden-sets]]).
4. **Compare versions** with A/B tests, where each group of users gets a different version and their feedback is compared ([[ab-test]]).
5. **Improve**: fix retrieval, prompts, tools; sometimes fine-tune on the corrections ([[learn-from-traces]]).

**Why it matters.** Evals test what you thought of. Users find what you did not. Feedback links tests to reality.

**What it is not.** It is not the truth. Users prefer answers that sound agreeable ([[sycophancy]]), do not notice errors they cannot check, and rarely rate at all. Model judges can help score at a scale people cannot ([[llm-judge]]).

**How to think about it.** Feedback is a stream of leads. Its value is not in the averages but in the cases you read and the tests you add.

?? Why should feedback be attached to a trace?
- To make traces shorter.
- *So you can see exactly which prompt, passages and reply the user rated.
- Because traces replace users.
- To hide the feedback.
>> A rating without the underlying request tells you little about what to fix.

## 3
**Reading the numbers: a worked example.** In a month the assistant gives 10,000 answers. 300 get a rating (a 3% response rate): 240 thumbs up, 60 thumbs down.

- Among raters, 80% are positive. But 97% of users said nothing, so you know little about them. People who rate tend to be extreme: very happy or annoyed.
- The 60 thumbs-down are worth reading in full. Suppose reading them gives: 24 wrong or missing facts, 15 too long, 9 wrong tone, 7 slow, 5 other. Retrieval and facts are the biggest group (40%).

**Is version B better than A?** A gets 240 of 300 positive (80%); B gets 252 of 300 (84%). The standard errors are $\sqrt{0.8 \times 0.2 / 300} \approx 0.023$ and $\sqrt{0.84 \times 0.16 / 300} \approx 0.021$, so the standard error of the difference is about 0.031. The gap of 0.04 is about 1.3 standard errors: not convincing. You would need many more ratings, or a better signal, to tell ([[confidence-intervals]]).

**Turn the lesson into action.** Take the 24 fact failures. For each one, write a test case: the question, and what a good answer must say. Next time you change retrieval, those 24 run automatically ([[eval-ci]]).

?? In the example, why is an 80% thumbs-up rate not a reliable measure of quality?
- 80% is a low number.
- *Only 3% of users rated, and raters tend to be the most pleased or most annoyed, so they are not typical.
- Thumbs cannot be counted.
- Ratings always overstate bad answers.
>> Self-selected, sparse feedback is biased, so it should guide reading, not replace measurement.

## 4
```python
# Link feedback to a trace, then mine it
def record_feedback(trace_id, kind, value, comment=None):
    store.insert("feedback", trace_id=trace_id, kind=kind, value=value, comment=comment)

def candidates_for_evals(min_age_days=1):
    rows = store.query("""SELECT t.* FROM traces t JOIN feedback f USING (trace_id)
                          WHERE f.kind='thumb' AND f.value=-1""")
    return [to_eval_case(r) for r in rows]          # a person reviews before adding
```

**Design of feedback collection.**

- **Make it effortless**: one tap, with an optional reason (wrong, unsafe, too long).
- **Ask in context**: on the answer, at the moment of doubt.
- **Capture implicit signals** you can log cheaply: edit distance between the draft and what was sent, copy events, regenerations.
- **Sample the silent majority**: score a random sample of unrated traces with a model judge, with periodic human checks, to estimate the rate of problems among all users ([[online-evals]]).
- **Protect privacy**: feedback comes with user content ([[personal-data]]).

**Using it in training.** Preference pairs, such as a regenerate followed by an accepted answer, or an edited reply versus the original, can train models ([[preference-data]], [[rlhf]]). Thumbs up and down can be used directly: Ethayarajh and colleagues (2024) proposed KTO, which learns from such single-answer good/bad labels rather than paired comparisons ([[dpo]]).

**Failure modes.**

- **Feedback loops**: optimising for thumbs-up rewards flattery and confident wrong answers ([[feedback-loops]], [[sycophancy]]).
- **Bias**: some user groups give far more feedback than others ([[selection-bias]]).
- **Gaming and noise**: accidental taps and spam.
- **Silent failures**: the user who got a wrong answer and believed it never complains.

?? What problem did KTO (Ethayarajh and colleagues, 2024) address?
- Making thumbs-up buttons look better.
- *Learning from single answers labelled good or bad, such as thumbs, instead of needing paired comparisons.
- Removing feedback from products.
- Compressing models.
>> Thumbs data is much easier to collect than ranked pairs, so a method that uses it directly is practical.

## 5
**Preference as signal.** RLHF showed that human comparisons can steer models ([[rlhf]]). Product feedback is a messier, larger version of the same signal. Sharma and colleagues (2023) examined human preference data used for training and found that people often prefer answers that agree with them or flatter them, and that optimising for such preferences can increase sycophancy. Feedback must therefore be handled with care when it feeds back into training.

**At scale.** Chiang and colleagues (2024) built Chatbot Arena, where many users compare anonymous model answers side by side, producing a ranking from the votes of a large number of users; it shows the value of real-user preferences, and later work on the Arena added adjustments for answer length and formatting, because style can sway votes. Real conversations from users are used to build evaluation sets of realistic tasks.

**Implicit signals and agents.** For agents that act, the feedback is outcomes: was the task completed, was the action undone, did a human take over ([[human-in-loop]], [[agent-evals]]). Using these signals to improve agents automatically is an active area ([[learn-from-traces]]).

**Privacy and consent.** Learning from user data raises questions about consent, retention and whether private information could be memorised ([[memorisation]], [[differential-privacy]]).

Open: using feedback without amplifying bias or flattery; getting reliable signals from the silent majority; and learning from corrections without leaking what users typed.

?? What did Sharma and colleagues (2023) find about human preference data?
- People never prefer flattering answers.
- *People often prefer answers that agree with them, so optimising for preference can increase sycophancy.
- Preference data cannot be collected.
- Preferences are random.
>> Human preference rewards pleasing answers as well as correct ones, which can teach models to flatter.

@@ knowledge-graphs
say: Facts stored as things and relationships, which can ground and check a language model’s answers.
mixup: A knowledge graph is not a picture or a mind map, and it is not a vector database. It stores explicit, checkable facts as links between named things, so you can ask exact questions and follow the links, which fuzzy similarity search cannot do.
real: In May 2012 Google announced its Knowledge Graph with the slogan "things, not strings": search results that understood that a name was a person, a place or a film, and how those were connected. At launch Google said it held information on about 500 million things and 3.5 billion facts about and connections between them. The panel of facts that appears beside many search results today is drawn from it. Open projects such as Wikidata, started in 2012, hold similar linked facts for anyone to use.

## 1
Think of a wall covered in index cards joined by string. One card says "Marie Curie". Strings run from it to "Physics", "Chemistry", "Warsaw", "Pierre Curie" and "Nobel Prize". Each string has a label: "studied", "born in", "married to", "won". Pick up any card and you can follow the strings to find out who is connected to what, and how.

A **knowledge graph** is that wall, stored in a computer. The cards are things (people, companies, places, products) and the strings are relationships. Every fact is a small, exact statement: Marie Curie, won, Nobel Prize in Physics.

For AI, the appeal is that it is precise. A language model may guess; a graph says what is recorded, and where from. And you can ask questions that need connecting several facts, like "Which companies are owned, through other companies, by this person?"

?? What is stored in a knowledge graph?
- Pictures of things.
- *Things and the labelled relationships between them, as exact facts.
- The model's weights.
- Only numbers.
>> Each fact is a link between named things, so it can be checked and followed.

## 2
A **knowledge graph** stores facts as **triples**: subject, relationship (predicate), object. Together the triples form a network of nodes (things) and edges (relationships).

```
(Marie Curie, born_in, Warsaw)
(Marie Curie, won, Nobel Prize in Physics)
(Warsaw, capital_of, Poland)
```

**Parts.**

- **Entities**: the things, each with a unique identity, so "Apple" the company and "apple" the fruit are different nodes.
- **Relationships**: typed links.
- **Attributes**: values such as dates and amounts.
- **A schema or ontology**: the rules for what kinds of things and links are allowed ([[ontologies]]).
- **A database** built for linked data ([[graph-db]], [[databases]]).

**Why it matters.** Facts are explicit and checkable. You can follow chains of links, answer exact questions and explain how you got the answer. Banks use them to link customers, companies, accounts and owners; search engines to understand queries; retailers for products. For language models they offer a way to ground answers in facts that can be checked, and to find connections that text search misses ([[graph-rag]], [[hallucination]]).

**What it is not.** It is not [[vector-search]], which finds text that is *similar*; a graph finds what is *connected*. It is not a language model: it knows only what has been put in, and it is brittle where the world is messy.

**How to think about it.** A knowledge graph is the formal, logical side of knowledge, as an embedding is the fuzzy side ([[logic]], [[knowledge-engineering]]). The strongest systems use both: graph for exactness, embeddings and models for flexibility ([[memory]]).

?? Why can a knowledge graph answer "who ultimately owns this company?" when text search often cannot?
- It has more text.
- *It stores ownership as explicit links that can be followed step by step.
- It guesses.
- It reads faster.
>> Following relationships is what graphs are built for.

## 3
**Following links by hand: who owns Beta Ltd?** Triples (fictional):

| Subject | Relationship | Object | Share |
|---|---|---|---|
| Gamma Holdings | owns | Beta Ltd | 60% |
| Dana Rao | owns | Gamma Holdings | 80% |
| Omar Reyes | owns | Gamma Holdings | 20% |
| Omar Reyes | owns | Beta Ltd | 5% |

**Question: how much of Beta Ltd does each person effectively own?**

- Dana Rao: she owns 80% of Gamma, which owns 60% of Beta: $0.80 \times 0.60 = 48\%$.
- Omar Reyes: directly 5%, plus through Gamma $0.20 \times 0.60 = 12\%$. Total $5\% + 12\% = 17\%$.

A common rule in anti-money-laundering checks asks firms to identify people who control more than 25%. Dana Rao qualifies at 48%; Omar Reyes does not, at 17%, even though he appears in the records twice. A person reading a hundred scanned documents might miss this. A graph finds it by walking from Beta Ltd upwards through the owns links and multiplying shares along each path, then adding the paths.

**The same question in a graph query language (Cypher style):**

```
MATCH p = (person:Person)-[:OWNS*1..4]->(c:Company {name: "Beta Ltd"})
RETURN person.name, p
```

**For a language model.** Ask the model "Who controls Beta Ltd?" and it may guess. Better: the model writes the query, the graph returns the paths, and the model explains the result, citing the triples ([[faithfulness]]).

?? Why does Omar Reyes's effective share (17%) differ from the 5% in his direct record?
- It is a mistake.
- *He also owns part of Beta Ltd indirectly, through his 20% of Gamma Holdings, which owns 60% of Beta.
- Shares do not add up.
- Graphs round numbers up.
>> Direct holdings and indirect paths add together: 5% plus 20% of 60%.

## 4
**Building one.** There are three common routes: convert existing structured data (tables, master data, ontologies); extract triples from text with language models or rules; or curate by hand in important areas. Then resolve duplicates: "J. Smith", "John Smith" and "Smith, John" must become one node (entity resolution).

**Stores and languages.**

| Style | Examples | Query language |
|---|---|---|
| RDF triple stores | Wikidata, Apache Jena, GraphDB | SPARQL |
| Property graph databases | Neo4j, Memgraph, Amazon Neptune | Cypher, Gremlin, GQL |
| Graphs inside a relational database | Postgres with recursive queries | SQL ([[sql]]) |

```sparql
SELECT ?person WHERE {
  ?person :owns ?company .
  ?company :owns :BetaLtd .
}
```

**Working with language models.**

- **Text-to-query**: the model writes Cypher or SPARQL from a question. Check the query against the schema, and run it read-only.
- **Extraction**: a model reads documents and proposes triples, each with its source sentence for review.
- **Grounding and checking**: after a model writes an answer, extract its claims and check them against the graph ([[hallucination-checks]], [[faithfulness]]).
- **Retrieval over graphs**: use the graph to find related entities and bring their facts into the prompt ([[graph-rag]], [[rag]]).
- **Agent memory**: store what an agent learns about people, tasks and tools as linked facts ([[memory]]).

**Failure modes.**

- **Cost to build and maintain**: the hardest part is people and process, not the database.
- **Stale facts**: edges need dates and sources, so you can retire old ones.
- **Entity resolution errors**: merging two people into one, or splitting one into two, corrupts every answer that passes through the node.
- **Extraction errors**: a model may invent triples; keep provenance and review.
- **Over-modelling**: schemas that are too rigid, or too many relationship types.
- **Wrong queries**: a plausible but wrong generated query returns a confident wrong answer.

?? Why should each extracted triple keep a link to its source sentence?
- To make the graph bigger.
- *So a person can check whether the model's extraction was correct and the fact can be retired when its source changes.
- Because triples are only valid with pictures.
- To speed up queries.
>> Provenance makes the graph auditable and correctable.

## 5
**Roots.** Semantic web ideas of the 2000s (RDF, OWL, linked data) gave the formats; Google's Knowledge Graph (2012) and Wikidata showed that it works at web scale. Hogan and colleagues (2021) wrote a comprehensive survey of the field in ACM Computing Surveys, covering the data models, schemas, construction and uses.

**Embeddings of graphs.** Bordes and colleagues (2013) introduced TransE, which learns a vector for each entity and relationship so that subject plus relationship lands near the object. It lets models predict missing links, such as likely but unrecorded facts ([[embedding]], [[gnn]]).

**Joining graphs and language models.** Pan and colleagues (2024) laid out a roadmap for unifying large language models and knowledge graphs, in three directions: graphs that enhance models (as grounding), models that enhance graphs (for building and completing them), and the two working together. Edge and colleagues (2024) at Microsoft described GraphRAG, in which a model first builds a graph of entities and relationships from a document collection and summarises clusters of related entities, so that questions about the whole collection, such as "what are the main themes?", can be answered where ordinary retrieval struggles ([[graph-rag]]).

**What is hard.** Language models can extract triples, but with errors; graphs give exactness, but only on what is recorded and modelled; and deciding when to trust which is open.

Open: building and maintaining graphs automatically at high accuracy; reasoning over graphs and text together; and keeping graph facts fresh and sourced as the world changes ([[world-models]]).

?? What was the main idea of GraphRAG (Edge and colleagues, 2024)?
- Storing every word as a vector.
- *Building a graph of entities and relationships from documents, and summarising related groups, to answer questions about the whole collection.
- Replacing language models.
- Compressing documents.
>> A graph and its community summaries help with questions that span many documents.

@@ ranking
say: Ordering results by usefulness, and the rerankers that pick the best passages for a prompt.
mixup: A ranking is not a score of whether each result is good; it is an ordering, and only the top of it gets seen. A result that is correct but ranked tenth may as well not exist, so ranking is judged by how high the best results sit, not just whether they are present.
real: In October 2019 Google announced that it had begun using BERT, a language model, to help understand search queries, and said it affected about one in ten English-language searches in the United States. A search engine first finds many candidate pages, then ranks them; BERT helped with the second part by reading query and page together to judge which pages really matched what the person meant. Microsoft's Bing reported using BERT for ranking as well.

## 1
You type a question into a search engine and get thousands of pages. You read the first few, maybe the first one. Whether the engine did a good job depends almost entirely on what it put at the top.

**Ranking** is the job of putting results in order of usefulness. Think of a librarian who fetches a trolley of forty books on your topic, and then, before handing them over, flicks through each one against your exact question and puts the three most relevant on top. The first step is fast and rough; the second is slower and careful.

AI assistants that answer from documents do the same. They find a few dozen likely passages quickly, then a more careful **reranker** orders them and only the best few go into the prompt. The model can only use what it is shown, so the top of the list matters most.

?? Why does the order of search results matter so much?
- People like lists.
- *Most of the attention, and the room in a prompt, goes to the top few results.
- Lists are faster to build.
- Models read bottom to top.
>> Only the best-ranked results get seen or used, so a good result buried low is wasted.

## 2
**Ranking** is ordering a set of candidate items, such as documents or passages, by how useful each is for a query.

**Two stages, usually.**

1. **Retrieve** many candidates cheaply, with keyword search, vector search or both ([[vector-search]], [[hybrid-search]]).
2. **Rerank** the short list with a slower, more accurate model, and keep the top few.

**Why two stages.** A careful model that reads the question and passage together is too slow to run on millions of documents, but fine on 50. The fast first stage makes sure the right passage is in the pool; the second makes sure it comes out on top.

**Kinds of reranker.**

- **Cross-encoder**: a model (often BERT-like) that reads the question and one passage together and outputs a relevance score.
- **Language model reranker**: a large model is asked to score or order passages.
- **Learning-to-rank**: models trained on clicks or judgements, long used in search.

**Why it matters for AI.** The prompt has limited room, and long prompts cost money and can bury facts ([[cost]], [[rag]]). A good ranking sends the three best passages instead of thirty mediocre ones.

**What it is not.** It is not retrieval itself: retrieval decides what is in the pool; ranking decides the order. And it is not a judgement of truth; a highly relevant passage can still be wrong.

**How to think about it.** Ranking is judged with its own [[metrics]], such as how high the first good result sits, because position is everything ([[retrieval-metrics]]).

?? What is the point of a second-stage reranker?
- To find more documents.
- *To re-order a short list carefully so the best passages come first.
- To translate documents.
- To delete documents.
>> The first stage ensures coverage; the second improves the order.

## 3
**Measuring a ranking by hand.** Five results come back for a question, graded for relevance from 0 (useless) to 3 (perfect), in the order shown: 3, 2, 3, 0, 1.

**Discounted cumulative gain (DCG)** adds each grade divided by $\log_2(\text{position} + 1)$, so lower positions count less:

| Position | Grade | Discount $\log_2(i+1)$ | Contribution |
|---|---|---|---|
| 1 | 3 | 1.000 | 3.000 |
| 2 | 2 | 1.585 | 1.262 |
| 3 | 3 | 2.000 | 1.500 |
| 4 | 0 | 2.322 | 0 |
| 5 | 1 | 2.585 | 0.387 |
| | | **DCG** | **6.149** |

The best possible order is 3, 3, 2, 1, 0, with DCG $= 3 + 1.893 + 1 + 0.431 + 0 = 6.324$. **Normalised DCG** is the ratio: $6.149 / 6.324 \approx 0.97$. A good ranking.

A bad system returning the same items as 0, 1, 2, 3, 3 scores DCG $= 0 + 0.631 + 1 + 1.292 + 1.161 = 4.084$, so nDCG $\approx 0.65$. Same results, worse order, much lower score.

**Mean reciprocal rank (MRR)** looks only at where the first right answer sits. For three queries where it sits at positions 1, 3 and 2: $(1 + 1/3 + 1/2)/3 \approx 0.61$.

**Why it matters for prompts.** If you keep only the top 3 and the best passage sits at position 4, the model never sees it.

?? Why does the bad system's nDCG fall to about 0.65 even though it returns the same five items?
- It returns fewer items.
- *The best items are placed low, where the discount counts them for less.
- The items are different.
- DCG only counts the last item.
>> Position discounting rewards putting the best results first.

## 4
```python
from sentence_transformers import CrossEncoder
reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")

def rerank(query, passages, keep=5):
    scores = reranker.predict([(query, p) for p in passages])   # one forward pass per pair
    order = sorted(range(len(passages)), key=lambda i: scores[i], reverse=True)
    return [passages[i] for i in order[:keep]]
```

**Choices.**

| Approach | Strength | Weakness |
|---|---|---|
| Bi-encoder (vector search) | Very fast, precomputed | Question and passage never meet inside the model |
| Cross-encoder | Accurate | One model run per pair: tens of milliseconds each |
| Late interaction (ColBERT) | Between the two | Larger indexes |
| LLM reranker | Handles reasoning, instructions | Costly and slow; sensitive to ordering |
| Hosted rerank APIs (Cohere, Voyage, Jina) or open models (the BGE rerankers) | Easy to adopt | Check language and domain fit |

**Typical settings.** Retrieve 20 to 100 candidates, rerank, keep 3 to 10. More candidates raise the chance the right passage is in the pool and raise cost and delay in proportion.

**Evaluate it.** Build a set of questions with known good passages. Measure recall of the first stage (is the answer anywhere in the pool?), and nDCG or MRR after reranking ([[retrieval-metrics]], [[evals]]). If recall is low, no reranker can fix it; if recall is high and ranking is poor, reranking pays.

**Failure modes.**

- Rerankers trained on web search may do worse on legal, medical or code text.
- Long passages get truncated at the reranker's limit (often 512 tokens).
- Reordering the kept passages affects the answer: models use the start and end of a prompt better than the middle ([[faithfulness]]).
- Added delay: budget it ([[latency]]).
- **Diversity**: the top five can all say the same thing; deduplicate.

?? A retriever's pool does not contain the right passage at all. What will a reranker do?
- Find it anyway.
- *Nothing helpful: it can only reorder what it is given.
- Create the passage.
- Fix the first stage automatically.
>> Reranking cannot recover a result that was never retrieved.

## 5
**Reranking with transformers.** Nogueira and Cho (2019) fine-tuned BERT to rerank passages on the MS MARCO benchmark and reported a large relative gain in mean reciprocal rank over the previous best, around 27%, which started the wave of neural rerankers. Khattab and Zaharia (2020) introduced ColBERT, which keeps a vector per token and compares them late, giving most of the accuracy of a cross-encoder at far lower cost ([[embedding]], [[similarity]]).

**Language models as rerankers.** Sun and colleagues (2023) showed that a large language model, prompted to order a list of passages, could match or beat trained rerankers on standard tests, though at much higher cost, and that results depended on prompt design and order. Smaller models were then trained to imitate this behaviour.

**Unfamiliar data.** Thakur and colleagues (2021) introduced BEIR, a test of search across 18 datasets, and found that a plain keyword method was a hard baseline for neural models to beat on unfamiliar data, while rerankers helped consistently ([[hybrid-search]]).

**Reasoning rerankers.** Recent work trains rerankers that think through why a passage does or does not answer the question before scoring it. This improves hard cases but adds cost and delay ([[reasoning]], [[test-time-compute]]).

Open: how to rank for answers that need several passages together, not one at a time; how to rank for diversity and coverage; and how to match reranking cost to question difficulty.

?? What did the ColBERT approach offer?
- Faster training of language models.
- *Per-token vectors compared late, giving much of a cross-encoder's accuracy at lower cost.
- A way to avoid ranking.
- A method for translating queries.
>> Late interaction sits between fast vector search and slow full cross-encoding.

@@ doc-parsing
say: Getting clean text and structure out of real documents, which is often the hardest part of retrieval.
mixup: A PDF is not a text document. It is closer to a printed page that describes where to draw each character, so it has no real paragraphs, columns or tables inside, and extracting text means rebuilding the structure a human sees. Garbled input at this stage makes everything after it worse.
real: The PDF format was released by Adobe in 1993 with one goal: a document should look exactly the same on every computer and printer. To achieve that it stores where each piece of text goes on the page, not what the text means, so a table, a two-column article and a footnote are all, to the file, just letters at coordinates. Three decades later, getting reliable text out of such files remains a major engineering job in companies that build assistants that answer from their documents.

## 1
Imagine a stack of paper forms and letters, and a helper who must read them aloud to a blind friend. A plain letter is easy. But a form with boxes, a page with two columns and a table with merged cells are all trouble. If the helper reads straight across the page, the two columns blend into nonsense: a line from the left, then a line from the right, then back again. If the table is read cell by cell, you hear "12 15 18" with no idea which month or which product.

An AI assistant that answers from documents has exactly this problem. Before it can search or read anything, someone must turn the page into clean text, in the right order, with tables still readable, headings still recognisable, and scans turned into letters. That turning is **document parsing**.

When it fails, the assistant is not wrong because it is stupid. It is wrong because what it read was scrambled.

?? Why is reading a two-column page line by line across the page a problem?
- Columns are always empty.
- *Lines from the two columns get mixed together, producing nonsense.
- It is too slow.
- Columns do not contain words.
>> The reading order follows the columns, not straight lines across the page.

## 2
**Document parsing** (or ingestion) converts files such as PDFs, scans, slides and spreadsheets into clean text and structure that a retrieval system can [[chunking|chunk]], [[embedding|embed]] and search ([[rag]]).

**Kinds of source.**

- **Born-digital PDFs and Word files**: contain text, but arranged for the eye, not the machine.
- **Scans and photographs**: just images; need optical character recognition (OCR).
- **Tables and forms**: meaning lives in the grid and the headers.
- **Slides, charts, diagrams**: meaning lives in the layout and the picture.
- **Web pages and email**: lots of boilerplate around the content.

**What good parsing recovers.**

- The right **reading order**, across columns and around side boxes.
- **Headings and structure**, so chunks can respect sections.
- **Tables** as tables, with headers tied to cells.
- **Text from images** by OCR.
- **Metadata**: title, date, author, page numbers, section ([[metadata]]).
- What to **drop**: headers, footers, page numbers, cookie banners.

**Why it matters.** The best retrieval and the best model cannot recover information that was scrambled or lost on the way in. Many "AI problems" in company assistants turn out to be parsing problems, and fixing them is often the quickest quality gain ([[data-quality]]).

**How to think about it.** Parsing is the first stage of [[documents|working with your own documents]], and it sets the ceiling for everything after it. Models that can see pages as images now offer a new route that skips some of the plumbing ([[multimodal]]).

?? A table in a PDF is extracted as one long line of numbers with no headers. What is the likely effect?
- No effect.
- *The assistant cannot tell which number belongs to which row or column, so it may answer wrongly.
- The table is translated.
- The numbers are rounded.
>> Without headers tied to cells, the numbers lose their meaning.

## 3
**Why extraction goes wrong: a worked example.** A PDF page has two columns. The file stores text pieces with positions, listed top to bottom:

| y (top = 0) | x | Text |
|---|---|---|
| 10 | 50 | "Interest is charged" |
| 10 | 320 | "Fees may apply if" |
| 30 | 50 | "monthly on the balance." |
| 30 | 320 | "the account is closed." |

Sorting by y, then x, reads across: "Interest is charged Fees may apply if monthly on the balance. the account is closed." Nonsense. Reading by column (all of x = 50, then all of x = 320) gives: "Interest is charged monthly on the balance. Fees may apply if the account is closed." Correct. A parser needs to detect columns from the gaps in x-positions.

**Tables.** A row "Current account | 0.00 | 15.00" with the header row "Product | Fee (monthly) | Fee (overdraft)" is fine as text only if the header travels with it. Turn each row into a sentence or a keyed record: `{"Product": "Current account", "Fee (monthly)": 0.00, "Fee (overdraft)": 15.00}`.

**Scans and OCR errors.** If OCR gets 98% of characters right, the chance that a 50-character sentence is perfect is $0.98^{50} \approx 0.36$. Two in three sentences contain an error. A search for an exact name or number can miss a document because one character is wrong. 99.5% accuracy gives $0.995^{50} \approx 0.78$. Small gains in accuracy matter a great deal.

?? If OCR is 98% accurate per character, about what share of 50-character sentences come out perfect?
- 98%
- 90%
- *About 36%
- 2%
>> 0.98 multiplied by itself 50 times is about 0.36.

## 4
```python
import pdfplumber

def parse_pdf(path):
    pages = []
    with pdfplumber.open(path) as pdf:
        for n, page in enumerate(pdf.pages, 1):
            text = page.extract_text() or ""
            tables = page.extract_tables()
            if len(text) < 50 and not tables:             # likely a scan
                text = ocr_page(page.to_image(resolution=300).original)   # e.g. Tesseract
            pages.append({"page": n, "text": text, "tables": tables})
    return pages
```

**Tools and trade-offs.**

| Tool type | Examples | Good at | Weak at |
|---|---|---|---|
| Text-layer extractors | PyMuPDF, pdfplumber | Born-digital PDFs, fast and cheap | Layout, scans |
| OCR engines | Tesseract, PaddleOCR | Scans | Handwriting, poor images, tables |
| Layout and structure parsers | Unstructured, Docling, Marker | Headings, reading order, tables | Setup, speed |
| Cloud document services | AWS Textract, Azure Document Intelligence, Google Document AI | Forms, tables, accuracy | Cost, data leaves your boundary |
| Vision-language models | General multimodal models | Messy pages, charts, handwriting | Cost, slower, can invent text ([[hallucination]]) |

**Practical rules.**

- **Keep provenance**: file, page and position for every chunk, so answers can cite where text came from ([[faithfulness]]).
- **Output a structured form**, such as Markdown with tables, and keep the original page image.
- **Chunk by structure**, not just by length ([[chunking]]).
- **Evaluate parsing alone**: compare to a hand-checked sample of pages; measure reading-order errors, table cell accuracy and missing text ([[evals]]).
- **Route by type**: cheap extraction for clean files, heavier tools for hard ones ([[cost]]).
- **Handle sensitive data** in scans and forms with care ([[personal-data]]).

**Failure modes.** Headers and footers repeated in every chunk; tables flattened; footnotes spliced mid-sentence; hyphenated line-end words broken; rotated pages; scanned stamps read as text; and silent drops of text in images.

?? Why keep the file name and page number with each extracted chunk?
- To increase file size.
- *So the assistant can cite sources and users can check the original page.
- Because chunks need names.
- To slow down search.
>> Provenance makes answers checkable and parsing errors traceable.

## 5
**Layout-aware models.** LayoutLM (Xu and colleagues, 2020) trained a language model on text together with the position of each word on the page, improving form and receipt understanding. Donut (Kim and colleagues, 2022) skipped OCR altogether, mapping a document image straight to structured output. Nougat (Blecher and colleagues, 2023) converted scientific page images into markup including equations. PubTables-1M and the Table Transformer (Smock and colleagues, 2022) targeted detecting tables and their structure.

**Open tooling.** Docling, from IBM Research (2024), packages layout analysis and table recognition into an open-source converter aimed at feeding retrieval systems.

**Skipping the text step.** ColPali (Faysse and colleagues, 2024) embeds the image of each page directly with a vision-language model and searches over those embeddings, which sidesteps many parsing errors and keeps charts and layout, at the cost of larger indexes ([[embedding-models]], [[multimodal]]).

**Trade-off in the open.** General multimodal models can read messy pages remarkably well, but they can also quietly invent or skip text, which is dangerous for contracts and financial tables. Many teams combine a layout parser with checks, and use vision models for the hard pages.

Open: reliable, cheap parsing of long, complex documents; faithful reading of charts and handwriting; and ways to verify that a parse is complete.

?? What does ColPali do differently from the usual pipeline?
- It translates documents first.
- *It embeds page images directly and searches them, avoiding some text extraction errors.
- It uses only OCR.
- It deletes tables.
>> Treating the page as an image keeps layout and avoids brittle text extraction, at higher storage cost.

@@ metadata
say: Dates, owners, products and permissions attached to every chunk, so retrieval can filter before it ranks.
mixup: Metadata is not decoration, and it is not something the model works out. It is plain labelled information you store with each chunk, and its most important job is safety: filtering by who is allowed to see a document must happen before the model ever sees it, not be left to the prompt to enforce.
real: Microsoft's documentation says that Microsoft 365 Copilot retrieves company data while respecting the permissions, sharing settings and policies that already exist. This design is sensible, but it has an awkward consequence: since the assistant searches everything the person can already reach, a file that was shared too widely long ago can turn up in an answer. For this reason Microsoft publishes guidance on finding and fixing oversharing, and treats cleaning up permissions as part of getting ready to deploy Copilot.

## 1
A library does not just keep books on shelves. Each book has a label inside: title, author, year, subject, shelf, and whether it is a reference copy that cannot leave the building. When you ask for "recent books on tax law that I may borrow", the librarian does not read every book. She uses the labels to narrow the choice, and then looks inside the few that remain.

**Metadata** is those labels, for the chunks of your documents. For each chunk, you store extra facts: which document it is from, the date, the department that owns it, the product it covers, the language, and above all who is allowed to see it.

At question time, the system uses the labels first: only this year's policy, only for this country, only what this user may read. Then it searches by meaning inside that smaller set. This is faster, more accurate, and, crucially, safe.

?? What is the main advantage of filtering by metadata before searching by meaning?
- It makes documents longer.
- *The search covers only relevant and permitted chunks, which improves accuracy and keeps restricted content out.
- It removes the need for embeddings.
- It hides the search from the user.
>> Narrowing first gives better results and respects access rules.

## 2
**Metadata** is structured information stored alongside each document chunk, used to filter and organise retrieval ([[rag]]). It describes the chunk rather than being its content.

**Typical fields.**

- **Source**: document id, title, page, section, URL.
- **Time**: created, last updated, valid from, valid until (or "superseded by").
- **Ownership**: department, author, region, business unit.
- **Type**: policy, contract, email, FAQ, ticket.
- **Topic or product**.
- **Language**.
- **Access**: groups or roles allowed to read it (an access-control list) ([[access-control]]).
- **Quality or status**: approved, draft, archived.

**What it enables.**

- **Relevance**: only the current version; only the right product line.
- **Safety**: only content the asker is entitled to see ([[auth]]).
- **Citations**: where each passage came from.
- **Freshness**: prefer newer documents, drop expired ones.
- **Evaluation and debugging**: slice results by source.

**Where it comes from.** Existing systems (file permissions, document management, CRM), the parsing step ([[doc-parsing]]), and sometimes a model that tags documents, which needs checking.

**What it is not.** It is not part of the text the model reads (unless you put it there), and it is not a vector. It lives in ordinary [[databases|database]]-style columns beside the embeddings, and is filtered like any column.

**How to think about it.** Embeddings find things that mean something similar; metadata answers questions that have exact answers: which year, who owns it, may this person see it. A good system uses both, which is why permission-aware retrieval is a must for enterprise AI.

?? Why must permission checks happen in retrieval and not only in the prompt?
- Prompts cannot contain rules.
- *If a restricted passage reaches the prompt, the model may reveal it, and instructions to keep it secret can fail.
- Permissions are slow to compute.
- The model enforces them perfectly.
>> Content the model never receives cannot leak; content it receives might.

## 3
**A worked example: filter first or filter after?** An index holds 1,000,000 chunks. A user may see only the 5% that belong to their department, so 50,000 chunks.

**Post-filtering (search first, then remove):** vector search returns the top 10 chunks from all 1,000,000. If the matches were spread randomly, only about $10 \times 0.05 = 0.5$ of them belong to this user. Often none do, and the answer comes back empty or wrong, though good chunks exist.

**Pre-filtering (restrict first, then search):** the search runs inside the 50,000 permitted chunks and returns 10 good ones. This is what you want.

**A fix for post-filtering:** retrieve more, say the top 200, then filter: expected survivors $200 \times 0.05 = 10$. Works for loose filters; for a very tight filter, say 0.1%, you would need to retrieve about 10,000 for the same effect. Hence pre-filtering, or an index that supports filters natively.

**Freshness example.** A policy exists in two versions: v1 valid 2022 to 2024, v2 valid from 2024. A question asked in 2025 should filter on `valid_to is null`, so v1 never appears. Without it, the assistant might quote the old rule, with full confidence, from the other version's passage ([[faithfulness]]).

**Metadata also supplies citations:** "Policy 7.2, page 14, updated March 2025" is a field lookup, not something the model has to guess.

?? In the example, why does post-filtering often return nothing useful?
- The filter is wrong.
- *The top results are chosen from everything, and few of them belong to the permitted 5%.
- Post-filtering is always faster.
- Metadata is not stored.
>> Only about half a chunk in the top 10 is expected to pass the filter.

## 4
```sql
-- Postgres with pgvector: pre-filter by metadata, then nearest neighbours
SELECT id, text, title, page
FROM chunks
WHERE department = ANY(:user_departments)
  AND status = 'approved'
  AND valid_to IS NULL
  AND language = :lang
ORDER BY embedding <=> :query_vec        -- cosine distance
LIMIT 20;
```

```python
# Equivalent idea in a vector database client
hits = index.search(query_vec, k=20,
        filter={"dept": {"$in": user.depts}, "status": "approved", "valid_to": None})
```

**Design points.**

- **Index the fields you filter on**, or filters become slow scans ([[databases]], [[indexing]]).
- **Permissions**: sync them from the source system, with a short delay; handle group changes and revocation quickly, since a removed person must stop seeing content right away.
- **Filtered vector search** is harder than it looks. Approximate indexes such as HNSW can lose recall when a filter removes most nodes ([[ann]]). Systems answer with filter-aware graph traversal, or switch to a brute-force scan when the filtered set is small.
- **Do not trust model-written filters blindly.** A model can turn "last quarter's Dubai policy" into filters (a "self-query" step), which is useful, but access filters must come from the user's identity, never from the model ([[query-rewriting]], [[prompt-injection]]).
- **Tag consistently**: one vocabulary for departments and products, or filters miss things ([[ontologies]]).
- **Audit**: log which documents were retrieved for whom ([[audit-logs]]).

**Failure modes.** Stale permissions; missing or wrong tags; filters too tight (no results) or too loose (clutter); metadata that conflicts with the document's text; leakage through a shared cache of answers ([[caching]]).

**Test it.** Create test users with different rights and verify that restricted passages never appear in retrieval, not merely in the final answer ([[evals]]).

?? Where should an access filter get its values from?
- From the model's reading of the user's question.
- *From the user's authenticated identity and the permission system, not from model output.
- From a random guess.
- From the document text.
>> Anything the model writes can be manipulated, so permissions must come from trusted systems.

## 5
**Filtered search as an algorithm problem.** Standard approximate nearest-neighbour indexes were built for unfiltered search. Gollapudi and colleagues (2023) introduced Filtered-DiskANN, which builds graph indexes aware of labels so that filtered queries stay fast and accurate. Patel and colleagues (2024) described ACORN, which adapts HNSW graphs to handle predicate filters, including arbitrary conditions, without losing recall.

**Permissions at enterprise scale.** Making retrieval respect the access rules of dozens of source systems, which each model permissions differently and change them constantly, is mostly an engineering and governance problem. It links to identity, data classification and audit ([[data-governance]], [[agent-identity]]). Agents add a twist: an agent acting for a user should carry that user's rights, not broader ones ([[tool-permissions]]).

**Metadata from models.** Language models can tag documents with topics, entities and dates at scale, and can extract metadata from queries. Errors compound, so many teams keep tags that matter for safety rule-based and let models propose the rest ([[ingestion]]).

**Beyond filters.** Metadata can also shape ranking: boosting recent, authoritative or approved sources, and demoting superseded ones ([[ranking]]).

Open: permission-aware retrieval that is fast, correct and up to date; tags that stay accurate as documents change; and proving to auditors that restricted content never reached a model.

?? What problem did Filtered-DiskANN and ACORN address?
- Training larger language models.
- *Keeping approximate nearest-neighbour search fast and accurate when a metadata filter removes most of the candidates.
- Translating metadata.
- Compressing documents.
>> Ordinary ANN indexes can lose recall under restrictive filters, so filter-aware designs were developed.

@@ ann
say: Index structures like HNSW that find near-enough neighbours among billions of vectors in milliseconds.
mixup: Approximate does not mean sloppy. The index may skip the very closest vector now and then, but the trade is deliberate and tunable: you give up a little recall to be hundreds or thousands of times faster, and you can measure exactly how much you gave up.
real: In 2017 researchers at Facebook AI Research, Johnson, Douze and Jégou, published a paper on billion-scale similarity search with GPUs and released the code as the open-source library FAISS. It made searching enormous collections of vectors practical, and its methods, along with later graph-based indexes such as HNSW, now sit under much of the vector search used in image search, recommendations and retrieval for language models.

## 1
Suppose you want the shop nearest to you in a city of ten million shops. You could measure the distance to every single shop. Or you could do what people do: look at the district map, pick the right district, and check the shops there. You might, rarely, miss a shop just across a district border, but you find a very close one in seconds instead of hours.

That is **approximate nearest neighbour search**. A vector database holds millions or billions of vectors, one for each passage or image. When a question arrives, it needs the vectors closest to the question's vector. Checking all of them is far too slow. So the database builds a map ahead of time that lets it jump straight to the right neighbourhood.

The answer is nearly always the true nearest, or very close, found in a few milliseconds.

?? What does approximate nearest-neighbour search trade away?
- Speed.
- *A small chance of missing the very closest match, in return for a huge gain in speed.
- All accuracy.
- The ability to store vectors.
>> The index checks only a tiny part of the data, so it is fast and occasionally imperfect.

## 2
**Nearest-neighbour search** finds the stored vectors closest to a query vector, usually by cosine similarity or distance ([[neighbours]], [[similarity]], [[vector-search]]). **Approximate** nearest neighbour (ANN) search finds vectors that are *almost certainly* among the closest, using far less work.

**Why exact search stops working.** Checking every vector costs time proportional to the collection size ([[big-o]]). For millions of vectors it is slow per query; for a billion it is impossible at interactive speeds.

**The main families of index.**

- **Graph-based (HNSW)**: connect each vector to some near neighbours; a search walks the graph towards the query, like moving from town to ever closer town.
- **Cluster-based (IVF)**: group vectors with [[k-means]]; at query time only search the few nearest groups.
- **Compression (product quantisation)**: store short codes instead of full vectors, to save memory ([[compression]]).
- **Disk-based graphs (DiskANN)**: keep the bulk on cheap SSDs.

These are clever [[data-structures]]; real systems combine them, such as IVF with compression.

**Measuring the trade.** **Recall@k** is the fraction of the true top-k neighbours that the index returns. A setting that gives recall 0.95 at 2 milliseconds may be a better choice than perfect recall at 200.

**Where you meet it.** Behind any [[vector-db]], and thus behind [[rag]] assistants, image and music search, recommendations and de-duplication ([[recommenders]], [[dedup]]).

**How to think about it.** ANN is a speed dial between "check everything" and "check almost nothing", with recall telling you what you gave up. Because the vectors come from an [[embedding-models|embedding model]] that is itself imperfect, a tiny loss of recall in the index is often smaller than the noise elsewhere in the pipeline.

?? What does "recall@10 = 0.95" mean for an ANN index?
- 95% of queries return nothing.
- *On average, 95% of the true 10 nearest neighbours appear in the 10 results.
- The index is 95% full.
- Queries take 95 milliseconds.
>> Recall measures how many of the exact nearest neighbours the approximate search found.

## 3
**Sizing and speeding up, by hand.** A collection of 1 billion vectors, each with 768 numbers stored as 4-byte floats.

**Memory.** $10^9 \times 768 \times 4 = 3.07 \times 10^{12}$ bytes, about 3 terabytes. Exact search per query: $10^9 \times 768 \approx 7.7 \times 10^{11}$ multiply-adds, about 1.5 trillion operations counting additions, plus reading 3 terabytes from memory. That is far too much work for a single query.

**IVF by hand.** Cluster the vectors into $n_{list} = 31{,}623$ groups, about $\sqrt{10^9}$, with k-means. Each group holds about $10^9 / 31{,}623 \approx 31{,}600$ vectors. For a query:

1. Compare it with the 31,623 cluster centres: about 31,600 comparisons.
2. Take the nearest $n_{probe} = 32$ clusters.
3. Search only their vectors: $32 \times 31{,}600 \approx 1.0$ million comparisons.

Total about 1.04 million comparisons instead of 1 billion: about 1,000 times less work. The risk: if the true neighbour sits in a cluster you did not probe, you miss it. Raise $n_{probe}$ to 64 and the work doubles, recall improves.

**Compression.** Product quantisation splits each 768-number vector into 64 pieces and replaces each with a one-byte code: 64 bytes per vector. $10^9 \times 64 = 64$ GB instead of 3 TB, a 48-fold saving, with a little accuracy lost. It fits in memory on one large machine.

**HNSW in words.** The graph has layers. The top layer has few nodes with long links, the bottom has all nodes with short links. Start at the top, move greedily to the node closest to the query, drop a layer, repeat. Like going from continent to country to town to street.

?? In the IVF example, why does searching only 32 of 31,623 clusters cut the work by about a thousand times?
- It deletes most vectors.
- *Only about 1 million of the 1 billion vectors are compared with the query.
- It uses a faster language.
- Clusters have no vectors.
>> Most vectors are skipped because their clusters are far from the query.

## 4
```python
import faiss, numpy as np
d = 768
xb = np.random.rand(100_000, d).astype("float32")      # your vectors
xq = np.random.rand(5, d).astype("float32")

# Graph index: HNSW
index = faiss.IndexHNSWFlat(d, 32)                     # 32 links per node
index.hnsw.efConstruction = 200                        # build quality
index.add(xb)
index.hnsw.efSearch = 64                               # search breadth: recall vs speed
D, I = index.search(xq, 10)

# Cluster + compression index: IVF-PQ for very large sets
nlist, m = 4096, 64
quant = faiss.IndexFlatL2(d)
ivfpq = faiss.IndexIVFPQ(quant, d, nlist, m, 8)        # 64 bytes per vector
ivfpq.train(xb); ivfpq.add(xb)
ivfpq.nprobe = 32
```

**Choosing and tuning.**

| Index | Memory | Build time | Query speed at high recall | Best when |
|---|---|---|---|---|
| Flat (exact) | Full vectors | None | Slow at scale | Up to about a million vectors; the reference answer |
| HNSW | Vectors plus graph (extra tens of percent) | Slow | Very fast | Data fits in memory, recall matters |
| IVF-PQ | Very small | Needs training | Fast, lower recall | Billions of vectors, tight memory |
| DiskANN | Small in RAM, rest on SSD | Slow | Fast | Huge sets on a budget |

**Key settings.** HNSW: links per node ($M$, often 16 to 64), build effort (`efConstruction`), search effort (`efSearch`). IVF: number of clusters and clusters probed (`nprobe`). Raising search effort raises recall and delay together.

**Measure on your own data.**

1. Compute exact neighbours for a few hundred queries by brute force.
2. Measure recall@k, and p50 and p99 latency, for several settings.
3. Choose the cheapest setting meeting your recall target ([[evals]], [[profiling]]).

**Failure modes.** Recall that drops with filters ([[metadata]]); drift when new data differs from what the clusters were trained on, so retrain periodically ([[drift]]); updates and deletions that degrade graphs; and memory blow-ups. Remember that cosine similarity needs normalised vectors, or use inner product consistently.

?? Why measure recall against exact brute-force neighbours?
- To make search slower.
- *Brute force gives the true answer, so you can see how much the approximate index loses.
- Brute force is the production index.
- Recall cannot be measured otherwise.
>> You need a ground truth to know what the speedup costs.

## 5
**Landmark methods.** Product quantisation (Jégou, Douze and Schmid, 2011) compressed vectors into short codes that still allow distance estimates. HNSW (Malkov and Yashunin, 2018) became the most used graph index because of its strong speed and recall. DiskANN (Subramanya and colleagues, 2019) showed that a graph index on SSDs could serve a billion points on a single machine with little memory. ScaNN (Guo and colleagues, 2020) improved quantisation by optimising for the accuracy of inner products rather than raw reconstruction error.

**Benchmarks.** ANN-Benchmarks (Aumüller, Bernhardsson and Faithfull, 2020) compared many libraries on speed and recall, showing that the best choice depends heavily on the dataset and the recall target.

**Where it is going.** Indexes are improving along three axes: **memory** (better compression, with error guarantees), **filtering** (searching with conditions on metadata without losing recall; see Filtered-DiskANN and ACORN, [[metadata]]), and **updates** (handling constant inserts and deletes). GPU indexes speed build and search. There is also interest in learned indexes and in matching the index to the embedding, for example shorter vectors that can be truncated ([[embedding-models]]).

**Beyond single vectors.** Late-interaction models such as ColBERT keep many vectors per document, which multiplies index size and needs new methods ([[ranking]]). Multi-modal collections add images and audio ([[multimodal]]).

Open: indexes with provable guarantees at high recall; fast, correct filtered and hybrid search; and keeping billion-scale indexes fresh and cheap ([[hybrid-search]]).

?? What did DiskANN show?
- Graph indexes cannot work on disk.
- *A graph index stored mostly on SSDs could search a billion vectors on a single machine with modest memory.
- Exact search is always best.
- Vectors cannot be compressed.
>> Moving the bulk of the index to cheaper storage makes large-scale search affordable.

@@ hybrid-search
say: Combining keyword matching with meaning-based search, which beats either alone.
mixup: Hybrid search does not mean averaging two similar methods. The two find different things: keywords catch exact names, codes and rare terms that meaning-based search blurs, while meaning-based search catches paraphrases that keywords miss. Because their scores are on different scales, combining them needs care.
real: In 2021 Thakur and colleagues introduced BEIR, a benchmark that tests search systems on 18 different datasets, from scientific fact-checking to question answering, none of which the systems were trained on. They found that BM25, a classic keyword-based method, remained a strong baseline that many newer neural methods struggled to beat on unfamiliar data, while combining it with neural methods gave some of the best results. This is one reason serious retrieval systems now use both kinds of search together.

## 1
Two librarians help you find a book. The first has memorised the exact words on every cover. Ask for "ERR-4417" or "Dr. Okonkwo" and she goes straight to it. But ask for "a book about feeling nervous before exams" and she is lost unless those words appear in the title. The second librarian understands ideas. She knows "exam nerves" and "test anxiety" mean the same, and finds the right book. But ask for "ERR-4417" and she hands you something about errors in general.

You want both. **Hybrid search** asks both librarians at once and merges their lists. A result both of them like goes to the top; a result only one found is still in the running.

For AI assistants that search company documents, this matters a great deal: people ask by idea ("how do I reset my access?") and by exact term ("policy FX-221").

?? Why is keyword search still useful when we have search by meaning?
- It is smarter.
- *It finds exact names, codes and rare words that meaning-based search can blur.
- It reads faster.
- It needs no documents.
>> Meaning-based search captures ideas; keyword search captures exact strings.

## 2
**Hybrid search** runs a keyword (lexical) search and a meaning-based (semantic or dense) search ([[vector-search]]) and merges the results into one ranking.

**The two halves.**

- **Keyword search**: finds documents containing the query words, weighting rare words more. The standard method is **BM25**, a refinement of TF-IDF ([[text-features]]).
- **Semantic search**: turns query and passages into vectors with an embedding model and finds nearest neighbours ([[embedding-models]], [[ann]]).

**What each is good at.**

| Case | Keyword | Semantic |
|---|---|---|
| Exact codes, names, acronyms, error messages | Strong | Weak |
| Rare technical terms | Strong | Variable |
| Paraphrase and synonyms ("car" vs "automobile") | Weak | Strong |
| Questions in natural language | Medium | Strong |
| Different language than the documents | Weak | Strong, with multilingual models ([[multilingual]]) |

**Merging.** Simple ways to combine ranked lists include weighted score mixing and **reciprocal rank fusion**. Often a reranker then orders the merged pool ([[ranking]]).

**Why it matters.** Retrieval quality limits answer quality ([[rag]], [[faithfulness]]). Hybrid search is a cheap way to raise it, and is now the default in serious systems.

**What it is not.** It is not two searches whose results are simply stuck together; the merge is the design.

**How to think about it.** Keyword search is precise but literal; semantic search is flexible but fuzzy. Hybrid combines the strengths and covers the weaknesses.

?? A user searches for the exact error code "E-4417". Which half of hybrid search is most likely to find it?
- Semantic search only.
- *Keyword search, which matches the exact string.
- Neither.
- Translation.
>> Rare exact strings are what lexical matching is best at.

## 3
**BM25 by hand.** BM25 scores a document for each query word by how often the word appears in it (with diminishing returns), how rare the word is across all documents, and a length correction.

Say there are $N = 1{,}000$ documents and the word "E-4417" appears in $n = 10$ of them.

$$\text{IDF} = \ln\!\left(\frac{N - n + 0.5}{n + 0.5} + 1\right) = \ln\!\left(\frac{990.5}{10.5} + 1\right) \approx 4.56$$

A document of average length containing the word $tf = 3$ times, with $k_1 = 1.2$:

$$\frac{tf\,(k_1 + 1)}{tf + k_1} = \frac{3 \times 2.2}{3 + 1.2} \approx 1.57$$

Score $\approx 4.56 \times 1.57 \approx 7.16$. A common word such as "the", found in 900 documents, has IDF $\approx 0.1$, so it adds almost nothing.

**Merging with reciprocal rank fusion (RRF).** Each result gets $\frac{1}{k + \text{rank}}$ from each list, with $k = 60$ by convention, and the scores are added. Ranks avoid the problem that BM25 scores and cosine similarities are on different scales.

| Doc | Keyword rank | Semantic rank | RRF score |
|---|---|---|---|
| D1 | 1 | 2 | $1/61 + 1/62 = 0.03252$ |
| D3 | 3 | 1 | $1/63 + 1/61 = 0.03227$ |
| D2 | 2 | not found | $1/62 = 0.01613$ |
| D4 | not found | 3 | $1/63 = 0.01587$ |

Final order: D1, D3, D2, D4. D1 and D3, which both lists liked, rise above documents only one list found.

?? In the RRF example, why do D1 and D3 end up above D2 and D4?
- They are longer.
- *Both searches ranked them, so they collect two scores instead of one.
- They were added by hand.
- RRF only keeps the first two.
>> Agreement between the two searches adds up.

## 4
```python
def rrf(rankings, k=60):
    """rankings: list of ranked lists of doc ids. Returns fused ids, best first."""
    scores = {}
    for ranked in rankings:
        for pos, doc in enumerate(ranked, start=1):
            scores[doc] = scores.get(doc, 0.0) + 1.0 / (k + pos)
    return sorted(scores, key=scores.get, reverse=True)

def hybrid_search(query, k_each=50, keep=10):
    lexical = bm25_index.search(query, k_each)             # e.g. Elasticsearch, OpenSearch
    semantic = vector_index.search(embed(query), k_each)
    pool = rrf([lexical, semantic])[:100]
    return rerank(query, pool)[:keep]                      # optional second stage
```

**Ways to build it.**

- **One engine** with both: Elasticsearch and OpenSearch, Vespa, Weaviate, Qdrant, Postgres with full-text search plus pgvector.
- **Two engines** merged in your code, as above.
- **Learned sparse retrieval**, such as SPLADE (Formal and colleagues, 2021), which uses a language model to produce keyword-like weights, including related terms not in the text. It slots into a keyword index.

**Merging options.**

| Method | Pro | Con |
|---|---|---|
| RRF | No tuning, scale-free | Ignores how strong a match is |
| Weighted score mix (after normalising) | Can be tuned; Bruch and colleagues (2023) found a convex combination often beat RRF given a little tuning data | Needs normalisation and tuning |
| Reranker over the union | Best quality | Extra cost and delay |

**Practical points.**

- **Tokenise well**: BM25 depends on how text is split; handle codes with hyphens, case, accents and other languages.
- **Weight**: let the query influence the mix; code-like queries lean on keywords.
- **Evaluate** with your own questions, including exact-term ones: recall@k and nDCG for each half and the combination ([[retrieval-metrics]], [[evals]]).
- **Filter** consistently on both sides ([[metadata]]).
- **Delay**: the two searches can run in parallel.

**Failure modes.** Stop words and stemming that break names; the two indexes going out of sync; scores merged without normalising; and tuning on a tiny test set.

?? Why does reciprocal rank fusion use ranks rather than raw scores?
- Ranks are more precise.
- *Keyword scores and vector similarities are on different scales, so ranks combine them without normalising.
- Raw scores are secret.
- It is faster to print.
>> Ranks put both lists on the same footing.

## 5
**Evidence.** BEIR (Thakur and colleagues, 2021) showed that a keyword baseline holds up well when moving to new domains, and that combining lexical and dense retrieval helps. Earlier, Cormack, Clarke and Büttcher (2009) introduced reciprocal rank fusion, which remains a standard because it is simple and hard to beat without tuning data. Bruch, Gai and Ingber (2023) analysed fusion functions and argued that a well-tuned weighted combination of normalised scores can outperform it.

**Learned sparse and multi-vector retrieval.** SPLADE (Formal and colleagues, 2021) expands queries and documents with related terms using a language model while keeping an inverted index. ColBERT (Khattab and Zaharia, 2020) keeps one vector per token and scores them in a late-interaction step, capturing exact and fuzzy matching in one model ([[ranking]]).

**Why dense search misses exact terms.** An embedding squeezes a passage into a fixed-size vector, which cannot keep every rare token. Embedding models trained on general data also see codes and names as unfamiliar. Better training data and domain tuning narrow the gap ([[embedding-models]]).

**Towards agents.** Agent-based retrieval issues several searches, mixing keyword and semantic queries, reading results and searching again, so that hybrid search becomes one tool among many ([[research-agents]], [[query-rewriting]]).

Open: how to choose the mix per query automatically; unified models that do exact and semantic matching without two indexes; and how to evaluate retrieval for questions whose answers span several documents.

?? What did Bruch and colleagues (2023) argue about fusion?
- That fusion should never be used.
- *That a well-tuned weighted combination of normalised scores can outperform reciprocal rank fusion.
- That RRF is always best.
- That keyword search is obsolete.
>> With a little tuning data, a weighted combination can beat the untuned rank-based method.

@@ embedding-models
say: Models trained specifically to turn text into vectors for search.
mixup: An embedding model is not a chat model, and a bigger or more famous model is not automatically a better embedder. Search models are trained for one job, putting related texts close together, and the best choice depends on your language, your documents and your questions, so you must test on your own data.
real: In 2022 Muennighoff and colleagues introduced MTEB, the Massive Text Embedding Benchmark, which compares embedding models across eight kinds of task, including retrieval, clustering and classification, over many datasets. They found that no single embedding model won on every task. The benchmark's public leaderboard became the usual place teams look when choosing a model for search, and a reminder that the leaderboard is a starting point: the right model for your documents has to be tested on your documents.

## 1
Imagine a librarian with a gift: she can read any passage and place it on a huge map of ideas, so that passages about similar things land close together. "How do I close my account?" lands next to "Account termination procedure" and far from "Office opening hours". She doesn't do this by matching words. She has learned from enormous amounts of text what goes with what.

An **embedding model** is that librarian, as a program. Give it a piece of text; it hands back a list of numbers, a point on the map, called a vector. Texts with similar meaning get nearby points. Searching then becomes finding the closest points.

Not all models are good at this. A model that writes beautiful essays may place passages badly. Embedding models are trained for this one job: putting the right question next to the right answer.

?? What does an embedding model produce?
- A summary in words.
- *A list of numbers (a vector) that places the text on a map of meaning, so similar texts are close.
- A translation.
- A yes or no.
>> Search compares those vectors to find related passages.

## 2
An **embedding model** is a neural network trained to map text (and sometimes images or audio) to a fixed-length vector, so that texts that should match, such as a question and the passage answering it, are close together ([[embedding]], [[similarity]]).

**Where it sits.** In [[rag]] and [[vector-search]]: you embed every chunk once and store the vectors; at question time you embed the question with the same model and find the nearest chunks ([[ann]]).

**How they are built.**

1. **Start** from a pretrained encoder, often one pretrained as a [[masked-lm|masked language model]] such as BERT, or increasingly from a decoder-only language model.
2. **Train contrastively** on huge numbers of pairs: question and answer, title and body, query and clicked page ([[contrastive]]). The model learns to pull matching pairs together and push others apart.
3. **Refine** on cleaner, harder, curated data, often with "hard negatives": passages that look relevant but are not.

**What you choose.**

- **Dimension**: from 256 to 4,096 numbers per vector; more can capture more but costs storage and speed.
- **Maximum input length**: how much text it can embed at once, from 512 to 8,000 or more tokens.
- **Languages and domain**: general English, multilingual ([[multilingual]]), code, legal, medical.
- **Open or hosted**: download and run it, or call an API ([[self-hosting]], [[llm-api]]).
- **Instructions**: some models need a prefix such as "query:" or "passage:".

**What it is not.** It is not the model that writes the answer, and not a database. And changing the embedding model means re-embedding everything, because vectors from different models cannot be compared.

**How to think about it.** The quality of retrieval is capped by how well the embedder places things. Teams pick models from leaderboards, then test on their own data. A model tuned to a domain or language often beats a bigger general one.

?? Why must the same embedding model be used for documents and for questions?
- It is cheaper.
- *Vectors from different models live on different maps and cannot be compared.
- Questions are shorter.
- It is the law.
>> Distances only mean something inside one model's space.

## 3
**Training by hand: the contrastive idea.** Take a batch of three question-passage pairs: (q1, p1), (q2, p2), (q3, p3). For question q1 the model computes its similarity to every passage in the batch. The correct passage is p1; p2 and p3 act as free negatives ("in-batch negatives").

Divide similarities by a temperature $\tau$ and apply softmax, then take the negative log of the probability given to the right passage. This is the InfoNCE loss.

**A good state.** Similarities for q1: with p1 0.8, with p2 0.2, with p3 0.1. Take $\tau = 0.5$, so the scaled scores are 1.6, 0.4, 0.2.

- $e^{1.6} = 4.95$, $e^{0.4} = 1.49$, $e^{0.2} = 1.22$; sum 7.67.
- Probability on p1: $4.95 / 7.67 \approx 0.65$.
- Loss: $-\ln 0.65 \approx 0.44$.

**A bad state.** Similarities with p1 0.3, p2 0.5, p3 0.1. Scaled: 0.6, 1.0, 0.2.

- $e^{0.6} = 1.82$, $e^{1.0} = 2.72$, $e^{0.2} = 1.22$; sum 5.76.
- Probability on p1: $1.82 / 5.76 \approx 0.32$.
- Loss: $-\ln 0.32 \approx 1.15$.

The bad state has a loss more than twice as large, so training pushes q1 towards p1 and away from p2.

**Why batch size matters.** With 3 in a batch there are only 2 negatives. With 32,000 there are 31,999, a much harder test, which is why large batches help.

**Storage cost.** 10 million chunks with 1,024-number vectors at 4 bytes each: $10^7 \times 1024 \times 4 \approx 41$ GB. Halving the dimensions halves it.

?? In the example, why is the loss larger in the "bad state"?
- The batch is bigger.
- *The model gives the correct passage a lower probability, because another passage looks more similar.
- Temperature is zero.
- There are no negatives.
>> Loss is minus the log of the probability on the right passage; lower probability means higher loss.

## 4
```python
from sentence_transformers import SentenceTransformer
model = SentenceTransformer("BAAI/bge-small-en-v1.5")          # 384-dimensional vectors
docs = ["How to close a current account.", "Branch opening hours."]
d = model.encode(docs, normalize_embeddings=True)
q = model.encode(["How do I shut my account?"], normalize_embeddings=True)
print((q @ d.T))          # cosine similarities, because the vectors are unit length
```

**Choosing a model.**

| Factor | Guidance |
|---|---|
| Quality | Check MTEB or a similar leaderboard for your task type and language, then test on your own questions |
| Size and speed | Small models (tens of millions of parameters) are fast and cheap; large ones, including LLM-based embedders, are slower and often better |
| Length | Match to your chunk size ([[chunking]]); long inputs cost more |
| Dimension | Some models support shortened vectors (Matryoshka training) for cheaper storage |
| Licence and privacy | Open weights can run in-house; APIs send text out |
| Languages | Use a multilingual model if documents or questions are not English |

**Test on your own data.**

1. Build 100 to 300 real questions with their right passages.
2. Embed the chunks with each candidate model.
3. Measure recall@k and nDCG ([[retrieval-metrics]], [[evals]]).
4. Compare cost and speed too ([[cost]]).

**Practical rules.**

- Use any query and passage prefixes the model expects.
- Normalise vectors if the model expects cosine similarity.
- Combine with keyword search ([[hybrid-search]]) and a reranker ([[ranking]]).
- Version your embeddings: store model name and version with the vectors. Changing it means a full re-embed and re-index.
- Check **truncation**: text beyond the maximum length is silently ignored.

**Failure modes.** Domain mismatch (a general model on legal text); poor handling of numbers, codes and negation ("covered" versus "not covered"); embeddings that cluster by style or length rather than meaning; and drift when document types change.

?? Why should you test several embedding models on your own questions rather than just pick the top of a leaderboard?
- Leaderboards are always wrong.
- *Leaderboards average over many tasks, but your documents, language and questions may favour a different model.
- Testing is free.
- All models are identical.
>> Fit to your data is what matters, and only a test on it can show that.

## 5
**From words to sentences to retrieval.** Sentence-BERT (Reimers and Gurevych, 2019) showed how to fine-tune BERT to produce sentence vectors that can be compared directly, making semantic search fast. Dense Passage Retrieval (Karpukhin and colleagues, 2020) trained separate encoders for questions and passages with in-batch negatives, beating keyword search on open-domain question answering. E5 (Wang and colleagues, 2022) and BGE (Xiao and colleagues, 2023) scaled weakly supervised contrastive pretraining on huge text-pair collections followed by fine-tuning.

**Embeddings from large language models.** Wang and colleagues (2023) fine-tuned a decoder-only language model on synthetic and real pairs to produce strong embeddings, and later systems such as NV-Embed (Lee and colleagues, 2024) refined the recipe. They tend to top leaderboards, at higher cost per embedding.

**Flexible sizes.** Matryoshka representation learning (Kusupati and colleagues, 2022) trains vectors so that the first few dimensions already work well, so you can truncate to save space; several commercial models now offer shortened outputs.

**Evaluation.** MTEB (Muennighoff and colleagues, 2022) standardised comparison across tasks and showed that no model dominates; later versions extend to more languages and domains. Concerns remain about models tuned to the benchmark.

**Domain and language.** Embedding models tuned to a field, a company's vocabulary or a language often beat general ones, even small ones, given a few thousand good pairs ([[fine-tuning]], [[lora]]).

Open: embeddings that handle negation, numbers and long documents; one model for text, images and tables ([[multimodal]]); and measuring retrieval quality cheaply without hand-labelled data.

?? What did Matryoshka representation learning (Kusupati and colleagues, 2022) make possible?
- Models that need no training.
- *Vectors whose first dimensions already work well, so they can be truncated to save storage.
- Translation between languages.
- Removing the need for vectors.
>> Training the nested prefixes to be useful lets you trade accuracy for size after the fact.

