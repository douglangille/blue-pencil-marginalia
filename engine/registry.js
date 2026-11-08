"use strict";
// The check registry: every flag class with its tab, label, default color and one-line help, plus which
// checks belong to essays or stories. Data only, so the plugin panel, the CLI report and the app share one list.
const RULES_VERSION = 4; // bump when a rule change shifts the numbers; profiles built under an older one show a rebuild note
// [class, label, default color, hint]
// [class, label, default color, one-line help]. Labels read "Short name (detail)": the map's chips use the part before the bracket.
const ITEMS = [
  ["Syntax", [
    ["sl-noun", "Nouns and pronouns", "#4f9dde", "People, places, things, and the words that stand in for them."],
    ["sl-verb", "Verbs", "#4caf7d", "Actions and states, including helpers like is, was, will."],
    ["sl-adj", "Adjectives", "#d98cc4", "Words that describe nouns."],
    ["sl-adv", "Adverbs", "#e0913a", "Words that modify verbs or adjectives, like quickly and very."],
    ["sl-conj", "Conjunctions and prepositions", "#9aa0a6", "Connectors: and, but, because, in, of, to."],
  ]],
  ["Rhythm", [
    ["sl-long", "Long sentences (25+ words)", "#d4a017", "Past 25 words, a sentence is hard to hold in one breath. GOV.UK's plain-language ceiling."],
    ["sl-vlong", "Very long sentences (45+ words)", "#c2544d", "Past 45 words, most readers lose the thread."],
    ["sl-even", "Same-length sentences in a row (3+)", "#4f9dde", "Three or more sentences of nearly equal length read as a drone."],
    ["sl-zigzag", "Long, short, long, short (6+ sentences)", "#d98cc4", "Sentences that swing between long and short on a steady beat: a sing-song."],
    ["sl-stacc", "Run of short sentences (3+ of 5 words or fewer)", "#e0913a", "Fragment after fragment. Fine for effect, a tic when constant."],
    ["sl-opener", "Sentences starting the same way (3+ in a row)", "#e0913a", "He did this. He did that. He did the other."],
    ["sl-paraopen", "Paragraphs starting the same way (3+ in a row)", "#8a7fd1", "Back-to-back paragraphs that open on the same word."],
    ["sl-metro", "Short punch paragraphs at regular intervals", "#c2544d", "A long paragraph, a one-liner, repeat on a schedule."],
  ]],
  ["Flow", [
    ["sl-jump", "Topic jump (opens on something new)", "#4f9dde", "A sentence sharing no word with the one before it. Often fine, sometimes a dropped thread."],
    ["sl-road", "Announcing what's coming (in this post…)", "#9aa0a6", "Telling the reader the plan instead of giving them the content."],
    ["sl-throat", "Throat-clearing (it's worth noting, overall…)", "#9aa0a6", "Setup that delays the point."],
    ["sl-concede", "Concessions (that said, of course…)", "#d4a017", "Caveats scattered through a piece instead of kept in one place."],
    ["sl-tail", "Tacked-on summary ending a paragraph", "#c2544d", "A closing clause like \", reminding him that…\" that explains what the paragraph already showed."],
    ["sl-closer", "Verdict line closing a paragraph (That was the point.)", "#d4a017", "A short line announcing what the image before it already said."],
  ]],
  ["Structure", [
    ["sl-negpar", "Not X, but Y (it isn't X, it's Y)", "#c2544d", "Argues against a view nobody held. Fine once, a reflex when repeated."],
    ["sl-triplet", "Lists of three (a, b, and c)", "#8a7fd1", "Three-beat lists everywhere sound templated."],
    ["sl-which", "Trailing \", which…\" clauses", "#4caf7d", "Qualification bolted onto the end of a sentence."],
    ["sl-copdodge", "Fancy stand-ins for \"is\" (serves as, boasts)", "#d98cc4", "\"Serves as\" where \"is\" would do."],
    ["sl-rhetq", "Rhetorical questions (outside dialogue)", "#4f9dde", "Questions the writer answers right away."],
    ["sl-simile", "Similes (like a…, as if…, as X as)", "#e0913a", "Comparisons. A few good ones beat many."],
    ["sl-stack", "Stacked modifiers (2+ adverbs, 3+ adjectives)", "#d98cc4", "\"Slowly and deliberately\", \"cold, dark, empty\"."],
  ]],
  ["Words", [
    ["sl-filler", "Filler (very, really, just, a bit…)", "#8a7fd1", "Words that add nothing."],
    ["sl-wordy", "Wordy phrases (in order to, a number of)", "#c2544d", "Longer than they need to be: \"in order to\" is \"to\"."],
    ["sl-passive", "Passive voice (was eaten)", "#c2544d", "The doer is missing or pushed to the back."],
    ["sl-nom", "Abstract nouns (-tion, -ment, -ness)", "#d98cc4", "\"The implementation of\" where \"implement\" would do."],
    ["sl-vnoun", "Vague nouns (thing, aspect, factor)", "#e0913a", "Nouns that point at nothing in particular."],
    ["sl-crutch", "Crutch words (suddenly, before the mind caught up)", "#c2544d", "Urgency announced by an adverb, or a reflex narrated as thinking, instead of rendered as action."],
    ["sl-attrib", "Vague attribution (experts say, studies show)", "#9aa0a6", "A claim with no one standing behind it."],
    ["sl-hedge", "Hedges (perhaps, might, seems)", "#e0913a", "Words that back away from the claim."],
    ["sl-repeat", "Doubled words (the the)", "#4caf7d", "The same word twice in a row, usually a typo."],
    ["sl-radar", "Repeated word nearby (within 25 words)", "#4caf7d", "A content word recurring close by. Topic words are fine, accidents aren't."],
    ["sl-vague", "Opening on a vague it/this/that", "#4f9dde", "\"This is why…\" with no clear \"this\"."],
    ["sl-uncontr", "Uncontracted forms (do not, it is)", "#4f9dde", "Stiffer than speech, where \"don't\" and \"it's\" would sound natural."],
    ["sl-misused", "Commonly misused words (its/it's, could of)", "#e0913a", "Spelling and usage slips that spell-check misses."],
    ["sl-punct", "Em dashes and semicolons", "#d98cc4", "Marked so you can decide whether each one earns its place."],
  ]],
  ["Dialogue", [
    ["sl-dialogue", "Dialogue (quoted speech)", "#4f9dd9", "Tints everything inside quotation marks."],
    ["sl-tagfancy", "Fancy speech tags (exclaimed, retorted)", "#c2544d", "\"Said\" and \"asked\" disappear into the line. Fancy tags show."],
    ["sl-tagadv", "Adverbs in tags (said sadly)", "#e0913a", "Tells the emotion the line should carry."],
    ["sl-tagrun", "\"Said/asked\" on every line (4+ in a row)", "#9aa0a6", "Once speakers are clear, tags can drop."],
    ["sl-dlgsemi", "Semicolons inside speech", "#d98cc4", "People don't speak in semicolons."],
    ["sl-talk", "Bare dialogue with no action (6+ paragraphs)", "#8a7fd1", "Talking heads: no gesture, setting, or thought between the lines."],
  ]],
  ["Detail", [
    ["sl-spec", "Specifics (names, places, numbers)", "#4caf7d", "Not a problem flag. Shows where concrete detail lives, so thin stretches stand out."],
    ["sl-stock", "Stock body language (jaw clenched, heart raced)", "#e0913a", "Worn-out ways to show a feeling, plus body-as-observer phrasing."],
    ["sl-person", "Personified abstractions (the silence spoke)", "#d98cc4", "Abstract things doing human things, by reflex."],
    ["sl-filter", "Filter words (saw, felt, noticed)", "#4f9dde", "Narration that reports a perception instead of giving it."],
  ]],
];

const LABEL = {};
const HELP = {};
for (const [, rows] of ITEMS) for (const [cls, label, , help] of rows) { LABEL[cls] = label; HELP[cls] = help; }
const SYNTAX = /^sl-(noun|verb|adj|adv|conj)$/;

const STORY_ONLY = ["sl-dialogue", "sl-tagfancy", "sl-tagadv", "sl-tagrun", "sl-dlgsemi", "sl-talk", "sl-stock", "sl-person", "sl-filter", "sl-closer"];
const ESSAY_ONLY = ["sl-throat", "sl-road", "sl-concede", "sl-nom", "sl-uncontr", "sl-jump"];
const MODE_HIDES = { story: ESSAY_ONLY, essay: STORY_ONLY };
const FLAG_CLASSES = ITEMS.flatMap(([, rows]) => rows.map((r) => r[0])).filter((c) => !SYNTAX.test(c));

module.exports = { RULES_VERSION, ITEMS, LABEL, HELP, SYNTAX, STORY_ONLY, ESSAY_ONLY, MODE_HIDES, FLAG_CLASSES };

// Which family a flag belongs to, for coloring and filtering in any surface: "spelling", "grammar" or "style".
// Everything is style unless listed. Spelling and grammar checkers add their own classes here.
const CATEGORY_OVERRIDES = { "sl-misused": "grammar" };
const categoryOf = (cls) => CATEGORY_OVERRIDES[cls] || "style";
module.exports.categoryOf = categoryOf;
