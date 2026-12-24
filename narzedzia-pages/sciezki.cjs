'use strict';
const fs=require('node:fs'),path=require('node:path');
// Obsługuje nowy układ oraz stare kopie robocze aktualizatora.
function assetFile(app,name){const modern=path.join(app,'assets',name);return fs.existsSync(modern)?modern:path.join(app,name);}
module.exports={assetFile};
