---
title: Markdown Test Suite
description: Temporary post to test markdown features.
date: 2026-12-25
image: "./assets/cover.png"
---

## This is a `<h2>`

## Table

| Feature | Description | Status |
|:--|:--|:--:|
| Callouts | Custom styled admonitions | Done |
| Table of Contents | Automatic heading links | Done |
| Dark Mode | Dark theme by default | Done |
| Search | Full-text search | In progress |

## Alignment test

| Left aligned | Center aligned | Right aligned |
|:--|:--:|--:|
| Text | Text | Text |
| Longer text here | Center | 123 |
| Short | Another value | 456.78 |

## Inline code and codeblocks

`map` applies a function to every element, and `foldr (+) 0` sums a list.

```haskell title="Main.hs"
module Main where

import Data.List (sortBy)
import Data.Ord (comparing)

data Planet = Planet
  { name :: String
  , mass :: Double  -- in Earth masses
  } deriving (Show)

heaviest :: [Planet] -> [Planet]
heaviest = take 3 . sortBy (comparing (negate . mass))

main :: IO ()
main = do
  let planets =
        [ Planet "Earth" 1.0
        , Planet "Jupiter" 317.8
        , Planet "Mars" 0.107
        , Planet "Saturn" 95.2
        ]
  mapM_ (putStrLn . name) (heaviest planets)
```

```txt title="line-markers.txt" {1} del={2} ins={3} {"This is a label":4-5} ins={"6":6}
This line is highlighted
This line is deleted
This line is inserted

This line has a large label
This line has a small label and an insert
```

## Blockquotes and callouts

> This is a blockquote with an equation in it:
> $$
> F = ma
> $$

:::normal[Title]
This is a normal callout with a title
:::

:::note
This is a note callout
:::

:::tip
This is a tip callout
:::

:::warning
This is a warning callout
:::

:::danger
This is a danger callout
:::

:::question
This is a question callout
:::

:::example
This is an example callout
:::

:::normal[Title]{collapsible open}
This is a collapsible callout with a codeblock inside.

```python title="main.py"
print("hello, world");
```
:::

:::normal[Nested callouts]
These are nested callouts.

::::normal[Hello]{collapsible}
Hello
::::

:::

## Math (block and inline equations)

Mass-energy equivalence is $E = mc^2$, and the Hubble law is $v = H_0 d$. Redshift is
$z = \frac{\lambda_\text{obs} - \lambda_\text{emit}}{\lambda_\text{emit}}$, and a flat universe satisfies
$\Omega_m + \Omega_\Lambda = 1$. The Schwarzschild radius is $r_s = 2GM/c^2$.

The Einstein field equations:

$$
G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4} T_{\mu\nu}
$$

The Schwarzschild metric:

$$
ds^2 = -\left(1 - \frac{r_s}{r}\right)c^2 dt^2 + \left(1 - \frac{r_s}{r}\right)^{-1} dr^2 + r^2 \, d\Omega^2,
\qquad d\Omega^2 = d\theta^2 + \sin^2\theta \, d\varphi^2
$$
