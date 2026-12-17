---
title: Boolean
description: "The boolean widget is a toggle switch that saves true or false. Options, example configuration and output."
label: Boolean
group: Widgets
weight: 20
---

The boolean widget translates a toggle switch input to a true/false value.

**Name:** `boolean`

**UI:** toggle switch

**Data type:** boolean

**Options**

- `default`: accepts `true` or `false`; defaults to `false`, so new entries save `false` unless you set it

**Example config**

```yaml
- {label: "Draft", name: "draft", widget: "boolean", default: true}
```

**Result**

![toggle switch](/img/widget-boolean.png)
