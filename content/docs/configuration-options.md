---
group: Configuration
weight: 10
title: Configuration Options
---
## Configuration File

All configuration options for Decap CMS are specified in a `config.yml` file, in the folder where you access the editor UI (usually in the `/admin` folder).

Alternatively, you can specify a custom config file using a link tag:

```html
<!-- Note the "type" and "rel" attribute values, which are required. -->
<link href="path/to/config.yml" type="text/yaml" rel="cms-config-url">
```

To see working configuration examples, you can [start from a template](../start-with-a-template) or check out the [CMS demo site](https://demo.decapcms.org). (No login required: click the login button and the CMS will open.) You can refer to the demo [configuration code](https://github.com/decaporg/decap-cms/blob/master/dev-test/config.yml) to see how each option was configured.

You can find details about all configuration options below. Note that [YAML syntax](https://en.wikipedia.org/wiki/YAML#Basic_components) allows lists and objects to be written in block or inline style, and the code samples below include a mix of both.

## Backend

*This setting is required.*

The `backend` option specifies how to access the content for your site, including authentication. Full details and code samples can be found in [Backends](/docs/backends-overview).

**Note**: no matter where you access Decap CMS — whether running locally, in a staging environment, or in your published site — it will always fetch and commit files in your hosted repository (for example, on GitHub), on the branch you configured in your Decap CMS config.yml file. This means that content fetched in the admin UI will match the content in the repository, which may be different from your locally running site. It also means that content saved using the admin UI will save directly to the hosted repository, even if you're running the UI locally or in staging. If you want to have your local CMS write to a local repository, try the `local_backend` setting, [currently in beta](/docs/working-with-a-local-git-repository/).

### Decap Turbo options

The `turbo-github` and `turbo-gitlab` backends take one required option plus a few of their own. See [Connecting a site](/docs/turbo-connecting-a-site/).

```yaml
backend:
  name: turbo-github # or turbo-gitlab
  turbo_site_id: your-site-id
  branch: main # optional; overrides the branch on the site row
  deploy_status: false # optional; turbo-github only
```

- `turbo_site_id` **(required)** — the site's UUID from the Turbo dashboard. Everything else the backend needs is fetched from the control plane at load time.
- `branch` — optional. Overrides the branch configured on the site, so several deploys of one repo can each edit their own.
- `repo` — **ignored**. The value on the site row is authoritative.
- `deploy_status` — `turbo-github` only. `false` disables [deploy status](/docs/turbo-deploy-status/); an object with `notifications` and `page` disables either surface; `primary_target` names the host allowed to notify.

### Commit Message Templates

You can customize the templates used by Decap CMS to generate commit messages by setting the `commit_messages` option under `backend` in your Decap CMS `config.yml`.

Template tags wrapped in curly braces will be expanded to include information about the file changed by the commit. For example, `{{path}}` will include the full path to the file changed.

Setting up your Decap CMS `config.yml` to recreate the default values would look like this:

```yaml
backend:
  commit_messages:
    create: Create {{collection}} “{{slug}}”
    update: Update {{collection}} “{{slug}}”
    delete: Delete {{collection}} “{{slug}}”
    uploadMedia: Upload “{{path}}”
    deleteMedia: Delete “{{path}}”
    openAuthoring: '{{message}}'
```

Decap CMS generates the following commit types:

| Commit type     | When is it triggered?                    | Available template tags                                     |
| --------------- | ---------------------------------------- | ----------------------------------------------------------- |
| `create`        | A new entry is created                   | `slug`, `path`, `collection`, `author-login`, `author-name` |
| `update`        | An existing entry is changed             | `slug`, `path`, `collection`, `author-login`, `author-name` |
| `delete`        | An existing entry is deleted             | `slug`, `path`, `collection`, `author-login`, `author-name` |
| `uploadMedia`   | A media file is uploaded                 | `path`, `author-login`, `author-name`                       |
| `deleteMedia`   | A media file is deleted                  | `path`, `author-login`, `author-name`                       |
| `openAuthoring` | A commit is made via a forked repository | `message`, `author-login`, `author-name`                    |

Template tags produce the following output:

* `{{slug}}`: the url-safe filename of the entry changed
* `{{collection}}`: the `label_singular` or `label` of the collection containing the entry changed
* `{{path}}`: the full path to the file changed
* `{{message}}`: the relevant message based on the current change (e.g. the `create` message when an entry is created)
* `{{author-login}}`: the login/username of the author
* `{{author-name}}`: the full name of the author (might be empty based on the user's profile)

## Publish Mode

By default, all entries created or edited in the Decap CMS are committed directly into the main repository branch. The `publish_mode` option allows you to enable [Editorial Workflow](/docs/editorial-workflows/) mode for more control over the content publishing phases. You can enable the Editorial Workflow with the following line in your Decap CMS `config.yml` file:

```yaml
# /admin/config.yml
publish_mode: editorial_workflow
```

To save drafts without the Editorial Workflow board or review stages, use `simple_draft`:

```yaml
# /admin/config.yml (top-level setting)
publish_mode: simple_draft
```

In Simple Draft mode, drafts appear in the normal collection views. Save an entry as a draft, then publish it directly from Draft when it is ready. There are no In Review or Ready stages in this mode.

Allowed values for `publish_mode` are: `simple`, `simple_draft`, `editorial_workflow` or empty string (same as 'simple')

## Media and Public Folders

Decap CMS users can upload files to your repository using the Media Gallery. The following settings specify where these files are saved, and where they can be accessed on your built site.

### Media Folder

*This setting is required.*

The `media_folder` option specifies the folder path where uploaded files should be saved, relative to the base of the repo.

```yaml
media_folder: "static/images/uploads"
```

### Public Folder

The `public_folder` option specifies the folder path where the files uploaded by the media library will be accessed, relative to the base of the built site. For fields controlled by \[file] or \[image] widgets, the value of the field is generated by prepending this path to the filename of the selected file. Defaults to the value of `media_folder`, with an opening `/` if one is not already included.

```yaml
public_folder: "/images/uploads"
```

Based on the settings above, if a user used an image widget field called `avatar` to upload and select an image called `philosoraptor.png`, the image would be saved to the repository at `/static/images/uploads/philosoraptor.png`, and the `avatar` field for the file would be set to `/images/uploads/philosoraptor.png`.

This setting can be set to an absolute URL e.g. `https://netlify.com/media` should you wish, however in general this is not advisable as content should have relative paths to other content.

## Media Processing

The `media_processing` setting controls image transformations that run in the browser before Decap CMS saves uploads through the configured backend or asset store integration.

Image transformations apply to JPEG, PNG, and WebP files uploaded directly through Decap CMS. Unsupported image types, such as GIF and SVG, are uploaded unchanged.

`media_processing` accepts the following options. All options are optional unless marked required.

* `enabled` (required): enables or disables image processing.
* `format`: converts supported uploads to another output format.
  * `enabled`: enables or disables format conversion.
  * `default`: output format. Accepted values are `jpeg` and `webp`.
* `quality`: output quality from `1` to `100`. This is most useful for JPEG and WebP output.
* `strip_metadata`: when set to `true`, removes image metadata by re-encoding the uploaded image.
* `width`: output width in pixels. Set to `null` or omit it to avoid forcing a width.
* `height`: output height in pixels. Set to `null` or omit it to avoid forcing a height.
* `aspect_ratio`: optional crop ratio. Accepted values are positive numbers or ratio strings such as `16x9`, `16:9`, or `16_9`.

**Example:**

```yaml
media_processing:
  enabled: true
  format:
    enabled: true
    default: webp
  quality: 80
  strip_metadata: true
  width: 1600
  height: null
  aspect_ratio: 16x9
```

The example above saves supported uploads as WebP, compresses them at 80% quality, strips metadata, center-crops them to 16:9, and resizes them to 1600 x 900.

If an image can't be processed, Decap CMS uploads the original and shows a warning. If you host `decap-cms.js` yourself, keep the `.wasm` files from its `dist` folder next to it for WebP output. <span class="version-tag">3.19</span>

You can also add `media_processing` to an image field. Field-level processing overrides the top-level `media_processing` configuration and is useful when a specific image field needs a different output format, dimensions, quality, or aspect ratio.

**Example:**

```yaml
collections:
  - name: posts
    label: Posts
    folder: content/posts
    fields:
      - label: Featured Image
        name: image
        widget: image
        media_processing:
          enabled: true
          format:
            enabled: true
            default: jpeg
          quality: 85
          width: 1200
          height: null
          aspect_ratio: 3x2
```

If you provide `width` without `height`, Decap CMS calculates the height from `aspect_ratio` or from the original image ratio. If you provide `height` without `width`, Decap CMS calculates the width the same way.

If you provide both `width` and `height`, Decap CMS outputs those exact dimensions. If you also provide `aspect_ratio`, the source image is center-cropped to that ratio before resizing.

If you provide `aspect_ratio` without dimensions, Decap CMS center-crops the source image to that ratio and keeps the cropped source size.

When format conversion is enabled, Decap CMS updates the uploaded file extension to match the output format. For example, `hero.png` becomes `hero.webp` when `format.default` is `webp`, and `hero.png` becomes `hero.jpg` when `format.default` is `jpeg`.

When format conversion is disabled or omitted, the output file keeps the original supported image format.

## Media Library

Media library integrations are configured via the `media_library` property, and its value should be an object with at least a `name` property. A `config` property can also be used for options that should be passed to the library in use.

**Example:**

```yaml
media_library:
  name: uploadcare
  config:
    publicKey: demopublickey
```

## Site URL

The `site_url` setting should provide a URL to your published site. May be used by the CMS for various functionality. Used together with a collection's `preview_path` to create links to live content.

**Example:**

```yaml
site_url: https://your-site.com
```

## Display URL

When the `display_url` setting is specified, the CMS UI will include a link in the fixed area at the top of the page, allowing content authors to easily return to your main site. The text of the link consists of the URL with the protocol portion (e.g., `https://your-site.com`).

Defaults to `site_url`.

**Example:**

```yaml
display_url: https://your-site.com
```

## Custom Logo

When **`logo`** setting is specified, the CMS UI will change the logo displayed at the top of the login page, allowing you to brand the CMS with your own logo. It accepts these properties:

- **`src`**: (*required*) URL to an image file

- **`show_in_header`**: (*optional*) if set to `true`, the logo will also be shown in the header of the CMS when logged in. <span class="version-tag">3.8</span>

**Example:**

```yaml
logo:
  src: https://your-site.com/images/logo.svg
  show_in_header: true

# This also works, but it's deprecated. Same as logo.src
logo_url: https://your-site.com/images/logo.svg
```

## Locale

The CMS locale.

Defaults to `en`.

Other languages than English must be registered manually.

**Example**

In your `config.yml`:

```yaml
locale: 'de'
```

And in your custom JavaScript code:

```js
import CMS from 'decap-cms-app';
import { de } from 'decap-cms-locales';

CMS.registerLocale('de', de);
```

When a translation for the selected locale is missing the English one will be used.

The available locales are `bg`, `ca`, `cs`, `da`, `de`, `en`, `es`, `fa`, `fr`, `gr`, `he`, `hr`, `hu`, `it`, `ja`, `ko`, `lt`, `mk`, `nb_no`, `nl`, `nn_no`, `pl`, `pt`, `ro`, `ru`, `sk`, `sl`, `sr_Cyrl`, `sv`, `th`, `tr`, `ua`, `uk`, `vi`, `zh_Hans` and `zh_Hant`. To translate the CMS into another language, register your own phrases with `CMS.registerLocale`, using the [English locale](https://github.com/decaporg/decap-cms/blob/main/packages/decap-cms-locales/src/en/index.js) as a template.

> When importing `decap-cms` all locales are registered by default (so you only need to update your `config.yml`).

## Show Preview Links

[Deploy preview links](../deploy-preview-links) can be disabled by setting `show_preview_links` to `false`.

**Example:**

```yaml
show_preview_links: false
```

## Search

The search functionally requires loading all collection(s) entries, which can exhaust rate limits on large repositories.
It can be disabled by setting the top level `search` property to `false`.

Defaults to `true`.

**Example:**

```yaml
search: false
```

## Slug Type

The `slug` option allows you to change how filenames for entries are created and sanitized. It also applies to filenames of media inserted via the default media library.\
For modifying the actual data in a slug, see the per-collection option below.

`slug` accepts multiple options:

* `encoding`

  * `unicode` (default): Sanitize filenames (slugs) according to [RFC3987](https://tools.ietf.org/html/rfc3987) and the [WHATWG URL spec](https://url.spec.whatwg.org/). This spec allows non-ASCII (or non-Latin) characters to exist in URLs.
  * `ascii`: Sanitize filenames (slugs) according to [RFC3986](https://tools.ietf.org/html/rfc3986). The only allowed characters are (0-9, a-z, A-Z, `_`, `-`, `~`).
* `clean_accents`: Set to `true` to remove diacritics from slug characters before sanitizing. This is often helpful when using `ascii` encoding.
* `sanitize_replacement`: The replacement string used to substitute unsafe characters, defaults to  `-`.

**Example**

```yaml
slug:
  encoding: "ascii"
  clean_accents: true
  sanitize_replacement: "_"
```

## Issue Reports

When an error occurs in the CMS, users are presented with an option to report the issue. By default, this links to the Decap CMS GitHub repository. You can customize this URL to point to your own issue tracker using the `issue_reports` setting. If you are using a non-GitHub URL, you may want to [create a custom locale](#locale) and update the following translation key: `ui.errorBoundary.reportIt`.

**Example:**

```yaml
issue_reports:
  url: https://github.com/your-org/your-repo/issues/new
  # or
  # url: https://example.com/contact-support
```

## Collections

*This setting is required.*

The `collections` setting is the heart of your Decap CMS configuration, as it determines how content types and editor fields in the UI generate files and content in your repository. Each collection you configure displays in the left sidebar of the Content page of the editor UI, in the order they are entered into your Decap CMS `config.yml` file.

`collections` accepts a list of collection objects, each with the following options:

* `name` (required): unique identifier for the collection, used as the key when referenced in other contexts (like the [relation widget](../widgets/#relation))
* `identifier_field`: see detailed description below
* `label`: label for the collection in the editor UI; defaults to the value of `name`
* `label_singular`: singular label for certain elements in the editor; defaults to the value of `label`
* `description`: optional text, displayed below the label when viewing a collection
* `files` or `folder` (requires one of these): specifies the collection type and location; details in [File Collections](https://decapcms.org/docs/collection-file) and [Folder Collections](https://decapcms.org/docs/collection-folder)
* `filter`: optional filter for `folder` collections; details in [Folder Collections](https://decapcms.org/docs/collection-folder)
* `create`: for `folder` collections only; `true` allows users to create new items in the collection; defaults to `false`
* `limit`: for `folder` collections only; the maximum number of entries in the collection, counting unpublished entries in the editorial workflow. Once the collection has that many entries, saving a new one fails and the CMS hides the buttons for creating entries. No limit by default. <span class="version-tag">3.15</span>
* `publish`: for `publish_mode: editorial_workflow` only; `false` hides UI publishing controls for a collection; defaults to `true`
* `hide`: `true` hides a collection in the CMS UI; defaults to `false`. Useful when using the relation widget to hide referenced collections.
* `delete`: `false` prevents users from deleting items in a collection; defaults to `true`
* `extension`: see detailed description below
* `format`: see detailed description below
* `frontmatter_delimiter`: see detailed description under `format`
* `slug`: see detailed description below
* `slug_collision`: see detailed description below
* `preview_path`: see detailed description below
* `preview_path_date_field`: see detailed description below
* `preview_path_preserve_slashes`: see detailed description below
* `fields` (required): see detailed description below
* `editor`: see detailed description below
* `summary`: see detailed description below
* `sortable_fields`: see detailed description below
* `view_filters`: see detailed description below
* `view_groups`: see detailed description below

The last few options require more detailed information.

### `identifier_field`

Decap CMS expects every entry to provide a field named `"title"` that serves as an identifier for the entry. The identifier field serves as an entry's title when viewing a list of entries, and is used in [slug](#slug) creation. If you would like to use a field other than `"title"` as the identifier, you can set `identifier_field` to the name of the other field.

**Example**

```yaml
collections:
  - name: posts
    identifier_field: name
```

### `extension` and `format`

These settings determine how collection files are parsed and saved. Both are optional—Decap CMS will attempt to infer your settings based on existing items in the collection. If your collection is empty, or you'd like more control, you can set these fields explicitly.

`extension` determines the file extension searched for when finding existing entries in a folder collection and it determines the file extension used to save new collection items. It accepts the following values: `yml`, `yaml`, `toml`, `json`, `md`, `markdown`, `html`.

You may also specify a custom `extension` not included in the list above, as long as the collection files can be parsed and saved in one of the supported formats below.

`format` determines how collection files are parsed and saved. It will be inferred if the `extension` field or existing collection file extensions match one of the supported extensions above. It accepts the following values:

* `yml` or `yaml`: parses and saves files as YAML-formatted data files; saves with `yml` extension by default
* `toml`: parses and saves files as TOML-formatted data files; saves with `toml` extension by default
* `json`: parses and saves files as JSON-formatted data files; saves with `json` extension by default
* `frontmatter`: parses files and saves files with data frontmatter followed by an unparsed body text (edited using a `body` field); saves with `md` extension by default; default for collections that can't be inferred. Collections with `frontmatter` format (either inferred or explicitly set) can parse files with frontmatter in YAML, TOML, or JSON format. However, they will be saved with YAML frontmatter.
* `yaml-frontmatter`: same as the `frontmatter` format above, except frontmatter will be both parsed and saved only as YAML, followed by unparsed body text. The default delimiter for this option is  `---`.
* `toml-frontmatter`: same as the `frontmatter` format above, except frontmatter will be both parsed and saved only as TOML, followed by unparsed body text. The default delimiter for this option is  `+++`.
* `json-frontmatter`: same as the `frontmatter` format above, except frontmatter will be both parsed and saved as JSON, followed by unparsed body text. The default delimiter for this option is  `{` `}`.

JavaScript front matter, which opens with `---js` or `---javascript`, isn't supported by any format. Decap CMS doesn't run it: such a file loads with empty fields, including the body, and the error is logged to the browser console. Saving it from the CMS replaces the whole file, so convert its front matter to YAML, TOML or JSON first. <span class="version-tag">3.17.2</span>

### `frontmatter_delimiter`

If you have an explicit frontmatter format declared, this option allows you to specify a custom delimiter like `~~~`. If you need different beginning and ending delimiters, you can use an array like `["(", ")"]`.

### `slug`

For folder collections where users can create new items, the `slug` option specifies a template for generating new filenames based on the entry's date and `title` field. (This means that all collections with `create: true` must have a `title` field (a different field can be used via [`identifier_field`](#identifier_field)).

The slug template can also reference a field value by name, eg. `{{title}}`. If a field name conflicts with a built in template tag name - for example, if you have a field named `slug`, and would like to reference that field via `{{slug}}`, you can do so by adding the explicit `fields.` prefix, eg. `{{fields.slug}}`.

**Available template tags:**

* Any field can be referenced by wrapping the field name in double curly braces, eg. `{{author}}`
* `{{slug}}`: a url-safe version of the `title` field (or identifier field) for the file
* `{{year}}`: 4-digit year of the entry date
* `{{month}}`: 2-digit month of the entry date
* `{{day}}`: 2-digit day of the month of the entry date
* `{{hour}}`: 2-digit hour of the entry date
* `{{minute}}`: 2-digit minute of the entry date
* `{{second}}`: 2-digit second of the entry date

The entry date comes from the entry's date field: the first field with the `datetime` widget named `date`, `publishDate` or `publish_date`. If the collection has no such field, or the field is empty, the date and time of the first save is used instead. The date tags are in UTC. The same date is used for the collection's `path` template. <span class="version-tag">3.10</span>

The filename is generated when the entry is first saved. Changing the date or title later doesn't rename the file. Generated slugs are shortened to at most 200 bytes, or fewer when the collection name is long, so that the editorial workflow's branch name stays valid. <span class="version-tag">3.17</span>

Template tags in `slug` accept the same [transformations](/docs/summary-strings/) as summary strings. For example, `{{title | truncate(50)}}` keeps only the first 50 characters of the title. <span class="version-tag">3.13</span>

**Example:**

```yaml
slug: "{{year}}-{{month}}-{{day}}_{{slug}}"
```

**Example using field names:**

```yaml
slug: "{{year}}-{{month}}-{{day}}_{{title}}_{{some_other_field}}"
```

**Example using field name that conflicts with a template tag:**

```yaml
slug: "{{year}}-{{month}}-{{day}}_{{fields.slug}}"
```

**Example shortening long titles:**

```yaml
slug: "{{year}}-{{month}}-{{day}}_{{title | truncate(50)}}"
```

### `slug_collision`

For folder collections that allow new entries, `slug_collision` controls what happens when a generated slug resolves to an existing entry: <span class="version-tag">3.18</span>

* `suffix` (default): append an incrementing number until the slug is unique
* `reject`: stop the save and display an error asking the editor to choose a different entry identifier or path

Collision detection uses the generated, sanitized slug. Two different field values may therefore collide if they produce the same slug.

In a [nested collection](/docs/collection-nested/), `reject` also stops an existing entry from being moved to a path another entry already uses.

**Example:**

```yaml
collections:
  - name: posts
    folder: content/posts
    create: true
    slug_collision: reject
    fields:
      - { label: Title, name: title, widget: string }
```

### `preview_path`

A string representing the path where content in this collection can be found on the live site. This allows deploy preview links to direct to a specific piece of content rather than the site root of a deploy preview.

**Available template tags:**

Template tags are the same as those for [slug](#slug), with the following exceptions:

* `{{slug}}` is the entire slug for the current entry (not just the url-safe identifier, as is the case with [`slug` configuration](#slug))
* The date based template tags, such as `{{year}}` and `{{month}}`, can be pulled from a different date field in your entry - see [`preview_path_date_field`](#preview_path_date_field) for details. If a date template tag is used and no date can be found, `preview_path` will be ignored.
* `{{dirname}}` The path to the file's parent directory, relative to the collection's `folder`.
* `{{filename}}` The file name without the extension part.
* `{{extension}}` The file extension.

**Examples:**

```yaml
collections:
  - name: posts
    preview_path: "blog/{{year}}/{{month}}/{{slug}}"
```

```yaml
collections:
  - name: posts
    preview_path: "blog/{{year}}/{{month}}/{{filename}}.{{extension}}"
```

### `preview_path_date_field`

The name of a date field for parsing date-based template tags from `preview_path`. If this field is not provided and `preview_path` contains date-based template tags (eg. `{{year}}`), Decap CMS will attempt to infer a usable date field by checking for common date field names, such as `date`. If you find that you need to specify a date field, you can use `preview_path_date_field` to tell Decap CMS which field to use for preview path template tags.

**Example:**

```yaml
collections:
  - name: posts
    preview_path_date_field: "updated_on"
```

### `preview_path_preserve_slashes`

<span class="version-tag">3.12.2</span>

Values inserted into `preview_path`, such as `{{slug}}` or `{{fields.permalink}}`, are made URL-safe the same way as [slugs](#slug), which replaces a `/` with the [`sanitize_replacement`](#slug-type) character. Set `preview_path_preserve_slashes` to `true` to keep slashes inside a value, so a `permalink` field holding `guides/getting-started` produces a link to `/guides/getting-started` instead of `/guides-getting-started`. Leading and trailing slashes are still removed.

Defaults to `true` for [nested collections](/docs/collection-nested/) and `false` for all other collections. It's set on the collection, and applies to the files of a files collection too; setting it on an individual file has no effect.

**Example:**

```yaml
collections:
  - name: pages
    folder: content/pages
    preview_path: "{{fields.permalink}}"
    preview_path_preserve_slashes: true
```

### `fields`

The `fields` option maps editor UI widgets to field-value pairs in the saved file. The order of the fields in your Decap CMS `config.yml` file determines their order in the editor UI and in the saved file.

`fields` accepts a list of collection objects, each with the following options:

* `name` (required): unique identifier for the field, used as the key when referenced in other contexts (like the [relation widget](../widgets/#relation))
* `label`: label for the field in the editor UI; defaults to the value of `name`
* `widget`: defines editor UI and inputs and file field data types; details in [Widgets](../widgets)
* `default`: specify a default value for a field; available for most widget types (see [Widgets](../widgets) for details on each widget type). Please note that the field default value only works for folder collection type.
* `required`: specify as `false` to make a field optional; defaults to `true`
* `hint`: optionally add helper text directly below a widget. Useful for including instructions. Accepts markdown for bold, italic, strikethrough, and links.
* `pattern`: add field validation by specifying a list with a regex pattern and an error message; more extensive validation can be achieved with [custom widgets](../custom-widgets/#advanced-field-validation)
* `comment`: optional comment to add before the field (only supported for `yaml`)

In files with frontmatter, one field should be named `body`. This special field represents the section of the document (usually markdown) that comes after the frontmatter.

**Example:**

```yaml
fields:
  - label: "Title"
    name: "title"
    widget: "string"
    pattern: ['.{20,}', "Must have at least 20 characters"]
  - {label: "Layout", name: "layout", widget: "hidden", default: "blog"}
  - {label: "Featured Image", name: "thumbnail", widget: "image", required: false}
  - {label: "Body", name: "body", widget: "markdown"}
    comment: 'This is a multiline\ncomment'
```

### `editor`

This setting changes options for the editor view of a collection or a file inside a files collection. It has the following options:

* `preview`: set to `false` to disable the preview pane for this collection or file; defaults to `true`
* `notes`: set to `true` to enable the [notes](/docs/notes/) pane for this collection or file; defaults to `false`
* `visualEditing`: set to `true` to let editors click on content in the preview pane to jump to the field that holds it. This works for the default preview as well as for custom preview templates. Scroll sync is turned off while visual editing is on, so the two don't interfere. Only works when set on a collection, not at the top level or on a file inside a files collection; defaults to `false` <span class="version-tag">3.6</span>

**Example:**

```yaml
  editor:
     preview: false
     notes: true
```

```yaml
  editor:
     visualEditing: true
```

To keep a single `string` or `text` field out of visual editing, set `visualEditing: false` on that field. <span class="version-tag">3.7</span>

**Note**: Setting `preview` or `notes` as a top level configuration will set the default for all collections.

### `summary`

This setting allows the customization of the collection list view. Similar to the `slug` field, a string with templates can be used to include values of different fields, e.g. `{{title}}`. This option over-rides the default of `title` field and `identifier_field`.

**Available template tags:**

Template tags are the same as those for [slug](#slug), with the following additions:

* `{{dirname}}` The path to the file's parent directory, relative to the collection's `folder`.
* `{{filename}}` The file name without the extension part.
* `{{extension}}` The file extension.
* `{{commit_date}}` The file commit date on supported backends (Git-based backends).
* `{{commit_author}}` The file author date on supported backends (Git-based backends).

**Example**

```yaml
    summary: "Version: {{version}} - {{title}}"
```

### `sortable_fields`

An optional list of sort fields to show in the UI.

Defaults to inferring `title`, `date`, `author` and `description` fields and will also show `Update On` sort field in Git-based backends.

When the `author` field can't be inferred, the commit author will be used.

**Example**

```yaml
    # use dot notation for nested fields
    sortable_fields: ['commit_date', 'title', 'commit_author', 'language.en']
```

Each item can also be an object with these properties: <span class="version-tag">3.10</span>

* `field` (required): the name of the field to sort by
* `label`: the text shown in the sort menu; defaults to the field's `label`
* `default_sort`: sorts the collection by this field when it's opened; `asc` (or `true`) for ascending, `desc` for descending. Only one field can have `default_sort`.

**Example**

```yaml
    sortable_fields:
      - title
      - field: date
        label: Publish date
        default_sort: desc
      - commit_date
```

The browser remembers the last sort used for each collection, including the default one, so a changed `default_sort` doesn't apply to editors who have already opened the collection.

### `view_filters`

An optional list of predefined view filters to show in the UI.

Defaults to an empty list.

**Example**

```yaml
    view_filters:
      - label: "Alice's and Bob's Posts"
        field: author
        pattern: 'Alice|Bob'
      - label: 'Posts published in 2020'
        field: date
        pattern: '2020'
      - label: Drafts
        field: draft
        pattern: true
```

### `view_groups`

An optional list of predefined view groups to show in the UI.

Defaults to an empty list.

**Example**

```yaml
    view_groups:
      - label: Year
        field: date
        # groups items based on the value matched by the pattern
        pattern: \d{4}
      - label: Drafts
        field: draft
```
