[![Today's News in One Image](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1.svg)](https://make.fun/competitions/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/elpablo61/today-news-one-image-ops-v2/rank.svg)](https://make.fun/competitions/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/elpablo61/today-news-one-image-ops-v2/reward.svg)](https://make.fun/competitions/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)

# Today's News in One Image — Sunday 6 December 2026

A single newspaper-style page summing up the world news of Sunday
6 December 2026: one lead story plus six smaller stories, each naming its
source and the date.

## The page

- **Lead:** Israel says it has killed the Hamas military chief in Gaza
  (Horizon / iqmia)
- Eight workers killed in an attack on the Reko Diq mining site in
  Balochistan, Pakistan (Horizon / Jist Feed)
- Truck fire in a highway tunnel kills 26 in Fujian, China
  (Jist Feed / SimpleLife.news)
- ESA's Gaia mission releases its landmark map of 2 billion stars (iqmia)
- Gambia votes with marbles; results due today, Barrow ahead in Banjul
  (Jist Feed / iqmia)
- US payrolls fell 6,000 in November, far below the ~90,000 forecast
  (Jist Feed)
- Isack Hadjar takes his maiden F1 pole at the Abu Dhabi season finale
  (iqmia)

## How it runs

`main.ts` (Node 22) copies the pre-drawn page `news.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`). The image is
1024×1024 px and under 1 MiB. No network is needed at runtime: all news
is baked into the entry.

## License

MIT — see [LICENSE](LICENSE).
