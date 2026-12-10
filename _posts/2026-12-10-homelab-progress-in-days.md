---
layout: post
current: post
cover: assets/images/homelab-monitor/cover.jpg
cover_width: 1200
cover_height: 630
navigation: True
title: "Making Years of HomeLab Progress in Days"
description: "How I built a complete status, backup, network and AI watch for my homelab in four days, on Cloudflare's free plan and a Home Assistant add-on, with an AI coding agent as my pair. What it does, how it fits together, and how you can start your own."
date: 2026-12-10 23:30:00 +0530
tags: technology
class: post-template
subclass: 'post technology'
author: jnan
---
*Reading time - 20 min*

My homelab has been growing for years. A few Raspberry Pis, a NAS, Home Assistant, a handful of cameras, three access points, switches in odd corners of the house and about two dozen self-hosted apps. It all *worked*. But if you had asked me on any given evening whether last night's backups ran, whether a disk was quietly filling up, or why a camera kept dropping off the app, the honest answer was: *"I think so. Let me check."*

Proper monitoring was always on next month's list. So were tested backups, a tidy network, and a single place to see the health of everything. I have started on that list many times over the years. Each attempt ended the same way: a weekend gone learning one tool's config language, and a half-finished dashboard I stopped opening.

This December, in **four days**, all of it got done. Not a demo, but something I now use every day:

* A status site at **status.jdnayak.com**, behind a login, that installs on my phone like an app.
* Every app checked from **outside** the house and from **inside** it, every 5 minutes.
* Every server reporting temperature, CPU, memory, disk and restarts.
* Every router, switch and access point watched, plus internet quality and failover.
* Encrypted nightly backups of every app, **tested restores**, and alerts when a backup fails or simply does not happen.
* A **Home Assistant add-on** that watches the home network: every device, new arrivals, Wi-Fi signal, traffic, and the cameras.
* An **AI digest** every two hours that reads all of the above and tells me, in plain English, what needs a look.
* Phone notifications and email when something actually breaks, and silence when it does not.

The running cost is zero: it all lives on Cloudflare's free plan and hardware I already owned.

![The Overview page of the status site, showing servers, network, applications and backups at a glance](/assets/images/homelab-monitor/overview.jpg)

This post is long on purpose. I want to show what was built, how the pieces fit, what went wrong, and most importantly **how you can approach something similar**. I have left out anything that would help someone attack my network: no addresses, keys, account details or exact paths.

#### What changed: I stopped working alone

The hardware and the apps took years. What took days was everything that turns a pile of hardware into something you can *trust*: the glue, the checks, the alerts, the backups and the documentation.

I built this with **[Claude Code](https://claude.com/claude-code)**, an AI coding agent that works in my terminal. It can read files, run commands, SSH into machines I allow, call the Cloudflare API, write code, test it and deploy it. I did not hand over the keys and walk away. The way we worked looked a lot like pairing with a very fast, very patient engineer who has read every documentation page:

* **I decided what I wanted.** "Tell me when a backup has not run." "I want to see which device on the network is new." "Cameras sometimes go offline in the app, I want to know within ten minutes."
* **The agent looked before it touched.** On any device, the first pass was read-only: what is installed, what can this router report, how much free memory do the access points have.
* **We agreed a plan**, written down as a file in the repository, with the open decisions listed for me.
* **It built in small steps**, with tests and a local preview using fake data, and asked before every change that was risky or visible to the outside world.
* **It kept the runbook up to date** as it went: what lives where, why a decision was taken, how to restore, what did not work.

![Before and after: how the way I build changed](/assets/images/homelab-monitor/compare.jpg)

That last point matters more than it sounds. In the past, the most expensive part of any homelab project was the **six months later** moment, when something breaks and you no longer remember how you set it up. This time every decision is written down, in plain language, next to the code.

#### Four days, start to finish

![Timeline of the four days: clean up, watch everything, add judgement, polish](/assets/images/homelab-monitor/timeline.jpg)

**Day 1: clean up and secure.** Before watching anything, the agent audited what was exposed. I had three Cloudflare Tunnels that had grown over time. They were merged into one, with stale routes and DNS records removed. Every app behind the tunnel was checked to make sure it sits behind Cloudflare Access (a login page), and session lengths were made consistent. Basic hardening went in: modern TLS only, HTTPS everywhere, rate limiting, alerts if a tunnel goes down. The NAS configuration and the wiki got encrypted, nightly backups to Cloudflare R2, and, crucially, **the restore was tested** the same day.

**Day 2: watch everything.** A backup monitor, then a status site behind the login, then backups for every app on every Pi. Then app monitoring, server health, and the network gear. By the evening the system had found its first real problem: a switch I believed was "missing" was in fact sharing an IP address with another switch. Two devices, one address, and only one could be seen at a time. It had been like that for who knows how long.

**Day 3: add judgement.** A plan for an AI summary, a choice of model based on cost, and a third Cloudflare Worker that writes a digest every few hours. The Home Assistant add-on, Net Watch, was born that day, along with internet quality checks and detection of when the house fails over to mobile data.

**Day 4: polish and depth.** A new design across every page, resolve and dismiss buttons on the AI digest, a proper network page with charts, camera monitoring with automatic investigation, and automatic container updates that only run when last night's backup succeeded.

None of this was a single "build me a monitoring system" prompt. It was hundreds of small conversations, each one ending in something tested and working.

#### The architecture

![Architecture: home servers and Home Assistant talk outbound to Cloudflare Workers, which store data in D1, KV and R2, use Workers AI, and alert me by push and email](/assets/images/homelab-monitor/arch.jpg)

The design follows one rule: **nothing at home is opened to the internet.** There are no forwarded ports. Apps are published through a Cloudflare Tunnel, whose connector inside the house dials *out* to Cloudflare. Everything else that leaves the house is an outbound HTTPS report, signed with a secret key.

The brain lives on Cloudflare, as three small **Workers** (serverless functions):

| Worker | Runs | Job |
|---|---|---|
| **app-monitor** | every minute | Checks apps, servers, network gear and the internet line; keeps state, history and incidents; sends down and recovery alerts |
| **backup-monitor** | every hour, and on request | Tracks backups, watches free plan usage, serves the dashboard, sends phone notifications |
| **insights** | every two hours | Builds a fact sheet from the other two and asks an AI model to write the Sentry Digest |

They talk to each other through **service bindings**, which are direct calls between Workers inside Cloudflare. No Worker exposes an API for the others over the public internet.

Data is spread across Cloudflare's storage products according to what each is good at:

* **D1** (SQLite at the edge) holds current state, 26 hours of samples, daily figures and incidents.
* **KV** (a key-value store) holds backup job states, quota figures, AI runs and phone push subscriptions.
* **R2** (object storage) holds the encrypted backups, and a year of history archives for later analysis.
* **Workers AI** runs the model for the digest.
* **Email Sending** delivers alerts, and is locked to a single recipient. Even if a key leaked, the Worker could not be used to email anyone else.

Why Cloudflare? I already used it for DNS and tunnels, and the free plan is remarkably generous: Workers, D1, KV, R2, AI and Zero Trust for a small team, all at no cost. Monitoring from outside the house also matters. If the monitor lived on a Pi at home, it would die in exactly the situations I most need to know about: a power cut, a dead router, or a broken internet line.

#### Who reports what

![Signals flowing in: pushed from home every minute to every night, pulled by the Workers every five minutes to every hour](/assets/images/homelab-monitor/signals.jpg)

There are two directions of checking, and the combination is what makes the system honest.

**From outside.** Every five minutes, a Worker requests each public app through the same Cloudflare login a person would use. It has its own **service token**, a machine identity that Access accepts in place of a human login. If an app fails five times in a row (about five to nine minutes, with retries a minute apart), I get a DOWN alert. If it comes back, RECOVERED.

**From inside.** A small agent on one Pi pings every server, switch and access point every minute, and checks every app from inside the house. Each Linux server reports its own health every five minutes. Home Assistant, which runs its own operating system, reports the same figures through an automation.

Combining the two gives better answers than either alone:

* An app failing from outside **and** inside is down. One failing only from outside is a tunnel or login problem, and the alert says so.
* All apps of one machine failing together send **one** alert, not six.
* If at least half the published apps across several machines fail at once, that is not twenty app failures. It is **"Home internet is down"**: one alert, and the individual app alerts wait until ten minutes after the line returns.
* If the inside agent goes silent for 15 minutes, I get a MONITOR alert. A dead router therefore still shows up, even though nothing at home can say so.

The rule I like most is the one about **silence**. A backup that fails is easy to catch, because the script reports the error. A backup that never runs, because the Pi is off or the timer stopped, sends nothing. So each job has a maximum age. If no success is reported within 26 hours, I get a MISSED alert, and another every day until it is fixed.

#### The status site

The dashboard has seven pages: Overview, Servers, Applications, Jobs, Backups, Free Quota and the Sentry Digest. It sits behind Cloudflare Access, and the Worker checks the login token itself as well. It works in light and dark, refreshes every minute, and installs on a phone as a web app.

![The Applications page: every app with its logo, outside and local response time](/assets/images/homelab-monitor/apps.jpg)

The **Applications** page shows every app with its latest response time from outside and from inside, and 30 days of availability on each app's own tab. A failing card turns redder the longer the failure lasts, and redder still if it fails locally too. Each app has an **Open** button that is smart about where I am: on the home network it opens the local address, anywhere else the public one. The site works this out by comparing my public IP with the one the home agent reports from, with a Home/Away switch to override it.

![The Servers page: temperature, CPU, memory, disk, uptime and network gear](/assets/images/homelab-monitor/servers.jpg)

The **Servers** page gives each machine its own tab with ring charts for temperature, CPU, memory, disk and availability, plus ping history, outages and restarts. The network gear sits underneath. The router is read over SNMP, a standard read-only protocol most routers support, for uptime, CPU, memory, internet traffic and the number of devices it can see.

![The Jobs page: every backup job with 30 days of history](/assets/images/homelab-monitor/jobs.jpg)

The **Jobs** page shows every backup job with 30 days of history as small bars, and the **Backups** page documents each one: what is saved, on which machine, on what schedule, how it is encrypted, the last size and the state. A test fails if that page ever disagrees with the actual backup script. Documentation that can drift from reality eventually does, so this one is checked.

A **notice board** in the header of every page shows the worst current problem: an app down, a backup missed, a quota above 75%. There is a search box that jumps to any app, server or job. And the **Free Quota** page shows usage against every free plan limit (Workers, D1, KV, R2, Workers AI, Zero Trust seats), with alerts at 75%, 90% and 100% and a forecast if a daily or monthly limit is on course to be crossed. A free plan you do not watch is a bill waiting to happen.

On a phone, the site turns into a compact app with a tab bar at the bottom:

![The status site on a phone: Overview, Sentry Digest, Servers and the Net Watch add-on](/assets/images/homelab-monitor/phones.jpg)

#### Backups that are actually tested

Monitoring is pointless if you cannot recover. Every app on every Pi now has a nightly backup:

1. The app's data and configuration are collected, stopping the container briefly where a consistent copy needs it.
2. The archive is **encrypted at home**, before it leaves the house, with a key that lives in my password manager and on paper. Cloudflare only ever stores ciphertext.
3. It is uploaded to R2, with a lifecycle rule that removes old copies.
4. The script tells the backup monitor it succeeded, along with the size.

The size is a quiet but useful signal. A backup that suddenly shrinks by 40% has probably not captured what it should, even though it "succeeded". The AI digest flags size changes over 30%.

Every backup type was **restored** on the day it was set up, and the steps are written down. The restore runbook is the most valuable document in the whole project, and I hope never to need it.

#### Net Watch: a Home Assistant add-on for the home network

The apps and servers were the easy part. The network itself was a black box. Which devices are on it right now? Is that one new? Why does the camera in the porch keep dropping off?

Home Assistant runs all day on its own small computer and already sits at the centre of the house, so it became the collector. **Net Watch** is a custom add-on, a small container managed by Home Assistant, with its own page in the Home Assistant sidebar.

![Net Watch inside Home Assistant: every device, whether it is known, its Wi-Fi signal, traffic and status](/assets/images/homelab-monitor/netwatch.jpg)

*The Net Watch screenshot uses invented device names and addresses.*

It builds its picture of the network from sources the devices already provide, without installing anything on them:

* **The router's address table**, read over SNMP, shows which device holds which address.
* **The access points' logs**, sent over syslog, show Wi-Fi joins, leaves and disconnects. A tiny script on each access point (they run OpenWrt) also sends a client summary every five minutes: signal strength and bytes sent and received.
* **The router's own log**, for firewall detections.
* **DHCP requests**, which carry each device's host name.
* **Its own probes** across the home address ranges.

From this it keeps a device list where I can give each device a name, tick it as known, add a note, and reserve its address. New devices are learned quietly for the first few days, then an unknown arrival is announced, with which Wi-Fi network and which access point it joined. It also flags a device uploading far more than its usual amount, and an address claimed by two devices. That is exactly the switch problem from Day 2, now caught automatically.

There is a strict rule about what leaves the house: **names, counts and flags only.** Addresses, hardware IDs and Wi-Fi names stay inside Home Assistant. The report to Cloudflare carries "Garage camera, online, 2 reconnects", never the device's address. A test checks every report for anything that looks like an IP or MAC address and fails if it finds one. The add-on's own page is served only through Home Assistant's authenticated gateway and refuses requests from anywhere else.

##### Internet quality

Every 30 minutes, Net Watch measures the line in layers: the router, the upstream box, the ISP, then two public DNS resolvers, with packet loss, latency, DNS lookup time and time to first byte for each. Comparing the layers tells me *where* a problem is: inside the house, at the ISP, or beyond.

It also detects which line the house is on. My fibre connection fails over to a 4G backup on the upstream box, which the router itself cannot see. Net Watch works it out by asking which network the house's traffic comes from. When the house moves to 4G I get an alert, because 4G data is metered, and another when it returns to fibre. Speed tests run every six hours, on fibre only, and alert if the result is under half the plan, *unless* the house was busy using the line at that moment.

##### Cameras, and automatic investigation

Some of my Wi-Fi cameras would occasionally show offline in their app. Pings are a poor check for cameras, which often ignore them. So Net Watch checks each camera once a minute at a lower level (ARP, which a device on the local network must answer), and confirms the reply comes from the camera's own hardware ID. It alerts when a camera stops answering for five minutes, when it comes back, when it drops and reconnects several times an hour, and when a camera that usually sends hundreds of megabytes an hour of video suddenly sends almost nothing while still answering.

The first evening produced "unstable" alerts for four cameras. The access point logs showed no camera disconnecting, so the alerts were most likely the monitor's own false alarms. Rather than me digging through logs each time, the system now does it: when something erratic happens, it opens a **case**, collects the evidence from the access points, the router and its own probes, and asks the AI model for a diagnosis. The case and diagnosis are saved for me to read later.

#### The Sentry Digest: AI that explains, code that counts

Dashboards are good at showing *state*. They are bad at telling you what *changed* and whether it matters. I wanted a short note, like one a colleague would leave: "The media server restarted twice this evening, its six apps were down for about 20 minutes, the SSD has been known to do this. Everything else is fine."

![The Sentry Digest: an AI-written summary with what needs a look and what is fine](/assets/images/homelab-monitor/insights.jpg)

That is the **Sentry Digest**. Every two hours, the third Worker writes one, and there is an **Analyze now** button for when I am curious.

![The digest pipeline: code gathers and computes facts, the model explains them, code validates and decides whether to notify](/assets/images/homelab-monitor/ai.jpg)

The most important design decision was **what not to ask the model to do**. Small language models are good at reading and writing, and unreliable at arithmetic or knowing what "normal" means for my house. So:

1. **Code gathers** the data from the other Workers.
2. **Code builds a fact sheet.** Every comparison is computed: response time against the seven day 95th percentile, disk growth per day and days until 90% full, internet use against a usual day, backup size changes, quotas. It also lists what is healthy, and the previous run's concerns so the model can say "resolved".
3. **The model writes** a headline, what changed, up to five concerns with a severity each, and a separate network summary. It is told to use only the facts given, to name the item, and that "nothing notable" is a perfectly good answer.
4. **Code validates** the answer. If it is malformed or empty, the page shows the flagged facts as they are, clearly marked "without the model". The digest never blocks on the AI.
5. **Code decides** whether to notify me. Only a *warning* or *critical* concern, about something the code itself flagged, that the regular monitors have not already alerted on, and that has not been sent in the last 24 hours. Most runs are page only.

The **Facts used** tab shows exactly what the model saw, so I can always check its homework.

**Choosing the model** came down to cost. Workers AI gives 10,000 "neurons" a day for free. A reasoning model I tried first would have used about 2,000 neurons a run, and was also due to be retired. I settled on **Gemma 4** (26B), with its reasoning switched *off*: with it on, the answers came back empty. Each run costs a few dozen neurons, a few hundred a day in all, a small slice of the free allowance. And it shows on the Free Quota page like everything else.

Two lessons from living with it:

* **The model's severity is not perfectly steady.** The same facts have come back as "watch" one time and "warning" the next. That is why notifications are gated by code, not by the model alone.
* **Noise must be dealt with at source.** My router reports routine firewall detections (pings from the internet that look unusual, and the like) all day long. At first each one became an alert. Now they are counted, summed in the digest, and only raised if a kind is new in the last 24 hours or the count at least doubles. Every concern also has **Resolved** and **Dismiss** buttons (for 7 days, 30 days or always), so I train the digest by using it.

#### Staying inside the free plan

Free plans have real limits, and a monitor that runs every minute will find them. The ones that shaped this design:

* **About 10 ms of CPU per Worker run.** Waiting for the network or a database does not count, but computing does.
* **100,000 rows written to D1 a day.**
* **10,000 AI neurons a day.**

The first version checked all 38 watched items in one run every five minutes and used 12 to 20 ms of CPU, growing as history built up. The fixes were the kind of thing I would have only learned after a few months of mysterious failures:

* The cron now runs **every minute and checks one fifth of the items**, so each item is still checked every five minutes. A machine's apps stay in the same fifth, so a dead machine still produces one alert. Average CPU dropped to about 7 ms.
* History is **appended with a single SQL statement** instead of being read, changed and written back.
* Items **share database rows** by group. One row per item would have multiplied writes by eight. Daily writes fell from about 58,000 to about 11,000.
* Each night, yesterday's samples are **archived to R2** as JSON, kept for a year, ready for future trend analysis.
* The Applications and Servers pages used to build every detail screen on each load: about 300 KB of HTML. Now they send the overview and fetch a detail screen when it is opened. The pages shrank to between 7 and 29 KB.

All of this was **measured**, not guessed. The agent read the actual CPU time per request from Cloudflare's observability data before and after each change, and recorded the numbers in the runbook.

#### Container updates, gated on backups

The final piece closes a loop. Each Docker server checks once a day, early in the morning after the backups have run, for newer images of its apps. On the Applications page, each stack can be set to **Update** (once) or **Auto** (every new image). The rules are conservative:

* Nothing is updated on a server if its **last backup failed**.
* An update that fails or leaves the container unhealthy **rolls back** to the previous image.
* A database the new version has migrated may not roll back with it, so the fallback for that is last night's backup.

Updates used to be something I did nervously, once a quarter. Now they are routine, and backed by a restore point I know works.

#### What did not go to plan

It would be dishonest to make this sound effortless. A few things went wrong, and each one taught me something:

* **Filtering HTTPS through Cloudflare Gateway broke some sites** on devices that did not trust Cloudflare's certificate. I turned HTTP inspection off and kept DNS filtering.
* **The reasoning model returned empty answers** until reasoning was turned off.
* **The first camera alerts were false alarms** from the monitor itself. That is what led to the automatic case and evidence collection.
* **One Pi's SSD kept disconnecting** under load because of how its USB adapter talks to the Pi. The monitoring made the pattern visible (restarts, media apps down together), and the digest kept pointing at it until it was fixed.
* **Two switches shared one address.** The monitoring found it on day two, and the network watch now catches it automatically.

Every one of these is in the runbook under "things that did NOT work", so I do not repeat them.

#### Why "days" and not "years"

I want to be careful with the headline. It did not take four days because the AI is magic. It took four days because:

* **The hard part had become cheap.** Reading the API docs for six services, learning SNMP, writing a Home Assistant add-on manifest, getting Web Push signatures right. The agent knows all of it, or reads it in seconds.
* **The boring discipline was free.** Tests, preview pages with fake data, a runbook, a written plan before each feature. I never skip these when someone else does the writing.
* **I stayed the decision maker.** What to watch, what counts as an emergency, what stays private, which model, which risks were acceptable. Those were mine, and the agent kept asking.
* **The years still counted.** I knew my homelab, I knew what I wanted from it, and I could tell a good suggestion from a bad one. The agent compressed the *building*, not the *knowing*.

#### How you can start something similar

You do not need my setup. Here is how I would approach it again, from nothing.

##### 1. Write down what you want to know, not what you want to install

Start with questions, not tools. Mine were:

* Is every app reachable, from outside and from inside?
* Did last night's backups run, and can I restore them?
* Is any machine running hot or filling up?
* What is on my network right now, and what is new?
* Is the internet line healthy, and which line am I on?
* What changed today that I should know about?

Each question becomes a check, and each check needs a rule for when to bother you.

##### 2. Pick an outside home for the brain

Whatever watches your house should not live only in your house. Cloudflare's free plan worked well for me because I was already using its tunnels and login, but the principle matters more than the vendor. Keep inbound ports closed: publish apps through a tunnel, and have home devices push reports outward.

##### 3. Start with backups, not dashboards

It is tempting to build the pretty page first. Do backups first: encrypted before they leave the house, stored off site, **restored at least once**, and monitored for silence as well as failure. Everything else is a nice to have until this is done.

##### 4. Use an AI coding agent as a pair, with guardrails

This is the part that compresses years into days. The guardrails that made it safe for me:

* **Read-only first.** Ask the agent to inspect a device and report back before changing anything. On my access points it was read-only for a whole day before I allowed any change.
* **Secrets never go in the chat or the repository.** Keys live in the password manager and in each platform's secret store. Ask the agent to write commands that prompt for a secret rather than ones that contain it.
* **Plan in a file.** For anything larger than an hour, ask for a written plan with open decisions listed, then decide them yourself.
* **Approve outward-facing changes.** Deploying, changing DNS, changing a firewall, touching login policies: have the agent ask each time.
* **Tests and fake-data previews.** Ask for both. They are cheap when someone else writes them, and they catch most mistakes before they reach the real thing.
* **Keep a runbook as you go.** What is where, why, how to restore, what did not work. Ask the agent to update it with every change.
* **Make "no addresses leave the house" a rule the code enforces,** with a test, not just a habit.

Some example opening prompts that worked well:

> *"Look at my backup scripts on the Pis, read-only. Tell me what is backed up, where to, whether it is encrypted, and what is not covered. Do not change anything."*

> *"I want an alert when a nightly backup fails or does not run at all. Propose a design on Cloudflare's free plan, with the limits it has to stay inside. Write the plan to a file and list what I need to decide."*

> *"Build a local preview of the dashboard with made-up data so I can review the design before anything is deployed."*

##### 5. Measure your limits early

If you use a free plan, find its limits on day one and build a page that watches them. Measure CPU time and database writes after each change. It is much easier to design around a limit than to find it by surprise when alerts stop.

##### 6. Let code count and AI explain

If you add an AI summary, compute every number in code and give the model a fact sheet. Validate the answer, have a plain fallback, and gate notifications in code. Show the facts the model used next to its answer, so you can trust it, or catch it.

##### 7. Grow it by living with it

The best features came from using the system: the switch address clash, the camera false alarms, the noisy firewall detections, the Home/Away button. Build the smallest useful version, use it for a day, and let what annoys you decide what comes next.

#### A starter stack

If you want a concrete starting point, this is roughly what I would reach for again:

| Need | What I used | Free? |
|---|---|---|
| Publish apps without opening ports | Cloudflare Tunnel | Yes |
| Login in front of everything | Cloudflare Access (Zero Trust) | Yes, small teams |
| Scheduled checks and the dashboard | Cloudflare Workers with cron triggers | Yes |
| State and history | D1, KV, R2 | Yes, within limits |
| AI digest | Workers AI (Gemma 4) | Yes, daily allowance |
| Alerts | Web Push and Cloudflare Email Sending | Yes |
| Home network collector | Home Assistant add-on (Python in a container) | Yes |
| Server health | A small shell script and a systemd timer on each server | Yes |
| Backups | rclone with encryption, to R2 | Yes, up to 10 GB |
| The pair programmer | Claude Code | Subscription |

#### What is next

The history archives are quietly building up. Once there are a few weeks of data, the next step is **traffic patterns**: what does a normal Tuesday evening look like for each device, and which device is behaving unlike itself? After that, DNS level visibility for the house, and eventually a router that can separate the cameras and smart devices onto their own network.

A year ago, each of those would have been a project for "some weekend". Now they are a few evenings each, and I am looking forward to them.

If you build something like this, or are stuck on where to start, leave a comment below. I would love to hear what you are watching in your own homelab.

*Screenshots in this post come from the project's preview build, which uses made-up data, and from a Net Watch page rendered with invented devices. No real addresses, keys or account details are shown.*

***
About me - My name is Jnanadarshan (Pronounced Gyana-Darshan) Nayak. You can find more about my work at [jdnayak.com](https://jdnayak.com/).
