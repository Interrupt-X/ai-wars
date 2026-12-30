---
layout: post
title: "pakdata: Bringing Pakistan’s Open Data to Machine Learning"
date: 2026-12-30
description: "Junaid Ahmad’s open-source Python library puts Pakistan-specific datasets within easy reach of students, researchers and developers."
tags: [Open Source, Data Science, Python, Pakistan]
image: /assets/images/pakdata.svg
image_alt: "Green and blue illustration of open datasets flowing into a Python notebook"
---

*An open-source project spotlight inspired by [Junaid Ahmad's LinkedIn announcement](https://lnkd.in/p/dmKbXgTJ).*

Data science begins with data. For students in Pakistan, the first hurdle is often finding accessible datasets that reflect the country's own climate, economy and communities. **pakdata**, an open-source Python library developed by Junaid Ahmad and contributors, addresses this problem by offering Pakistan-specific datasets through a familiar machine learning interface.

## A milestone for open data

Ahmad announced that pakdata had joined [Awesome Public Datasets](https://github.com/awesomedata/awesome-public-datasets), a widely followed index of publicly accessible datasets. In the announcement, he reported that the list had over 81,000 GitHub stars and that pakdata had exceeded 5,000 downloads in its first month across PyPI, Hugging Face and Kaggle. He also described a collection of 33 datasets. These figures reflect the original announcement rather than a live count.

<figure style="margin:2em 0">
  <img src="https://media.licdn.com/dms/image/v2/D4D22AQFj0E86zI9ePw/feedshare-image-high-res/B4DaLDju.lJYAU-/0/1798577254751?e=2147483647&amp;v=beta&amp;t=chV-kT2FEBpaXI67hybYC1OHLGyBW_17prmZHustb0k" alt="Original pakdata announcement graphic celebrating inclusion in Awesome Public Datasets and more than 5,000 downloads" loading="lazy" style="display:block;width:min(100%,540px);margin:auto">
  <figcaption style="font-size:.85em;line-height:1.55;margin-top:.8em;text-align:center">Original announcement graphic by Junaid Ahmad. <a href="https://lnkd.in/p/dmKbXgTJ">Source on LinkedIn</a>.</figcaption>
</figure>

## What can you explore?

The [project documentation](https://github.com/junaidaslam2006/pakData) describes datasets spanning air quality, daily weather, the 2023 digital census, crop production, food prices, electricity generation and cricket. For a machine learning student, each suggests a different kind of experiment: regression with environmental variables, exploratory analysis of district population, or time-series analysis of agricultural and economic trends.

One of the most important parts of the project is its documentation. Data cards record where the data came from, the applicable licenses, units and limitations. The project also identifies modeled datasets. Those details matter whenever we use data to train a model or draw conclusions about real communities.

## Getting started in Python

The package follows the familiar style of scikit-learn's dataset loaders. Install it from PyPI:

```bash
pip install pakdata
```

The repository demonstrates how to retrieve features and a target for the weather dataset:

```python
from pakdata import load_pak_weather

X, y = load_pak_weather(return_X_y=True)
print(X.shape, y.shape)
```

From there, explore the dataset's documentation, inspect its columns and validate its assumptions before selecting a model. Datasets are also available through Hugging Face and Kaggle for readers working in notebooks or outside the Python package.

## Why it matters

Accessible local data creates opportunities for students to investigate the questions they encounter in their own surroundings. Open-source tools can reduce the time spent searching for files or building repetitive loading code, leaving more time to understand the data and design useful experiments.

The next step is community participation: proposing datasets, documenting original sources, reporting inconsistencies and contributing improvements. The success of a project like pakdata will depend on the quality, transparency and continued maintenance of its collections.

## Explore the project

- [GitHub repository](https://github.com/junaidaslam2006/pakData)
- [Project website](https://junaidaslam2006.github.io/pakData/)
- [PyPI package](https://pypi.org/project/pakdata/)
- [Hugging Face collection](https://huggingface.co/collections/junaid008/pakdata-pakistan-datasets-for-ml-6b0c7f85e1540271d1c0dfa6)
- [Kaggle datasets](https://www.kaggle.com/junaidaslam00/datasets)
- [Original LinkedIn announcement](https://lnkd.in/p/dmKbXgTJ)

**Project credit:** [Junaid Ahmad](https://pk.linkedin.com/in/junaid-ahmad-646117330) and the pakdata contributors. Congratulations on this milestone. This article is an independent AI Wars project spotlight.
