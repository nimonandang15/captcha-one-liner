# Funniest CAPTCHA One-Liner

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/nimonandang15/captcha-one-liner.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) competition on make.fun.

## The line

> Select all the bicycles. You clicked a motorcycle, then a fire hydrant — I've filed both under "adorably human."

112 characters, one line, the CAPTCHA speaking in its own voice: its classic
instruction, then a smug little filing system for the human who keeps
clicking the wrong things. Polite on the surface, suspicious underneath,
quietly enjoying its tiny bit of power.

## How it works

`main.ts` writes the line to `/output/entry.txt` (no trailing newline) and
refuses loudly if the line ever drifts outside the competition gate of
1–200 characters, one line, not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```
