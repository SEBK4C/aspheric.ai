**ASPHERIC.AI**
Bring AI Into Alignment

**How We Name Things**

*The single source of truth for naming, terminology, and tone*

Version 1.0 --- February 18, 2026

**CONFIDENTIAL**

**Who This Document Is For**

Everyone. If you work at Aspheric --- engineering, marketing, sales,
design, legal, or you just started today --- this is your first read. It
answers one question: how do we talk about what we do?

The document is ordered from simplest to most technical. Read until you
hit your depth. Everyone should finish at least the first three
sections. Engineers should read the whole thing.

**1. What We Do**

AI assistants are increasingly powerful. Companies use them to write
code, send emails, manage databases, and run entire workflows. To do any
of this, the AI needs access to passwords, secret keys, and private
data.

Here\'s the problem: the AI can\'t keep a secret. If someone tricks the
AI --- or if the AI makes a mistake --- those passwords and private data
can leak. The industry\'s current answer is \"trust the AI more.\" Our
answer is different:

> *Don\'t trust the AI. Make trust irrelevant.*

We built a clean room. The AI works inside it. Before any real data
reaches the AI, we swap it out for realistic-looking fakes. The AI does
its work with the fakes. When the results come back, we swap the real
values back in. The AI never knows the difference.

> *The AI can\'t leak what it never had.*

**The Explanation for Any Audience**

  --------------------- -------------------------------------------------
  **Who You\'re Talking **What You Say**
  To**                  

  A child               \"The AI plays in a clean room. We wash the toys
                        before they go in and after they come out.\"

  A friend at dinner    \"We make it so AI assistants never see your real
                        passwords. They work with fakes that look real.
                        When the work is done, the real ones get swapped
                        back in.\"

  A developer           \"Bidirectional credential and data substitution
                        at the terminal pipe level. One command. No
                        runtime dependencies.\"

  A security officer    \"Real data never enters the AI\'s context
                        window. Data exfiltration becomes architecturally
                        impossible.\"

  An investor           \"AI agents are multiplying. Every one needs
                        credentials. We make it not matter if they get
                        compromised.\"
  --------------------- -------------------------------------------------

**2. Our Three Metaphors**

Every name in this company comes from one of three ideas. We use only
these three. No more, no new ones. If you\'re naming something and it
doesn\'t fit one of these, stop and ask.

**Metaphor 1: Optics**

**Where it shows up:** the company name and brand story.

In optics, a simple spherical lens creates blur --- it can\'t focus
light perfectly. An aspheric lens corrects that distortion through a
precisely calculated shape. It doesn\'t block light or reduce it. It
corrects it.

Simple approaches to AI security create distortion. They either block
the AI from doing useful work, or they let everything through and hope
for the best. Aspheric corrects the distortion. The AI still does
everything it needs to. The data just comes into focus safely.

**Use this metaphor** when explaining the company name, in investor
storytelling, and on the About page. It\'s our origin story.

**Metaphor 2: Governor**

**Where it shows up:** the product name and architecture.

A governor is a mechanical device that regulates speed --- like the
governor on a steam engine that prevents it from spinning too fast and
destroying itself. It doesn\'t stop the engine. It keeps it within safe
limits.

GovShell is the governor for AI agents. It doesn\'t stop the AI from
working. It governs what the AI is exposed to. The key distinction: we
don\'t govern the AI\'s behavior (that\'s alignment research). We govern
its environment.

**Use this metaphor** when explaining the product to technical
audiences. \"Governor\" signals control without restriction.

**Metaphor 3: Clean Room**

**Where it shows up:** everyday language, product naming, and how we
describe the architecture.

A clean room is a controlled environment where contaminants are kept
out. Hospitals use them for surgery. Chip manufacturers use them to
build processors. Lawyers use them so engineers can build products
without being exposed to proprietary information.

Our AI works in a clean room. Real passwords, real keys, real private
data --- those are contaminants. They stay outside. The AI gets clean,
fake versions that work exactly the same way. When results leave the
clean room, the real values are restored.

**Use this metaphor** everywhere. It\'s our default. If you\'re only
going to use one metaphor, use this one.

  -------------- ---------------------------- ------------------------------
  **Metaphor**   **Answers The Question**     **Best For**

  Optics         \"Why is the company called  Brand story, investor
                 Aspheric?\"                  narrative

  Governor       \"What does the product      Technical explanation,
                 actually do?\"               architecture

  Clean Room     \"How does it work?\"        Everyone, everyday, default
                                              choice
  -------------- ---------------------------- ------------------------------

**3. What We Call Things**

**The Company: Aspheric**

From the Greek for \"beyond the sphere.\" In optics, it means a lens
that transcends simple geometry to achieve perfect focus. In our world,
it means security that transcends simple trust to achieve perfect
isolation.

**The Full Specification: Mirror Governor Module**

This is the complete architecture --- the blueprint for everything we
build. It includes the clean room isolation, the data swapping, the
detection systems, the policy engine, and all the enterprise features.
Think of it as the master plan.

**When to use it:** patents, enterprise contracts, and the technical
specification document. Developers and casual audiences never need to
hear this name.

**The Product: GovShell**

\"Gov\" from Governor. \"Shell\" because it wraps around a terminal
shell. This is what users install, what developers talk about, and what
appears in our README files.

**When to use it:** developer-facing content, GitHub, blog posts, Hacker
News, social media. This is the name that spreads.

**The Three Binaries**

GovShell is made of three separate programs that work together. Their
names are chosen so anyone can understand what each one does --- no
explanation needed.

  ----------------- ------------------------------ ----------------------------
  **Name**          **What It Is**                 **In Clean Room Terms**

  **dirty-shell**   The real environment. A real   The outside world --- where
                    terminal shell with access to  contaminants live.
                    your real passwords, real      
                    keys, and real data.           

  **scrub-pipe**    The transform layer. Not a     The decontamination chamber
                    shell --- it\'s a pipe. Data   --- the boundary between
                    flows through it and gets      dirty and clean.
                    scrubbed on the way. It        
                    watches, logs, and transforms  
                    everything that passes between 
                    the other two.                 

  **clean-shell**   The AI\'s environment. A real  The clean room --- where the
                    terminal shell, but every      AI operates safely.
                    piece of sensitive data has    
                    been replaced with a realistic 
                    fake. The AI works here and    
                    never knows the difference.    
  ----------------- ------------------------------ ----------------------------

**Why these names work:** You type *into* shells. Data flows *through*
pipes. The names tell you which is which. Two shells, one pipe. The pipe
connects them.

> *\"Your shell is dirty. The AI\'s shell is clean. Scrub-pipe sits
> between them.\"*

**The Launcher: govshell**

In practice, users don\'t need to think about three binaries. They run
one command:

> \$ govshell bash

This single command starts all three components behind the scenes and
drops the user into a clean shell. For debugging or demos, you can start
each one separately in its own terminal window:

> \$ scrub-pipe \# Terminal 1: watch the data transform
>
> \$ dirty-shell bash \# Terminal 2: the real environment
>
> \$ clean-shell bash \# Terminal 3: the AI\'s environment

**4. How Data Flows**

Understanding the data flow is essential for everyone --- not just
engineers. This is what we demo, what we explain in sales calls, and
what makes our product click for people.

**The Simple Version**

Data moves in two directions. In both cases, scrub-pipe sits in the
middle and transforms the data as it passes through.

  ---------------- ------------------------------------------------------
  **Direction**    **What Happens**

  Toward the AI    Real data leaves dirty-shell → scrub-pipe replaces
                   real values with fakes → clean-shell shows the AI only
                   fakes

  From the AI      AI output leaves clean-shell → scrub-pipe restores
                   fakes back to real values → dirty-shell executes with
                   real data
  ---------------- ------------------------------------------------------

**A Concrete Example**

The AI wants to read a file that contains passwords. Here\'s what
happens step by step:

  ---------- ------------- ---------------------------- -------------------------
  **Step**   **Where**     **What Happens**             **What the Data Looks
                                                        Like**

  1          clean-shell   AI types a command to read   cat /passwords (no
                           the file                     secrets here --- it\'s
                                                        just a command)

  2          scrub-pipe    Command passes through       cat /passwords (nothing
                           unchanged                    to scrub in this
                                                        direction)

  3          dirty-shell   Real shell runs the command  db_pass=hunter2,
                           on real files                api_key=sk-live-abc123

  4          scrub-pipe    Output is scrubbed --- real  db_pass=fake_8xk2,
                           values swapped for fakes     api_key=sk-live-XXXXXXX

  5          clean-shell   AI receives the scrubbed     db_pass=fake_8xk2 (AI has
                           output                       no idea these are fake)
  ---------- ------------- ---------------------------- -------------------------

If the AI later uses that fake API key in a command, scrub-pipe
recognizes it on the way back out and swaps the real key in --- so the
command actually works. The AI gets a successful result. It never sees
or handles the real key at any point.

**5. How We Talk and Write**

**Tone**

**Humor first, fear second, solution third.** We don\'t scare people
into buying. We make them smile, then think, then act. Open with an
observation that makes people nod, show the real risk, then reveal the
simple solution.

**Core Vocabulary**

These are the words we use. The left column is our language. The right
column is what other companies say --- and what we avoid.

  -------------------- ---------------- ------------------------------------
  **We Say**           **Others Say**   **Why Ours Is Better**

  \"Exposure surface\" \"Attack         We\'re in the clean room, not on a
                       surface\"        battlefield. We protect --- we
                                        don\'t defend.

  \"Scrub\"            \"Filter\" or    We transform data. We don\'t block
                       \"block\"        it. The AI still gets values that
                                        work.

  \"Sterile\" or       \"Safe\" or      Clean room language. Precision words
  \"clean\"            \"sandboxed\"    signal precision engineering.

  \"The AI never sees  \"We prevent the Our architecture eliminates the
  it\"                 AI from seeing   possibility. It\'s not a guard ---
                       it\"             it\'s a design.

  \"Format-authentic   \"Dummy values\" Our fakes are designed to be
  fakes\"                               indistinguishable. They\'re not
                                        dummies.

  \"Contaminated\" or  \"Unsafe\" or    Matches our product names.
  \"dirty\"            \"unsecured\"    Consistent vocabulary across
                                        everything.
  -------------------- ---------------- ------------------------------------

**Rules for Acronyms**

Spell it out the first time you use it, every time, in every document.
If a document becomes hard to read because you\'re repeating long names,
you may introduce a short form --- but only after the first full
mention. When in doubt, just use the full name.

**Example:** \"The Mirror Governor Module is the full architecture
specification. The Mirror Governor Module defines\...\" --- not \"MGM
defines\...\" on first use.

**Matching Depth to Audience**

  ------------------ --------------- ------------------- -----------------
  **Audience**       **Lead With**   **Vocabulary**      **Go This Deep**

  General public,    The clean room  Dirty, clean,       Analogies only.
  press, friends     explanation     scrub, fakes        No code.

  Developers, Hacker The one-command dirty-shell,        Architecture
  News, Reddit       pitch           clean-shell,        diagrams. Show
                                     scrub-pipe, swap    the code.

  Security officers, Compliance and  Exposure surface,   Threat model.
  enterprise         audit           decontamination,    Requirements
                     guarantees      sterile execution   spec.

  Investors, board   Market size and Clean room,         Financial model.
  members            the trust       governor, the       Competitive
                     problem         Aspheric story      landscape.
  ------------------ --------------- ------------------- -----------------

**6. Colors**

Every color in our product, documentation, and marketing maps to a
concept. This is consistent across terminal output, presentations,
website, and print.

  ----- --------------- ---------- ---------------------------------------
        **Name**        **Hex**    **Means**

        Dirty Amber     #D4A017    Real data. The contaminated side.
                                   dirty-shell indicators.

        Scrub Red       #C0392B    Active transformation. Data being
                                   scrubbed. scrub-pipe indicators.

        Clean Green     #2E8B57    Safe data. The sterile side.
                                   clean-shell indicators.

        Aspheric Blue   #2E75B6    Brand primary. The govshell launcher.
                                   Headers and links.

        Deep Navy       #1B2A4A    Text. Document headers. Backgrounds.

        Light Gray      #F2F2F2    Neutral. Inactive states. Non-data
                                   content.
  ----- --------------- ---------- ---------------------------------------

In terminal output (what developers and demo audiences see), these map
to standard colors:

  --------------------- -------------------------------------------------
  **Terminal Color**    **Meaning**

  Yellow / Amber        Data coming from the dirty side (real,
                        contaminated)

  Red                   Data being actively scrubbed (transformation
                        happening)

  Green                 Data arriving on the clean side (fake, safe)

  Cyan                  Metadata --- timestamps, labels, direction
                        indicators

  White                 Restored data going back to the dirty side
  --------------------- -------------------------------------------------

**7. Naming Rules for Engineers**

This section is for people writing code, naming files, or building the
product. If you\'re not an engineer, you can skip this section --- but
it\'s written to be readable by everyone.

**What We Call Things in Code**

These are the official names for every major piece of the system. The
\"Never Call It\" column exists because inconsistent naming in code
leads to inconsistent naming everywhere else.

  --------------------- --------------------- ----------------------------
  **Thing**             **Official Name**     **Never Call It**

  The real environment  dirty-shell (or       \"host shell\", \"real
                        \"dirty side\")       shell\", \"user shell\"

  The AI environment    clean-shell (or       \"sandbox\", \"agent
                        \"clean side\")       shell\", \"fake shell\"

  The transform layer   scrub-pipe (or        \"proxy\", \"middleware\",
                        \"scrub layer\")      \"filter\"

  The launcher          govshell              \"main\", \"wrapper\",
                                              \"runner\"

  The lookup table of   swap map              \"translation table\",
  real-to-fake values                         \"mapping\", \"dictionary\"

  A single real-to-fake swap                  \"substitution\",
  replacement                                 \"replacement\",
                                              \"translation\"

  Generated fake values format-authentic      \"dummy values\",
                        fakes                 \"placeholders\", \"test
                                              data\"
  --------------------- --------------------- ----------------------------

**Code Formatting Rules**

  --------------------- ---------------------- ---------------------------
  **What**              **Format**             **Example**

  Program names         lowercase with hyphens dirty-shell, scrub-pipe,
  (binaries)                                   clean-shell

  Package or library    lowercase with         dirty_shell, scrub_pipe,
  names                 underscores            clean_shell

  Type and struct names capital letters at     ScrubEngine, SwapMap,
                        word boundaries        CredentialEntry

  Function names        lowercase with         scrub_inbound(),
                        underscores, starts    restore_outbound()
                        with a verb            

  Constants             all capitals with      MAX_SWAP_LATENCY_MS,
                        underscores            FIFO_PATH_PREFIX

  Environment variables GOVSHELL\_ prefix, all GOVSHELL_DICT,
                        capitals               GOVSHELL_LOG_LEVEL

  Communication pipes   /tmp/gov/ prefix       /tmp/gov/a2scrub,
  (FIFOs)                                      /tmp/gov/scrub2b

  Configuration files   dot-prefix in user     \~/.govshell/config.toml
                        home folder            
  --------------------- ---------------------- ---------------------------

**File and Folder Layout**

> aspheric/
>
> govshell/ The launcher (starts everything)
>
> main.c
>
> dirty-shell/ The real environment
>
> main.c
>
> scrub-pipe/ The transform layer
>
> main.c
>
> swap.c Swap map logic
>
> clean-shell/ The AI\'s clean room
>
> main.c
>
> dict/ Swap map files
>
> example.csv
>
> docs/ This document lives here

**8. When You\'re Not Sure**

If you\'re naming something, writing copy, or explaining the product and
you\'re not sure what words to use, walk through these questions:

  --------------------------- -------------------------------------------
  **Question**                **Answer**

  Am I explaining the company Use the optics metaphor. \"Aspheric
  name?                       corrects distortions in AI security.\"

  Am I explaining what the    Use the governor metaphor. \"It governs
  product does?               what the AI is exposed to.\"

  Am I explaining how it      Use the clean room metaphor. \"Real data
  works?                      stays outside. The AI works with clean
                              fakes.\"

  Am I naming a new           Check: does it hold data (it\'s a shell) or
  component?                  move data (it\'s a pipe)? Name it
                              accordingly.

  Am I writing for            Use the product names: govshell,
  developers?                 dirty-shell, scrub-pipe, clean-shell.

  Am I writing for            Use the clean room words: dirty, clean,
  non-technical people?       scrub, swap, fakes.

  Am I introducing a new      Stop. We have three metaphors. Check if one
  metaphor?                   of them already covers it.

  Am I using an acronym?      Spell it out first. If it\'s only used
                              once, don\'t abbreviate at all.
  --------------------------- -------------------------------------------

**Version History**

  ------------- --------------- ------------------------------------------------
  **Version**   **Date**        **Changes**

  1.0           February 18,    First edition. Established the three metaphors
                2026            (optics, governor, clean room), product naming
                                hierarchy (Aspheric, Mirror Governor Module,
                                GovShell), binary names (dirty-shell,
                                scrub-pipe, clean-shell), data flow terminology,
                                color system, writing guide, and engineering
                                naming conventions.
  ------------- --------------- ------------------------------------------------

*This is a living document. If a name isn\'t here, add it.*

*If you disagree with a name, propose a change. Don\'t just use a
different one.*