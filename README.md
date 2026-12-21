# Learning library

Interactive lessons, study notes and practical workbooks, organized by topic.

[Open the learning library online](https://christytky.github.io/learning-library/)

## Business strategy

[The 10x Workbook](business-strategy/the-10x-workbook.html) covers setting a growth target, testing a business model, prioritizing work, delegating decisions, managing focus and finding bottlenecks. Six lessons lead into a diagnostic and a 30-day action plan.

[Open The 10x Workbook online](https://christytky.github.io/learning-library/business-strategy/the-10x-workbook.html)

To bring existing answers online, export a backup from the local workbook and import it in the online version using **My data**.

## Communication

[SCR Story Builder](communication/scr-story-workbook.html) teaches the Situation, Complication, and Resolution framework for executive presentations. It includes six lessons, writing exercises, ten case studies, reference notes, and a slide builder with editable PowerPoint and PDF export.

[Open SCR Story Builder online](https://christytky.github.io/learning-library/communication/scr-story-workbook.html) · [PowerPoint template](communication/scr-slide-template.pptx)

To move a saved SCR proposal between browsers, save an editable backup in the slide builder and restore the project using **My projects**.

### Publishing a workbook

1. Add the finished standalone HTML file to a topic folder and commit it to `main`.
2. Add optional metadata in [`_data/library.yml`](_data/library.yml) for its title, description, format, tags and any companion downloads.
3. GitHub Pages automatically rebuilds the homepage. The new material appears under its topic even without a metadata entry.

All files in this public repository are accessible to anyone.

#### Topic folders

| Folder | Topic |
| --- | --- |
| `productivity/` | Productivity & Execution |
| `business-strategy/` | Business Strategy |
| `communication/` | Communication |
| `marketing/` | Marketing & Growth |
| `leadership/` | Leadership & Management |
| `ai-automation/` | AI & Automation |
| `data-analysis/` | Data & Decision-Making |

Use one topic folder for each HTML resource and add tags for related subjects. Only topics with published HTML materials appear on the homepage. New topic folders also work automatically. Add a display name to `topics` in the metadata file if desired.

#### Optional material metadata

Add a new entry under `materials` in `_data/library.yml`. The key is the file path from the repository root. For example:

```yaml
  productivity/time-blocking.html:
    title: "Time Blocking"
    description: "A practical guide to planning focused work."
    format: "Study notes"
    tags:
      - "Focus"
      - "Time management"
    resources:
      - title: "Weekly planning template"
        path: "productivity/time-blocking-template.pdf"
```

The resource links appear when their files exist in the repository. Without metadata, the homepage derives the title from the HTML filename and uses the folder as its topic. Search and format filters update automatically.

### Using the workbook offline

1. Open the relevant HTML file on GitHub and choose **Download raw file**.
2. Open the downloaded HTML file in a browser. It works offline.
3. Use the workbook’s backup and import tools to move progress between browsers. For the 10x Workbook, use **My data**. For SCR Story Builder, export an editable backup from the slide builder and restore it via **My projects**.
