---
label: String
title: String
description: "The string widget is a single-line text input that saves a string. For longer text, use the text widget."
group: Widgets
weight: 150
---

The string widget translates a basic text input to a string value. For larger textarea inputs, use the text widget.

**Name:** `string`

**UI:** text input

**Data type:** string

**Options:**

- `default`: accepts a string; defaults to an empty string

**Example**

```yaml
- {label: "Title", name: "title", widget: "string"}
```

**Result**

![toggle switch](/img/widget-string.png)
