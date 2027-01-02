import { whoItsForAndThePromise } from "./content-creation-growth/who-its-for-and-the-promise.js";
import { findingIdeasWorthMaking } from "./content-creation-growth/finding-ideas-worth-making.js";
import { titlesAndThumbnails } from "./content-creation-growth/titles-and-thumbnails.js";
import { channelIdentity } from "./content-creation-growth/channel-identity.js";
import { shortFormAndLongForm } from "./content-creation-growth/short-form-and-long-form.js";
import { postingRhythmAndConsistency } from "./content-creation-growth/posting-rhythm-and-consistency.js";
import { repurposingOneIdea } from "./content-creation-growth/repurposing-one-idea.js";
import { discoveryDescriptionsAndHashtags } from "./content-creation-growth/discovery-descriptions-and-hashtags.js";

// The third Content Creation course: growing an audience for what you make. It assumes the Basics and Advanced courses
// (or the skills in them) and covers audience, packaging, platforms, analytics, community and sustainability.
// Lessons are task-first, like Basics (see CLAUDE.md). Units are added one at a time.
export const contentCreationGrowth = {
    id: "content-creation-growth",
    title: "Growth",
    description: "Finding an audience: who your videos are for, packaging, platforms, analytics, community, and making it last.",
    units: [
        { title: "Audience and packaging", summary: "Who your videos are for, finding ideas people want, titles and covers that promise honestly, and a recognisable identity.", lessons: ["who-its-for-and-the-promise", "finding-ideas-worth-making", "titles-and-thumbnails", "channel-identity"], terms: [{ term: "Audience", definition: "The specific kind of person, with a specific interest or problem, that your videos are made for." }, { term: "Promise", definition: "What a viewer can expect from your videos every time." }, { term: "Niche", definition: "The place where a specific audience and a specific promise meet." }, { term: "Series", definition: "A repeatable format, with the same structure and something new in each episode." }, { term: "Packaging", definition: "The title and cover a viewer sees before they choose to watch." }, { term: "Identity", definition: "The repeated choices, such as colour, cover style and opening, that make your work recognisable." }] },
        { title: "Platforms and distribution", summary: "How short-form feeds and search-led sites differ, a posting rhythm you can keep, getting several pieces from one idea, and being found.", lessons: ["short-form-and-long-form", "posting-rhythm-and-consistency", "repurposing-one-idea", "discovery-descriptions-and-hashtags"], terms: [{ term: "Feed", definition: "A stream of videos chosen for a viewer by the app, often swiped through one after another." }, { term: "Intent", definition: "Why someone came to a video, such as a question to answer or just browsing, which decides what shape it needs." }, { term: "Buffer", definition: "A small stock of finished videos held back so a busy week does not break your schedule." }, { term: "Repurposing", definition: "Turning one piece of work into several pieces, each adapted for where it will be seen." }, { term: "Hashtag", definition: "A tag that labels what a post is about, best used sparingly and only when it is true." }] }
    ],
    subtopics: [
        whoItsForAndThePromise,
        findingIdeasWorthMaking,
        titlesAndThumbnails,
        channelIdentity,
        shortFormAndLongForm,
        postingRhythmAndConsistency,
        repurposingOneIdea,
        discoveryDescriptionsAndHashtags
    ]
};
