# Game design

## Loop
Pick one of three doors (category, difficulty, points shown) > answer > repeat. Every 5 questions: Secure or Risk It. Every 5 right answers: pick 1 of 3 powers. Fill the dial to clear the room. Ten rooms.

## Order of events after an answer
Out of lives > Grand Vault cleared > checkpoint > power > room cleared > new doors. Only one thing happens at a time.

## Conflicts found in the spec, and the decision taken
| Issue | Decision |
|---|---|
| 53 correct answers on three lives is close to unwinnable (0.2% casual, 4% average in simulation) | Harder answers move the dial further (1, 1, 2, 3 notches). Rooms 3 and 6 restore a life |
| Always taking the easiest door won most often and scored most | Streak multiplier is capped by difficulty: Easy x2, Medium x3, Hard and Expert x5. **This changes the spec's scoring formula** |
| 19 categories overlap (Sport and Football, Entertainment and Film) and would leave about 4 questions per category and difficulty at 300 questions | 10 merged categories with 30 questions each. Split them again when the bank grows |
| Checkpoints count questions but powers count correct answers, so both can fall due together | Fixed order above |
| Vault Shield duplicates Insurance; Historian and Explorer duplicate Specialist | One of each in the first 12 |
| Wildcard and Time Freeze do little without open category choice and timers | Held back until timers exist |
| True or false gives a 50% guess for full points | Two-answer formats only appear at Easy and Medium |
| Power multipliers could stack to x12 | Capped at x6 |

## Rules worth knowing
- Second Chance on a failed risk saves the life and streak, not the points.
- Double Agent stays armed through a miss and does not apply to risk questions.
- Risk questions add to the streak, but not to the dial, the next checkpoint or the next power.
- Winning the last room banks everything unsecured. Endless Mode is not built.

## Daily Heist
One seed per UK calendar day, one attempt, fresh question history and no news questions, so everyone making the same choices gets the same run. Starting uses the attempt; a paused run can be resumed the same day. Results are stored on the device. A shared leaderboard needs the game to be hosted with a score server that replays the run. Editing the question bank changes that day's heist for anyone who has not started it, so bank edits should go live around midnight once a shared board exists.
