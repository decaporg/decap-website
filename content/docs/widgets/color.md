---
label: Color
title: Color
description: "The color widget is a color picker that saves a color string, with optional manual input and alpha editing."
group: Widgets
weight: 40
---

The color widget translates a color picker to a color string.

**Name:** `color`

**UI:** color picker

**Data type:** string

**Options:**

- `default`: accepts a string; defaults to an empty string. Sets the default value
- `allowInput`: accepts a boolean, defaults to `false`. Allows manual editing of the color input value
- `enableAlpha`: accepts a boolean, defaults to `false`. Enables Alpha editing

**Example**

```yaml
- { label: 'Color', name: 'color', widget: 'color' }
```

**Example**

```yaml
- { label: 'Color', name: 'color', widget: 'color', enableAlpha: true, allowInput: true }
```

**Result**

![toggle switch](/img/widget-color.png)
