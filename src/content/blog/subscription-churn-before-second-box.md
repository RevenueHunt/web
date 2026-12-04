---
title: "Most subscription churn happens before the second box"
description: "A quarter of new subscribers cancel at the first renewal, and most of that churn is decided at signup by the wrong product, size or delivery schedule. Recharge renewal data, data from 828 consumable-brand quizzes, and how to match the plan before the shopper subscribes."
pubDate: 2026-12-03T09:00:00Z
tags: ["subscription churn", "subscriptions", "retention", "Recharge", "Shopify Subscriptions", "Seal Subscriptions", "product quiz", "guided selling"]
categories:
  - "eCommerce"
  - "App New Features"
author: "Paulina Chodura"
legacySlug: "subscription-churn-before-second-box"
legacyUrl: "https://revenuehunt.com/subscription-churn-before-second-box/"
featuredImage: "/img/blog/subscription-churn-before-second-box/blogtile.png"
draft: false
---

Most subscription brands put their retention effort into the cancel flow: the pause button, the skip option, the "are you sure?" discount. Those are useful, but they all kick in after the subscriber has already decided to leave.

Renewal data from Recharge shows when that decision happens. **24.1% of new subscribers cancel at the first renewal, and 27.1% of those who remain cancel at the second.** By the thirteenth cycle, churn has dropped to 2.4%. Around **61% of all voluntary cancellations happen in the first two renewals.**

The subscribers you lose are mostly people in their first 60 days, which points to a problem that started at signup, before the first box shipped. This piece looks at what goes wrong in that window, what our data from 828 consumable-brand quizzes says about matching shoppers to the right product, and how to let them subscribe to the right plan from the results page.

<div style="margin:32px 0;padding:24px 28px;background:#f8fafc;border-left:4px solid #16161D;border-radius:6px;">
  <p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#64748b;">The short answer</p>
  <p style="margin:0 0 14px;font-size:15px;color:#0f172a;line-height:1.6;"><strong>Why do so many subscribers cancel after the first order?</strong> Usually because the subscription was set up wrong from the start: the wrong product for their needs, the wrong size for how much they use, a delivery schedule that leaves them with a pile of unopened product, or an expectation of results the product can't meet in 30 days. Recharge data shows 24.1% of subscribers cancel at the first renewal and 61% of voluntary cancellations happen in the first two renewals.</p>
  <p style="margin:0;font-size:15px;color:#0f172a;line-height:1.6;"><strong>How do I reduce early subscription churn?</strong> Fix the match before the shopper subscribes. Ask a few questions about their needs and how much they use, recommend the product and size that fit, and offer the matching subscription plan on the results page. RevenueHunt's Subscription block now reads plans directly from Shopify, so this works with Recharge, Seal, Shopify Subscriptions and similar apps.</p>
</div>

<div class="not-prose my-10 rounded-3xl bg-[#16161D] p-8 text-white shadow-xl">
  <p class="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-6">Where subscribers are lost</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
    <div>
      <p class="text-4xl font-bold text-emerald-400">24.1%</p>
      <p class="text-sm text-slate-300 mt-2">of subscribers cancel at the first renewal, against 2.4% by cycle 13 (<a href="https://getrecharge.com/blog/subscription-churn-front-loaded-first-reorder/" class="underline decoration-emerald-400/40 hover:decoration-emerald-400">Recharge renewal data</a>)</p>
    </div>
    <div>
      <p class="text-4xl font-bold text-emerald-400">61%</p>
      <p class="text-sm text-slate-300 mt-2">of voluntary cancellations happen in the first two renewals</p>
    </div>
    <div>
      <p class="text-4xl font-bold text-emerald-400">28.2%</p>
      <p class="text-sm text-slate-300 mt-2">first-renewal churn in food and beverage, the highest of any category, followed by pets (27.8%) and health and wellness (26.5%)</p>
    </div>
  </div>
</div>

## The churn curve: steep at the start, flat after month six

Here's Recharge's per-cycle active churn, measured on renewal cycles from July 2025 to March 2026. Each figure is the share of subscribers reaching that renewal who cancel at it.

<div data-viz="curve" class="not-prose my-10 rounded-3xl bg-[#16161D] p-6 sm:p-8 text-white shadow-xl">
<p class="text-xs font-semibold uppercase tracking-widest text-emerald-400">Active churn at each renewal cycle</p>
<p class="mt-2 text-sm text-slate-300">Share of subscribers reaching that renewal who cancel at it. Cycle 2 is the first renewal. Cycles 7 to 11 are not shown.</p>
<div class="mt-8 flex items-end" role="img" aria-label="Active churn per renewal cycle: cycle 2 24.1%, cycle 3 27.1%, cycle 4 16.6%, cycle 5 12.4%, cycle 6 10.1%, cycle 12 5.4%, cycle 13 and later 2.4%">
<div class="flex-1 text-center" title="Cycle 2: 24.1% active churn"><p class="text-xs sm:text-sm font-semibold">24.1%</p><div class="mx-auto mt-1" style="height:160px;width:70%;max-width:56px;border-radius:4px 4px 0 0;background:#34d399;"></div><p class="border-t border-slate-700 pt-2 text-xs sm:text-sm text-slate-300">2</p></div>
<div class="flex-1 text-center" title="Cycle 3: 27.1% active churn"><p class="text-xs sm:text-sm font-semibold">27.1%</p><div class="mx-auto mt-1" style="height:180px;width:70%;max-width:56px;border-radius:4px 4px 0 0;background:#34d399;"></div><p class="border-t border-slate-700 pt-2 text-xs sm:text-sm text-slate-300">3</p></div>
<div class="flex-1 text-center" title="Cycle 4: 16.6% active churn"><p class="text-xs sm:text-sm font-semibold">16.6%</p><div class="mx-auto mt-1" style="height:110px;width:70%;max-width:56px;border-radius:4px 4px 0 0;background:#34d399;opacity:0.45;"></div><p class="border-t border-slate-700 pt-2 text-xs sm:text-sm text-slate-300">4</p></div>
<div class="flex-1 text-center" title="Cycle 5: 12.4% active churn"><p class="text-xs sm:text-sm font-semibold">12.4%</p><div class="mx-auto mt-1" style="height:82px;width:70%;max-width:56px;border-radius:4px 4px 0 0;background:#34d399;opacity:0.45;"></div><p class="border-t border-slate-700 pt-2 text-xs sm:text-sm text-slate-300">5</p></div>
<div class="flex-1 text-center" title="Cycle 6: 10.1% active churn"><p class="text-xs sm:text-sm font-semibold">10.1%</p><div class="mx-auto mt-1" style="height:67px;width:70%;max-width:56px;border-radius:4px 4px 0 0;background:#34d399;opacity:0.45;"></div><p class="border-t border-slate-700 pt-2 text-xs sm:text-sm text-slate-300">6</p></div>
<div class="flex-none w-4 sm:w-8 text-center"><p class="border-t border-slate-700 pt-2 mt-2 text-xs sm:text-sm text-slate-500">…</p></div>
<div class="flex-1 text-center" title="Cycle 12: 5.4% active churn"><p class="text-xs sm:text-sm font-semibold">5.4%</p><div class="mx-auto mt-1" style="height:36px;width:70%;max-width:56px;border-radius:4px 4px 0 0;background:#34d399;opacity:0.45;"></div><p class="border-t border-slate-700 pt-2 text-xs sm:text-sm text-slate-300">12</p></div>
<div class="flex-1 text-center" title="Cycle 13+: 2.4% active churn"><p class="text-xs sm:text-sm font-semibold">2.4%</p><div class="mx-auto mt-1" style="height:16px;width:70%;max-width:56px;border-radius:4px 4px 0 0;background:#34d399;opacity:0.45;"></div><p class="border-t border-slate-700 pt-2 text-xs sm:text-sm text-slate-300">13+</p></div>
</div>
<p class="mt-2 text-center text-xs text-slate-400">Renewal cycle</p>
</div>

<p class="not-prose mt-2 mb-6 text-xs text-slate-500 leading-snug"><span class="font-semibold uppercase tracking-wider text-slate-600">Fig. 01</span> &nbsp;Active (voluntary) churn per renewal cycle, aggregated across subscription brands on Recharge. Cycle 1 is the first checkout order. Source: <a href="https://getrecharge.com/blog/subscription-churn-front-loaded-first-reorder/">Recharge</a>, via <a href="https://ecommercefastlane.com/subscription-churn-is-front-loaded-the-first-reorder-matters-more-than-acquisition/">eCommerce Fastlane</a>.</p>

Run 1,000 new monthly subscribers through that curve and only **363 are still subscribed at cycle 6**. More than half of everyone you lose in that time leaves in the first two renewals.

The category split shows where it hurts most:

<div data-viz="categories" class="not-prose my-10 rounded-3xl p-6 sm:p-8" style="background:#f8fafc;border:1px solid #e2e8f0;">
<p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Churn by category</p>
<p class="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-700"><span class="inline-flex items-center gap-2"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#4f46e5;"></span>First-renewal churn (cycles 2–3)</span><span class="inline-flex items-center gap-2"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#0F9E9C;"></span>Mature churn (cycle 6+)</span></p>
<div class="mt-6 space-y-4">
<div class="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 sm:gap-4 items-center" title="Food and beverage: 28.2% first-renewal churn, 6.4% mature churn"><p class="text-sm font-semibold text-slate-900">Food and beverage</p><div><div class="flex items-center gap-2"><div style="width:80.0%;height:14px;border-radius:0 4px 4px 0;background:#4f46e5;"></div><span class="text-sm font-semibold text-slate-900">28.2%</span></div><div style="height:2px;"></div><div class="flex items-center gap-2"><div style="width:18.2%;height:14px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm text-slate-700">6.4%</span></div></div></div>
<div class="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 sm:gap-4 items-center" title="Pets: 27.8% first-renewal churn, 6.5% mature churn"><p class="text-sm font-semibold text-slate-900">Pets</p><div><div class="flex items-center gap-2"><div style="width:78.9%;height:14px;border-radius:0 4px 4px 0;background:#4f46e5;"></div><span class="text-sm font-semibold text-slate-900">27.8%</span></div><div style="height:2px;"></div><div class="flex items-center gap-2"><div style="width:18.4%;height:14px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm text-slate-700">6.5%</span></div></div></div>
<div class="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 sm:gap-4 items-center" title="Health and wellness: 26.5% first-renewal churn, 7.5% mature churn"><p class="text-sm font-semibold text-slate-900">Health and wellness</p><div><div class="flex items-center gap-2"><div style="width:75.2%;height:14px;border-radius:0 4px 4px 0;background:#4f46e5;"></div><span class="text-sm font-semibold text-slate-900">26.5%</span></div><div style="height:2px;"></div><div class="flex items-center gap-2"><div style="width:21.3%;height:14px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm text-slate-700">7.5%</span></div></div></div>
<div class="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 sm:gap-4 items-center" title="Beauty and personal care: 26.3% first-renewal churn, 8.5% mature churn"><p class="text-sm font-semibold text-slate-900">Beauty and personal care</p><div><div class="flex items-center gap-2"><div style="width:74.6%;height:14px;border-radius:0 4px 4px 0;background:#4f46e5;"></div><span class="text-sm font-semibold text-slate-900">26.3%</span></div><div style="height:2px;"></div><div class="flex items-center gap-2"><div style="width:24.1%;height:14px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm text-slate-700">8.5%</span></div></div></div>
<div class="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 sm:gap-4 items-center" title="Home goods: 23.4% first-renewal churn, 12.3% mature churn"><p class="text-sm font-semibold text-slate-900">Home goods</p><div><div class="flex items-center gap-2"><div style="width:66.4%;height:14px;border-radius:0 4px 4px 0;background:#4f46e5;"></div><span class="text-sm font-semibold text-slate-900">23.4%</span></div><div style="height:2px;"></div><div class="flex items-center gap-2"><div style="width:34.9%;height:14px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm text-slate-700">12.3%</span></div></div></div>
<div class="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 sm:gap-4 items-center" title="Fashion and apparel: 16.1% first-renewal churn, 5.6% mature churn"><p class="text-sm font-semibold text-slate-900">Fashion and apparel</p><div><div class="flex items-center gap-2"><div style="width:45.7%;height:14px;border-radius:0 4px 4px 0;background:#4f46e5;"></div><span class="text-sm font-semibold text-slate-900">16.1%</span></div><div style="height:2px;"></div><div class="flex items-center gap-2"><div style="width:15.9%;height:14px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm text-slate-700">5.6%</span></div></div></div>
</div>
</div>

The categories with the highest early churn (coffee, pet food, supplements, skincare) are also the ones where shoppers are most likely to pick the wrong product, size or delivery schedule. Once subscribers get past the first few boxes, churn in those same categories falls to 6–8%. The subscribers who get the right thing tend to stay.

## Why early churn is mostly a signup problem

Ask why someone cancels at box two and you usually get one of four answers. All four were decided at checkout.

<div data-viz="reasons" class="not-prose my-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
<div class="rounded-2xl p-5" style="background:#f8fafc;border:1px solid #e2e8f0;"><div class="flex items-center gap-3"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0F9E9C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg><p class="text-base font-bold text-slate-900"><span class="text-slate-400">1.</span> Wrong product</p></div><p class="mt-3 text-sm text-slate-600 leading-snug">A roast that is too strong, an active that is too harsh, a food the dog won't eat.</p></div>
<div class="rounded-2xl p-5" style="background:#f8fafc;border:1px solid #e2e8f0;"><div class="flex items-center gap-3"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0F9E9C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 20v-7h4v7M14 20V5h4v15"/></svg><p class="text-base font-bold text-slate-900"><span class="text-slate-400">2.</span> Wrong size</p></div><p class="mt-3 text-sm text-slate-600 leading-snug">A 1kg bag every month for someone who drinks one cup a day.</p></div>
<div class="rounded-2xl p-5" style="background:#f8fafc;border:1px solid #e2e8f0;"><div class="flex items-center gap-3"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0F9E9C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><p class="text-base font-bold text-slate-900"><span class="text-slate-400">3.</span> Wrong schedule</p></div><p class="mt-3 text-sm text-slate-600 leading-snug">A six-week shampoo delivered every 30 days.</p></div>
<div class="rounded-2xl p-5" style="background:#f8fafc;border:1px solid #e2e8f0;"><div class="flex items-center gap-3"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0F9E9C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><p class="text-base font-bold text-slate-900"><span class="text-slate-400">4.</span> Wrong expectation</p></div><p class="mt-3 text-sm text-slate-600 leading-snug">Results take 8–12 weeks, renewals arrive at day 30 and day 60.</p></div>
</div>

### 1. Wrong product

The shopper picked the bestseller, or the one with the nicest label, without knowing whether it suited them. It arrived, they tried it, and it wasn't right: too strong a roast, too active for sensitive skin, a food their dog won't eat. They won't wait for a second box of something that didn't work the first time.

This is the same wrong-choice problem that drives [ecommerce returns](/reduce-ecommerce-returns-wrong-product-choice/). Consumables rarely come back as returns because most stores don't accept opened products, so the cost shows up as a cancelled subscription instead.

### 2. Wrong size or quantity

This one is easy to miss because the product itself is fine. A shopper who drinks one cup of coffee a day uses roughly 300–400g a month. Put them on a monthly 1kg bag and by the second delivery they have most of the first bag left, plus a new one. The rational move is to cancel.

The same thing happens with a 60-capsule supplement for someone taking one a day, or a large dog food bag for a small dog. The subscription delivers more than the customer uses, and the pile-up is visible in their kitchen every day.

### 3. Wrong delivery schedule

Closely related: the right size on the wrong schedule. Most subscription apps default to every 30 days, which suits some products and not others. A shampoo that lasts six weeks on a monthly schedule builds up a surplus within three deliveries. That lines up with the cycle 3 peak in the table above.

### 4. Wrong expectation

Many skincare actives and supplements take 8–12 weeks to show a visible effect. The first two renewals come at about day 30 and day 60, right when the subscriber has paid twice and seen little change. If nobody told them when to expect results, cancelling feels like the sensible decision.

**What the four have in common:** each one could have been prevented by asking the shopper a few questions before they subscribed. A cancel-flow discount can't fix any of them. A 20% save offer on coffee that's the wrong roast, or a surplus of product they can't use, just delays the cancellation by a month.

## What 828 consumable-brand quizzes say about matching

We don't have subscription retention data of our own. What we do have is data on how well consumable brands match shoppers to products at the point of purchase, which is where the four problems above start.

From the RevenueHunt quizzes on [Built for Shopify](/revenuehunt-built-for-shopify/) with at least 25 responses in 180 days, we took the five consumable verticals: skincare, haircare, supplements and wellness, pets, and food and drink. That's **828 quizzes, 1.12 million shopper responses and $13.8 million in attributed orders**, making up 77% of the quizzes and 84% of the attributed revenue in our [full benchmark set](/state-of-product-recommendation-quizzes/).

As with all our cross-quiz comparisons, these are correlations rather than controlled tests. The patterns are consistent, though.

### Finding 1: quizzes that ask about what shoppers already use do better

Multi-select questions ("What are you already using? Select all that apply", "Which of these concerns do you have?") let a quiz account for the shopper's current routine and every need they have, which is exactly what prevents duplicates and mismatched stacks.

<div data-viz="finding1" class="not-prose my-10 rounded-3xl p-6 sm:p-8" style="background:#f8fafc;border:1px solid #e2e8f0;">
<div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
<div><p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Median conversion</p><div class="mt-3 space-y-3">
<div title="With a multi-select question: 9.9%"><p class="text-sm font-semibold text-slate-900">With a multi-select question <span class="font-normal text-slate-500">· 389 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:80.0%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm font-bold text-slate-900">9.9%</span></div></div></div>
<div title="Without: 5.8%"><p class="text-sm text-slate-700">Without <span class="font-normal text-slate-500">· 439 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:46.9%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">5.8%</span></div></div></div>
</div></div>
<div><p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Median revenue per completion</p><div class="mt-3 space-y-3">
<div title="With a multi-select question: $7.60"><p class="text-sm font-semibold text-slate-900">With a multi-select question <span class="font-normal text-slate-500">· 389 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:80.0%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm font-bold text-slate-900">$7.60</span></div></div></div>
<div title="Without: $4.41"><p class="text-sm text-slate-700">Without <span class="font-normal text-slate-500">· 439 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:46.4%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">$4.41</span></div></div></div>
</div></div>
</div>
</div>

### Finding 2: routines beat single products

<div data-viz="finding2" class="not-prose my-10 rounded-3xl p-6 sm:p-8" style="background:#f8fafc;border:1px solid #e2e8f0;">
<div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
<div><p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Median conversion</p><div class="mt-3 space-y-3">
<div title="Recommends a bundle or routine: 7.9%"><p class="text-sm font-semibold text-slate-900">Recommends a bundle or routine <span class="font-normal text-slate-500">· 621 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:80.0%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm font-bold text-slate-900">7.9%</span></div></div></div>
<div title="Recommends a single product: 5.0%"><p class="text-sm text-slate-700">Recommends a single product <span class="font-normal text-slate-500">· 197 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:50.6%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">5.0%</span></div></div></div>
</div></div>
<div><p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Median revenue per completion</p><div class="mt-3 space-y-3">
<div title="Recommends a bundle or routine: $6.96"><p class="text-sm font-semibold text-slate-900">Recommends a bundle or routine <span class="font-normal text-slate-500">· 621 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:80.0%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm font-bold text-slate-900">$6.96</span></div></div></div>
<div title="Recommends a single product: $3.49"><p class="text-sm text-slate-700">Recommends a single product <span class="font-normal text-slate-500">· 197 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:40.1%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">$3.49</span></div></div></div>
</div></div>
</div>
</div>

For a subscription business this matters twice. A routine has a [higher basket value](/glossary/average-order-value/), and a routine that genuinely fits gives the subscriber several reasons to keep the subscription going instead of one. (More on this in [how to raise AOV without discounts](/raise-aov-without-discounts/).)

### Finding 3: five to eight questions is where consumable quizzes perform best

<div data-viz="finding3" class="not-prose my-10 rounded-3xl p-6 sm:p-8" style="background:#f8fafc;border:1px solid #e2e8f0;">
<div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
<div><p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Median conversion</p><div class="mt-3 space-y-3">
<div title="4 or fewer questions: 6.9%"><p class="text-sm text-slate-700">4 or fewer questions <span class="font-normal text-slate-500">· 191 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:68.1%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">6.9%</span></div></div></div>
<div title="5–8 questions: 8.1%"><p class="text-sm font-semibold text-slate-900">5–8 questions <span class="font-normal text-slate-500">· 406 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:80.0%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm font-bold text-slate-900">8.1%</span></div></div></div>
<div title="9 or more questions: 5.7%"><p class="text-sm text-slate-700">9 or more questions <span class="font-normal text-slate-500">· 231 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:56.3%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">5.7%</span></div></div></div>
</div></div>
<div><p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Median revenue per completion</p><div class="mt-3 space-y-3">
<div title="4 or fewer questions: $4.56"><p class="text-sm text-slate-700">4 or fewer questions <span class="font-normal text-slate-500">· 191 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:49.8%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">$4.56</span></div></div></div>
<div title="5–8 questions: $7.32"><p class="text-sm font-semibold text-slate-900">5–8 questions <span class="font-normal text-slate-500">· 406 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:80.0%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm font-bold text-slate-900">$7.32</span></div></div></div>
<div title="9 or more questions: $5.74"><p class="text-sm text-slate-700">9 or more questions <span class="font-normal text-slate-500">· 231 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:62.7%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">$5.74</span></div></div></div>
</div></div>
</div>
</div>

Four questions usually isn't enough to work out the product, the size and the usage rate. Nine or more starts to lose people. Between five and eight leaves room for one or two questions about how much the shopper uses, and those are the ones that set the right plan.

### Finding 4: capturing email goes with stronger results

<div data-viz="finding4" class="not-prose my-10 rounded-3xl p-6 sm:p-8" style="background:#f8fafc;border:1px solid #e2e8f0;">
<div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
<div><p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Median conversion</p><div class="mt-3 space-y-3">
<div title="Captures email: 8.6%"><p class="text-sm font-semibold text-slate-900">Captures email <span class="font-normal text-slate-500">· 510 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:80.0%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm font-bold text-slate-900">8.6%</span></div></div></div>
<div title="No email: 5.9%"><p class="text-sm text-slate-700">No email <span class="font-normal text-slate-500">· 318 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:54.9%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">5.9%</span></div></div></div>
</div></div>
<div><p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Median revenue per completion</p><div class="mt-3 space-y-3">
<div title="Captures email: $6.93"><p class="text-sm font-semibold text-slate-900">Captures email <span class="font-normal text-slate-500">· 510 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:80.0%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;"></div><span class="text-sm font-bold text-slate-900">$6.93</span></div></div></div>
<div title="No email: $4.40"><p class="text-sm text-slate-700">No email <span class="font-normal text-slate-500">· 318 quizzes</span></p><div class="mt-1"><div class="flex items-center gap-2"><div style="width:50.8%;height:16px;border-radius:0 4px 4px 0;background:#0F9E9C;opacity:0.4;"></div><span class="text-sm text-slate-700">$4.40</span></div></div></div>
</div></div>
</div>
</div>

For subscriptions, the email has an extra job. It's how you reach a new subscriber between box one and box two, which is the window where most cancellations happen. More on that below.

## Subscribe at the point of best match

Most stores offer the subscription on the product page, as a "Subscribe and save 10%" toggle next to "one-time purchase". The shopper has to decide on the product, the size and the schedule by themselves, which is how the four problems above happen.

A quiz results page is a better place to offer it. At that moment you know:

- **which product fits** (from their needs, sensitivities and preferences),
- **which size fits** (from how much they use, how many people or pets it's for),
- **which schedule fits** (from the usage rate),
- **what to tell them about timing** (from the goal they selected).

That's every piece of information you need to set up a subscription that lasts past box two.

### What's new: subscriptions from any Shopify subscription app

Until now, subscriptions on a RevenueHunt results page depended on choosing a supported subscription app in the quiz settings. That setting is gone. **The Subscription block on result product cards now reads selling plans directly from Shopify**, so it works with any subscription app that adds its plans to your Shopify products, including:

- **Shopify Subscriptions**
- **Recharge**
- **Seal Subscriptions**
- and other apps that use Shopify's selling plans

What that means on the results page:

- **Each variant shows its own plans at its real subscription price.** If the 250g bag is available every 2 or 4 weeks and the 1kg bag only monthly, the shopper sees exactly that, with the correct discounted price for each.
- **Product cards with variant choices can show subscription plans too.** If you recommend a product and let the shopper choose the size or flavour on the card, the plans update with their choice.
- **There's nothing to connect.** You don't pick a subscription app in the quiz or link an account. If the plans exist on your Shopify products, the block shows them.

Per-variant plans are what make the "right size, right schedule" fix possible. Problems 2 and 3 above are about size and frequency, and size is usually a variant. Your quiz can now recommend the right variant and offer the subscription plans that belong to it.

Setup takes a couple of minutes: add the `Subscription` component to your Product block on the results page, save, and test on a published quiz. Full steps are in the [subscription products guide](https://docs.revenuehunt.com/how-to-guides/recommend-subscription-products/).

## Questions that set the right plan

Most quizzes already ask what the product should do. Subscription-friendly quizzes add one or two questions about **how much the shopper uses and how often.** Those answers decide the variant and the schedule.

| Vertical | Question that sets the plan | What it decides |
|---|---|---|
| **[Coffee](/solutions/coffee/)** | "How many cups do you drink a day, and how many people drink it?" | Bag size and delivery every 2 or 4 weeks |
| **[Supplements](/solutions/supplements/)** | "What are you already taking?" (multi-select) | Removes duplicates; sets the stack and capsule count |
| **[Pet food](/solutions/pet-products/)** | "How much does your dog weigh, and how active are they?" | Bag size and how often it's delivered |
| **Skincare** | "How many times a day do you use a moisturiser?" | Size and schedule; flags when results usually show |
| **Haircare** | "How often do you wash your hair?" | Bottle size and delivery schedule |
| **Tea / food** | "Is this for you, for a household, or for an office?" | Pack size and frequency |

Write the mapping down before you build: every answer to the usage question should point to a specific variant and a specific plan. If the shopper says "one cup a day, just me", the result should be the small bag every four weeks, already selected.

## Use the email to get them past box two

Capture the email in the quiz, sync the answers to your email platform, and use them in the first 60 days. A few messages based on what the subscriber told you go a long way:

<div data-viz="timeline" class="not-prose my-10 rounded-3xl p-6 sm:p-8" style="background:#f8fafc;border:1px solid #e2e8f0;">
<p class="text-xs font-semibold uppercase tracking-widest text-slate-500">The first 60 days on a monthly plan</p>
<p class="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-700"><span class="inline-flex items-center gap-2"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#0F9E9C;"></span>Message based on quiz answers</span><span class="inline-flex items-center gap-2"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#16161D;"></span>Renewal</span></p>
<div class="mt-6 grid grid-cols-1 md:grid-cols-6">
<div class="relative border-l-2 md:border-l-0 md:border-t-2 border-slate-300 pl-5 pb-5 md:pl-0 md:pb-0 md:pt-5 md:pr-3"><span class="absolute -left-[8px] top-0 md:left-0 md:-top-[8px]" style="width:14px;height:14px;border-radius:9999px;background:#0F9E9C;box-shadow:0 0 0 2px #f8fafc;"></span><p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Day 0</p><p class="mt-1 text-sm font-bold text-slate-900">Signup email</p><p class="mt-1 text-xs text-slate-600 leading-snug">"Why we picked this for you"</p></div>
<div class="relative border-l-2 md:border-l-0 md:border-t-2 border-slate-300 pl-5 pb-5 md:pl-0 md:pb-0 md:pt-5 md:pr-3"><span class="absolute -left-[8px] top-0 md:left-0 md:-top-[8px]" style="width:14px;height:14px;border-radius:9999px;background:#0F9E9C;box-shadow:0 0 0 2px #f8fafc;"></span><p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Box one arrives</p><p class="mt-1 text-sm font-bold text-slate-900">How-to email</p><p class="mt-1 text-xs text-slate-600 leading-snug">With an honest results timeline</p></div>
<div class="relative border-l-2 md:border-l-0 md:border-t-2 border-slate-300 pl-5 pb-5 md:pl-0 md:pb-0 md:pt-5 md:pr-3"><span class="absolute -left-[8px] top-0 md:left-0 md:-top-[8px]" style="width:14px;height:14px;border-radius:9999px;background:#0F9E9C;box-shadow:0 0 0 2px #f8fafc;"></span><p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Before day 30</p><p class="mt-1 text-sm font-bold text-slate-900">Check-in email</p><p class="mt-1 text-xs text-slate-600 leading-snug">"Running low, or still have plenty?"</p></div>
<div class="relative border-l-2 md:border-l-0 md:border-t-2 border-slate-300 pl-5 pb-5 md:pl-0 md:pb-0 md:pt-5 md:pr-3"><span class="absolute -left-[8px] top-0 md:left-0 md:-top-[8px]" style="width:14px;height:14px;border-radius:9999px;background:#16161D;box-shadow:0 0 0 2px #f8fafc;"></span><p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Day 30</p><p class="mt-1 text-sm font-bold text-slate-900">First renewal</p><p class="mt-1 text-xs text-slate-600 leading-snug">24.1% cancel here</p></div>
<div class="relative border-l-2 md:border-l-0 md:border-t-2 border-slate-300 pl-5 pb-5 md:pl-0 md:pb-0 md:pt-5 md:pr-3"><span class="absolute -left-[8px] top-0 md:left-0 md:-top-[8px]" style="width:14px;height:14px;border-radius:9999px;background:#0F9E9C;box-shadow:0 0 0 2px #f8fafc;"></span><p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Day 45</p><p class="mt-1 text-sm font-bold text-slate-900">Quiz retake</p><p class="mt-1 text-xs text-slate-600 leading-snug">"Has anything changed?"</p></div>
<div class="relative border-l-2 md:border-l-0 md:border-t-2 border-slate-300 pl-5 pb-5 md:pl-0 md:pb-0 md:pt-5 md:pr-3"><span class="absolute -left-[8px] top-0 md:left-0 md:-top-[8px]" style="width:14px;height:14px;border-radius:9999px;background:#16161D;box-shadow:0 0 0 2px #f8fafc;"></span><p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Day 60</p><p class="mt-1 text-sm font-bold text-slate-900">Second renewal</p><p class="mt-1 text-xs text-slate-600 leading-snug">27.1% cancel here</p></div>
</div>
</div>

- **Right after signup:** "Here's why we picked this for you", repeating their answers. It reminds them the subscription was matched to them.
- **When box one arrives:** how to use it, and an honest timeline. "Most people notice a difference around weeks 8–12. Your second box keeps you on track."
- **Before the first renewal:** "Running low, or still have plenty?" with a one-click link to change the schedule or size in your subscription app's portal. Letting someone move from every 4 weeks to every 6 keeps a subscriber you'd otherwise lose.
- **At about day 45:** a short retake of the quiz ("Has anything changed?") to update the product or size before the second renewal.

Quiz answers can go to Klaviyo as profile properties or onto the Shopify customer as tags. See [Klaviyo zero-party data](/klaviyo-zero-party-data/) and [quiz follow-up emails](/quiz-follow-up-emails/) for the full setup.

## What a better match is worth

We can't promise a specific churn reduction, and nobody honestly can without testing it on your store. But the math shows why the first two renewals matter so much.

Take 1,000 new subscribers at $40 a box and run them through Recharge's churn curve for six cycles:

<div data-viz="cohort" class="not-prose my-10 rounded-3xl p-6 sm:p-8" style="background:#f8fafc;border:1px solid #e2e8f0;">
<p class="text-xs font-semibold uppercase tracking-widest text-slate-500">Subscribers still active, from 1,000 at signup</p>
<p class="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-700"><span class="inline-flex items-center gap-2"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#4f46e5;"></span>Baseline churn curve</span><span class="inline-flex items-center gap-2"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#0F9E9C;"></span>First two renewals churn 25% less</span></p>
<div class="mt-6 flex items-end" role="img" aria-label="Subscribers remaining per cycle. Baseline: 1,000, 759, 553, 461, 404, 363. With 25% less churn at the first two renewals: 1,000, 819, 653, 544, 477, 429.">
<div class="flex-1 px-1 sm:px-3 text-center" title="Cycle 1: 1000 baseline, 1000 with 25% less early churn"><div class="flex items-end" style="gap:2px;"><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:170px;border-radius:4px 4px 0 0;background:#4f46e5;"></div></div><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:170px;border-radius:4px 4px 0 0;background:#0F9E9C;"></div></div></div><p class="border-t border-slate-300 pt-2 text-xs sm:text-sm text-slate-600"><span class="hidden sm:inline">Cycle </span>1</p></div>
<div class="flex-1 px-1 sm:px-3 text-center" title="Cycle 2: 759 baseline, 819 with 25% less early churn"><div class="flex items-end" style="gap:2px;"><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:129px;border-radius:4px 4px 0 0;background:#4f46e5;"></div></div><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:139px;border-radius:4px 4px 0 0;background:#0F9E9C;"></div></div></div><p class="border-t border-slate-300 pt-2 text-xs sm:text-sm text-slate-600"><span class="hidden sm:inline">Cycle </span>2</p></div>
<div class="flex-1 px-1 sm:px-3 text-center" title="Cycle 3: 553 baseline, 653 with 25% less early churn"><div class="flex items-end" style="gap:2px;"><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:94px;border-radius:4px 4px 0 0;background:#4f46e5;"></div></div><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:111px;border-radius:4px 4px 0 0;background:#0F9E9C;"></div></div></div><p class="border-t border-slate-300 pt-2 text-xs sm:text-sm text-slate-600"><span class="hidden sm:inline">Cycle </span>3</p></div>
<div class="flex-1 px-1 sm:px-3 text-center" title="Cycle 4: 461 baseline, 544 with 25% less early churn"><div class="flex items-end" style="gap:2px;"><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:78px;border-radius:4px 4px 0 0;background:#4f46e5;"></div></div><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:92px;border-radius:4px 4px 0 0;background:#0F9E9C;"></div></div></div><p class="border-t border-slate-300 pt-2 text-xs sm:text-sm text-slate-600"><span class="hidden sm:inline">Cycle </span>4</p></div>
<div class="flex-1 px-1 sm:px-3 text-center" title="Cycle 5: 404 baseline, 477 with 25% less early churn"><div class="flex items-end" style="gap:2px;"><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:69px;border-radius:4px 4px 0 0;background:#4f46e5;"></div></div><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;"></p><div style="height:81px;border-radius:4px 4px 0 0;background:#0F9E9C;"></div></div></div><p class="border-t border-slate-300 pt-2 text-xs sm:text-sm text-slate-600"><span class="hidden sm:inline">Cycle </span>5</p></div>
<div class="flex-1 px-1 sm:px-3 text-center" title="Cycle 6: 363 baseline, 429 with 25% less early churn"><div class="flex items-end" style="gap:2px;"><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;">363</p><div style="height:62px;border-radius:4px 4px 0 0;background:#4f46e5;"></div></div><div class="flex-1"><p class="text-xs font-semibold text-slate-900" style="min-height:16px;">429</p><div style="height:73px;border-radius:4px 4px 0 0;background:#0F9E9C;"></div></div></div><p class="border-t border-slate-300 pt-2 text-xs sm:text-sm text-slate-600"><span class="hidden sm:inline">Cycle </span>6</p></div>
</div>
</div>

| | Baseline churn curve | If first two renewals churn 25% less |
|---|---|---|
| Subscribers left at cycle 6 | 363 | **429** (+18%) |
| Boxes shipped over 6 cycles | 3,541 | **3,922** (+381) |
| Revenue over 6 cycles | $141,660 | **$156,880** (+$15,220) |

<p class="not-prose mt-2 mb-6 text-xs text-slate-500 leading-snug"><span class="font-semibold uppercase tracking-wider text-slate-600">Fig. 02</span> &nbsp;Hypothetical cohort using Recharge per-cycle churn (24.1%, 27.1%, 16.6%, 12.4%, 10.1%). The second column reduces only the cycle 2 and 3 rates by a quarter (to 18.1% and 20.3%) and leaves later cycles unchanged.</p>

And the effect keeps growing. Those 66 extra subscribers at cycle 6 are past the steep part of the curve, where monthly churn sits in single digits, so most of them will keep ordering for a long time. Improving the first two renewals has the biggest effect because every later cycle starts from a larger base.

## What this won't fix

- **Payment failures.** Passive churn from expired cards is a billing problem. Use your subscription app's dunning and card-update tools.
- **A product people don't like.** If the product itself disappoints, a better match only gets the right people to be disappointed.
- **Price-driven cancellations.** Some subscribers leave because money is tight. Pause and skip options handle that better than matching does.
- **Subscription apps that don't use Shopify selling plans.** If your app doesn't add its plans to Shopify products, the Subscription block can't show them. The guide covers a workaround that links to the product page instead.

## Build it this week

1. **Pull your churn by renewal cycle** from your subscription app. If cycles 2 and 3 account for most of it, this applies to you.
2. **Read your cancellation reasons** for those cycles and sort them into wrong product, wrong size, wrong schedule, wrong expectation, and everything else.
3. **Add one usage question** to your quiz (cups a day, dog weight, washes per week) and map every answer to a variant and a plan.
4. **Add a multi-select "what are you already using?" question** for supplements and routines.
5. **Turn on the Subscription block** on your results page product cards. It reads plans from whatever subscription app you already use.
6. **Put the timeline on the results page:** when to expect results, and that box two keeps them on track.
7. **Set up the four first-60-days emails** using the quiz answers.
8. **Compare cycle 2 and 3 churn** for quiz subscribers against other subscribers after a full quarter. Quiz-takers are partly self-selected, so treat the gap as directional.

## FAQ

### When do most subscribers cancel?

In the first two renewals. Recharge renewal data from July 2025 to March 2026 shows 24.1% active churn at the first renewal and 27.1% at the second, falling to 10.1% by cycle 6 and 2.4% from cycle 13 onward. About 61% of all voluntary cancellations happen in the first two renewals, and roughly 72% within the first four.

### What is a normal churn rate for a subscription ecommerce brand?

It depends heavily on how old the subscription is and on the category. First-renewal churn on Recharge runs from 16.1% in fashion and apparel to 28.2% in food and beverage, with pets at 27.8%, health and wellness at 26.5% and beauty at 26.3%. Mature subscribers (cycle 6 and later) churn at 5.6% to 12.3% per cycle depending on category.

### Why do subscribers cancel after the first box?

The most common reasons trace back to signup: the product wasn't right for them, the size was too big for how much they use, the delivery schedule built up a surplus, or they expected results faster than the product delivers. All four can be addressed before the shopper subscribes by asking about their needs and usage and recommending the matching product, size and plan.

### How do I reduce subscription churn in the first 90 days?

Match the product, size and delivery schedule to each shopper before they subscribe, set an honest expectation of when results appear, and stay in touch between box one and box two. A product quiz can ask about needs and usage, recommend the right variant and offer the matching subscription plan on the results page. Follow-up emails based on the quiz answers can then invite subscribers to adjust their schedule before the first renewal.

### Can a product quiz recommend Recharge, Seal or Shopify Subscriptions plans?

Yes. On Built for Shopify, RevenueHunt's Subscription block reads selling plans directly from Shopify, so it works with any subscription app that adds its plans to Shopify products, including Recharge, Seal Subscriptions and Shopify Subscriptions. Each variant shows its own plans at its real subscription price, and product cards with variant choices can show plans too. There's no app to connect inside the quiz.

### Do I need to connect my subscription app to the quiz?

No. If your subscription app adds plans to your Shopify products, the Subscription block shows them automatically. Add the Subscription component to your results page Product block, save, and test on a published quiz, because the quiz builder preview shows sample plans instead of your real ones.

## Next steps

- Set it up: [how to recommend subscription products](https://docs.revenuehunt.com/how-to-guides/recommend-subscription-products/).
- Why routines earn more per shopper: [how to raise AOV without a single discount code](/raise-aov-without-discounts/).
- The same matching problem, for returns: [your return rate is a merchandising problem](/reduce-ecommerce-returns-wrong-product-choice/).
- Emails between box one and box two: [quiz follow-up emails](/quiz-follow-up-emails/) and [Klaviyo zero-party data](/klaviyo-zero-party-data/).
- Matching logic and exclusions: [product quiz recommendation systems](/product-quiz-recommendation-systems/).
- Vertical benchmarks: [State of Product Recommendation Quizzes](/state-of-product-recommendation-quizzes/).
- What a quiz could be worth for your store: [quiz ROI calculator](/quiz-roi-calculator/).

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "When do most subscribers cancel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In the first two renewals. Recharge renewal data from July 2025 to March 2026 shows 24.1% active churn at the first renewal and 27.1% at the second, falling to 10.1% by cycle 6 and 2.4% from cycle 13 onward. About 61% of all voluntary cancellations happen in the first two renewals, and roughly 72% within the first four."
      }
    },
    {
      "@type": "Question",
      "name": "What is a normal churn rate for a subscription ecommerce brand?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on subscription age and category. First-renewal churn on Recharge runs from 16.1% in fashion and apparel to 28.2% in food and beverage, with pets at 27.8%, health and wellness at 26.5% and beauty at 26.3%. Mature subscribers (cycle 6 and later) churn at 5.6% to 12.3% per cycle depending on category."
      }
    },
    {
      "@type": "Question",
      "name": "Why do subscribers cancel after the first box?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The most common reasons trace back to signup: the product wasn't right for them, the size was too big for how much they use, the delivery schedule built up a surplus, or they expected results faster than the product delivers. All four can be addressed before the shopper subscribes by asking about needs and usage and recommending the matching product, size and plan."
      }
    },
    {
      "@type": "Question",
      "name": "How do I reduce subscription churn in the first 90 days?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Match the product, size and delivery schedule to each shopper before they subscribe, set an honest expectation of when results appear, and stay in touch between box one and box two. A product quiz can ask about needs and usage, recommend the right variant and offer the matching subscription plan on the results page, and follow-up emails based on the answers can invite subscribers to adjust their schedule before the first renewal."
      }
    },
    {
      "@type": "Question",
      "name": "Can a product quiz recommend Recharge, Seal or Shopify Subscriptions plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. On Built for Shopify, RevenueHunt's Subscription block reads selling plans directly from Shopify, so it works with any subscription app that adds its plans to Shopify products, including Recharge, Seal Subscriptions and Shopify Subscriptions. Each variant shows its own plans at its real subscription price, and product cards with variant choices can show plans too."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need to connect my subscription app to the quiz?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. If your subscription app adds plans to your Shopify products, the Subscription block shows them automatically. Add the Subscription component to the results page Product block, save, and test on a published quiz, because the quiz builder preview shows sample plans instead of real ones."
      }
    }
  ]
}
</script>
