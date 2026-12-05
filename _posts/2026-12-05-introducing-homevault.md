---
layout: post
current: post
cover: assets/images/homevault/cover-v2.jpg
cover_width: 1200
cover_height: 630
navigation: True
title: "Introducing HomeVault: Know What You Own, and Exactly Where It Is"
description: "HomeVault is a free, open source, mobile-first and self-hosted home inventory, born out of the chaos of keeping track of things in an Indian household."
date: 2026-12-05 23:30:00 +0530
tags: technology
class: post-template
subclass: 'post technology'
author: jnan
---
*Reading time - 8 min*

Every household has that one sentence: *"It is in one of the boxes."*

Which box, in which room, on which floor, is anybody's guess. So we open three cartons, drag a trunk down from the loft, give up, and buy a new one. A week later the old one turns up.

Today I am releasing **[HomeVault](https://github.com/jnanadarshan/homevault)**, a free and open source, self-hosted home inventory that tells you what you own and exactly where it is. It is **mobile-first**: it installs on your phone as an app, and gives you a full desktop interface when you want a bigger screen. Version 1.0 is out now.

![HomeVault dashboard showing inventory totals, recent items and segments](/assets/images/homevault/dashboard.jpg)

#### The Indian household problem

An Indian home is a storage system that has grown organically over years, sometimes over generations.

There is the steel almirah in the bedroom, and the loft above it. The store room that was supposed to be temporary. The trunk of winter quilts that comes out once a year. Diwali lights, Ganesh Puja decorations and the large vessels that are needed only when twenty relatives arrive. Spare chargers in three different drawers. Medicines with expiry dates nobody has read. Warranty cards and bills in a plastic folder, somewhere.

None of this is a problem until you need something *now*. Then it turns into questions:

* Where did we keep the extension board?
* Do we already have AA batteries, or should I order some?
* Is the mixer grinder still under warranty, and where is the bill?
* Which carton has the baby clothes we saved?
* What exactly is in that box nobody has opened since we moved?

Usually one person in the family carries the whole map in their head. If they are travelling, the rest of us are on a treasure hunt.

I wanted that map out of our heads and into something everyone at home could search from their phone.

#### First, Excel. Then Airtable.

![The journey from Excel to Airtable to a custom app](/assets/images/homevault/journey.jpg)

Like most people, I started with **Excel**. A sheet with item, room, quantity and remarks. It is quick to begin and everyone understands it. But a home is not a flat table. An item sits in a box, which sits on a shelf, which is in a room, which is on a floor. Move the box and you are editing row after row. Photos do not belong in cells, and nobody wants to pinch and zoom a spreadsheet on a phone while standing on a stool in front of the loft.

Next, I built an app on **Airtable**. This was a real step up: linked records, photos and a much friendlier way to add things. But I was still shaping my home around what the platform allowed. I could not make it behave exactly the way I wanted for locations, labels and day to day use, and a detailed list of everything we own, with values and bills, was sitting on somebody else's cloud.

The lesson from both was the same. The tool has to be **quicker than the problem**. If adding an item takes effort, the inventory is outdated in a month.

So I had to build a custom app.

#### Mobile first, because that is where you need it

Nobody carries a laptop up to the loft. Things are found, added and moved while you are standing in front of the shelf with a phone in your hand, so I designed HomeVault for the phone first.

![HomeVault on a phone: dashboard, items list and item page](/assets/images/homevault/phones.jpg)

HomeVault is a **Progressive Web App (PWA)**. There is nothing to download from an app store:

* **Install it** from your browser. On Android use *Install app* in Chrome, and on iPhone or iPad use *Share → Add to Home Screen* in Safari. It then opens full screen like any other app.
* **Use the camera** to scan barcodes and QR box labels, or to photograph an item straight into its record.
* **Reach everything with your thumb**, with a bottom navigation bar and a quick button to add items.
* **Look things up with a poor signal.** Recently viewed data and images are cached for offline viewing, handy in those corners of the house where the Wi-Fi gives up.

Installing the app and using the camera scanner need HTTPS, and the [documentation](https://jnanadarshan.github.io/homevault/getting-started/https/) walks you through it.

**And the desktop is there when you want it.** For the heavier jobs, such as bulk changes, CSV imports, floor plans or backup settings, open the same address on a computer and you get a full desktop interface with a sidebar and keyboard shortcuts. It can be installed from Chrome or Edge too.

#### How HomeVault thinks about your home

![The HomeVault hierarchy from floor to room, shelf, box and item](/assets/images/homevault/hierarchy.jpg)

HomeVault models a home the way it actually is: **floors → rooms → shelves → boxes → items**. Containers can be nested to any depth, so a pouch inside a box inside a trunk is perfectly fine.

Every item knows its full location. Search for *Diwali lights* and you do not just learn that you own them. You see the path to them, all the way down to the box. Move that box to another room and everything inside moves with it.

#### What you can do with it

##### Add things without losing patience

* **Quick add:** open a box and enter items one after another. Type a name, press Enter, next. Quantity, barcode and photo are optional.
* **Photos** from the camera, gallery or a web link. iPhone HEIC photos work too.
* **Details when you need them:** quantity with units (pcs, kg, packs), price in rupees by default, purchase, expiry and warranty dates, serial number, categories, tags and notes.
* **CSV import and export**, so your old spreadsheet does not go to waste.

![Items list with category, location, quantity and price](/assets/images/homevault/items.jpg)

##### Find things in seconds

* **Search as you type** across names, descriptions, barcodes, serial numbers, box codes and locations.
* **Scan a box:** give each box a short code, print it as a QR label, stick it on. Point your phone camera at it and see everything inside without opening it.
* **Floor plans:** upload a sketch or a photo of your plan, pin containers on it, and see where an item is on the map.
* **Command palette:** press Ctrl/⌘+K to jump to any page, item or box.

![An item page showing its location from room to shelf to tray](/assets/images/homevault/item.jpg)

##### Stay ahead of small surprises

* **Low stock:** set a minimum quantity for consumables. The Low Stock page doubles as a shopping list.
* **Expiry and warranty alerts** on the dashboard, for medicines, groceries and appliances.
* **Bills, warranties and manuals** attached to the item itself, so the plastic folder can finally retire.

##### Check what is really there

* **Audits:** walk into a room, tick or scan what you find. Something in the wrong place can be moved there on the spot.
* **Missing list:** whatever cannot be found is listed along with where it was last recorded.
* **Movement history:** every move between containers is logged.

![Containers page listing rooms, shelves and boxes](/assets/images/homevault/containers.jpg)

##### Keep big areas out of the way

**Segments** let you keep a garage, a store room, a workshop or even a small shop's stock separate from your everyday view. Browse them on their own, or include everything in a search.

##### Share it with the family

* Optional login with **admin, editor and viewer** roles.
* **Change history** shows who changed what, and deleted records can be restored.

#### Your data stays at home

A list of everything you own, what it cost and where it is kept is sensitive. So HomeVault is self-hosted by design:

* **No cloud account and no telemetry.** The only routine call home is a daily check for new releases on GitHub, which you can turn off.
* **One container, one data folder.** No separate database server to look after. It runs on a Raspberry Pi.
* **Backups** on demand or on a schedule, with copies to a NAS or S3-compatible storage, and restore from the app itself.

![Backups page with create and restore actions](/assets/images/homevault/backups.jpg)

One important note: **login is off until you turn it on.** Switch it on under *Settings → Security*, and do not expose HomeVault directly to the internet. Use a VPN or an authenticating reverse proxy if you need access from outside.

#### Try it in a minute

If you have Docker on a Raspberry Pi, a NAS, a mini PC or your laptop, run:

```bash
docker run -d --name homevault --restart unless-stopped \
  -p 5959:5959 \
  -e PUID=1000 -e PGID=1000 \
  -v "$PWD/data:/homevault" \
  -v /etc/localtime:/etc/localtime:ro \
  ghcr.io/jnanadarshan/homevault:latest
```

Open `http://localhost:5959`. To explore with sample data first, go to *Settings → General → Test Data → Populate Test Data*. For a longer running setup, use the hardened Docker Compose file in the [quick start guide](https://jnanadarshan.github.io/homevault/getting-started/quick-start/).

**Where to begin:** do not try to catalogue the whole house in a weekend. Pick one almirah or one loft. Label the boxes, quick add what is inside, and the next time someone asks where something is, let them search.

#### Under the hood

For the curious: the backend is written in **Go**, the interface in **Next.js** and React, and the data lives in **SQLite** with full-text search. Images are available for both `amd64` and `arm64`. Every feature is also available over a documented **REST API** with read-only or read-write keys, so you can script it or connect it to the rest of your homelab.

#### What is coming next: MCP support

I am planning to add support for the **Model Context Protocol (MCP)**, so that AI assistants such as Claude Desktop can work with your inventory. The idea is to simply ask *"Where are the Diwali lights?"* or *"Which warranties end in the next two months?"* and get the answer from your own HomeVault.

This is not part of version 1.0. Until it arrives, the REST API is there for integrations.

#### Giving back to open source

My homelab, and much of what I tinker with, stands on work that strangers have shared freely. HomeVault itself is built on open source: Go, Next.js, SQLite, Alpine Linux and many libraries in between.

This is my effort to give something back. HomeVault is released under the **GNU AGPL v3** license. You can use it, study it, change it and share it. The license also asks that improvements stay open, including when someone offers a modified version as a service.

It is version 1.0, and real homes will test it in ways I have not imagined. You can help:

* **Use it** and tell me what is awkward.
* **Report bugs and suggest features** on [GitHub issues](https://github.com/jnanadarshan/homevault/issues).
* **Contribute** code, documentation or translations. The [contributing guide](https://jnanadarshan.github.io/homevault/development/contributing/) has the setup.
* **Star the repository** and share this post with that one person at home who always knows where everything is. They deserve a break.

#### Links

* Source code: [github.com/jnanadarshan/homevault](https://github.com/jnanadarshan/homevault)
* Documentation: [jnanadarshan.github.io/homevault](https://jnanadarshan.github.io/homevault/)
* Quick start: [Get running](https://jnanadarshan.github.io/homevault/getting-started/quick-start/)

*Screenshots in this post show the built-in demo data.*

***
About me - My name is Jnanadarshan (Pronounced Gyana-Darshan) Nayak. You can find more about my work at [jdnayak.com](https://jdnayak.com/).
