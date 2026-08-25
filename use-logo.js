/* =========================================================
   use-logo.js — swap the drawn wordmark for the real artwork
   =========================================================

   حطّ ملف اللوغو بمجلد المشروع (SVG أفضل، أو PNG بخلفية شفافة)
   وشغّل:

       node use-logo.js yallago-logo.svg

   بيحوّل الملف لـ data-URI وبيحطّه بـ LOGO_SRC جوّا index.html،
   فبتضل الصفحة ملف واحد مستقل بدون أي طلب خارجي.

   للرجوع للمارك المرسوم بالكود:

       node use-logo.js --reset

   ---------------------------------------------------------
   Embeds a logo file into index.html as a base64 data URI so
   the page stays self-contained. Pass --reset to go back to
   the code-drawn mark.
   ========================================================= */
'use strict';

var fs   = require('fs');
var path = require('path');

var HTML = path.join(__dirname, 'index.html');
var MIME = {
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif':  'image/gif'
};

function die(msg){ console.error('\n  ✗ ' + msg + '\n'); process.exit(1); }

var arg = process.argv[2];
if(!arg){
  die('استعمال:  node use-logo.js <logo-file>   |   node use-logo.js --reset');
}

var html = fs.readFileSync(HTML, 'utf8');

/* LOGO_SRC is declared on one line in index.html; rewrite just that line. */
var RE = /var LOGO_SRC = '[^']*';/;
if(!RE.test(html)){
  die('ما لقيت السطر  var LOGO_SRC = \'…\';  جوّا index.html');
}

if(arg === '--reset'){
  fs.writeFileSync(HTML, html.replace(RE, "var LOGO_SRC = '';"), 'utf8');
  console.log('\n  ✓ رجعنا للمارك المرسوم بالكود\n');
  process.exit(0);
}

var file = path.isAbsolute(arg) ? arg : path.join(__dirname, arg);
if(!fs.existsSync(file)){ die('ما في ملف اسمو: ' + file); }

var ext  = path.extname(file).toLowerCase();
var mime = MIME[ext];
if(!mime){ die('نوع مو مدعوم (' + ext + '). المدعوم: ' + Object.keys(MIME).join(' ')); }

var buf = fs.readFileSync(file);
var uri = 'data:' + mime + ';base64,' + buf.toString('base64');

/* the URI goes inside a single-quoted JS string, so a quote would break it */
if(uri.indexOf("'") !== -1){ die('الملف فيه علامة اقتباس مفردة — حوّله لـ PNG وجرّب كمان مرة'); }

fs.writeFileSync(HTML, html.replace(RE, "var LOGO_SRC = '" + uri + "';"), 'utf8');

var kb = Math.round(buf.length / 1024);
console.log('\n  ✓ انحطّ ' + path.basename(file) + ' (' + kb + ' KB) بكل أماكن اللوغو');
if(kb > 400){
  console.log('  ⚠ الملف كبير شوي — SVG أو PNG مضغوط بيخلّي الصفحة تفتح أسرع');
}
console.log('');
