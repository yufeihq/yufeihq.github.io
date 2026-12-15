---
title: Math and code formatting test
date: 2026-10-20
summary: Checking that equations and code blocks render properly.
tags: [meta]
draft: true
---

Inline math like $\mathcal{L}(\theta) = \mathbb{E}_{x \sim p}[\ell(f_\theta(x))]$ sits in the text, and display math gets its own line:

$$
W' = W + BA, \qquad r \ll \min(d, k)
$$

Code blocks are highlighted and follow the light/dark toggle:

```python
import torch

def lora_forward(x, W, A, B, scale=1.0):
    # frozen base weight plus a low-rank update
    return x @ W.T + scale * (x @ A.T) @ B.T
```

A small table:

| rank | params | accuracy |
|------|--------|----------|
| 4    | 0.1M   | —        |
| 16   | 0.4M   | —        |
