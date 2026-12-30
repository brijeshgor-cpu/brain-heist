# Balancing
Full output: `simulation-latest.txt` (24,000 profile runs plus strategy comparisons).

## Assumptions, not measurements
Chance of knowing the answer at Easy / Medium / Hard / Expert: casual 86/66/42/30, average 93/77/55/38, experienced 96/87/70/52, expert 98.5/94/84/72. Each player also gets random strong and weak categories. Risk-averse and aggressive players use the average figures.

## Results
| Player | Win rate | Median score |
|---|---|---|
| Casual | 7.2% | 6,475 |
| Average | 31.0% | 18,977 |
| Experienced | 57.2% | 34,900 |
| Expert | 80.6% | 55,750 |
| Average, never risks | 34.3% | 18,975 |
| Average, always risks | 7.1% | 7,776 |

| Experienced player strategy | Mean score | Win rate |
|---|---|---|
| Weigh each door | 36,035 | 56.4% |
| Always safest door | 34,435 | 76.8% |
| Always most points | 14,302 | 6.3% |
| Risk when it is worth it | 36,598 | 57.5% |
| Never risk | 31,911 | 65.9% |
| Always risk | 29,692 | 31.6% |

Reading: safe play wins more runs, judged play scores more, reckless play fails.

## Watch
- Safest and weighed doors are only about 5% apart on score. Real players may still drift to easy doors.
- Experienced and expert win rates may be high for a roguelike. Boss rooms (Phase 2) should bring them down.
- Extra Life scores x0.82, mostly because it is only offered to runs already in trouble.
