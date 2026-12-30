// Every balancing number lives here. See docs/BALANCING.md for the evidence behind changes.
export const CONFIG = {
  maxLives: 3, maxPermanent: 5, maxUses: 3, checkpointEvery: 5, powerEvery: 5,
  base: { easy: 100, medium: 200, hard: 350, expert: 500 },
  notches: { easy: 1, medium: 1, hard: 2, expert: 3 },   // stage progress per correct answer
  streak: [[16, 5], [12, 4], [8, 3], [5, 2], [3, 1.5], [0, 1]],
  multCap: { easy: 2, medium: 3, hard: 5, expert: 5 },   // highest streak multiplier each difficulty can earn
  powerCap: 6,          // most that power modifiers can multiply one question by
  compoundStep: .25, compoundCap: 1.5,
  specialistPull: 2,    // how much more often a Specialist's category turns up
  // need = notches to clear; mix = % easy/medium/hard/expert; heal = lives restored on clearing
  stages: [
    { name: 'The Back Door', need: 3, mix: [70, 30, 0, 0], risk: 'medium' },
    { name: 'The Security Desk', need: 4, mix: [55, 45, 0, 0], risk: 'medium' },
    { name: 'The Control Room', need: 4, mix: [45, 45, 10, 0], risk: 'hard', heal: 1 },
    { name: 'The Surveillance Room', need: 5, mix: [35, 45, 20, 0], risk: 'hard' },
    { name: 'The Inner Circle', need: 5, mix: [25, 45, 25, 5], risk: 'hard' },
    { name: 'The Lockdown', need: 5, mix: [20, 45, 28, 7], risk: 'hard', heal: 1 },
    { name: 'The High Security Wing', need: 6, mix: [15, 40, 33, 12], risk: 'hard' },
    { name: 'The Secret Chamber', need: 6, mix: [12, 35, 36, 17], risk: 'expert' },
    { name: 'The Final Lock', need: 7, mix: [10, 30, 38, 22], risk: 'expert' },
    { name: 'The Grand Vault', need: 8, mix: [8, 27, 40, 25], risk: 'expert' } ],
  rarity: { common: 50, rare: 32, epic: 14, legendary: 4 } };

// kind: permanent (stays all run) or single (spent). role: scoring, defence or tactics.
export const POWERS = {
  insideman: { name: 'Inside Man', rarity: 'common', kind: 'single', role: 'tactics', tap: true, text: 'Remove two wrong answers.', when: 'Tap it on a four-answer question.' },
  cleanslate: { name: 'Clean Slate', rarity: 'common', kind: 'single', role: 'tactics', tap: true, text: 'Swap the question for another of the same type.', when: 'Tap it before you answer.' },
  safecracker: { name: 'Safecracker', rarity: 'common', kind: 'permanent', role: 'scoring', text: 'Secure banks 25% extra.', when: 'Works every time you choose Secure.' },
  insurance: { name: 'Insurance', rarity: 'common', kind: 'permanent', role: 'defence', text: 'A failed Risk It banks half your unsecured points.', when: 'Works on every failed risk question.' },
  jack: { name: 'Jack of All Trades', rarity: 'common', kind: 'permanent', role: 'scoring', text: '×1.5 when you switch to a fresh category.', when: 'Category must differ from your last three.' },
  doubleagent: { name: 'Double Agent', rarity: 'rare', kind: 'single', role: 'scoring', tap: true, uses: 2, text: 'Double your next correct answer. Two uses.', when: 'Tap to arm. Stays armed through a miss.' },
  specialist: { name: 'Specialist', rarity: 'rare', kind: 'permanent', role: 'scoring', text: 'Double points in one category, which turns up more often.', when: 'Works on every question in that category.' },
  laststand: { name: 'Last Stand', rarity: 'rare', kind: 'permanent', role: 'scoring', text: 'Double points on your last life.', when: 'Works while you have exactly one life.' },
  secondchance: { name: 'Second Chance', rarity: 'rare', kind: 'single', role: 'defence', text: 'Your next miss costs no life and keeps your streak.', when: 'Fires by itself on your next miss.' },
  extralife: { name: 'Extra Life', rarity: 'rare', kind: 'single', role: 'defence', text: 'Restore one life now.', when: 'Works the moment you take it.' },
  risktaker: { name: 'Risk Taker', rarity: 'epic', kind: 'permanent', role: 'scoring', text: 'Risk It pays triple instead of double.', when: 'Works on every risk question you win.' },
  compound: { name: 'Compound', rarity: 'legendary', kind: 'permanent', role: 'scoring', text: 'Adds ×0.25 to your multiplier for every three correct answers.', when: 'Grows while you hold it, up to +×1.5.' } };
