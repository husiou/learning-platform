import { whoItsForAndThePromise } from "./content-creation-growth/who-its-for-and-the-promise.js";
import { findingIdeasWorthMaking } from "./content-creation-growth/finding-ideas-worth-making.js";
import { titlesAndThumbnails } from "./content-creation-growth/titles-and-thumbnails.js";
import { channelIdentity } from "./content-creation-growth/channel-identity.js";
import { shortFormAndLongForm } from "./content-creation-growth/short-form-and-long-form.js";
import { postingRhythmAndConsistency } from "./content-creation-growth/posting-rhythm-and-consistency.js";
import { repurposingOneIdea } from "./content-creation-growth/repurposing-one-idea.js";
import { discoveryDescriptionsAndHashtags } from "./content-creation-growth/discovery-descriptions-and-hashtags.js";
import { readingYourAnalytics } from "./content-creation-growth/reading-your-analytics.js";
import { testingOneChangeAtATime } from "./content-creation-growth/testing-one-change-at-a-time.js";
import { learningFromComments } from "./content-creation-growth/learning-from-comments.js";
import { reviewingWhatFlopped } from "./content-creation-growth/reviewing-what-flopped.js";
import { buildingCommunity } from "./content-creation-growth/building-community.js";
import { collaboratingWell } from "./content-creation-growth/collaborating-well.js";
import { trustAndDisclosure } from "./content-creation-growth/trust-and-disclosure.js";
import { handlingCriticismAndBurnout } from "./content-creation-growth/handling-criticism-and-burnout.js";
import { waysAChannelCanEarn } from "./content-creation-growth/ways-a-channel-can-earn.js";
import { aChannelThatLasts } from "./content-creation-growth/a-channel-that-lasts.js";
import { growthProject } from "./content-creation-growth/growth-project.js";

// The third Content Creation course: growing an audience for what you make. It assumes the Basics and Advanced courses
// (or the skills in them) and covers audience, packaging, platforms, analytics, community and sustainability.
// Lessons are task-first, like Basics (see CLAUDE.md). Units are added one at a time.
export const contentCreationGrowth = {
    id: "content-creation-growth",
    title: "Growth",
    description: "Finding an audience: who your videos are for, packaging, platforms, analytics, community, and making it last.",
    units: [
        { title: "Audience and packaging", summary: "Who your videos are for, finding ideas people want, titles and covers that promise honestly, and a recognisable identity.", lessons: ["who-its-for-and-the-promise", "finding-ideas-worth-making", "titles-and-thumbnails", "channel-identity"], terms: [{ term: "Audience", definition: "The specific kind of person, with a specific interest or problem, that your videos are made for." }, { term: "Promise", definition: "What a viewer can expect from your videos every time." }, { term: "Niche", definition: "The place where a specific audience and a specific promise meet." }, { term: "Series", definition: "A repeatable format, with the same structure and something new in each episode." }, { term: "Packaging", definition: "The title and cover a viewer sees before they choose to watch." }, { term: "Identity", definition: "The repeated choices, such as colour, cover style and opening, that make your work recognisable." }] },
        { title: "Platforms and distribution", summary: "How short-form feeds and search-led sites differ, a posting rhythm you can keep, getting several pieces from one idea, and being found.", lessons: ["short-form-and-long-form", "posting-rhythm-and-consistency", "repurposing-one-idea", "discovery-descriptions-and-hashtags"], terms: [{ term: "Feed", definition: "A stream of videos chosen for a viewer by the app, often swiped through one after another." }, { term: "Intent", definition: "Why someone came to a video, such as a question to answer or just browsing, which decides what shape it needs." }, { term: "Buffer", definition: "A small stock of finished videos held back so a busy week does not break your schedule." }, { term: "Repurposing", definition: "Turning one piece of work into several pieces, each adapted for where it will be seen." }, { term: "Hashtag", definition: "A tag that labels what a post is about, best used sparingly and only when it is true." }] },
        { title: "Analytics and iteration", summary: "Reading what your numbers say, testing one change at a time, learning from comments, and reviewing what did not work.", lessons: ["reading-your-analytics", "testing-one-change-at-a-time", "learning-from-comments", "reviewing-what-flopped"], terms: [{ term: "Impressions", definition: "How many times a platform showed your video to people, before they chose whether to watch." }, { term: "Click-through", definition: "The share of people shown a video who chose to watch it, which tells you how well the package worked." }, { term: "Watch time", definition: "How long people actually watch, which says more about quality than the number of views alone." }, { term: "Test", definition: "Changing one thing on purpose and comparing fairly, so you can learn what made the difference." }, { term: "Review", definition: "A short look back at a video, with a few questions, to find the weakest part and one fix." }] },
        { title: "Community and trust", summary: "Turning viewers into a community, collaborating fairly, being honest about sponsorship, and handling criticism and burnout.", lessons: ["building-community", "collaborating-well", "trust-and-disclosure", "handling-criticism-and-burnout"], terms: [{ term: "Community", definition: "Viewers who come back, talk to you and each other, and feel the channel is partly theirs." }, { term: "Collaboration", definition: "Making something with another creator so that both audiences gain." }, { term: "Disclosure", definition: "Telling viewers clearly about payment, gifts or commissions that might influence what you say." }, { term: "Burnout", definition: "Lasting exhaustion and loss of interest from too much pressure, which is best caught early." }] },
        { title: "Earning and lasting", summary: "Ways a channel can earn, a long-term plan for staying power, and a capstone project.", lessons: ["ways-a-channel-can-earn", "a-channel-that-lasts", "growth-project"], terms: [{ term: "Affiliate link", definition: "A link that earns you a commission when a viewer buys through it, which you must disclose." }, { term: "Sponsorship", definition: "Payment from a brand to feature its product, which you must disclose." }, { term: "Ninety-day plan", definition: "A one-page plan for a block of about three months, ending in a review." }] }
    ],
    subtopics: [
        whoItsForAndThePromise,
        findingIdeasWorthMaking,
        titlesAndThumbnails,
        channelIdentity,
        shortFormAndLongForm,
        postingRhythmAndConsistency,
        repurposingOneIdea,
        discoveryDescriptionsAndHashtags,
        readingYourAnalytics,
        testingOneChangeAtATime,
        learningFromComments,
        reviewingWhatFlopped,
        buildingCommunity,
        collaboratingWell,
        trustAndDisclosure,
        handlingCriticismAndBurnout,
        waysAChannelCanEarn,
        aChannelThatLasts,
        growthProject
    ]
};
