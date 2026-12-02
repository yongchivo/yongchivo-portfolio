---
title: "Building a goals app with home-screen widgets and a neon mascot"
description: "A goals and habits app whose free version needs no account and no internet connection. What building it taught me about widgets, data migration and privacy."
pubDate: "Nov 23 2026"
heroImage: "/meti-cover.webp"
tags: ["flutter", "ios", "android", "privacy", "security"]
badge: "APP DEVELOPMENT"
---

Most goal apps want an account, a sync server and permission to send you notifications. I wanted the opposite: a goals app whose free version works with no account and no internet connection, so your goals stay on your phone.

**[This app](/products/goals-app/)** (working title: Meti; the final name isn't chosen yet) is the result. Every goal has a deadline, and the countdown lives where you can't ignore it: on your home screen (iOS and Android) and on the iPhone Lock Screen. Habits repeat and never expire. When you reach a goal, a small neon mascot celebrates with you; the mascot and the celebrations are drawn in code. The bigger the effort, the bigger the celebration, and the rewards are never random.

There is also an optional Pro subscription. It uses a connection and an account, and, only if you turn it on, the AI assistant sends your goals, habits and notes to our AI provider (Anthropic) to answer you. No analytics, no ads.

Building it taught me more about security than I expected. A widget is a second program reading your data, so I gave it only the minimum it needs and moved everything else out of its reach, migrating my own real data with checksums and a way back. The Lock Screen can be seen by anyone, so titles are hidden there by default. Tapping a widget opens the app through links that are validated and can only navigate, never change anything. And no log ever contains what you write.

The app is built with Flutter, with native widgets in SwiftUI on iOS and Kotlin on Android, and more than 1,600 automated tests. I planned and reviewed every session with Claude Code, using separate reviews for design, engineering and privacy.

It is in development for iOS and Android and not available yet.
