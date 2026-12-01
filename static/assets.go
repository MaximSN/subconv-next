package static

import "embed"

//go:embed index.html app.js i18n.js styles.css
var Assets embed.FS
