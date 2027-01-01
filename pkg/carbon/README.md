# Carbon for Copper

Carbon renders ten HTML components using Copper and the pure `html` package. It has no runtime services, browser framework or remote assets. Build a static page, return the markup from an HTTP handler or use the [gallery source](../../apps/carbon-gallery/main.blood) as a starting point.

## Build from the source root or the standalone starter

Use the Apple Silicon [Copper SDK](https://github.com/VORO-Holdings/copper/releases/tag/copper-sdk-v0.1.1). Run the commands from the directory containing `workspace.blood`. The starter includes the matching HTML library and an offline preview in `index.html`.

```sh
copper check apps/carbon-gallery/
copper test pkg/carbon/
copper build carbon_gallery.main -o ../gallery
../gallery > ../index.html
open ../index.html
```

## Add Carbon to a workspace

Keep both `pkg/carbon` and `pkg/html` in your workspace and include `"pkg/*"` in its member list. Append `Dep { name: "carbon" }` to your application's dependencies. The library requires zero host capabilities. The following example uses standard output.

```blood
namespace demo

pub fn main() -> u8 {
    provide { std.sys.Host, std.os.Libc, std.os.ExitCleanup } {
        let title = carbon.badge("Ready", .Positive)
        let save = carbon.button("Save", .Primary, false)
        let page = """
        <!doctype html><html lang="en"><meta charset="utf-8">
        <title>My project</title>
        <style>
        ${carbon.tokens()}
        ${carbon.styles()}
        body { background:var(--v-canvas); color:var(--v-ink); font:16px system-ui }
        </style>
        <body><h1>My project</h1>$title $save</body></html>
        """
        std.sys.Stdio.write_out(page) ?? return 1u8
        0u8
    }
}
```

### API

Each function returns a `str` containing markup for the HTML body. Place `tokens()` and `styles()` in a stylesheet once. Choose a theme using `data-theme="carbon"`, `light`, `dark` or `system` on the root element. The system option follows the operating system preference.

| Call | Behavior |
| --- | --- |
| `button("Run", .Primary, false)` | Type button. Use Primary, Secondary or Quiet. The final flag disables it. |
| `field("Project", "name", "Northstar")` | Text input inside a visible label. |
| `select("Build", "build", ["Debug", "Release"], "Debug")` | Selects the first matching option. Empty lists are disabled. |
| `toggle("Offline", "offline", true)` | Labeled native checkbox with switch semantics. |
| `badge("Ready", .Positive)` | State with a text label and colored dot. |
| `notice("Saved", .Neutral)` | Polite status region for feedback. |
| `progress("Compile", 50)` | Native progress element. Unsigned input is capped at 100 percent. |
| `metric("Jobs", "24")` | Description list with tabular numerals. |
| `disclosure("Details", "Open with Enter")` | Native details and summary. |
| `code("copper test")` | Preformatted literal text. |

Both `badge` and `notice` accept Neutral, Positive, Caution and Critical. Include meaningful text for readers who cannot distinguish colors. The library escapes labels, option text and attribute values. Insert the returned fragments in normal HTML body content. Use your own trusted code for styles, scripts, links and events. Keep untrusted values out of those contexts. Use `textContent` for interactive updates.

## Contributing

Add a focused regression in `components_tests.blood`, exercise the gallery with keyboard and pointer, and verify both light and dark surfaces. Report the compiler version and your test results in the [pull request](https://github.com/VORO-Holdings/copper/compare).
