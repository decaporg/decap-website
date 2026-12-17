---
label: Text
title: Text
description: "The text widget is a multi-line textarea that saves a string. For shorter text, use the string widget."
group: Widgets
weight: 160
---

The text widget takes a multiline text field and saves it as a string. For shorter text inputs, use the string widget.

**Name:** `text`

**UI:** HTML textarea

**Data type:** string

**Options:**

- `default`: accepts a string; defaults to an empty string

**Example**

```yaml
- {label: "Description", name: "description", widget: "text"}
```

**Result**

![toggle switch](/img/widget-text.png)
