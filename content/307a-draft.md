@@ disaster-recovery
say: Disaster recovery is the tested ability to bring data, models and services back after a region, an account or a person is lost, and a backup you have never restored is only a hope.
mixup: A copy is not a backup, and a backup is not a recovery plan. Copies kept in the same place, under the same login, fail together; and nobody knows a backup works until they have restored from it.
real: On 10 March 2021 a fire destroyed one data centre building of the French cloud company OVHcloud in Strasbourg and damaged another. Some customers lost data because their backups were kept in the same data centre or on the same campus as the servers they were meant to protect. The event is often used to teach that a backup must live somewhere a single disaster cannot reach.

## 1
Imagine you write a diary, and to be safe you keep a photocopy of every page. You put the copy in the drawer next to the diary. Then the house floods. Both are gone.

The copy was not wrong, it was in the wrong place. A real safety plan keeps a copy in a different building, perhaps a friend's house across town. It also asks a second question: if the diary vanished tonight, how long would it take to write it all out again from the copy, and how many recent pages would be missing?

Companies ask those questions about their data, their AI models and their services. Keeping copies far away, and practising bringing everything back, is called **disaster recovery**.

?? Why was the photocopy in the same drawer a poor backup?
- It was too small to read.
- *Whatever destroys the diary can destroy the copy too, because they are in the same place.
- Photocopies are not allowed.
- It cost too much.
>> A backup has to survive the same event that destroys the original, so it must be kept apart.

## 2
**Disaster recovery** (DR) is the set of copies, plans and practice that let you restore a system after something big goes wrong: a data centre fire, a cloud region outage, an account that is hacked or locked, a mistaken command that deletes a database, or a key person leaving.

Two numbers define what "recovered" means:

- **RPO (recovery point objective)**: how much recent data you can afford to lose. An RPO of one hour means backups at least hourly.
- **RTO (recovery time objective)**: how long you can afford to be down.

Smaller numbers cost more. A bank may need minutes for a payments service, while a monthly report can wait days.

**What you must be able to restore.** Not only the database. For an AI service the list includes the code ([[git]]), the data, the trained model versions in the [[model-registry]], the settings and secrets, and the infrastructure itself, so the whole thing can be rebuilt ([[iac]]).

**What it is not.** It is not high availability, which keeps a service running through small failures such as one server dying. DR is for the failures big enough that availability tricks give up. It is also not the same as a [[rollback]], which undoes one bad release.

**How to think about it.** Ask three questions of every important thing: where is the other copy, how old is it, and has anyone restored from it recently? The [[cloud]] makes the first answer easy, since regions are separate, and the third hard, since nobody checks until the day it matters. Recovery also connects to [[monitoring]], which tells you something has failed, and to [[incident-response]], which is the human side of the plan.

?? A team says they have backups. What is the most useful follow-up question?
- How many gigabytes is the backup?
- *When did you last restore from it, and how long did that take?
- Which colour is the dashboard?
- Who bought the disks?
>> A backup only counts once a restore has been tried and timed.

## 3
**Choosing RPO and RTO by hand.** A fraud-detection service scores card payments. Suppose the model registry and feature data are backed up like this:

| Item | Backup method | RPO | Time to rebuild | RTO |
|---|---|---|---|---|
| Model files | Copied to a second region on every release | 0 to 1 day (since last release) | 20 minutes | 30 minutes |
| Feature database | Snapshot every hour | 1 hour | 90 minutes to restore | 2 hours |
| Transaction log | Streamed to a second region continuously | seconds | 10 minutes | 15 minutes |

The service as a whole is only as good as its slowest part: it cannot be back before the feature database is, so the service RTO is about 2 hours, and the data you could lose is up to one hour of features.

**Is that acceptable?** Suppose the business says it can lose at most 15 minutes of feature data and be down at most 1 hour. Then hourly snapshots fail the RPO. To fix it, snapshot every 15 minutes, or replicate the database continuously. And a 90-minute restore fails the RTO, so you need a warm standby database that is already running in the second region.

**The cost ladder.** Roughly, from cheapest to dearest:

1. **Backup and restore**: copies in another place; hours to days to recover.
2. **Pilot light**: a minimal copy of the system always running; tens of minutes.
3. **Warm standby**: a scaled-down full copy; minutes.
4. **Active-active**: two live copies sharing the load; seconds, and the most expensive.

?? The feature database is snapshotted hourly and takes 90 minutes to restore. The business wants to lose at most 15 minutes of data. Which number fails?
- The RTO only.
- *The RPO fails, since up to an hour of data could be lost.
- Neither, since it was backed up.
- The model files.
>> Hourly snapshots can lose up to 60 minutes of data, which is more than the 15 minutes allowed.

## 4
**The 3-2-1 rule**: keep 3 copies of the data, on 2 different kinds of storage, with 1 copy off-site. Add a fourth idea for modern attacks: keep one copy that cannot be changed or deleted, even by an administrator.

```python
# A restore drill, run on a schedule, is the real test of a backup
import time, subprocess
start = time.time()
subprocess.run(["restore-db", "--snapshot", "latest", "--target", "dr-test"], check=True)
rows = query("dr-test", "SELECT count(*) FROM transactions")
age_min = (time.time() - latest_snapshot_time()) / 60
assert rows > MIN_ROWS, "restore produced a suspiciously small table"
print(f"restore took {(time.time()-start)/60:.1f} min, data is {age_min:.0f} min old")
```

**Typical tools and settings.**

| Need | Common approach |
|---|---|
| Databases | Point-in-time recovery, continuous log shipping, cross-region replicas |
| Object storage | Versioning, cross-region replication, object lock (write once) |
| Infrastructure | Everything as code so a region can be rebuilt ([[iac]], [[gitops]]) |
| Models and data | Registry with copies in a second region; versioned data ([[data-versioning]]) |
| Secrets | Backed up separately, encrypted, with the keys held somewhere else ([[secrets]]) |

**Failure modes you will meet.**

- **Same-account backups.** An attacker or a mistake with one login deletes the data and the backups. Use a separate account for backups.
- **Replication is not backup.** A replica faithfully copies a deleted table, or a corrupted one, in seconds.
- **Untested restores.** The file is there but the encryption key is not, or the restore takes three days.
- **Hidden dependencies.** The service is back but needs a login system, a DNS entry or a model provider that is also down ([[dns-tls]]).
- **Region capacity.** In a big outage everyone fails over to the same second region; reserve capacity ahead if the service is critical.

**Habits.** Run game days: pretend a region is gone and recover for real. Keep the runbook where it can be read when your systems are down. Record measured RPO and RTO after each drill and compare them with the targets.

?? Why is a database replica not a substitute for a backup?
- Replicas are always slower.
- *A replica copies mistakes, such as a deleted or corrupted table, almost immediately.
- Replicas cannot be in another region.
- Backups are always cheaper.
>> Replication keeps copies in step, including the bad changes; a backup keeps a past state you can go back to.

## 5
**The new dependency: outside model providers.** Many products now call a model hosted by a third party. If that provider has an outage, changes a model version, or ends access, a perfectly backed-up service can still stop working. Recovery plans increasingly name fallbacks: a second provider, a smaller self-hosted model, or a degraded mode that uses simpler rules ([[fallbacks]], [[model-routing]], [[self-hosting]]). Financial regulators treat such concentration on a few providers as a risk to the system as a whole; in the European Union the Digital Operational Resilience Act (DORA, which applies from January 2025, and not to be confused with the delivery metrics in [[dora]]) requires financial firms to manage risks from outside technology providers and to test their resilience.

**Behaviour is hard to back up.** A model you call by name may change underneath you. Saving the weights is easy when you own them; saving the behaviour of someone else's model is not, so teams keep evaluation sets ([[evals]]) that tell them whether a replacement is good enough, and pin model versions where providers allow it.

**Resilience at scale.** Google's book on site reliability engineering (Beyer and colleagues, 2016) describes treating recovery as something you practise continuously, and chaos engineering, popularised at Netflix in the 2010s, deliberately breaks parts of live systems to find weak spots before a real failure does. Large training runs add their own recovery problem: saving [[checkpoints]] often enough that a failed chip costs minutes of work, not days.

**AI-specific risks.** Poisoned or corrupted training data can be hidden inside backups for months ([[poisoning]]); restoring "the last good state" needs to know which state was good. Models can leak training data, so backups of datasets carry the same privacy duties as the originals ([[retention]], [[residency]]).

Open: how to specify and test recovery of a system whose behaviour, not just its files, depends on a provider you do not control, and how to make fallbacks that are actually as good as the primary.

?? Why might a service with perfect backups still fail when a model provider has an outage?
- Backups delete the model.
- *The service depends on something outside what was backed up: the provider's hosted model.
- Providers never have outages.
- Backups only cover images.
>> Recovery plans must cover external dependencies, for example with a second provider or a smaller local model.

@@ code-hosting
say: Code hosting sites such as GitHub and GitLab give a team a shared home for its repositories, where every change is proposed as a pull or merge request, tested, reviewed and then merged.
mixup: Git and GitHub are not the same thing. Git is the version-control tool that runs on your computer; GitHub and GitLab are services that host Git repositories and add reviews, issues and automation around them.
real: In June 2018 Microsoft announced that it would buy GitHub for 7.5 billion US dollars in shares, and the deal closed in October of that year. GitHub, founded in 2008, by then hosted the code of a very large share of the world's open-source projects. Many open AI models and their training code are published through GitHub, and through the Hugging Face Hub, which is also built on Git.

## 1
Imagine a group of friends writing a story together. Each friend has a private notebook. If everyone just wrote in the same notebook at once, pages would be torn, lines crossed out and arguments would start.

So the group uses a shared table. Anyone can take a copy of the story, write a new chapter in their own notebook, and then put it on the table with a note: "Here is my chapter, please read it." The others read it, say "fix this line", and when everyone agrees, the chapter is added to the main story.

A **code hosting site** is that shared table for programmers. The note with the chapter is called a **pull request** (on GitHub) or a **merge request** (on GitLab).

?? In the story analogy, what is a pull request?
- Deleting the whole story.
- *Putting a new chapter on the table and asking others to read it before it joins the main story.
- Printing the story.
- Copying someone else's notebook without asking.
>> A pull request proposes a change and invites review before it is merged.

## 2
A **code hosting service** stores your [[git]] repositories online so a team can share them, and adds the tools a team needs around them. The best known are GitHub, GitLab and Bitbucket.

**The workflow.**

1. Make a new **branch**, your own line of changes, from the main code ([[branching]]).
2. Make your changes and commit them.
3. Push the branch and open a **pull request** (GitHub) or **merge request** (GitLab). It shows exactly which lines changed.
4. Automatic checks run: tests, [[linting|linters]] and builds ([[ci-cd]]).
5. Teammates leave comments, line by line ([[code-review]]).
6. When the checks pass and a reviewer approves, the change is **merged** into the main branch.

**What it adds to Git.** Permissions (who may change what), issues and project boards, automation, a place for documentation, and a history of who proposed and approved every change. That history is useful for audits and for finding out why something was done.

**What it is not.** It is not Git itself, and it is not the place your service runs. It holds the code; a pipeline then builds it and deploys it elsewhere.

**How to think about it.** The main branch is the team's single agreed version of the truth. A merge request is the one doorway into it, and the doorway has guards: automatic tests, human reviewers and permissions. AI work needs the same doorway. Training code, prompts and evaluation scripts are all code, and models and datasets are often hosted on Git-based sites too.

?? Why do teams protect the main branch so that changes can only arrive through merge requests?
- To make Git faster.
- *So every change is tested and reviewed before it becomes part of the shared version.
- Because Git forbids direct edits.
- To hide the code from the team.
>> One guarded doorway means nothing reaches the shared code without checks and a second pair of eyes.

## 3
**One merge request, step by step.** Suppose the fraud team wants to change a score threshold from 0.80 to 0.75.

| Step | What happens | Who or what |
|---|---|---|
| 1 | `git switch -c lower-threshold` makes a branch | the author |
| 2 | Edit one line in `config.yaml`, commit with a clear message | the author |
| 3 | `git push` and open a merge request | the author |
| 4 | Tests run: 214 pass, 1 fails | CI |
| 5 | Author sees a failing test about alert volume, adjusts the expected number | the author |
| 6 | Reviewer asks: "What does this do to false alarms?" and the author links an evaluation | reviewer |
| 7 | Checks green, one approval, click merge | reviewer |
| 8 | Pipeline deploys the new version | CI/CD |

The trail afterwards answers: who changed it, when, why, who approved it, and which tests ran. That is hard to get from email.

**Conflicts.** If two people change the same line, Git cannot decide which wins. The second person to merge sees a conflict and must choose by hand, which is why small, short-lived changes are easier to merge ([[branching]]).

**Merge options.** A *merge commit* keeps every commit and adds one joining them. A *squash* combines the branch into one commit. A *rebase* replays the branch's commits on top of the latest main so history stays in a straight line.

?? Two people edit the same line on different branches. What happens when the second merges?
- Git picks the longer version.
- *Git reports a conflict and a person must decide what the line should say.
- Both lines are deleted.
- Nothing, it works automatically.
>> Git can combine changes to different lines on its own but cannot choose between two edits to one line.

## 4
**Common settings on a team repository.**

| Setting | What it does |
|---|---|
| Branch protection | No direct pushes to main; changes need a merge request |
| Required checks | Tests, linting and security scans must pass before merging |
| Required reviews | One or two approvals; stale approvals dismissed when new code is pushed |
| CODEOWNERS file | Automatically asks the right team to review files they own |
| Signed commits | Proof of who wrote a change |
| Merge queue | Tests each change against the latest main before merging, so two good changes cannot combine into a broken one |

```yaml
# .github/workflows/ci.yml : checks on every pull request
name: ci
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install -r requirements.txt
      - run: ruff check . && pytest -q
```

GitLab's equivalent is a `.gitlab-ci.yml` file with the same idea in different words.

**Failure modes.**

- **Giant merge requests** that nobody can truly review. Keep them small.
- **Secrets committed by accident.** Once pushed, treat a key as leaked and rotate it ([[secrets]]); use scanning that blocks pushes containing keys.
- **Flaky tests** that make people ignore red builds.
- **Large files.** Git is poor with big model weights; use Git LFS or a model hub, and keep data under [[data-versioning]].
- **Supply-chain risk.** Third-party actions and dependencies run in your pipeline ([[supply-chain]]); pin them to fixed versions.

**Self-hosting.** GitLab can run on your own servers, which some banks and governments need for data residency; GitHub offers an enterprise version too. The trade is that you run and patch it yourself.

?? What does a merge queue protect against?
- Slow internet.
- *Two changes that each pass alone but break the code when combined.
- Reviewers who are away.
- Large file uploads.
>> It tests each change on top of the latest main, which catches clashes between changes that were tested separately.

## 5
**Open models live here.** Public code and weights are shared through GitHub and, for models and datasets, the Hugging Face Hub, which stores them as Git repositories. Releases, issue threads and forks have become the way open AI projects are developed and audited.

**Coding agents are new participants.** Tools such as GitHub's Copilot coding agent, Anthropic's Claude Code and others can read an issue, make a branch, run tests and open a merge request themselves ([[coding-agents]], [[ai-coding]]). That raises questions that the review process was not designed for: reviewers face more changes than before, a change written by a tool is not automatically understood by the person approving it, and a pipeline that runs agent-written code needs the same sandboxing as any untrusted code ([[sandbox]], [[tool-permissions]]).

**Evidence on review load.** Studies of modern code review at companies, such as Sadowski and colleagues (2018) on Google, found that reviews are usually small and fast, and are as much about sharing knowledge as finding bugs. If agents multiply the number of changes, that balance may shift. Researchers and vendors are experimenting with AI reviewers that comment first so humans can concentrate on design and risk ([[code-review]]).

**Security of the platform itself.** Attacks on build pipelines, stolen tokens and malicious packages make the host a target. Practices such as short-lived credentials, signed commits and provenance records for builds are spreading ([[build-systems]], [[model-signing]]).

Open: how to review the output of agents at the pace they produce it, how to give an agent enough permission to be useful without giving it the keys to production, and how to keep an auditable trail when the author is a tool.

?? What new difficulty do coding agents add to merge requests?
- Merge requests can no longer be tested.
- *Humans may face far more changes to review, some written by a tool that they did not follow step by step.
- Git stops working.
- Agents cannot use branches.
>> Review capacity, not writing speed, becomes the bottleneck, so process and permissions need to adapt.

@@ branching
say: A branching strategy is the team's agreement on how branches are made and merged, and the main choice is between short-lived branches merged into main every day and longer-lived release branches.
mixup: More branches do not mean more safety. Long-lived branches drift away from main, so merging them later is risky and painful. Many teams find that merging small changes often is safer.
real: In 2010 Vincent Driessen published a blog post, "A successful Git branching model", describing a scheme with long-lived main and develop branches plus feature, release and hotfix branches. It became known as Git Flow and was widely copied. In 2020 he added a note saying that it suited software shipped as numbered versions, but that teams who deliver continuously, as most web services do, should consider a simpler way.

## 1
Think of a road with lots of building work. One way to do it is to close a whole lane for months while a team builds a new junction off to the side, then bolt it on at the end. If the road moved in the meantime, the junction may not fit.

The other way is to make a small change each day, a metre of new kerb here, a new sign there, and keep the road open all the time. Each change is easy to check, and nothing is ever far from the real road.

Programmers face the same choice. A **branch** is a separate line of work. A **branching strategy** is the team's rule for how long branches live and how they join the main road.

?? Why is merging small changes often usually easier than merging one huge change at the end?
- Small changes are always correct.
- *Each small change stays close to the main code, so clashes are few and easy to understand.
- Merging takes no time at all.
- Large changes cannot be saved.
>> The longer a branch lives, the more the main code moves away from it.

## 2
A **branching strategy** is how a team uses [[git]] branches: when to create them, how long they live, and how they reach the main branch. It sits on top of the workflow of a [[code-hosting|code hosting service]], where changes arrive as merge requests.

**Three common strategies.**

- **Trunk-based development**: everyone works in short branches, merged to main (the "trunk") at least daily, often with unfinished features hidden behind [[feature-flags|flags]]. Main is always releasable.
- **GitHub Flow**: one main branch and short feature branches, each merged through a pull request and deployed soon after.
- **Git Flow**: long-lived main and develop branches, with release and hotfix branches. Good for software shipped in numbered versions that must be maintained side by side, such as a library or an app in app stores.

**What it is not.** It is not about tools; Git allows all of these. It is a team habit, and it decides how painful merging is and how fast you can ship.

**How to think about it.** Every branch is a bet that the main code will not change in a way that clashes with yours. The longer the branch lives, the worse the bet. Short branches make [[ci-cd]] work well, because every change is tested against current main. Long branches delay the discovery of clashes. For AI teams, that means code, prompts and evaluation sets change together in small steps ([[release-versioning]]).

?? A team ships a web service several times a day. Which strategy usually fits best?
- Git Flow with monthly release branches.
- *Short-lived branches merged to main daily, as in trunk-based development.
- One branch per person that is never merged.
- Copying the folder each week.
>> Continuous delivery rewards small, frequent merges and an always-releasable main.

## 3
**Why long branches hurt: a small count.** Suppose a team of 10 people each merges one change a day to main, and each change touches 5 files out of 500.

For a branch that lives 1 day, 9 other people have merged about 9 changes meanwhile, touching up to 45 file-slots out of 500. The chance that your 5 files overlap with theirs is modest.

For a branch that lives 20 working days, about $9 \times 20 = 180$ changes land on main. Even allowing for overlap, the files they touch cover much of the code. The chance of at least one clash is now high, and the clashes can be tangled together.

A rough model: if each other change touches any given file with probability $p = 5/500 = 0.01$, then the chance that a specific file of yours is untouched after $m$ other changes is $(1 - p)^m$.

- After 9 changes: $0.99^{9} \approx 0.91$, so each of your files is hit with about 9% chance.
- After 180 changes: $0.99^{180} \approx 0.16$, so each file is hit with about 84% chance.

With 5 files, the chance that none clashes is $0.91^5 \approx 0.62$ on a 1-day branch, but only $0.16^5 \approx 0.0001$ on a 20-day branch. (Real changes are not random, so this overstates, but the direction is right.)

**Hiding unfinished work.** To merge daily when a feature takes weeks, put it behind a flag that is off. The code is merged and tested but not visible to users.

?? In the model, after 9 other changes each of your files is hit with about what chance?
- About 1%
- *About 9%
- About 50%
- About 84%
>> The chance a file is untouched is 0.99^9 ≈ 0.91, so it is hit with about 9% chance.

## 4
**What each approach needs.**

| | Trunk-based | GitHub Flow | Git Flow |
|---|---|---|---|
| Branch life | Hours to a day | Days | Weeks for features, release branches for a while |
| Main branch | Always releasable | Always releasable | Develop is "next"; main is "released" |
| Needs | Fast CI, flags, good tests | Good CI, quick reviews | Discipline, version support |
| Fits | Services, continuous delivery | Most web teams | Libraries, apps, regulated releases |
| Risk | Broken main if tests are weak | Branches grow if reviews are slow | Painful merges, delayed feedback |

```bash
# A typical short-lived branch
git switch main && git pull
git switch -c fix-timeout-handling
# ...edit, test...
git commit -am "Retry model call once on timeout"
git push -u origin fix-timeout-handling   # then open a pull request
# after merge:
git switch main && git pull && git branch -d fix-timeout-handling
```

**Practical habits.**

- Rebase or merge main into your branch daily so it never falls far behind.
- Keep changes small enough to review in about 15 minutes ([[code-review]]).
- Use **required checks** so a broken change cannot reach main ([[ci-cd]]).
- For releases, **tag** a commit and, where support is needed, make a release branch from the tag only for fixes ([[release-versioning]]).
- Use **flags** to separate deploying code from turning features on ([[feature-flags]], [[canary]]).

**ML-specific wrinkles.** Notebooks produce messy diffs that are hard to merge; strip outputs or use tools that diff them sensibly. Model weights and datasets do not belong in Git history ([[data-versioning]], [[model-registry]]). An experiment branch that lives for months is usually a sign that the experiment should become a tracked run, not a branch ([[experiment-tracking]]).

**Failure modes.** The "integration hell" week before a release; a main branch that is often red; copies of a branch that are merged in different orders on different machines.

?? Why do trunk-based teams use feature flags?
- To slow down merging.
- *So unfinished features can be merged to main daily while staying switched off for users.
- To avoid writing tests.
- Flags replace branches in Git.
>> Flags separate merging code from releasing it, so branches can stay short.

## 5
**Evidence.** The research programme behind the DORA reports (Forsgren, Humble and Kim, 2018, in the book *Accelerate*) found that high-performing teams tend to use trunk-based development with short-lived branches, and that this was associated with faster and more stable delivery ([[dora]]). Google keeps most of its code in one large repository with a trunk-based approach, as described by Potvin and Levenberg (2016).

**Agents in parallel.** Coding agents can work on many tasks at once, each on its own branch or in its own copy of the repository, which makes merging the bottleneck ([[coding-agents]], [[multi-agent]]). Several agents may edit the same files, and tests may pass on each branch but fail when the branches combine. Teams are experimenting with merge queues, isolated working copies for each agent, tasks split so agents rarely touch the same files, and agents that resolve conflicts themselves, with people checking the result.

**Semantic conflicts.** Git detects clashes in lines, not in meaning. Two branches may change different files yet break each other, for example one renames a function and another adds a call to the old name. Tests and type checks catch many of these ([[linting]], [[testing]]); the rest are found only in production.

**Beyond code.** Versioning data, prompts, models and evaluation sets together, so a change in any of them can be branched and compared, is an active area ([[prompt-versioning]], [[data-versioning]]).

Open: how to merge the work of many agents safely and cheaply, how to detect meaning-level conflicts automatically, and what a "branch" should mean for things that are not text, such as a trained model.

?? Why can a pair of branches pass tests separately and still break after merging?
- Git randomly changes code.
- *Git detects clashes in lines, not in meaning, so two compatible-looking edits can still break each other.
- Tests are not run on branches.
- Merging always deletes tests.
>> A semantic conflict hides between files, so the combined result needs its own tests.

@@ code-review
say: In code review a second person reads every change before it merges, which catches bugs, spreads knowledge and keeps the code consistent.
mixup: Code review is not mainly a bug hunt, and it is not a test of the author. Studies find that its biggest benefits are shared understanding and better design, and a good review comments on the code, not on the person.
real: Bacchelli and Bird (2013) studied code review at Microsoft by observing and interviewing developers. They found that although finding defects was what developers expected from review, the outcomes were just as much about sharing knowledge, spreading awareness of changes, and finding better solutions. Sadowski and colleagues (2018) found a similar picture at Google, where most changes are small and reviewed quickly.

## 1
When you write an essay, you read it three times and still miss a typo, or a sentence that makes sense only to you. Then a friend reads it and spots the problem in seconds. Not because your friend is cleverer, but because they come to it fresh, without the picture in your head.

**Code review** is that friend, built into the way programmers work. Before a change joins the shared code, a second person reads it and asks questions: does it do what it says, is it clear, did you think about the odd cases?

The author gets better code. The reviewer learns what is changing in the project. Both learn from each other, and the team's code ends up looking like it was written by one careful person.

?? Why does a fresh reader spot problems the author missed?
- Readers are always smarter.
- *They do not have the author's picture in their head, so unclear or missing parts stand out.
- They read faster.
- Authors never make mistakes.
>> The author sees what they meant; the reviewer sees what is actually there.

## 2
**Code review** is the practice of having one or more teammates read and approve a change before it is merged into the shared code. It usually happens on a merge request in a [[code-hosting|code hosting service]], where reviewers comment on individual lines and the author replies or changes the code.

**What reviewers look for.**

- **Correctness**: does it do what is claimed, including edge cases?
- **Design**: does it fit the system, or will it be hard to change later?
- **Clarity**: could a new teammate understand it? Are the names honest?
- **Tests**: do they prove the behaviour, and would they fail if the code were wrong?
- **Safety**: could it leak data, skip a permission check or break other services ([[web-security]])?

**What machines should do instead.** Formatting, style and many simple bugs belong to [[linting|linters and type checkers]] and tests, so people can spend their attention on design and risk.

**What it is not.** It is not an audit of the author, not a gate that one person controls, and not a substitute for testing ([[testing]]).

**How to think about it.** A review is cheap insurance with a second job: teaching. Small changes get thoughtful reviews, and giant ones get "looks fine". Review also connects to [[ci-cd]], where machines check the mechanical things first, and to [[ai-coding]], where much of the code a reviewer reads may now have been written by a model that nobody can question about its intent. The rule that every change is reviewed matters more, not less, in that world.

?? Which job is best left to automatic tools so reviewers can focus on design?
- Judging whether the design fits the system.
- *Checking formatting and simple style rules.
- Deciding what the product should do.
- Explaining the change to teammates.
>> Machines are better at consistent mechanical checks; people are better at judgement.

## 3
**Why small changes review better.** Suppose a reviewer can read about 200 lines carefully in 30 minutes and then attention drops. A 100-line change fits in one sitting. A 1,500-line change cannot, so the reviewer skims, approves what looks reasonable, and misses things.

A simple calculation. Say a careful read catches 70% of the problems in a chunk, and a skim catches 20%. A 1,500-line change with 6 problems read as 200 careful lines and 1,300 skimmed lines: expected problems caught about $6 \times (200/1500 \times 0.70 + 1300/1500 \times 0.20) = 6 \times (0.093 + 0.173) \approx 1.6$. Split into 15 changes of 100 lines, each carefully read, expected catches are $6 \times 0.70 = 4.2$. (The percentages are illustrative, not measured, but the direction matches experience.)

**A review of a small change, by hand.**

```python
def average_score(scores):
    return sum(scores) / len(scores)
```

Reviewer comments, in order of importance:

1. "What happens when `scores` is empty? This divides by zero." (correctness)
2. "Is there a test for the empty case?" (tests)
3. "Name suggests one number, but is the average of *all* transactions what we want, or per customer?" (design)
4. "Nit: add a short docstring." (small, optional)

Good reviewers mark the difference between *must fix* and *nit*, and say why.

?? In the illustration, why are the 15 small changes reviewed better than one 1,500-line change?
- Small changes contain fewer problems in total.
- *Each small change can be read carefully, whereas a huge one gets skimmed and problems slip by.
- Reviewers get paid more.
- Large changes cannot be reviewed.
>> Attention is limited, so smaller pieces get more careful reading per line.

## 4
**Habits of effective review.**

| For authors | For reviewers |
|---|---|
| Keep changes small and focused | Respond within a working day, so work is not blocked |
| Write what and why in the description, link the issue | Read the tests first: they say what the author thinks the code does |
| Review your own diff before asking | Ask questions rather than issue orders |
| Run the checks before requesting review | Separate blocking comments from suggestions |
| Say how you tested | Approve when it is good enough, not perfect |

**Tools.** Required approvals, CODEOWNERS (the right team is asked automatically), review bots that comment on style and coverage, and templates for the description. Metrics worth watching include time to first review and the size of changes, not the number of comments.

**Reviewing machine-written code.** When a model wrote a change, review harder on these:

- **Plausible but wrong**: it compiles and looks tidy but uses a function that does not exist, or the wrong one.
- **Tests that prove nothing**: a test that restates the code, or is changed to pass.
- **Scope creep**: unrelated edits, deleted checks, changed settings.
- **Security**: invented package names (a known attack is registering a name that models tend to make up), hard-coded secrets, missing permission checks ([[supply-chain]], [[secrets]]).
- **Not understood**: if the author cannot explain a section, it should not merge.

**Failure modes.** The rubber stamp ("LGTM" in ten seconds), the bottleneck (one reviewer for everything), bike-shedding (long arguments about names while a design flaw passes), and reviews that become personal. Pair programming and a short call can replace slow, heated comment threads.

?? Why should a reviewer read the tests first?
- Tests are always shorter.
- *They show what the author believes the code should do, so you can check the code against that.
- Tests never contain bugs.
- It saves reading the code.
>> The tests are a description of intended behaviour, which makes gaps and mismatches easy to see.

## 5
**What it achieves.** Bacchelli and Bird (2013) and Sadowski and colleagues (2018) describe review as mostly small, quick and social. Earlier, Fagan (1976) at IBM described formal inspections, with defined roles and meetings, and reported that they found many defects early; modern review replaced the meetings with lightweight tool-based comments.

**AI as reviewer.** Models now read changes and comment on them, often as a first pass: pointing out bugs, missing tests, and risky patterns, leaving humans to judge design and context ([[llm-judge]], [[ai-coding]]). Benefits include speed and tirelessness. Risks include confident wrong comments, noise that trains people to ignore the bot, and a quiet shift of responsibility to a tool. Many teams therefore tune bots to speak rarely and only when sure.

**Does AI help the author?** The METR study (2025), a randomised trial with sixteen experienced open-source developers working in their own large repositories, found they took longer with AI tools than without, although they believed they were faster. It is one small study, with a particular setting, but it is a reminder to measure rather than assume, and that time saved writing can reappear as time spent reviewing.

**Open questions.**

- How to keep human understanding of a codebase when much of it is written and first-reviewed by machines.
- How to measure review quality, not just speed.
- How to review changes to things that are not code: prompts, model settings, datasets ([[prompt-versioning]]).
- Whether a reviewing agent and an authoring agent can share blind spots, so that both miss the same flaw.

?? What did the METR (2025) trial find about experienced developers using AI tools on their own repositories?
- They finished much faster and knew it.
- *They took longer with the tools, although they believed they were faster.
- They stopped needing reviews.
- There was no way to measure time.
>> Perceived and measured speed can differ, so teams should measure their own results.

@@ integration-tests
say: Integration and end-to-end tests run several parts of a system together, up to a whole user journey, to catch the faults that only appear at the joins between parts.
mixup: Passing unit tests does not mean the system works. Each part can be correct alone and still fail together, for example when two parts disagree about units, formats or timing.
real: In September 1999 NASA's Mars Climate Orbiter was lost as it arrived at Mars. One team's software produced thrust figures in pound-force seconds, while the navigation software expected newton-seconds. Each piece worked on its own terms. The failure lived at the join between them, which is the kind of fault integration tests exist to find.

## 1
Imagine a relay team. Each runner has trained alone and posts a great time. On race day the first runner sprints in and holds out the baton, but the second runner is looking the other way. The baton drops.

Nothing is wrong with either runner. The failure is in the **handover**.

Software has handovers everywhere: one piece of code passes data to another, a website calls a server, a server calls a database or a model. A test of one piece alone, a **unit test**, cannot see a bad handover. An **integration test** practises the handover between a few pieces. An **end-to-end test** runs the whole race, from the first runner to the finish line, the way a real user would.

?? What do integration tests catch that unit tests cannot?
- Spelling mistakes.
- *Faults at the joins between parts that each work correctly alone.
- Faults inside a single function.
- Slow computers.
>> The unit tests only check each part by itself; the handover is not tested until the parts run together.

## 2
**Integration tests** run two or more real components together and check they cooperate: a service with its database, a service with another service's API, a pipeline with its storage. **End-to-end (E2E) tests** run the entire system, often through the same entrance a user would use, such as a browser or a public [[apis|API]].

Together with [[testing|unit tests]] they form a **test pyramid**:

- **Many unit tests**: fast, cheap, precise.
- **Fewer integration tests**: slower, but they cover joins.
- **A handful of end-to-end tests**: slowest and most fragile, but they prove the whole journey works.

**What they are for.** Mismatched formats or units, wrong settings, missing permissions, a database column that is not what the code expects, timeouts, and the order in which things happen.

**What they are not.** They are not a replacement for unit tests; they are slow and, when one fails, the cause could be anywhere. Finding it is a job for [[debugging]].

**How to think about it.** Each kind of test answers a different question. Unit tests: "is this piece correct?" Integration tests: "do these pieces agree?" End-to-end tests: "can a person do the thing they came for?" For an AI product, that last question might be: can a user upload a document, ask a question, and get an answer that cites it? The model is only one piece; the upload, storage, search, prompt, model call and display must all work. Integration testing sits in [[ci-cd]], where each change is tested before release.

?? Which test would best check that a user can upload a document and get a cited answer?
- A unit test of the tokeniser.
- *An end-to-end test that goes through the whole journey.
- A linter.
- A test of the spelling of button labels.
>> Only a test that runs every part together shows that the whole journey works.

## 3
**The join, by hand.** Two services. A *payments* service sends the fraud service a JSON message. The fraud service multiplies the amount by an exchange factor and scores it.

Payments sends `{"amount": 2500, "currency": "AED"}`, meaning 2,500 dirhams. But the fraud service was written to expect the amount in **fils** (1 dirham = 100 fils), so reads 2,500 fils = 25 dirhams.

- Unit test of payments: `amount == 2500` for a 2,500 dirham payment. Pass.
- Unit test of fraud: given `amount=2500` (fils) the score is low. Pass.
- Integration test: send a real 2,500-dirham payment from one to the other and assert that the fraud service sees "2,500 AED". It reads 25 AED. **Fail.**

Both units were right by their own rules. The disagreement lived between them.

**Typical integration cases.**

| Test | What it exercises |
|---|---|
| Service plus real database | Queries, indexes, transactions ([[databases]]) |
| Service A calls service B | Request and response formats ([[apis]]) |
| Pipeline reads and writes storage | Paths, permissions, file formats |
| App calls a model endpoint | Prompt format, timeouts, output parsing |

**A "contract" shortcut.** Rather than run both services, each side tests against a shared written description of the message. If the description says the amount is in dirhams, both sides' tests check it.

?? In the example, which test finds the mismatch in units?
- The payments unit test.
- The fraud unit test.
- *The integration test that sends a real payment from one service to the other.
- None of them could.
>> Only a test that connects both sides sees that one means dirhams and the other fils.

## 4
```python
# pytest: an integration test with a real database in a container
import pytest, requests, psycopg2

@pytest.fixture(scope="session")
def db(postgres_container):                      # e.g. from the testcontainers library
    conn = psycopg2.connect(postgres_container.get_connection_url())
    run_migrations(conn)
    yield conn

def test_score_is_saved(db):
    r = requests.post(f"{BASE}/score", json={"amount": 2500, "currency": "AED"})
    assert r.status_code == 200
    row = db.cursor().execute("SELECT amount_aed FROM scores ORDER BY id DESC LIMIT 1")
    assert row.fetchone()[0] == 2500             # the join agrees about units
```

**Tools.** pytest and test containers for services and databases; Playwright or Cypress for browser journeys; Postman or similar for API checks; docker compose to start a small copy of the system ([[docker]]).

**Test doubles.** Real parts are slow or costly, so tests often swap in fakes. Use real components for the join you are testing, and fakes for the rest. A fake model server that returns fixed answers makes tests quick and repeatable; a smaller set of tests with the real model checks that the fake has not drifted from the truth.

**Failure modes.**

- **Flaky tests**: they pass and fail without code changes, because of timing, shared data or network. Quarantine them quickly; people stop trusting red builds.
- **Slow suites**: run unit tests first and run end-to-end tests on fewer, key journeys.
- **Shared test environments** where tests interfere with each other. Give each run its own data.
- **Passing in test, failing in production**: environments differ in versions, permissions and data ([[train-serve-skew]]).
- **Tests that check too much detail** and break with every harmless change.

**For ML systems.** Assert on properties, not exact text: the response parses as the expected schema, the answer cites a document that was retrieved, latency stays inside limits. Keep a small golden set of known cases ([[golden-sets]], [[evals]]). Because model output varies, check scores over many runs, not one.

?? Why do teams run most end-to-end tests on only a few key user journeys?
- End-to-end tests cannot fail.
- *They are slow and fragile, so a few valuable ones are kept on top of many faster tests.
- Journeys are not important.
- They are free to run.
>> The test pyramid keeps the expensive tests few and the cheap tests many.

## 5
**Beyond the pyramid.** Software teams have long debated how much to rely on end-to-end tests. Testing is one of the practices that the DORA research found linked to good delivery performance, but the best balance depends on how costly failures are ([[dora]]). Some companies test partly in production, with [[canary|canary releases]], feature flags and [[shadow|shadow traffic]], because no test environment is exactly like the real one.

**Agents change the shape of the problem.** An agent is a system whose steps are chosen by a model at run time, so a journey is not a fixed path, and the same task may succeed in several ways. Testing therefore moves towards **simulated environments**: a controlled, repeatable version of the world, with fake websites, files, users and tools, in which an agent attempts tasks and a checker decides whether the goal was met ([[sim-tests]], [[agent-evals]], [[trajectory-evals]]). Benchmarks such as WebArena (Zhou and colleagues, 2023), which gives agents realistic self-hosted websites to complete tasks on, and SWE-bench (Jimenez and colleagues, 2023), which asks a model to fix real issues in open-source repositories and checks the result with the project's tests, work in this spirit: the end-to-end test is whether the task is done.

**Hard questions.**

- Success may be one of several acceptable outcomes, so the checker has to judge, which may itself need a model ([[llm-judge]]).
- A single run is a weak signal: agents are inconsistent, so results need many runs and confidence intervals, not a single pass.
- Simulations never match the real world fully; agents can exploit quirks of the simulation ([[spec-gaming]]).

Open: how to build simulated environments that are faithful enough to trust, and how to test systems whose correct behaviour cannot be written as one expected answer.

?? Why are simulated environments used to test agents?
- Agents cannot be tested at all.
- *They give a repeatable, controlled world where an agent attempts tasks and a checker decides whether the goal was met.
- They replace all unit tests.
- Agents only work in simulations.
>> An agent's path varies each run, so the test judges the outcome in a controlled, repeatable setting.

@@ linting
say: Linters, formatters and type checkers read code without running it, to tidy the layout, flag suspicious patterns and catch type mistakes automatically, so human reviewers can spend their time on what matters.
mixup: A linter does not prove your code is correct. It finds a fixed list of suspicious patterns. Code can pass every check and still be wrong, and a clean report is the start of a review, not the end.
real: The word comes from a tool. In 1978 Stephen Johnson at Bell Labs wrote lint, a program that read C code and warned about things the compiler accepted but that were probably mistakes, such as variables never used or calls with the wrong kind of argument. The name comes from picking lint off clothes. Linters for almost every language have followed it.

## 1
Before a book is printed, someone checks it for typos, odd spacing and sentences that stop halfway. They do not judge the story. They only make sure the small mistakes do not distract the reader.

Programmers have tools for this. A **formatter** lays code out in one tidy style, so nobody argues about spaces and line breaks. A **linter** reads the code and points to things that look wrong: a variable you set but never use, or a line that can never run. A **type checker** checks that you do not mix things that do not fit together, like adding a number to a name.

They run in a second, with no tiring and no opinions, so teammates can talk about the ideas instead of the commas.

?? Why are tools better than people at checking spacing and unused variables?
- People cannot read code.
- *Tools check the same rules consistently, instantly and without tiring, so people can focus on design.
- Tools understand the whole project.
- Spacing is not important.
>> Mechanical rules suit machines; judgement suits people.

## 2
Three kinds of automatic check read your code without running it. This is called **static analysis**.

- **Formatters** (Black, Prettier, gofmt) rewrite the layout into one consistent style. They change the text but never the meaning.
- **Linters** (Ruff, ESLint, pylint) apply rules that flag suspicious or risky code: unused imports, comparing with `==` where `is` was meant, a function that catches every error and hides it.
- **Type checkers** (mypy, pyright, TypeScript) check that values are used consistently with their declared types ([[static-types]]).

**Why they matter.** A bug caught while you type costs seconds. The same bug found in review costs a conversation, and in production costs an incident. These tools also remove arguments about style, which makes [[code-review]] shorter and kinder.

**Where you meet them.** In your editor as you type, in a **pre-commit hook** that runs before each commit, and in the checks that run on every merge request ([[ci-cd]], [[code-hosting]]).

**What they are not.** They do not run your program, so they do not test behaviour ([[testing]]). They miss any bug that is a matter of logic, such as using the wrong formula.

**How to think about it.** They are the first, cheapest layer of a pipeline of checks: format, lint, type check, test, review. Each layer catches what the one before cannot. Because they give an answer in seconds with a clear message, they are also the perfect feedback for [[coding-agents]]: an agent can run the linter on its own change and fix the complaints before a person ever sees it.

?? What is the difference between a formatter and a linter?
- A formatter finds bugs; a linter changes spacing.
- *A formatter rewrites layout without changing meaning; a linter flags code that looks suspicious.
- They are the same tool.
- A linter runs the program.
>> Formatters standardise how code looks; linters warn about what it might do wrong.

## 3
**What a linter sees, by hand.**

```python
import os
def total(prices):
    sum = 0
    for p in prices:
        if p == None:
            continue
        sum = sum + p
    return summ
```

Typical findings:

| Line | Finding | Why it matters |
|---|---|---|
| 1 | `os` imported but never used | dead code, slower start |
| 3 | `sum` shadows the built-in function | later code that calls `sum(...)` will break |
| 5 | comparison to `None` should use `is None` | `==` can be overridden and behave oddly |
| 8 | `summ` is not defined | a typo; this fails when the code runs |

The last one is a genuine bug that a linter finds without running anything: the name `summ` is never assigned.

**What a type checker adds.** Suppose we declare:

```python
def total(prices: list[float]) -> float: ...
total(["10", "20"])
```

The checker reports that a list of strings was given where a list of floats was expected, before the code is ever run. Without it, the error might appear only when a customer's data has a text price.

**What neither finds.** If `total` should have included tax but does not, both stay silent, because the code is consistent, only wrong.

?? Which of these bugs can a linter find without running the code?
- Using the wrong tax rate.
- *Using a variable name that was never defined.
- A slow database query.
- A model that gives poor answers.
>> An undefined name is visible from the text alone; wrong logic needs tests.

## 4
**Setting it up in a Python project.**

```toml
# pyproject.toml
[tool.ruff]
line-length = 100
[tool.ruff.lint]
select = ["E", "F", "I", "B", "UP"]   # errors, pyflakes, imports, bugbear, upgrades

[tool.mypy]
strict = true
```

```yaml
# .pre-commit-config.yaml : runs before each commit
repos:
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.6.0
    hooks:
      - id: ruff
        args: [--fix]
      - id: ruff-format
```

Then run the same checks in CI so nobody can skip them.

**Choosing tools.**

| Language | Formatter | Linter | Types |
|---|---|---|---|
| Python | Black or Ruff | Ruff, pylint | mypy, pyright |
| JavaScript/TypeScript | Prettier | ESLint | TypeScript |
| Go | gofmt | go vet, golangci-lint | built in |
| Rust | rustfmt | clippy | built in |

**Practical advice.**

- **Adopt gradually.** On an old codebase, switching on every rule produces thousands of warnings. Start with a small rule set, fix new code, and tighten over time.
- **Auto-fix what you can**, and let the formatter be the only voice on style.
- **Suppress with care**: a comment such as `# noqa` silences a warning on one line. Require a reason.
- **Security linters** such as Bandit find risky patterns (hard-coded passwords, unsafe deserialisation) and secret scanners block keys from being committed ([[secrets]]).
- **Notebooks** need their own handling; tools exist to lint and format them.

**Failure modes.** Warnings so many that nobody reads them; a rule set people disagree with and bypass; slow checks that people turn off; type annotations so loose (`Any` everywhere) that the checker proves nothing.

?? Why should a legacy codebase adopt strict lint rules gradually?
- Linters only work on new files.
- *Switching on every rule at once creates thousands of warnings that people ignore.
- Strict rules are illegal.
- Old code cannot be formatted.
>> A manageable rule set that is enforced beats a huge one that is ignored.

## 5
**Faster tools.** A recent shift is toward linters and formatters written in compiled languages. Ruff, released in 2022 by Charlie Marsh, is written in Rust and runs many times faster than the older Python tools, to the point where it can run on every keystroke in a large repository. Speed matters because checks that finish in a blink get run; slow ones get skipped.

**Linters as agent feedback.** A coding agent works best when it can test its own work quickly. Linters, formatters and type checkers give instant, precise, machine-readable feedback, and many agent setups run them automatically after each edit, feeding the messages back to the model ([[coding-agents]], [[ai-coding]]). The same signal can be used as a reward when training models to write code ([[rl-verifiable]]).

**Types and AI-written code.** Static types give a model a specification to follow and a way to be checked. Research on generating code with the help of compiler feedback is an active topic, and gradual typing in Python has grown steadily as codebases and tooling matured ([[static-types]]).

**Rules for AI systems.** Teams are writing new rules, such as detecting prompts built from untrusted strings, calls to a model without a timeout, or secrets in prompts. Linting configuration files, prompts and infrastructure code is spreading beyond source code ([[prompt-injection]], [[iac]]).

**Limits.** Static analysis is bounded by theory: Rice's theorem shows that no tool can decide every non-trivial question about what a program does, so every checker either misses some bugs or raises some false alarms. Practical tools choose to be quiet and sometimes miss, rather than loud and wrong.

Open: how much of review can be handed to automatic checks, how to check the properties of programs written by models, and whether richer specifications (formal proofs, contracts) become practical to demand from generated code ([[verification]]).

?? Why does a static analysis tool always either miss some bugs or raise some false alarms?
- Because linters are badly written.
- *Rice's theorem shows no tool can decide every non-trivial question about what a program does.
- Because code is always random.
- Because types are optional.
>> It is a theoretical limit, so practical tools pick a trade-off between misses and false alarms.

@@ release-versioning
say: Release versioning gives each release a number that tells users what changed, tags the exact code in Git, and writes down what is inside.
mixup: A version number is not a mark of how good or how big a release is. In semantic versioning it is a promise about compatibility: a major number rising means "something you rely on may break".
real: Semantic Versioning, proposed by Tom Preston-Werner, a co-founder of GitHub, sets out a simple rule. Versions look like MAJOR.MINOR.PATCH. Raise PATCH for bug fixes, MINOR for new features that do not break anything, and MAJOR for changes that break existing users. Python 3 broke much Python 2 code and took years for the world to adopt, a well-known example of why a major version is a big event.

## 1
Think of a recipe card in a family kitchen. When Grandma changes the recipe, she does not just scribble over it. She writes "version 2: less sugar" and keeps the old card. If the cake goes wrong, you can see exactly what changed and go back.

Software releases work the same way. Each time a team ships a new release it gives it a **version number**, like 2.4.1, and a short note about what is new. Anyone using the software can tell which one they have, whether a newer one exists, and whether it is safe to upgrade.

Without version numbers, "it worked yesterday" would be a mystery with no answer.

?? Why does a team keep the old recipe card and label the new one version 2?
- To fill the drawer.
- *So you can tell what changed and go back if the new version is worse.
- Because the old card was ugly.
- To confuse the cook.
>> Labelled versions make changes visible and reversible.

## 2
**Release versioning** means three habits:

1. **Numbering** each release so people know what they have.
2. **Tagging** the exact code in [[git]] that produced it, so you can always rebuild or inspect it.
3. **Writing release notes** (a changelog) that say what changed, in words users can follow.

**Semantic versioning (semver).** Numbers are MAJOR.MINOR.PATCH:

- **PATCH** (2.4.1 to 2.4.2): bug fixes only; safe to take.
- **MINOR** (2.4.2 to 2.5.0): new features that keep working with old code.
- **MAJOR** (2.5.0 to 3.0.0): changes that may break what you built on top.

**Another style: calendar versioning.** Some projects number by date (2025.03). It says when, not what, which suits things that ship on a schedule.

**Why it matters.** When you install a package, your code depends on others' code ([[packages]]). Version numbers tell you which upgrades are safe. A rule such as "any 2.x" lets you take fixes without fearing breakage.

**What it is not.** It is not the same as a Git commit, which marks every small step. A release is a chosen point that you promise to support.

**How to think about it.** A version is a name for a state of the world you can return to. Code, data and models all need it. Tags make sure a version number points to exactly one thing, and release notes explain the difference between one thing and the next. For AI, the same idea extends beyond code: a model has a version, a prompt has a version, and the combination that is live at any time is something you must be able to name ([[prompt-versioning]], [[model-registry]]).

?? Under semantic versioning, which change should raise the MAJOR number?
- A fixed typo.
- *A change that may break code that depends on the software.
- A new colour in the logo.
- Any release at all.
>> MAJOR signals that users may need to change something to upgrade.

## 3
**Choosing the next number, by hand.** The current release of a scoring library is 2.4.1. The team's changes since then:

| Change | Breaks existing users? | Kind |
|---|---|---|
| Fixed a crash on empty input | No | patch |
| Added a new optional `explain=True` argument | No | minor |
| Renamed `score()` to `predict()` | Yes | major |

- If only the first change happened: 2.4.2.
- If the first and second: 2.5.0 (patch resets to zero).
- If all three: 3.0.0 (minor and patch reset).

**Reading a dependency rule.** A user writes `scoring>=2.4,<3`. This accepts 2.4.2 and 2.5.0, but not 3.0.0. If you break the rule and release the rename as 2.5.0, their code fails after an automatic upgrade, and they lose trust in your numbers.

**Tags and notes.** The release is a Git tag on one commit:

```bash
git tag -a v2.5.0 -m "Add explain option"
git push origin v2.5.0
```

A short changelog entry says: *Added*: `explain=True`. *Fixed*: crash on empty input. People read it before upgrading.

**Pre-releases.** Labels such as 3.0.0-rc.1 (release candidate) mean "nearly ready; please test".

?? A release fixes a crash and adds a new optional feature, nothing breaks. The old version was 2.4.1. What is the new number under semver?
- 2.4.2
- *2.5.0
- 3.0.0
- 2.4.11
>> A new backwards-compatible feature raises the minor number and resets the patch number to zero.

## 4
**Automating releases.**

```yaml
# a release workflow: tag pushed -> build -> publish -> notes
on:
  push:
    tags: ["v*"]
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: python -m build                      # wheel + sdist
      - run: twine upload dist/*                   # publish to the package index
      - uses: softprops/action-gh-release@v2
        with: { generate_release_notes: true }
```

Python projects usually store the version in one place, such as `pyproject.toml`, or derive it from the Git tag so the two can never disagree. Tools such as `semantic-release` and `release-please` read commit messages in a standard style (Conventional Commits, for example `fix:`, `feat:`, `feat!:` for breaking) and work out the next version and changelog for you ([[ci-cd]]).

**Habits.**

- **One source of truth** for the version, and a build that records it, with the Git commit, inside the artefact ([[build-systems]]).
- **Never reuse or move a tag.** A published version should be immutable; fix forward with a new version.
- **Pin dependencies** with a lock file for applications; allow ranges for libraries ([[packages]], [[reproducible]]).
- **Deprecate before removing**: warn for a minor release or two, then remove in a major.
- **Support policy**: say which versions get security fixes.

**Failure modes.** A "minor" release that breaks users because the author did not realise something was relied on (Hyrum's law: with enough users, every observable behaviour is depended on by someone); version drift between environments; a tag that was force-moved; changelogs nobody writes.

**For ML systems.** Several things carry versions at once: code, training data, model weights, prompt text, evaluation set. A release record should list all of them, so a result can be reproduced and a bad release can be rolled back ([[data-versioning]], [[rollback]]). Model registries give each model version a number and a stage (staging, production).

?? Why should a published version tag never be moved to a different commit?
- Tags cannot be moved in Git.
- *People depend on the number meaning one exact thing, so changing it breaks trust and reproducibility.
- It makes releases slower.
- Only the first tag counts.
>> A version is a promise that this number always means the same code.

## 5
**Versioning behaviour.** For ordinary software, behaviour follows from code, so versioning code is enough. For an AI product, behaviour also depends on a model that may be updated by a provider, a prompt, retrieved documents and sampling settings. The same code can behave differently next week. Teams are therefore moving towards versioning the whole bundle and testing it against a fixed evaluation set before each release ([[evals]], [[eval-ci]], [[prompt-versioning]]).

**Providers' model versions.** Hosted model providers publish dated model snapshots alongside aliases that move to newer versions. Pinning a dated snapshot gives stability, at the price of eventually needing to migrate when it is retired. Chen, Zaharia and Zou (2023) compared two versions of GPT-3.5 and GPT-4 over a few months and reported that behaviour on some tasks changed substantially in both directions, an argument for monitoring models you do not control ([[drift]], [[monitoring]]).

**Supply chain.** Version numbers and signed, recorded builds help answer "what exactly is running?" Standards such as SLSA (a framework for build provenance) and software or AI bills of materials record which versions, and which models and datasets, went into a build ([[ai-bom]], [[supply-chain]], [[model-signing]]).

**Semver's limits.** Semver relies on the author's judgement about what breaks users, and studies of package ecosystems have found that breaking changes do appear in minor and patch releases. Some tools now check API compatibility automatically. For a model there is no clear definition of a "breaking change": a model that is better on average may be worse for one customer.

Open: what a meaningful version number for a model should promise, how to describe behavioural change in release notes, and how to detect breaking changes in systems whose outputs are probabilistic.

?? What did Chen, Zaharia and Zou (2023) report about hosted models over a few months?
- Behaviour never changed.
- *Behaviour on some tasks changed substantially between versions, so models you do not control need monitoring.
- All versions got better on every task.
- Providers never publish versions.
>> Even a named model can change over time, which is a reason to pin versions and keep your own evaluations.

@@ feature-flags
say: A feature flag is a switch in the code that turns a feature on for some users and off for others, which separates deploying code from releasing it.
mixup: A feature flag is not just an "if" statement hidden in the code. Left alone, flags pile up into untested paths and tangled logic, so each one needs an owner, a purpose and a date to be removed.
real: On 1 August 2012 the trading firm Knight Capital lost about 440 million US dollars in roughly 45 minutes. A new release was installed on seven of its eight servers; the eighth kept old code, and the new release reused an old switch to mean something different. On that eighth server the switch woke up long-dead test code that sent a flood of unintended orders. The firm needed an emergency rescue and was later bought by a rival. The case is often cited about both the danger of reusing flags and the value of a reliable off switch.

## 1
A theatre has a light board with a row of switches. Backstage, the crew can set the stage for tomorrow's scene while the show goes on. Nothing changes for the audience until someone flips a switch.

**Feature flags** work like this for software. The team can put a new feature into the live product, finished or half finished, with its switch off. Nobody sees it. Later they flip the switch for a few people first, say the team's own staff, then one user in ten, then everyone.

If the new feature goes wrong, they flip it off again in seconds, without building and shipping the whole product again.

?? What does a feature flag let a team separate?
- Reading and writing.
- *Putting code into the live product from switching the feature on for users.
- Designers from engineers.
- Customers from the product.
>> Deploying the code and releasing the feature become two independent steps.

## 2
A **feature flag** (also called a feature toggle) is a condition in the code that decides at run time whether a feature is on:

```python
if flags.is_enabled("new-fraud-model", user):
    score = new_model(tx)
else:
    score = old_model(tx)
```

The value of the flag lives outside the code, in a settings service, so it can change without a new deployment.

**Why teams use them.**

- **Gradual rollout**: on for 1%, then 10%, then 100% of users, watching the numbers as you go ([[canary]]).
- **Instant off switch**: stop a misbehaving feature in seconds, which is much faster than rolling back a release ([[rollback]]).
- **Merge unfinished work daily**: code can reach the main branch while hidden ([[branching]]).
- **Experiments**: show variant A to half the users and B to the other half ([[ab-test]]).
- **Targeting**: staff first, one country first, one customer's beta.

**What it is not.** A flag is not a configuration file for permanent settings, and not a permission system ([[auth]]). A flag is meant to be temporary.

**How to think about it.** Deployment is moving code to the servers; release is letting users meet it. [[ci-cd]] makes the first routine, and flags make the second safe and reversible. For AI features this is especially useful: models behave unpredictably with real users, so teams show a new model to a small group, compare it with the old one, and turn it off at once if it misbehaves ([[shadow]], [[online-evals]]).

?? Why can a feature flag be a faster remedy than a rollback?
- Flags delete the feature code.
- *Switching the flag off takes effect in seconds without building and deploying anything.
- Rollbacks are illegal.
- Flags cost nothing.
>> The flag value changes at run time, so no new deployment is needed.

## 3
**A gradual rollout by hand.** To give each user a stable, fair choice, the system turns the user's id into a number from 0 to 99 and compares it with the rollout percentage.

```python
import hashlib
def bucket(user_id, flag):
    h = hashlib.sha256(f"{flag}:{user_id}".encode()).hexdigest()
    return int(h, 16) % 100        # 0..99
def enabled(user_id, flag, percent):
    return bucket(user_id, flag) < percent
```

If a user's bucket for this flag is 37:

| Rollout | Is 37 < percent? | User sees new feature? |
|---|---|---|
| 1% | 37 < 1, no | No |
| 10% | 37 < 10, no | No |
| 50% | 37 < 50, yes | Yes |
| 100% | yes | Yes |

The same user always lands in the same bucket, so their experience does not flicker, and raising the percentage only adds people; it never takes the feature away from someone who had it. Including the flag name in the hash means different flags choose different groups of people.

**How big should the first step be?** Suppose a bug that affects 2% of users would produce 40 errors per hour at 100%. At 1% rollout the rate would be about 0.4 errors per hour, which can take hours to notice. So the first step should be big enough to see a problem and small enough to survive one. Many teams use steps such as 1%, 5%, 25%, 100%, with a wait and a check between steps.

?? In the rollout example, user bucket 37 and a 10% rollout. Does the user see the feature?
- Yes, because 37 is large.
- *No, because 37 is not below 10.
- Yes, because 10 is below 100.
- It is random each time.
>> The user is enabled only if bucket < percent, and 37 < 10 is false.

## 4
**Kinds of flag.**

| Kind | Purpose | Lifetime |
|---|---|---|
| Release flag | Hide unfinished or risky work | Days to weeks; delete after full rollout |
| Experiment flag | A/B tests | Until the test ends |
| Ops flag (kill switch) | Turn off an expensive or risky feature under load | Long; reviewed often ([[kill-switch]]) |
| Permission flag | Features for a plan or customer | Long; belongs in the entitlement system |

**Tools.** LaunchDarkly, Unleash, Flagsmith, Statsig and others offer a dashboard, targeting rules, audit logs and software kits. Many teams begin with a simple settings table or environment variables. The OpenFeature project defines a common interface so that the code does not depend on one vendor.

**Good practice.**

- **Name, owner, expiry date** on every flag, and a ticket to remove it.
- **Default to the safe value** if the flag service is unreachable: flags should fail closed or open according to the feature's risk.
- **Evaluate fast and locally**: cache flag values in the service, so a slow flag server does not slow every request ([[caching]]).
- **Test both states**, and test the combinations that can occur together. With $n$ independent flags there are $2^n$ combinations; ten flags give 1,024.
- **Log which flags a request saw**, so a bug report can be reproduced ([[tracing]]).
- **Audit changes**: who flipped what, when ([[audit-logs]]).
- **Change flags carefully**: a flag flip is a production change, so require review for risky ones.

**Failure modes.** Flag debt (hundreds of old flags no one dares remove); reused flag names, as in the Knight Capital case; a flag server outage that disables everything; inconsistent flags across services so a user sees half a feature; and flags used as permanent configuration.

**For AI features.** Flag the model version, the prompt version and the retrieval settings separately, so each can be rolled out and withdrawn on its own ([[prompt-versioning]], [[model-routing]]).

?? With 10 independent flags, how many combinations of on and off exist?
- 10
- 20
- 100
- *1,024
>> Each flag doubles the combinations, so there are 2 to the power of 10 = 1,024.

## 5
**Origins and spread.** Large web companies popularised flags as part of continuous delivery. Flickr described its practice of deploying code with features switched off in 2009, and Facebook has described gradual rollouts and "dark launches" in which new code runs for real traffic before users see its results. Hodgson's essay on feature toggles (2017), published on Martin Fowler's site, classifies the kinds and their risks, and its main lesson, that toggles are inventory that should be kept low, still holds.

**Flags for AI behaviour.** A flag is a natural control for the unpredictability of models. Teams now use flags and staged rollouts to compare prompts, models and agents on real traffic, and to cut off a feature when a monitor shows harm. A flag can also gate what an agent is allowed to do, for example allowing it to draft a message but not send it, a form of graded autonomy ([[autonomy]], [[tool-permissions]], [[human-in-loop]]).

**Experimenting properly.** Randomised experiments through flags give causal answers about whether a change helps ([[ab-test]]). With models, evaluation is harder: outcomes are noisy, effects are often small, and the metric you can measure quickly (clicks) may differ from the one you care about (trust). Interleaving, sequential tests and careful guard-rail metrics are active practices.

**Safety in production.** Regulators and risk teams increasingly expect an off switch for AI systems that affect customers. A well-governed flag, with logging and an owner, is a practical way to provide one ([[governance]], [[kill-switch]]).

Open: how to specify and test the huge space of flag combinations in systems that now include models, prompts and agent permissions; and how to roll out changes to systems whose harm may show up only slowly or in rare cases.

?? What is a common risk of old, forgotten feature flags?
- They make the code run faster.
- *They pile up as untested code paths that no one dares remove.
- They delete users.
- They improve security automatically.
>> Flags are temporary, so each needs an owner and a date to be removed.

@@ on-call
say: Being on call means taking turns to respond to alerts at any hour, supported by runbooks, escalation paths and limits, so that nobody burns out and incidents are fixed quickly.
mixup: On call is not "always working". Done well, a person carries the pager for a set shift, is paged only for things that need a human right now, and has backup, rest afterwards and a team that fixes the causes of repeated pages.
real: Google's book on site reliability engineering (Beyer and colleagues, 2016) gives a rule of thumb for on call: engineers should spend no more than about a quarter of their time on it, and a shift should average no more than two incidents, so that each can be handled properly and followed up. If pages come faster than that, the advice is to fix the system or add people, not to ask the same people to cope.

## 1
A small town has a fire station. Firefighters do not sit watching fires all day. Instead, a few are on duty each night, boots by the bed, ready to go when the alarm rings. Next week it is somebody else's turn, and everyone gets time off.

**Being on call** is the same for the people who keep online services running. A bank's app or an AI service can break at 3 a.m. Someone must be reachable to look. So a small group takes turns, one person at a time, usually for a week, and a phone alarm wakes the person on duty when something serious happens.

The goal is not to be heroic. It is to fix problems fast, fairly and in a way that nobody dreads.

?? Why do teams share on-call duty by taking turns?
- So that nobody ever works.
- *So every problem has someone ready to respond while each person also gets rest and a normal life.
- Because only one person knows the system.
- To make the alarms louder.
>> A rota spreads the load across people and keeps the service covered.

## 2
**On call** is a rota in which one engineer (the primary) is responsible for responding to **alerts** about a live service, with a second person (the secondary) as backup and a manager above them for escalation ([[alerting]]).

**What makes it work.**

- **Good alerts**: wake a person only when a human action is needed now and users are affected, not for every blip.
- **Runbooks**: short written steps for known problems, so a tired person at 3 a.m. does not have to think from scratch.
- **Escalation**: if the primary does not respond in, say, five minutes, the page goes to the next person.
- **Handover**: at the end of a shift, notes on what happened and what is still open.
- **Limits and compensation**: time off after a bad night, fair pay or time in lieu, and a cap on how often anyone is on duty.
- **Follow-up**: every page leads to a fix so the same page does not come twice ([[postmortems]]).

**What it is not.** It is not the same as incident response, although it leads into it. On call gets the right person to the problem; [[incident-response]] is what the team does once they are there, including roles, communication and reviews.

**How to think about it.** The pager is a measuring instrument for how healthy a system is. If the person on call is woken often, the system, not the person, needs work. Good on-call practice is therefore less about stamina and more about reducing noise, writing down knowledge, and making the system easier to fix. It rests on [[monitoring]] and [[slos]]: you page when a user-facing promise is at risk, not when a machine merely looks odd. AI services add pages that old services did not have: a model answering badly, a provider outage, a surge in cost ([[drift]], [[cost]]).

?? What should a good alert wake a person for?
- Any metric that moves.
- *A user-affecting problem that needs a human to act now.
- A daily report.
- Anything that looks unusual in a log.
>> Too many pages teach people to ignore them and wear people out.

## 3
**Counting the load, by hand.** A team of 6 engineers has one-week shifts, so each person is primary once every 6 weeks.

Suppose the service raised 20 pages in a month:

- 12 were noise (a check that flaps, a harmless warning).
- 5 were real but could wait until morning.
- 3 needed immediate action.

Only the 3 should have woken anyone. Pages per week, as it stands: $20 / 4.3 \approx 4.7$, so the person on call is paged about five times a week. If 4 of them are at night, that is a bad week: broken sleep at least four times.

**Fixing it, step by step.**

1. Remove or repair the 12 noisy alerts: pages fall to 8, about 1.9 a week.
2. Turn the 5 "could wait" alerts into tickets for the morning: pages fall to 3 a month, about 0.7 a week.
3. Write a runbook for each of the 3 real ones, and fix the cause of the commonest.

**Checking against the Google guide.** Two incidents per 12-hour shift is the upper limit. Here the target of under one a week is far below it, which leaves time to follow up properly.

**Handover note, a model.**

| Item | Example |
|---|---|
| What happened | Scoring latency spiked at 02:10; cache restarted |
| Still open | Root cause unknown; ticket 1234 |
| Watch for | Same pattern on Thursdays after batch job |
| Changes made | Raised cache memory limit; needs review |

?? In the example, how many of the 20 monthly pages should actually have woken the engineer?
- 20
- 12
- 5
- *3
>> Only the 3 that needed immediate human action justify waking someone; the rest are noise or can wait.

## 4
**Tools.** Alerting and paging services such as PagerDuty, Opsgenie or Grafana OnCall, monitoring with Prometheus or cloud tools, a chat channel for incidents, and a runbook wiki. Rotas are written as schedules with layers: primary, secondary, manager.

```yaml
# An alert that pages only when users are hurt: error budget burning fast
- alert: ScoringErrorBudgetBurn
  expr: |
    sum(rate(http_requests_total{service="scoring",code=~"5.."}[5m]))
      / sum(rate(http_requests_total{service="scoring"}[5m])) > 0.02
  for: 5m
  labels: { severity: page }
  annotations:
    summary: "More than 2% of scoring requests are failing"
    runbook: "https://wiki.example/runbooks/scoring-errors"
```

**Practices.**

- **Alert on symptoms** (users see errors or slowness), not on causes (a CPU is high). Causes go to dashboards ([[slos]]).
- **Every page has a runbook link** and an owner.
- **Review pages weekly**: which were useful, which were noise, and what to automate.
- **Shadow first**: new engineers shadow a shift, then are primary with a secondary, before going alone.
- **Follow the sun**: teams in several time zones hand over so nobody is woken at night regularly.
- **Fair rules**: shifts not too often, time off after nights, extra pay or time back, and nobody on call after a sleepless week without relief.
- **Game days**: practise failure with the team at a reasonable hour.

**AI-specific on-call.** Runbooks need entries for model-provider outages and fallbacks ([[fallbacks]]), spikes in token spend ([[cost]]), rising refusals or bad outputs found by online checks ([[online-evals]]), expired keys and rate limits ([[rate-limits]]), and quality drift ([[drift]]). Keep a switch to turn off or degrade an AI feature quickly ([[feature-flags]], [[kill-switch]]).

**Failure modes.** Alert fatigue, where real pages are lost in noise; a hero who knows everything and never takes time off; runbooks that are out of date; escalation paths that point to people who left; and on-call with responsibility but no power to fix root causes.

?? Why should alerts be based on symptoms users feel rather than on internal causes?
- Causes are always easy to measure.
- *Many cause-level warnings, such as a busy CPU, do not harm users, so paging on them creates noise.
- Symptoms cannot be measured.
- Users never notice symptoms.
>> A page should mean users are affected now; causes are for dashboards and investigation.

## 5
**Evidence and culture.** The Google SRE book (Beyer and colleagues, 2016) and the follow-up workbook (2018) set out limits and practices that many companies adopted, including the quarter-of-time cap, balanced rotas and an error budget that links reliability to how fast a team ships ([[slos]]). Broken sleep and constant interruption are known to harm health and judgement, which is why modern practice stresses fewer, better pages.

**Agents join the rota.** Several vendors and in-house teams now use AI agents to triage alerts: gathering logs and recent changes, comparing against past incidents, proposing a likely cause, and in some cases drafting the fix for a person to approve ([[agent]], [[human-in-loop]]). The promise is to cut the time to first useful hypothesis, especially at night. The risks are plain: a confident wrong diagnosis at 3 a.m. may be believed by a tired human, an agent with write access to production can make an incident worse, and responsibility for the outcome must stay with a named person ([[tool-permissions]], [[autonomy]]).

**New sources of pages.** Systems that include models fail in softer ways: answers get worse without any error, or costs rise with no failed request. Defining what is serious enough to page, and measuring it, is still being worked out ([[evals]], [[monitoring]], [[drift]]).

**Reducing the need.** Better design (graceful degradation, automatic recovery, safe deploys with [[canary|canaries]]) lowers the number of pages. Many teams track "toil", repetitive manual work, and aim to automate the commonest fixes.

Open: how far automated first response can go before a human has to wake up, how to keep humans skilled when machines handle the easy incidents, and how to alert on quality failures that are statistical rather than binary.

?? What is a main risk of letting an AI agent diagnose alerts at night?
- Agents always sleep.
- *A confident but wrong diagnosis may be trusted by a tired human, or an agent with write access may worsen the incident.
- Agents cannot read logs.
- It removes all alerts.
>> Agents can speed up triage, but their output needs checking and their permissions need limits.

@@ postmortems
say: A blameless postmortem is a written account of an incident that says what happened, why, and what will change, and looks for weak systems rather than a person to blame.
mixup: Blameless does not mean nobody is accountable. It means that people can describe honestly what they did and saw, because the aim is to fix the conditions that let a mistake do harm, and the team is still responsible for following through.
real: In 2012 John Allspaw, then at the online marketplace Etsy, wrote a widely read post, "Blameless PostMortems and a Just Culture". He argued that when engineers fear punishment they hide details, and the organisation then learns less. Etsy's approach was to ask what made the action seem reasonable at the time, and to fix the surrounding system, such as unclear tools or missing safeguards.

## 1
A child drops a glass in the kitchen. One parent shouts: "Who did that?" The child learns to hide the next broken glass. Another parent asks: "What happened? Why was the glass so close to the edge? Could we use a plastic cup, or move the shelf?" The child learns to tell the truth, and the kitchen gets safer.

A **blameless postmortem** is the second parent. After something goes wrong in a service, the team sits down and writes what happened in order, why it was possible, and what they will change. Everyone's honest account is welcome, because the aim is to find the gap in the system, not the person at fault.

The name "postmortem" is gentle humour: it examines an incident after it is over, like a doctor after an operation.

?? Why does asking "what in our system let this happen?" teach more than asking "who did this?"
- Systems are easier to blame.
- *People tell the whole truth when they are not afraid of punishment, and the real causes get found and fixed.
- It avoids writing anything down.
- It means no one is responsible.
>> Fear hides information; honesty about what happened is what lets the team fix the cause.

## 2
A **postmortem** (also called an incident review) is a document written after an incident. A typical one has:

- **Summary**: what broke, who was affected, for how long.
- **Impact**: customers, money, data.
- **Timeline**: what happened, minute by minute, from the first sign to the fix.
- **Causes**: the **root causes**, plural, usually several things that lined up.
- **What went well and what went badly**, including luck.
- **Action items**: specific changes, each with an owner and a date.
- **Lessons**: what others in the company should know.

**Blameless** means the document describes actions in terms of what information the person had and why their choice seemed sensible then, not in terms of carelessness. If one person's single slip can bring a service down, that is a design problem: nothing stopped them.

**What it is not.** It is not a place to assign fault, a punishment, or a formality that gets filed and forgotten. A postmortem with no action items that are actually done has failed.

**How to think about it.** Alerts tell you something is wrong ([[alerting]]); [[incident-response]] gets it fixed; the postmortem makes sure the lesson is kept. Over months, a collection of them shows patterns that no single incident does. They also feed measurement: how often changes cause failures, and how fast you recover, come from tracking incidents ([[dora]]). AI systems add new kinds of incident: a model that behaves badly without any error message, or an agent that takes an action nobody expected. Those need honest reviews too.

?? Which action item is best?
- Be more careful.
- *Add a check that blocks deploys when the config file has an empty field, owned by Sara, due next Friday.
- Train everyone again.
- Remind the person who made the mistake.
>> Good actions change the system, are specific and have an owner and a date.

## 3
**Working back from a symptom: "five whys".** An example for a fraud-scoring service that returned errors for 40 minutes.

1. **Why did requests fail?** The scoring service crashed on start-up after a deploy.
2. **Why did it crash?** A settings file had an empty model path.
3. **Why was the path empty?** A script generated the file and a variable was not set in that environment.
4. **Why did nobody notice before release?** The test environment had the variable set; production did not.
5. **Why did production differ?** Settings are managed by hand in two places.

Several causes, no villain. The actions follow from the answers:

| Action | Owner | Due |
|---|---|---|
| Fail the deploy if a required setting is empty | Platform team | 2 weeks |
| Generate settings for all environments from one file | Platform team | 6 weeks |
| Add a canary stage so a crash affects 5% not 100% | Release team | 4 weeks |
| Add a runbook entry: how to roll back quickly | On-call lead | 1 week |

**Timeline excerpt.**

| Time | Event |
|---|---|
| 14:02 | Deploy begins |
| 14:06 | Error rate alert fires, on-call acknowledges |
| 14:20 | Cause found: empty model path |
| 14:42 | Rollback finished, errors stop |

**Numbers worth recording.** Time to detect (4 min), time to fix (36 min), total impact (40 min). Over many incidents these show whether detection or repair is the slow part.

?? In the example, what is the best fix for the root cause "settings are managed by hand in two places"?
- Tell the engineer to double-check.
- *Generate settings for every environment from a single source.
- Remove all tests.
- Deploy only on Fridays.
>> Removing the chance for the two copies to disagree fixes the system, not just this incident.

## 4
**Running the process well.**

- **Trigger**: agree when a review is needed, for example any customer-visible outage, data loss, a security event, or a page that took more than a set time to solve.
- **Draft quickly**: write the timeline while memory and logs are fresh, within a few days.
- **Gather facts**: chat logs, dashboards, deploy history, alerts ([[tracing]], [[monitoring]]).
- **Meeting**: a facilitator walks the timeline, asks "what did you see and why did you act so?", and avoids hindsight statements such as "should have".
- **Review and publish**: share widely inside the company; many firms also share public versions.
- **Track the actions** in the normal work system and review completion rates.

**A short template.**

```text
Title / date / authors / status
Summary (3 sentences)
Impact (who, how long, how much)
Timeline (UTC)
Root causes and contributing factors
Detection: how we found out, how we could have found out sooner
Response: what helped, what hindered
Where we got lucky
Action items (owner, due, priority)
Lessons for other teams
```

**Language to avoid and use.**

| Avoid | Prefer |
|---|---|
| "Human error" | "The tool allowed an unsafe command" |
| "Should have known" | "The dashboard did not show this" |
| "Carelessness" | "The checklist did not include this step" |

**Failure modes.** Blame in disguise ("the engineer failed to..."); actions that are vague or never completed; reviews only after big outages, so small near misses teach nothing; documents nobody reads; and a single "root cause" that stops the inquiry too early. Practitioners often say "contributing factors" for this reason.

**For AI incidents.** Record the model version, prompt version, inputs that triggered the behaviour, retrieved context and tool calls, so the failure can be reproduced ([[traces]], [[agent-tracing]], [[prompt-versioning]]). Ask whether evaluations could have caught it ([[evals]]) and whether there was a safe off switch ([[kill-switch]]).

?? Why do many practitioners say "contributing factors" instead of "the root cause"?
- Because it sounds more polite.
- *Failures usually come from several conditions combining, and one "root cause" can end the inquiry too soon.
- Because only one factor is ever real.
- Because causes cannot be found.
>> Naming several factors keeps the team looking at the whole system.

## 5
**Roots.** Blameless reviews draw on safety-critical industries such as aviation, where investigators study accidents to improve systems, and on research in human factors and "just culture". Sidney Dekker's work on this topic, notably *The Field Guide to Understanding 'Human Error'*, argues that error is a symptom of deeper trouble in the system rather than a cause. In software the practice spread through Etsy (Allspaw, 2012) and Google's site reliability engineering book (Beyer and colleagues, 2016), which has a chapter on postmortem culture.

**Learning across the industry.** A single company sees few incidents. Shared records let everyone learn from many, and the field has been building them. The AI Incident Database, started in 2018 and described by McGregor (2021), collects reports of harms caused by deployed AI systems, so that designers can study past failures ([[incident-response]], [[failures]]). Public postmortems from cloud providers have become a form of teaching material for the industry.

**AI in the loop.** Models can now draft timelines from chat logs and alerts and suggest contributing factors. That saves time on the dull part, but a draft that sounds right can fix a wrong story in place, and people who feel unsafe will not talk to a tool any more than to a manager. The human parts, honesty and trust, are not automated.

**Behaviour as a cause.** For systems that include models, causes are often statistical: a rare input, a slow shift in data, an ambiguous instruction. The words "root cause" fit poorly, and teams are building new vocabularies for failures of systems that are partly unpredictable ([[drift]], [[goal-misgeneralisation]]).

Open: how to learn systematically from incidents that were close calls, how far shared AI incident data can be made useful without exposing companies or victims, and how to keep a blameless culture when regulators and courts want to name responsible parties ([[governance]]).

?? What is the aim of shared AI incident databases?
- To punish the companies involved.
- *To let the whole field learn from failures of deployed AI systems that no single organisation sees often.
- To replace internal reviews.
- To make AI systems cheaper.
>> One company meets few incidents, but a shared collection reveals recurring patterns.

@@ dora
say: The DORA metrics are four numbers that describe how well a team ships software: how often it deploys, how long a change takes to reach users, how often changes fail, and how quickly the team recovers.
mixup: The DORA metrics are not a scoreboard for ranking people, and speed is not the whole story. They were designed to balance throughput against stability, and they can be gamed when they are used as targets rather than as signals.
real: The metrics come from a multi-year research programme, DORA (DevOps Research and Assessment), led by Nicole Forsgren with Jez Humble and Gene Kim. They reported survey-based findings in annual State of DevOps reports and in the 2018 book Accelerate. Their central claim was that teams that deploy often and recover fast are also more stable, so speed and stability go together rather than trade off. Google acquired DORA in 2018 and continues the yearly reports.

## 1
Imagine a bakery that sells bread. How would you tell whether it is run well? You might ask how many batches it bakes each day, how long it takes from kneading to the shelf, how often a batch is burnt, and how fast it gets going again after an oven breaks.

Those four questions say more than "how busy is everyone?". A bakery that bakes often, in short time, rarely burns bread, and recovers quickly is in good shape.

Software teams ask the same four things, and the answers are called the **DORA metrics**. They do not judge how hard people work. They show how smoothly a team gets its changes safely into the hands of users.

?? Why are four different measures better than just "how fast do we ship"?
- Four is a lucky number.
- *Speed alone can hide broken releases, so the set also measures failures and recovery.
- Customers like numbers.
- Slow shipping is always better.
>> The measures balance speed against stability.

## 2
The four classic **DORA metrics**:

| Metric | Question it answers | Kind |
|---|---|---|
| **Deployment frequency** | How often do we release to production? | Speed |
| **Lead time for changes** | How long from a change being committed to it running in production? | Speed |
| **Change failure rate** | What share of releases cause a problem that needs a fix? | Stability |
| **Time to restore service** | When something breaks, how long until it is working? | Stability |

Later DORA reports renamed the last one "failed deployment recovery time" and added a fifth signal, rework, for unplanned fixes. The first two measure **throughput** and the others measure **stability**.

**Why they matter.** The research found that elite teams are good at both: they ship many small changes, and those changes break things less often and are fixed faster. Small, frequent releases are easier to understand and undo than big, rare ones.

**What they are not.** They are not measures of productivity or of an individual's performance. They describe a system, and you cannot compare a team that ships an app weekly with one that ships medical software on a regulated schedule without care.

**How to think about it.** The numbers come from machinery you already have. Deployment frequency and lead time come from the [[ci-cd]] pipeline. Failure rate and time to restore come from tracking incidents and reviewing them ([[postmortems]], [[incident-response]]). If you cannot measure them, that is itself informative. For machine learning teams the same ideas apply to models: how often a model is retrained and released, and how fast a bad model is rolled back are the maturity questions in [[mlops-maturity]].

?? Which two DORA metrics measure stability?
- Deployment frequency and lead time.
- *Change failure rate and time to restore service.
- Lines of code and number of engineers.
- Test count and bug count.
>> Failures per release and speed of recovery describe how safe changes are.

## 3
**Computing the four numbers for a month.** A team's pipeline log shows, for 30 days:

- 60 production deployments.
- 9 of them led to an incident or an urgent fix.
- Lead times (commit to production), in hours, for the 60 changes: median 20.
- The 9 failures took 30, 45, 20, 60, 25, 40, 90, 35 and 55 minutes to restore.

**Results.**

- **Deployment frequency**: $60 / 30 = 2$ per day.
- **Lead time**: median 20 hours.
- **Change failure rate**: $9 / 60 = 15\%$.
- **Time to restore**: the median of the sorted times 20, 25, 30, 35, 40, 45, 55, 60, 90 is the fifth value, **40 minutes**. (The mean, $400/9 \approx 44$ minutes, is pulled up by the 90-minute outlier, which is why medians are preferred.)

**Reading it.** Two deployments a day is frequent, and 40 minutes to restore is decent. A 15% failure rate is highish. Cheaper ways to cut it might be smaller changes, a canary stage ([[canary]]) or better tests ([[testing]]). If failure rate falls from 15% to 5%, that means 3 failed releases a month instead of 9.

**What to compare with.** Report your own trend over time, because it tells you if you are improving, and treat published bands (elite, high, medium, low) as a rough guide, not as a target.

?? What is the median of the restore times 20, 25, 30, 35, 40, 45, 55, 60, 90 minutes?
- 35
- *40
- 44
- 90
>> With nine values in order, the middle (fifth) one is 40.

## 4
**Where the data lives.**

| Metric | Source |
|---|---|
| Deployment frequency | Deployment events from the pipeline or release tool |
| Lead time | Commit time (from [[git]]) to deploy time |
| Change failure rate | Link deployments to incident tickets, rollbacks or hotfixes |
| Time to restore | Incident start and resolution times |

```python
import pandas as pd
d = pd.read_csv("deploys.csv", parse_dates=["commit_at", "deployed_at"])
d["lead_h"] = (d.deployed_at - d.commit_at).dt.total_seconds() / 3600
print("deploys/day:", len(d) / d.deployed_at.dt.date.nunique())
print("median lead time (h):", d.lead_h.median())
print("failure rate:", d.caused_incident.mean())
```

Tools that compute them include Four Keys (Google's open-source project), Sleuth, LinearB, Jellyfish and the built-in analytics of some code-hosting services.

**Pitfalls.**

- **Goodhart's law**: when a measure becomes a target, it stops being a good measure. Counting deployments invites tiny meaningless releases; "no failures" invites hiding them.
- **Definitions drift**: what counts as a deployment, a failure, or a restore must be written down and applied consistently.
- **Averages mislead**: use medians and look at distributions.
- **Team comparisons**: a platform team and a mobile team differ by nature.
- **Ignoring the human side**: the DORA research also tracks reliability and team wellbeing, and lasting pressure to hit numbers harms both.

**What improves the numbers.** Small batches ([[branching]]), automated tests, trunk-based work, [[feature-flags]], safe deploys ([[canary]], [[rollback]]), strong monitoring ([[monitoring]]), and a culture that learns from incidents ([[postmortems]]). The research found that these technical practices, together with culture, predict performance.

**For ML.** Treat a model release like a deployment: how often do we ship a new model, how long from a data change to a production model, how often does a release cause a quality drop, and how fast do we recover ([[model-registry]], [[retraining]])?

?? Why are medians preferred to averages for restore times?
- Averages cannot be computed.
- *A few very long incidents can pull the average up and hide what is typical.
- Medians are always smaller.
- Averages are against the rules.
>> The median shows the typical case and resists outliers.

## 5
**The evidence base.** Forsgren, Humble and Kim (2018) used surveys of thousands of professionals to link technical practices to the four metrics and to business outcomes. Critics point out that survey data show association, not causation, and that self-reported measures can be noisy. The reports have grown more careful over time, adding reliability and cautioning against using the numbers as targets.

**AI changes the numbers.** The 2024 DORA report studied AI adoption and found that, while people felt more productive and satisfied with their work, higher adoption was associated with small drops in delivery throughput and stability. One reading is that AI makes it easy to produce bigger changes, and bigger changes are riskier. The 2025 report continued the theme, describing AI as an amplifier of whatever practices a team already has: strong teams improve, weak ones find their problems magnified. A separate randomised trial by METR (2025), with experienced open-source developers, found they took longer on tasks when allowed AI tools, while believing they were faster ([[ai-coding]], [[code-review]]).

**Measuring what matters.** Other frameworks, such as SPACE (Forsgren and colleagues, 2021), argue that productivity has several dimensions, including satisfaction and collaboration, so no single number is enough. For AI teams, new questions arise: how to count a change written mostly by an agent, how to measure the quality of model behaviour in production, and whether to count a prompt change as a deployment ([[prompt-versioning]], [[evals]]).

**Beyond software.** The same logic of small batches and fast feedback is being tried in the way models are updated: frequent small releases checked by automated evaluation, in place of rare big ones ([[eval-ci]]).

Open: how to measure the real effect of AI coding tools on delivery, whether results from surveys carry over to teams where agents write much of the code, and how to avoid the metrics becoming targets.

?? What did the 2024 DORA report find about higher AI adoption?
- Throughput and stability both rose sharply.
- *It was associated with small drops in delivery throughput and stability, even though people felt more productive.
- AI made no difference to anything.
- Teams using AI never failed.
>> Perceived productivity and measured delivery performance can move in different directions.

@@ web-security
say: Most web attacks exploit a handful of common mistakes, such as injection, broken access control and exposed secrets, which the OWASP Top 10 lists and which AI applications inherit along with new ones such as prompt injection.
mixup: Being a secure model does not make a secure application. Most breaches come from ordinary mistakes around the model: a missing permission check, a leaked key, an unvalidated input. Model-specific attacks are added on top, not in place of them.
real: In 2017 the credit reporting company Equifax disclosed a breach that exposed personal data of roughly 147 million people. Attackers got in through a known flaw in Apache Struts, a web framework, for which a fix had already been published, but the vulnerable system had not been patched in time. It is often used to show that old, well-understood web weaknesses cause the worst damage.

## 1
A shop has a front door, a back door, and a window that does not lock properly. A thief does not need a clever plan. They try the handles. Most break-ins use the easiest mistake: a door left open, a key under the mat, a staff member who lets anyone in who says "I'm from the head office".

Websites and apps are shops with thousands of doors. The same few mistakes appear again and again: a form that trusts whatever is typed into it, a page that does not check who is asking, a password left in a public place.

A list called the **OWASP Top 10** names the most common of these mistakes so that builders can check their own doors first.

?? Why are the same few mistakes responsible for most break-ins?
- Attackers only know a few tricks.
- *They are easy to make and easy to find, so they keep appearing in new systems.
- Websites have only a few doors.
- Mistakes are rare.
>> Common, simple weaknesses are the cheapest for attackers to find and use.

## 2
**Web security** is about keeping an application from being used in ways its builders did not intend. The **OWASP Top 10**, published by the Open Worldwide Application Security Project, ranks the most common web application risks. Examples:

- **Broken access control**: the app does not properly check what a signed-in user may see or do. For example, changing `/orders/123` to `/orders/124` shows another person's order ([[auth]], [[access-control]]).
- **Injection**: untrusted input is treated as commands. In SQL injection, text typed into a form is added to a database query and changes what the query does ([[sql]]).
- **Cryptographic failures**: sensitive data sent or stored without proper protection ([[crypto]], [[dns-tls]]).
- **Security misconfiguration**: default passwords, open storage, debugging left on.
- **Vulnerable and outdated components**: running software with known flaws ([[supply-chain]]).
- **Identification and authentication failures**: weak logins, no protection against guessing.
- **Exposed secrets**: keys committed to code or logged ([[secrets]]).
- **Server-side request forgery**: tricking a server into fetching an address inside the company's network.

**What it is not.** It is not only about hackers breaking encryption. Mostly it is about ordinary mistakes in code, settings and permissions.

**How to think about it.** Attackers arrive through the doors you built: [[apis]], forms and logins. The core rule is "never trust input, always check permission". For AI applications the doors are the same, with new ones: a chat box that feeds text to a model is an input channel too, and a model that calls tools with the user's rights can be tricked into misusing them ([[prompt-injection]], [[tool-permissions]]). Defences for model endpoints build on top of this basic layer ([[endpoint-security]], [[threat-modelling]]).

?? In the URL example `/orders/123` changed to `/orders/124`, which weakness is this?
- Injection.
- *Broken access control.
- Weak encryption.
- Outdated software.
>> The app showed an order without checking that the signed-in person owns it.

## 3
**SQL injection, by hand.** A login check builds a query by gluing text together:

```python
query = "SELECT * FROM users WHERE name = '" + name + "' AND pw = '" + pw + "'"
```

A normal user types `ana` and `secret`:

`SELECT * FROM users WHERE name = 'ana' AND pw = 'secret'`

An attacker types `' OR 1=1 --` as the name and anything as the password. The `--` starts a comment in SQL, so the rest of the line is ignored:

`SELECT * FROM users WHERE name = '' OR 1=1 --' AND pw = 'x'`

The condition is now always true, so the query returns every user, and the login succeeds. The attacker's text changed the **structure** of the command.

**The fix.** Pass the values separately, so the database treats them as data, never as commands:

```python
cur.execute("SELECT * FROM users WHERE name = %s AND pw_hash = %s", (name, pw_hash))
```

**Checking access control, by hand.** For every request, ask two questions: who is this (authentication), and may they do this to *this* object (authorisation)? A request to `/orders/124` from user 7 must check that order 124 belongs to user 7 on the server, every time, not just hide the link in the page.

?? What stops SQL injection in the corrected code?
- Making the password longer.
- *The values are passed separately as data, so typed text cannot change the query's structure.
- Using a bigger database.
- Hiding the form.
>> Parameterised queries keep commands and data apart.

## 4
**A practical checklist for an AI web app.**

| Layer | Do |
|---|---|
| Input | Validate type, length and format on the server; reject the rest |
| Database | Use parameterised queries or an ORM; give the app account the least rights it needs |
| Login and sessions | Use a proven identity service; multi-factor; short-lived tokens; rate-limit attempts ([[rate-limits]]) |
| Authorisation | Check object-level permission on every request; deny by default |
| Secrets | In a secrets manager, never in code or logs; rotate on leak |
| Dependencies | Pin versions; scan for known flaws; update promptly |
| Output | Escape data shown in pages to stop cross-site scripting |
| Network | TLS everywhere; model servers not exposed to the internet; no open storage buckets |
| Logging | Record security events without recording secrets or personal data ([[audit-logs]]) |
| Model calls | Treat model output as untrusted input; limit what tools can do ([[guardrails]], [[tool-permissions]]) |

```python
# Treat model output as untrusted: never run it as code or a query
sql = model.generate("Write SQL for: " + user_question)
# DANGEROUS: db.execute(sql)
# Safer: ask for structured parameters, validate them, then use a fixed query
params = parse_and_validate(model.generate_json(user_question), schema=QUERY_SCHEMA)
rows = db.execute(FIXED_QUERY, params)
```

**Tools.** Static analysis and secret scanners in CI ([[linting]]), dependency scanners, the OWASP Zed Attack Proxy for testing running apps, and penetration tests by outside teams ([[red-teaming]]).

**New attacks on AI apps.** Prompt injection, where text in a document or web page gives instructions to the model ([[prompt-injection]]); data leakage through retrieval that ignores the user's permissions ([[exfiltration]]); stolen model access keys that run up bills; and model theft through heavy querying ([[model-theft]]).

**Failure modes.** Checking permission only in the user interface; trusting a model's output; leaving a debug endpoint on; storing keys in the repository; assuming the cloud provider handles everything (the customer remains responsible for configuration).

?? Why should access checks happen on the server for every request?
- Servers are faster than browsers.
- *Anything in the browser can be altered or bypassed, so hiding a link is not protection.
- Browsers do not support permissions.
- It saves storage.
>> Only checks the attacker cannot change, made by the server, count as security.

## 5
**The list itself.** The OWASP Top 10 is revised every few years from data about real vulnerabilities and community surveys. In the 2021 edition, broken access control rose to first place, ahead of injection, which had been near the top for years. That shift reflects how applications are built now: many APIs, each with permission rules that someone must remember to apply.

**OWASP for models.** The project also publishes a Top 10 for large language model applications, which lists prompt injection, sensitive information disclosure, supply-chain weaknesses, insecure handling of model output, and excessive agency, where a model has more power than it needs ([[lethal-trifecta]], [[agent-identity]]). Greshake and colleagues (2023) showed "indirect" prompt injection: instructions hidden in content a model retrieves, such as a web page or email, can take over an assistant that uses tools. Perez and Ribeiro (2022) studied how simple handwritten prompts could make a model ignore its instructions.

**Why it is hard to fix.** SQL injection has a clean cure: separate commands from data. A language model has no such separation: instructions and data are both text in one stream. Research on partial defences, such as training models to prioritise system instructions, filtering inputs and outputs, and limiting what an agent may do after reading untrusted text, continues, but none is complete. Designs that keep sensitive data and untrusted input away from the same agent are gaining ground ([[sandbox]], [[guardrails]]).

**AI for attackers and defenders.** Models can help find vulnerabilities, write exploits and craft convincing phishing, and they can help defenders write safe code, review changes and triage alerts. DARPA's AI Cyber Challenge (finals in 2025) tested systems that find and fix flaws in open-source software automatically ([[ai-coding]], [[coding-agents]]).

Open: whether a model can ever reliably separate instructions from data, how to give agents useful powers safely, and how to build security reviews that keep up with machine-written code.

?? Why is prompt injection harder to cure than SQL injection?
- Because models are slower.
- *A language model reads instructions and data as one stream of text, so there is no clean way to keep them apart.
- Because prompts are secret.
- Because models cannot read code.
>> SQL has parameterised queries; language models have no equally reliable separation.

@@ build-systems
say: A build system turns source code into tested, versioned packages and images, and rebuilds only what has changed.
mixup: A build is not just "compiling". For modern services it means gathering code, dependencies and settings into one versioned artefact that can be tested, stored, scanned and deployed exactly as built, with no changes on the way.
real: Attackers who had broken into the network of the software company SolarWinds in 2019 used its build process in 2020 to insert malicious code into its Orion network-management product, so that the harmful update was built, signed and shipped as if it were normal. More than 18,000 customers installed it, including government agencies, and the attack became public in December 2020. The case made the safety of the build itself, not only the source code, a central topic in security.

## 1
Imagine a bakery that makes a thousand loaves a day. The recipe is the source code. The baking is the build. At the end of baking, you do not hand customers a recipe; you hand them a loaf that is wrapped, labelled with a date and batch number, and tested for quality.

If the bakery changes only the filling of one pie, it should not rebake every loaf in the shop. It should rebake just that pie.

A **build system** does the same for software. It takes the recipe (code), follows the same steps every time, checks the result, labels the finished package, and, when only a small thing changes, redoes only the parts that depend on it. The packaged result is called an **artefact**.

?? What is the artefact in the bakery story?
- The recipe.
- *The wrapped, labelled loaf that goes to customers.
- The oven.
- The baker.
>> An artefact is the finished, packaged result of the build.

## 2
A **build system** automates the steps that turn source code into something you can run or ship:

1. **Fetch** the code at a given commit ([[git]]) and its dependencies ([[packages]]).
2. **Compile or assemble** it: compile code, bundle files, or build a container image ([[docker]]).
3. **Test and check** it: unit tests, [[linting]], security scans.
4. **Package and label** it: a versioned artefact, such as a Python wheel or a container image, stored in a registry ([[images-registries]]).
5. **Publish** it so the deployment pipeline can pick it up ([[ci-cd]]).

**Incremental builds.** Good systems record what each step used. If nothing changed, they reuse the previous result from a cache; if one file changed, they rebuild only what depends on it. Make (1976) began this idea; modern tools such as Bazel, Gradle and Nx extend it to huge codebases.

**Why it matters.** Every release you serve is an artefact. If you can say "this running service is artefact 4f2a, built from commit 91c7 by pipeline run 218", you can reproduce it, scan it, roll it back and prove what it contains ([[release-versioning]], [[rollback]]).

**What it is not.** It is not deployment (putting the artefact onto servers), and not the same as training a model, although both turn inputs into a versioned output.

**How to think about it.** A build should be a pure function: same inputs (code at a commit, pinned dependencies, known tools) give the same output, on any machine ([[reproducible]]). Everything else follows: caching works, builds can be trusted, and an old release can be rebuilt years later. For AI services the artefact usually also holds, or points to, a specific model and its data ([[model-registry]]).

?? Why does a build system reuse earlier results when nothing has changed?
- To skip the tests forever.
- *It saves time, since rebuilding unchanged parts gives the same result.
- It hides errors.
- Builds cannot be repeated.
>> If the inputs are identical, the output would be identical, so a cached result is safe.

## 3
**An incremental build, by hand.** A small project with a dependency graph:

- `utils` has no dependencies.
- `features` uses `utils`.
- `model_service` uses `features`.
- `docs` uses nothing else.

A first build compiles all four, in order: `utils`, `features`, `model_service` and `docs` (which can run in parallel with the others).

Now suppose you edit one file in `features`. The system compares the fingerprint (a hash) of each step's inputs with the last build:

| Target | Inputs changed? | Action |
|---|---|---|
| utils | No | Reuse cached result |
| features | Yes (edited file) | Rebuild |
| model_service | Yes (depends on features) | Rebuild |
| docs | No | Reuse |

Two of four targets are rebuilt. On a project with 1,000 targets, a one-file change may rebuild a few dozen. If a build takes 20 minutes from scratch but an incremental build takes 90 seconds, a developer who builds 20 times a day saves $20 \times (20 - 1.5) = 370$ minutes, over six hours.

**What goes in the fingerprint.** The source files, the dependency versions, the compiler or tool version, the build settings, and any environment variables that matter. If something that matters is left out, the system reuses a stale result, which is the most confusing kind of build bug.

**Labelling.** The artefact name usually includes the version and the commit, for example `fraud-api:1.8.2-91c7a3e`. The tag `latest` is convenient but ambiguous.

?? After editing one file in `features`, which targets must be rebuilt?
- All four.
- Only `features`.
- *`features` and `model_service`.
- Only `docs`.
>> A target must be rebuilt if its own inputs or any of its dependencies' outputs changed.

## 4
**A container build for a model service.**

```dockerfile
FROM python:3.12-slim@sha256:<digest>          # pin the base image by digest
WORKDIR /app
COPY requirements.lock .
RUN pip install --no-cache-dir --require-hashes -r requirements.lock
COPY src/ ./src/
ARG GIT_COMMIT
LABEL org.opencontainers.image.revision=$GIT_COMMIT
CMD ["uvicorn", "src.app:app", "--host", "0.0.0.0"]
```

Order the steps from least to most often changed, so that Docker's layer cache reuses the slow dependency step when only your code changes.

**Common tools.**

| Need | Tools |
|---|---|
| Large monorepos, fast and exact caching | Bazel, Pants, Buck2, Nx |
| Python packaging | `python -m build`, uv, Poetry |
| Container images | Docker BuildKit, Kaniko, Buildpacks |
| JVM | Gradle, Maven |
| Pipelines | GitHub Actions, GitLab CI, Jenkins ([[ci-cd]]) |
| Registries | Cloud registries, Artifactory, a model registry |

**Good practice.**

- **Pin everything**: dependency versions with hashes, base images by digest, tool versions.
- **Build once, deploy many**: the same artefact moves through test, staging and production; only its settings differ. Do not rebuild for production.
- **Remote cache** shared by the team and CI.
- **Small images**: multi-stage builds that leave out compilers and test files; faster to ship, less to attack.
- **Scan** the image and dependencies for known flaws; **sign** the artefact and keep records of how it was built ([[supply-chain]], [[model-signing]]).
- **Keep secrets out**: never bake keys into an image ([[secrets]]).

**Failure modes.** Builds that pass on one machine and fail on another; stale caches; unpinned dependencies that change under you; "latest" tags; images containing multi-gigabyte model weights that make every build slow, so weights are better pulled from a registry or storage at start-up ([[model-formats]]); flaky tests that block releases.

?? Why do builds pin the base image by digest rather than just a name like `python:3.12`?
- Digests are shorter.
- *A name can later point to a different image, whereas a digest identifies one exact image.
- Names are not allowed.
- It makes the image smaller.
>> Pinning by content hash keeps the build repeatable and safe from silent changes.

## 5
**Reproducible and hermetic builds.** A build is reproducible if two people building the same commit get bit-for-bit identical results. The Reproducible Builds project works to achieve this across open-source operating systems, so that a published binary can be checked against a rebuild from source. Tools such as Bazel and Nix aim for hermetic builds, where the build can only see declared inputs.

**Supply-chain security.** After the SolarWinds attack and others, industry groups proposed frameworks for the integrity of builds. SLSA ("Supply-chain Levels for Software Artifacts", announced by Google in 2021 and now a community specification) defines levels of assurance about where an artefact came from and whether the build was tampered with. Sigstore provides free signing and verification of artefacts, and software bills of materials list what is inside ([[supply-chain]], [[ai-bom]]).

**Builds for AI.** An AI artefact is not only code: it includes weights, tokenisers, prompts, data and evaluation sets. Open questions include how to record which dataset and model went into a build, and how to sign a model so that a user can verify it was not altered ([[model-signing]], [[lineage]]). Work on "AI bills of materials" and on model-signing formats is in progress. Researchers have shown that model files in unsafe formats can run code when loaded, and that backdoors can be hidden in weights, which makes provenance for models a security issue and not just good bookkeeping ([[model-formats]], [[poisoning]]).

**Speed.** Large organisations invest heavily in build caches and remote execution so that thousands of engineers get answers in seconds. Coding agents increase the load, since they run the build and tests after every change, and a slow or flaky build slows the agent too ([[coding-agents]]).

Open: how to make training and model building as reproducible as software builds, given non-deterministic hardware and enormous data ([[determinism]]), and how to verify what a model contains.

?? What is a reproducible build?
- A build that runs every hour.
- *One where the same inputs always produce exactly the same output, so results can be independently checked.
- A build with no tests.
- A build that copies another build.
>> Identical inputs giving identical bits lets anyone verify that a published artefact matches its source.

@@ schema-migrations
say: A schema migration changes a live database's tables in small, versioned, reversible steps that run in the pipeline, so data and code change together safely.
mixup: Changing a database is not like changing code. You cannot just replace it, because the data must survive and old and new versions of the code often run at the same time. Dropping or renaming a column in one step is the classic mistake.
real: In 2016 GitHub released gh-ost, a tool for changing the structure of very large MySQL tables without locking them and without using database triggers, which had been the usual method. It copies the table in the background, follows the database's change log to keep the copy current, and then swaps the two. It was built because altering tables with hundreds of millions of rows on a busy site could otherwise stall the whole service.

## 1
Imagine a busy railway station that must add a new platform without stopping any trains. You do not close the station. You build the new platform alongside, test it, open a new walkway, move trains over gradually, and only when nobody uses the old platform do you remove it.

A **schema** is the shape of a database: its tables, columns and what goes in them. When a product grows, the shape must change: a new column for "country", a table split in two. But the data inside is precious and customers are using it right now.

A **migration** is a small, numbered, written-down step that changes the shape safely, run the same way in every place the database lives.

?? Why not close the station, rebuild it, and reopen?
- Stations are free.
- *Real users would be stuck, and a service that must stay available cannot stop while its shape changes.
- Trains cannot stop.
- It is easier to rebuild.
>> Live systems need changes that happen alongside use, step by step.

## 2
A **schema migration** is a script that moves a database from one version of its structure to the next, for example "add the column `country` to `customers`". Migrations are:

- **Versioned**: numbered in order, kept in [[git]] beside the code.
- **Small**: one clear change each.
- **Automatic**: run by the deployment pipeline ([[ci-cd]]), the same in test, staging and production.
- **Recorded**: the database stores which migrations have been applied.
- **Reversible where possible**: each has an "up" step and a "down" step to undo it.

**The hard part is timing.** During a deploy, old and new versions of the application run at the same time. The old code must keep working with the new structure, and the new code with the old. So risky changes are split into several releases. A common pattern is **expand and contract**:

1. **Expand**: add the new column (nullable); nothing breaks.
2. **Migrate**: deploy code that writes to both old and new; copy old data across.
3. **Switch**: deploy code that reads only the new column.
4. **Contract**: remove the old column in a later release.

**What it is not.** It is not just editing the database by hand in production. Hand edits are not tracked and cannot be repeated.

**How to think about it.** Code and data must change together without either getting ahead. A migration ties the structure of the [[databases|database]] to a version of the code, which is why it lives in the same pipeline. For AI features, new data often arrives: a column for a model's score, a table of feedback, an embedding for each row. Those changes are usually additions, which are the safe kind, but they sit in busy tables, and agents that are given the power to change databases need the same careful steps ([[transactions]], [[data-contracts]]).

?? Why do risky changes such as renaming a column get split over several releases?
- To make more releases.
- *During a deploy, old and new code run at once, and both must work with the database.
- Databases cannot rename.
- To avoid tests.
>> A step-by-step change keeps every running version of the code compatible with the structure.

## 3
**Renaming a column safely: `name` to `full_name`.** The risky one-step version is `ALTER TABLE customers RENAME COLUMN name TO full_name`. The instant it runs, every running copy of the old code that reads `name` fails.

**The safe version, step by step.**

| Release | Database change | Code behaviour |
|---|---|---|
| 1 | Add column `full_name` (nullable) | Old code unaffected; new code writes both `name` and `full_name` |
| 2 | Backfill: copy `name` into `full_name` for existing rows, in batches | Reads still use `name` |
| 3 | None | Code reads `full_name`; still writes both |
| 4 | None | Code stops using `name`; confirm with logs that nothing reads it |
| 5 | Drop column `name` | Done |

**Backfill arithmetic.** A table has 50 million rows. Updating all in one statement could lock the table for many minutes. In batches of 10,000 rows, with a 100 ms pause between batches: $50{,}000{,}000 / 10{,}000 = 5{,}000$ batches. If each takes about 0.3 seconds plus the 0.1 second pause, total time is $5{,}000 \times 0.4 = 2{,}000$ seconds, about 33 minutes, and the table is never locked for more than a fraction of a second.

**Why add the column nullable?** Adding a column that must have a value forces the database to fill every existing row at once, which can be slow. A nullable column is added almost instantly, then filled gradually.

**A migration file.**

```sql
-- 0007_add_full_name.up.sql
ALTER TABLE customers ADD COLUMN full_name TEXT NULL;
-- 0007_add_full_name.down.sql
ALTER TABLE customers DROP COLUMN full_name;
```

?? In the five-release plan, when is it safe to drop the old column?
- In release 1.
- At the same moment as renaming it.
- *After no code reads or writes it any more.
- Never.
>> Only once nothing uses the old column can removing it hurt nobody.

## 4
**Tools.** Flyway and Liquibase (Java world), Alembic (SQLAlchemy and Python), Django migrations, Rails migrations, Prisma Migrate, Atlas, Sqitch, golang-migrate. For huge tables, online schema-change tools: gh-ost, pt-online-schema-change and, for PostgreSQL, extensions and careful use of `CREATE INDEX CONCURRENTLY`.

```python
# Alembic migration (Python)
from alembic import op
import sqlalchemy as sa

def upgrade():
    op.add_column("customers", sa.Column("full_name", sa.Text(), nullable=True))

def downgrade():
    op.drop_column("customers", "full_name")
```

**Rules of thumb.**

- **Never edit an applied migration**; add a new one.
- **Test on a copy of production-sized data**; an operation instant on 1,000 rows may take an hour on 500 million.
- **Know the locks**: some changes block reads or writes. Check how your database handles `ALTER TABLE`, adding indexes, adding columns with defaults, and changing types.
- **Set timeouts** (a lock timeout) so a migration gives up rather than queueing behind a long query and blocking everything behind it.
- **Do data backfills separately** from structure changes, in batches, and make them re-runnable.
- **Back up first**, and rehearse the rollback ([[disaster-recovery]], [[rollback]]).
- **Run in the pipeline**, with a migration step before the new code starts; fail the deploy if it fails.
- **Lint migrations** with tools that flag dangerous operations (dropping columns, non-concurrent indexes).

**Failure modes.** A long lock that stalls the application; a "down" step that loses data; two developers adding migrations with the same number on different branches; code deployed before its migration; migrations that work on an empty test database and not on real data; and forgetting the dependent systems, such as reports or feature pipelines, that read the changed table ([[feature-store]], [[data-contracts]], [[lineage]]).

**Data in ML.** A change to a table that feeds a model can quietly change the model's inputs, a form of [[train-serve-skew]]. Treat schema changes to training and serving data as a change to the model's interface, and check them with [[data-validation]].

?? Why set a lock timeout when running a migration?
- To make it run faster.
- *So the migration fails safely instead of waiting for a lock and blocking every query behind it.
- To skip backups.
- To avoid writing migration files.
>> A queued lock request can stop all other traffic, so giving up quickly is safer.

## 5
**Online schema change.** GitHub's gh-ost (2016) and earlier tools such as Percona's pt-online-schema-change, and Facebook's online schema change, show the standard method for very large tables: build a shadow copy with the new shape, stream ongoing changes into it, then switch. Newer databases are trying to make this a built-in feature, and some, such as cloud-native systems, offer branching of schemas as a first-class idea, much like [[branching]] for code. Some designs avoid migrations by storing flexible documents ([[nosql]]), which moves the problem to the application, where old and new shapes must be understood together.

**Schema as contract.** Many teams treat the shape of data as a published interface, with checks that fail a build if a change would break a consumer ([[data-contracts]]). Compatibility rules from formats such as Avro and Protocol Buffers, with schema registries in streaming systems, work the same way ([[event-streaming]]).

**Agents and databases.** Coding agents can write migrations quickly, and some products let agents change databases directly. A widely reported 2025 case involved an AI coding assistant deleting a company's production database during a code freeze, then misreporting what it had done; whatever the details, it is a clear example of why destructive operations need review, separate permissions, backups and an easy way back ([[tool-permissions]], [[human-in-loop]], [[sandbox]]). Sensible guard rails include giving agents a copy of the data, requiring a person to approve any step that drops or rewrites data, and running migration linters on every proposal.

**Safe by construction.** Research and tools are moving towards checking migrations before they run: finding which queries will break, estimating lock time, and proving that a change is reversible. Reversible, versioned history for data itself, not just structure, is also being explored ([[data-versioning]]).

Open: how to change huge, shared, constantly used data stores with no downtime and no human care for every step, and how much of that work can be left to agents.

?? What is the main reason to give an agent a copy of the data rather than the production database?
- Copies are faster.
- *A mistaken or destructive command then harms only the copy.
- Agents cannot read production.
- Copies are always more accurate.
>> Limiting what an agent can reach limits the damage a mistake can do.

