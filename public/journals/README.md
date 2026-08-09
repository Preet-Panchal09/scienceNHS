# Journal assets

Create one folder per journal using the journal title exactly as it appears in
Supabase:

```text
public/journals/
  Soil Drainage Comparison/
    main.jpg
    info.pdf
```

The main image may use `.avif`, `.jpg`, `.jpeg`, `.png`, or `.webp`. Its base
name must be `main`. The PDF must be named `info.pdf`. Because these assets are
maintained on Windows, titles used as folder names cannot contain
`< > : " / \\ | ? *` and cannot end with a period or space.

Store URL-encoded public hrefs in Supabase. For the example above:

```text
cover_image_href: /journals/Soil%20Drainage%20Comparison/main.jpg
pdf_href:         /journals/Soil%20Drainage%20Comparison/info.pdf
```
