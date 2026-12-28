(() => {
  // node_modules/marked/lib/marked.esm.js
  function fe() {
    return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
  }
  var j = fe();
  function Ue(a4) {
    j = a4;
  }
  var ge = { exec: () => null };
  function le(a4) {
    let e = [];
    return (n) => {
      let t = Math.max(0, Math.min(3, n - 1)), s = e[t];
      return s || (s = a4(t), e[t] = s), s;
    };
  }
  var Ot = /(^|[^\[])\^/g;
  function g(a4, e = "") {
    let n = typeof a4 == "string" ? a4 : a4.source, t = { replace: (s, r) => {
      let i = typeof r == "string" ? r : r.source;
      return i = i.replace(Ot, "$1"), n = n.replace(s, i), t;
    }, getRegex: () => new RegExp(n, e) };
    return t;
  }
  var Ke = ((a4 = "") => {
    try {
      return !!new RegExp("(?<=1)(?<!1)" + a4);
    } catch {
      return false;
    }
  })();
  var Tt = /(?!-[ \t])(?:\|[ \t]*)?:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*(?:\|[ \t]*)?/;
  var wt = g(/^ *([^\n ].*)\n {0,3}(delimiter)/).replace("delimiter", Tt).getRegex();
  var Qe = /\[[\t\fxX\p{Z}]\]/u;
  var Pt = { codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm, listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/, indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/, beginningSpace: /^[ \t]{1,3}/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, endingSpaceTabChar: /[ \t]$/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, leadingSpaceTab: /^[ \t]+/, leadingSpaceTabGlobal: /^[ \t]+/gm, multipleSpaceGlobal: /\s+/g, multipleSpaceTabGlobal: /[ \t\r\n]+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm, blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/, blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/, blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/, nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/, listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/, setextContinuationIndent: /\n[ \t]+/g, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: g(/^marker[ \t]+\S/, "u").replace("marker", Qe).getRegex(), listReplaceTask: g(/^marker[ \t]+/, "u").replace("marker", Qe).getRegex(), listTaskCheckbox: Qe, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableHeader: g(/^header(?:\n|$)/).replace("header", wt).getRegex(), tableDelimiter: /[:|]/, tableDelimiterRow: g(/^(?=[- \t]*[:|])[ \t]*delimiter$/).replace("delimiter", Tt).getRegex(), tableContent: /[^ \t\r\n]/, tableRowBlankLine: /\n[ \t]*$/, tableAlignChars: /^\||\|[ \t]*$/g, tableAlignRight: /^[ \t]*-+:[ \t]*$/, tableAlignCenter: /^[ \t]*:-+:[ \t]*$/, tableAlignLeft: /^[ \t]*:-+[ \t]*$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}\p{M}\p{Cf}]/u, numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/, numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: Ot, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (a4) => new RegExp(`^( {0,3}${a4})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: le((a4) => new RegExp(`^ {0,${a4}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)), hrRegex: le((a4) => new RegExp(`^ {0,${a4}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)), fencesBeginRegex: le((a4) => new RegExp(`^ {0,${a4}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)), headingBeginRegex: le((a4) => new RegExp(`^ {0,${a4}}#{1,6}(?:[ \\t\\n]|$)`)), pedanticHeadingBeginRegex: le((a4) => new RegExp(`^ {0,${a4}}#`)), htmlBeginRegex: le((a4) => new RegExp(`^ {0,${a4}}(?:</?(?:${Ve})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")), blockquoteBeginRegex: le((a4) => new RegExp(`^ {0,${a4}}>`)), nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/, listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/ };
  var on = /^(?:[ \t]*(?:\n|$))+/;
  var an = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
  var ln = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/;
  var Le = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
  var un = /^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/;
  var ue = / {0,3}#{1,6}(?:[ \t\n]|$)/;
  var yt = / {0,3}(?:[*+-]|\d{1,9}[.)])/;
  var Ve = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
  var Je = g(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", Ve).getRegex();
  var St = /^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/;
  var Re = (a4, e, n = Pt.listInterruptsParagraph) => g(a4).replace("listInterrupt", n).replace(/bull/g, yt).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, e).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g, Je).getRegex();
  var xt = Re(St, ue);
  var cn = /^(?:bull |blockCode)/;
  var pn = /^(?:[ \t]*(?:\n|$)|listInterrupt|fences|blockquote|heading|hr|html)/;
  var hn = /\n(?:[ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html)/;
  var O = { ...Pt, lheadingStartBlocker: Re(cn, ue), lheadingLineInterrupt: Re(pn, ue), lheadingContInterrupt: Re(hn, ue) };
  var Ct = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/;
  var dn = /^[^\n]+/;
  var Ye = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/;
  var fn = g(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Ye).replace("title", /(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex();
  var gn = g(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, yt).getRegex();
  var et = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
  var kn = g("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", et).replace("tag", Ve).replace("attribute", /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex();
  var Ee = (a4, e = ue, n = false) => g(Ct).replace("hr", Le).replace("heading", e).replace("|lheading", "").replace(n ? "table" : "|table", n ? O.tableHeader : "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", a4).replace("html", Je).getRegex();
  var It = Ee(O.listInterruptsParagraph);
  var _t = Ee(O.listInterruptsParagraph, ue, true);
  function Lt(a4) {
    return a4 === _t ? It : a4;
  }
  var tt = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/;
  var mn = Ee(tt);
  var bt = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/;
  var Et = (a4) => g(/^(first)(?:next)*/).replace("first", g(bt).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", g(bt).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, a4).getRegex();
  var xn = Et(mn);
  var nt = { blockquote: xn, code: an, def: fn, fences: ln, heading: un, hr: Le, html: kn, lheading: xt, lheadingAfterDef: g(xt).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), list: gn, newline: on, paragraph: It, table: ge, text: dn };
  var bn = g(/^header(?:\n((?:(?! *\n|hr|heading|blockquote|code|fences|list|html).*(?:\n|$))*)\n*|$)/).replace("header", wt).replace("hr", Le).replace("heading", ue).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", tt).replace("html", Je).getRegex();
  var Rn = { ...nt, table: bn, paragraph: _t };
  var At = / {0,3}#{1,6}(?:\s|$)/;
  var On = Re(St, At, /bull /);
  var Tn = { ...nt, blockquote: Et(Ee(tt, At)), html: g(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment", et).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: ge, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: g(Ct).replace("hr", Le).replace("heading", ` *#{1,6} *[^
]`).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("lheading", On).getRegex() };
  var wn = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
  var Pn = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
  var $t = /^( {2,}|\\)\n(?!\s*$)[ \t]*/;
  var yn = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
  var V = /[\p{P}\p{S}]/u;
  var ke = /[\s\p{P}\p{S}]/u;
  var me = /[^\s\p{P}\p{S}]/u;
  var Sn = g(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, ke).getRegex();
  var Cn = /[\p{Pi}\p{Ps}"']/u;
  var zt = /(?!~)[\p{P}\p{S}]/u;
  var In = /(?!~)[\s\p{P}\p{S}]/u;
  var _n = /(?:[^\s\p{P}\p{S}]|~)/u;
  var Ln = g(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", Ke ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex();
  var Mt = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/;
  var En = g(Mt, "u").replace(/punct/g, V).getRegex();
  var An = g(Mt, "u").replace(/punct/g, zt).getRegex();
  var $n = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/;
  var zn = g($n, "u").replace(/openQuote/g, Cn).replace(/punct/g, V).getRegex();
  var Bt = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
  var Mn = g(Bt, "gu").replace(/notPunctSpace/g, me).replace(/punctSpace/g, ke).replace(/punct/g, V).getRegex();
  var Bn = g(Bt, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${me.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, _n).replace(/punctSpace/g, In).replace(/punct/g, zt).getRegex();
  var Dn = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)";
  var qn = g(Dn, "gu").replace(/notPunctSpace/g, me).replace(/punctSpace/g, ke).replace(/punct/g, V).getRegex();
  var Hn = g("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, me).replace(/punctSpace/g, ke).replace(/punct/g, V).getRegex();
  var jn = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)";
  var Fn = g(jn, "gu").replace(/notPunctSpace/g, me).replace(/punctSpace/g, ke).replace(/punct/g, V).getRegex();
  var Nn = g(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, V).getRegex();
  var vn = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)";
  var Zn = g(vn, "gu").replace(/notPunctSpace/g, me).replace(/punctSpace/g, ke).replace(/punct/g, V).getRegex();
  var Gn = /\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g;
  var Wn = g(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, V).getRegex();
  var Un = g(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
  var Qn = g(et).replace("(?:-->|$)", "-->").getRegex();
  var Kn = g("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", Qn).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
  var Dt = /\[(?:\\[\s\S]|[^\[\]\\])*\]/;
  var _e = g(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", Dt).getRegex();
  var Ae = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/;
  var Xn = g(/\((?:char)*\)/).replace("char", Ae).getRegex();
  var Vn = g(/\((?:char|p1)*\)/).replace("char", Ae).replace("p1", Xn).getRegex();
  var Jn = g(/\((?:char|p2)*\)/).replace("char", Ae).replace("p2", Vn).getRegex();
  var Yn = g(/(?!<)(?:char|p3)+/).replace("char", Ae).replace("p3", Jn).getRegex();
  var er = g(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", _e).replace("href", g(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", Yn).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex();
  var tr = g(/^!?\[(label)\]\[(ref)\]/).replace("label", _e).replace("ref", Ye).getRegex();
  var nr = g(/^!?\[(ref)\](?:\[\])?/).replace("ref", Ye).getRegex();
  var Rt = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/;
  var rr = g(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", Dt).getRegex();
  var sr = g("reflink|nolink(?!\\()", "g").replace("reflink", g(/^!?\[(label)\]\[(ref)\]/).replace("label", rr).replace("ref", Rt).getRegex()).replace("nolink", g(/^!?\[(ref)\](?:\[\])?/).replace("ref", Rt).getRegex()).getRegex();
  var rt = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
  var qt = /[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/;
  var Ht = g(/[A-Za-z0-9._+-]+@domain/).replace("domain", qt).getRegex();
  var ir = g(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, Ht).getRegex();
  var st = { anyPunctuation: Gn, anyPunctuationOutsideCode: Wn, autolink: Un, blockSkip: Ln, br: $t, code: Pn, del: ge, delLDelim: ge, delRDelim: ge, emStrongLDelim: En, emStrongRDelimAst: Mn, emStrongRDelimUnd: Hn, escape: wn, link: er, nolink: nr, punctuation: Sn, reflink: tr, reflinkSearch: sr, tag: Kn, text: yn, url: ge };
  var or = { ...st, emStrongLDelim: zn, emStrongRDelimAst: qn, emStrongRDelimUnd: Fn, link: g(/^!?\[(label)\]\((.*?)\)/).replace("label", _e).getRegex(), reflink: g(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", _e).getRegex() };
  function jt(a4) {
    return g(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead", a4 ? /[A-Za-z0-9.+-]+(?=@)|/ : "").replace("emailAhead", a4 ? /(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/ : "").replace("emailTail", a4 ? /|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/ : "").replace("protocolStart", Ke ? "(?<![a-zA-Z])" : "").replace("protocol", rt).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", Ke ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex();
  }
  function Ft(a4) {
    return g(a4).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex();
  }
  var Oe = { ...st, emStrongRDelimAst: Bn, emStrongLDelim: An, delLDelim: Nn, delRDelim: Zn, url: g(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", ir).replace("protocol", rt).replace("email", g(Ht).replace("@", "(@)").getRegex()).getRegex(), del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: jt(true) };
  var Nt = { ...Oe, br: g($t).replace("{2,}", "*").getRegex(), text: Ft(Oe.text) };
  var Xe = { bare: g(/(^|[^A-Za-z0-9._+-])[A-Za-z0-9._+-]+(?=@domain)/, "g").replace("domain", qt).getRegex(), urlStart: g(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol", rt).getRegex(), text: jt(false) };
  var ar = { ...Xe, text: Ft(Xe.text) };
  function vt(a4) {
    if (a4.url === Oe.url) {
      if (a4.text === Oe.text) return Xe;
      if (a4.text === Nt.text) return ar;
    }
  }
  var Te = { normal: nt, gfm: Rn, pedantic: Tn };
  var J = { normal: st, gfm: Oe, breaks: Nt, pedantic: or };
  var lr = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var Zt = (a4) => lr[a4];
  function D(a4, e) {
    if (e) {
      if (O.escapeTest.test(a4)) return a4.replace(O.escapeReplace, Zt);
    } else if (O.escapeTestNoEncode.test(a4)) return a4.replace(O.escapeReplaceNoEncode, Zt);
    return a4;
  }
  function Wt(a4) {
    return O.numericCharacterReference.test(a4) ? a4.replace(O.numericCharacterReferenceOrAmpersand, (e, n, t) => {
      if (n === void 0 && t === void 0) return "&amp;";
      let s = n === void 0 ? Number.parseInt(t, 16) : Number.parseInt(n, 10);
      return s === 0 || s > 1114111 || s >= 55296 && s <= 57343 ? "�" : s === 38 ? "&amp;" : String.fromCodePoint(s);
    }) : a4;
  }
  function it(a4) {
    try {
      a4 = encodeURI(a4).replace(O.percentDecode, "%");
    } catch {
      return null;
    }
    return a4;
  }
  function $e(a4, e) {
    let t = a4.replace(O.findPipe, (s, r, i) => {
      let o = r;
      for (; i[o - 1] === "\\"; ) o--;
      return (r - o) % 2 ? "|" : " |";
    }).split(O.splitPipe);
    if (O.tableContent.test(t[0]) || t.shift(), t.length > 0 && !O.tableContent.test(t[t.length - 1]) && t.pop(), e) for (t.length > e && (t.length = e); t.length < e; ) t.push("");
    for (let s = 0; s < t.length; s++) {
      let r = t[s], i = r.search(O.tableContent);
      if (i === -1) {
        t[s] = "";
        continue;
      }
      let o = r.length;
      for (; !O.tableContent.test(r[o - 1]); ) o--;
      t[s] = r.slice(i, o).replace(O.slashPipe, "|");
    }
    return t;
  }
  function Q(a4, e) {
    let n = a4.length;
    for (; n > 0 && a4[n - 1] === e; ) n--;
    return a4.slice(0, n);
  }
  function ze(a4) {
    let e = a4.length;
    for (; e > 0; ) {
      let n = a4.charCodeAt(e - 1);
      if (n !== 32 && n !== 9 && n !== 10) break;
      e--;
    }
    return a4.slice(0, e);
  }
  function ot(a4) {
    let e = a4.split(`
`), n = e.length - 1;
    for (; n >= 0 && O.blankLine.test(e[n]); ) n--;
    return e.length - n <= 2 ? a4 : e.slice(0, n + 1).join(`
`);
  }
  function xe(a4, e = false) {
    let n = e ? O.multipleSpaceGlobal : O.multipleSpaceTabGlobal, t = a4.trim().replace(n, " ").toLowerCase();
    return t.includes("ı") ? t.split("ı").map((s) => s.toUpperCase().toLowerCase()).join("ı") : t.toUpperCase().toLowerCase();
  }
  function at(a4, e) {
    if (a4.indexOf(e[0]) === -1 && a4.indexOf(e[1]) === -1) return -1;
    let n = 0;
    for (let t = 0; t < a4.length; t++) if (a4[t] === "\\") t++;
    else if (a4[t] === e[0]) n++;
    else if (a4[t] === e[1] && (n--, n < 0)) return t;
    return n > 0 ? -2 : -1;
  }
  var ur = `?!.,:*_'"~`;
  function cr(a4) {
    return a4 >= 48 && a4 <= 57 || a4 >= 65 && a4 <= 90 || a4 >= 97 && a4 <= 122;
  }
  function Ut(a4) {
    let e = a4.length, n;
    for (; e > 0; ) {
      let t = a4[e - 1];
      if (t === ")") {
        if (n === void 0) {
          n = 0;
          for (let s = 0; s < e; s++) a4[s] === "(" ? n-- : a4[s] === ")" && n++;
        }
        if (n <= 0) break;
        n--, e--;
      } else if (t === ";") {
        let s = e - 2;
        for (; s >= 0 && cr(a4.charCodeAt(s)); ) s--;
        e = s >= 0 && s < e - 2 && a4[s] === "&" ? s : e - 1;
      } else if (ur.includes(t)) e--;
      else break;
    }
    return e;
  }
  var te = /* @__PURE__ */ new WeakMap();
  function lt(a4) {
    let e = { "*": -1, _: -1 }, n = -1, t = a4.length;
    for (let s = 0; s < t; s++) {
      let r = a4[s];
      if (r !== "*" && r !== "_" && r !== "~") continue;
      let i = s === 0 ? `
` : a4[s - 1], o = s + 1;
      for (; o < t && a4[o] === r; ) o++;
      i !== " " && i !== "	" && i !== `
` && i !== "\r" && i !== "\f" && (r === "~" ? n = s : e[r] = s), s = o - 1;
    }
    return { maskedSrc: a4, lastPossibleEmStrongCloserIndex: e, lastPossibleDelCloserIndex: n };
  }
  function Gt(a4) {
    let e = { "*": [], _: [] }, n = { "*": [], _: [] }, t = a4.length;
    for (let r = 0; r < t; r++) {
      let i = a4[r];
      if (i !== "*" && i !== "_") continue;
      let o = r === 0 ? `
` : a4[r - 1], u = r + 1;
      for (; u < t && a4[u] === i; ) u++;
      o !== " " && o !== "	" && o !== `
` && o !== "\r" && o !== "\f" && (e[i].push(r), n[i].push(u - r)), r = u - 1;
    }
    let s = { "*": [], _: [] };
    for (let r of ["*", "_"]) {
      let i = n[r], o = new Array(i.length), u = 0;
      for (let c = i.length - 1; c >= 0; c--) u += i[c], o[c] = u;
      s[r] = o;
    }
    return { closerRunStarts: e, closerCharSuffix: s };
  }
  function Qt(a4, e, n) {
    let t = e === void 0 ? {} : lt(e);
    n && (t.tag = n);
    let s = te.get(a4);
    s ? s.push(t) : te.set(a4, [t]);
  }
  function Kt(a4) {
    let e = te.get(a4);
    e && (e.pop(), e.length === 0 && te.delete(a4));
  }
  function Me(a4, e, n) {
    let t = te.get(a4)?.at(-1);
    return t?.maskedSrc === e ? t.lastPossibleEmStrongCloserIndex[n] : lt(e).lastPossibleEmStrongCloserIndex[n];
  }
  function Xt(a4, e, n, t) {
    let s = te.get(a4)?.at(-1), r;
    s && s.maskedSrc === e ? (s.closerRunIndex || (s.closerRunIndex = Gt(e)), r = s.closerRunIndex) : r = Gt(e);
    let i = r.closerRunStarts[n], o = 0, u = i.length;
    for (; o < u; ) {
      let c = o + u >>> 1;
      i[c] < t ? o = c + 1 : u = c;
    }
    return o < i.length ? r.closerCharSuffix[n][o] : 0;
  }
  function Be(a4, e) {
    let n = te.get(a4)?.at(-1);
    return n?.maskedSrc === e ? n.lastPossibleDelCloserIndex : lt(e).lastPossibleDelCloserIndex;
  }
  function ut(a4, e) {
    let n = te.get(a4)?.at(-1)?.tag;
    return n && n.currentSrc === e ? n : void 0;
  }
  function we(a4, e) {
    let n = a4.lastGt ??= a4.src.lastIndexOf(">");
    if (n <= e) return false;
    let t = a4.src, s = t.charCodeAt(e + 1);
    return s === 63 ? (a4.lastPiEnd ??= t.lastIndexOf("?>")) >= e + 2 : s === 33 ? t.charCodeAt(e + 2) === 45 && t.charCodeAt(e + 3) === 45 ? (a4.lastCommentEnd ??= t.lastIndexOf("-->")) >= e + 2 : t.startsWith("<![CDATA[", e) ? (a4.lastCdataEnd ??= t.lastIndexOf("]]>")) >= e + 9 : n >= e + 3 : true;
  }
  function De(a4, e = 0) {
    let n = e, t = "";
    for (let s of a4) if (s === "	") {
      let r = 4 - n % 4;
      t += " ".repeat(r), n += r;
    } else t += s, n++;
    return t;
  }
  function ct(a4, e, n) {
    let t = n.blockquoteFenceClose.exec(a4)?.[1];
    return t && t[0] === e[0] && t.length >= e.length;
  }
  function Vt(a4, e) {
    let n = 0, t = 0;
    for (; a4[t] === " " || a4[t] === "	"; ) {
      let s = a4[t] === "	" ? 4 - n % 4 : 1;
      if (n + s > e) return n < e ? " ".repeat(n + s - e) + a4.slice(t + 1) : a4.slice(t);
      n += s, t++;
    }
    return a4.slice(t);
  }
  function Jt(a4) {
    let e = "", n = 0;
    for (let t = 0; t < a4.length; t++) {
      let s = a4[t], r = "", i = 0, o = 0, u = 0, c = 0, l = 0;
      for (; l < s.length && u < c + 4; l++) if (s[l] === " " || s[l] === "	") u += s[l] === " " ? 1 : 4 - u % 4;
      else if (s[l] === ">" && (!e || i < n)) r += " ".repeat(u - r.length) + ">", u++, i++, o = l + 1, c = u + +(s[o] === " " || s[o] === "	");
      else break;
      i !== n && (e = "");
      let h = i ? r + " ".repeat(u - r.length) + s.slice(l) : s, p = h.slice(c);
      if (e) {
        if (!ct(p, e, O)) {
          s[o] === "	" && r.length % 4 !== 3 && (r += " ".repeat(4 - r.length % 4), o++), a4[t] = r + s.slice(o);
          continue;
        }
        e = "";
      } else {
        if (O.blockquoteListItemStart.test(p)) break;
        e = O.blockquoteFenceOpen.exec(p)?.[1] ?? "", n = i;
      }
      a4[t] = h;
    }
  }
  var Ne = J.normal.tag;
  var ht = J.normal.autolink;
  function pr(a4, e) {
    let n = "";
    for (let t = 0; t < a4.length; t++) {
      if (a4[t] === "`") {
        let s = e.inline.code.exec(a4.slice(t));
        if (s) {
          n += s[0], t += s[0].length - 1;
          continue;
        }
      }
      if (a4[t] === "\\" && (a4[t + 1] === "[" || a4[t + 1] === "]")) {
        n += a4[t + 1], t++;
        continue;
      }
      n += a4[t];
    }
    return n;
  }
  function Yt(a4, e, n, t, s) {
    let r = e.href, i = e.title || null, o = pr(a4[1], s), u = a4[0].charAt(0) === "!", c = t.state.inLink, l = t.state.linkEmitted, h = t.state.inRawBlock;
    t.state.inLink = true, t.state.linkEmitted = false;
    let p = t.inlineTokens(a4[1]), f = t.state.linkEmitted;
    if (t.state.linkEmitted = l, t.state.inLink = c, !u) {
      if (f) {
        t.state.inRawBlock = h;
        return;
      }
      t.state.linkEmitted = true;
    }
    return { type: u ? "image" : "link", raw: n, href: r, title: i, text: o, tokens: p };
  }
  function hr(a4, e, n, t) {
    let s = n.other.indentCodeCompensation.exec(a4);
    if (s === null) return e;
    let r = s[1].length;
    return e.split(`
`).map((i) => {
      let o = n.other.beginningSpace.exec(i);
      if (o === null) return i;
      let [u] = o, c = u.indexOf("	");
      if (c !== -1 && c < r) {
        if (t) return " ".repeat(4 - r) + i.slice(c + 1);
        if (a4[r] === "~") return i;
      }
      return i.slice(Math.min(u.length, r));
    }).join(`
`);
  }
  function qe(a4, e, n) {
    return a4.includes("	") ? a4.replace(n.leadingSpaceTab, (t) => De(t, e)) : a4;
  }
  function He(a4) {
    let e = a4.indexOf(`
`);
    return e < 0 ? a4 : a4.slice(0, e);
  }
  function en(a4, e, n) {
    let t = e.listTextInterrupt.exec(a4);
    return !t || n && t[0] === "|";
  }
  function tn(a4, e, { other: n }) {
    if (a4 === "?") return a4;
    if (a4) return ct(e, a4, n) ? "" : a4;
    let t = 0;
    for (; t < 3 && e[t] === " "; ) t++;
    return e[t] === "<" || e[t] === ">" || n.blockquoteListItemStart.test(e) ? "?" : e[t] !== "`" && e[t] !== "~" ? "" : n.blockquoteFenceOpen.exec(e)?.[1] ?? "";
  }
  function dr(a4, e, n, t, s) {
    let r = n.split(`
`), i = 0, o = 0;
    for (let u of a4) {
      if (!e.startsWith(u.raw, i)) return;
      let c = o, l = u.raw.split(`
`);
      if (i += u.raw.length, o += l.length - 1, u.type !== "code" || u.codeBlockStyle === "indented") continue;
      let h = l.at(-1) ? l : l.slice(0, -1), p = s.blockquoteFenceOpen.exec(h[0])?.[1], f = s.blockquoteFenceClose.exec(h.at(-1))?.[1];
      if (!p) continue;
      let d = s.indentCodeCompensation.exec(u.raw)?.[1].length ?? 0, P = r.slice(c + 1, c + h.length - (f?.[0] === p[0] && f.length >= p.length ? 1 : 0));
      if (!P.some((L) => L.includes("	"))) continue;
      let x = P.map((L) => Vt(L, t + d)).join(`
`);
      u.text = !x || x.endsWith(`
`) ? x + `
` : x;
    }
  }
  function nn(a4, e, n) {
    let t = a4, s;
    for (; !e.test(t) && (s = n.other.nestedBlockMarker.exec(t)); ) t = t.slice(s[0].length);
    return t;
  }
  function rn(a4, e, n, t, s) {
    if (!e.includes("<")) return false;
    let r = t.inline.tag === Ne, i = t.inline.autolink === ht, o = r || i ? ut(s, a4) ?? { src: a4, currentSrc: a4 } : void 0, u = o ? o.src.length - a4.length : 0, c = o ? o.lastGt ??= o.src.lastIndexOf(">") : 0;
    if (r && i && c <= u + n) return false;
    for (let l = 0; l < e.length; l++) {
      if (e[l] === "\\") {
        l++;
        continue;
      }
      if (e[l] === "`") {
        let d = t.inline.code.exec(e.slice(l));
        if (d) {
          l += d[0].length - 1;
          continue;
        }
      }
      if (e[l] !== "<") continue;
      let h = u + n + l;
      if (r && i && c <= h) return false;
      let p = a4.slice(n + l), f = (!r || we(o, h) ? t.inline.tag.exec(p) : null) || (!i || c > h ? t.inline.autolink.exec(p) : null);
      if (f) {
        if (f[0].length > e.length - l) return true;
        l += f[0].length - 1;
      }
    }
    return false;
  }
  function pt(a4) {
    if (!a4) return false;
    let e = a4.length - 1;
    for (; e >= 0 && a4[e].type === "space"; ) {
      if (a4[e].raw.includes(`
`)) return false;
      e--;
    }
    let n = a4[e];
    return !n || n.raw.endsWith(`
`) ? false : n.type === "paragraph" || n.type === "text" || n.type === "def" ? true : n.type === "list" ? pt(n.items.at(-1)?.tokens) : n.type === "blockquote" ? pt(n.tokens) : false;
  }
  function je(a4, e) {
    return e?.lineColumn?.(a4.length - a4.indexOf(`
`) - 1) === -1;
  }
  function Fe(a4, e) {
    if (!a4 || !e.other.tableDelimiter.test(a4[2])) return;
    let n = $e(a4[1]), t = $e(a4[2]);
    if (n.length === t.length) return [n, t];
  }
  var fr = /* @__PURE__ */ new Set(["code", "heading", "hr", "html", "table"]);
  var w = class a {
    options;
    rules;
    lexer;
    constructor(e) {
      this.options = e || j;
    }
    space(e) {
      let n = this.rules.block.newline.exec(e);
      if (n && n[0].length > 0) return { type: "space", raw: n[0] };
    }
    code(e) {
      let n = this.lexer?.state.lastToken?.type;
      if (!this.options.pedantic && (n === "def" || this.options.gfm && (n === "paragraph" || n === "text"))) return;
      let t = this.rules.block.code.exec(e);
      if (t) {
        let s = this.options.pedantic ? t[0] : ot(t[0]), r = s.replace(this.rules.other.codeRemoveIndent, "");
        return { type: "code", raw: s, codeBlockStyle: "indented", text: r };
      }
    }
    fences(e) {
      let n = this.rules.block.fences.exec(e);
      if (n) {
        let t = n[0], s = hr(t, n[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
        n[3] !== void 0 && (s === "" || s.endsWith(`
`)) && (s += `
`);
        let r = n[2];
        if (r) {
          let i = 0, o = r.length;
          for (; i < o && (r[i] === " " || r[i] === "	"); ) i++;
          for (; o > i && (r[o - 1] === " " || r[o - 1] === "	"); ) o--;
          r = r.slice(i, o).replace(this.rules.inline.anyPunctuation, "$1");
        }
        return { type: "code", raw: t, lang: r, text: s };
      }
    }
    heading(e) {
      let n = this.rules.block.heading.exec(e);
      if (n) {
        let t = n[2].trim();
        if (this.rules.other.endingHash.test(t)) {
          let s = Q(t, "#");
          (this.options.pedantic || !s || this.rules.other.endingSpaceTabChar.test(s)) && (t = s.trim());
        }
        return { type: "heading", raw: Q(n[0], `
`), depth: n[1].length, text: t, tokens: this.lexer.inline(t) };
      }
    }
    hr(e) {
      let n = this.rules.block.hr.exec(e);
      if (n) return { type: "hr", raw: Q(n[0], `
`) };
    }
    blockquote(e) {
      let n = this.rules.block.blockquote.exec(e);
      if (n) {
        let t = Q(n[0], `
`).split(`
`), s = t.length, r = [], i = [], { pedantic: o, gfm: u } = this.options, c = u && !o, { state: l } = this.lexer, { other: h } = this.rules, { top: p, lineColumn: f, inBlockquote: d, lastToken: P } = l, x = n[0].includes("	"), L = f && x ? /* @__PURE__ */ new Map() : void 0, $ = 0, k = 0, E = 0, m, z = "";
        l.inBlockquote = true, l.lineColumn = L && ((b) => L.get($ - 1 - b) ?? 0);
        try {
          for (; k < s; ) {
            let b = m ? s : k;
            for (; b < s && !h.blockquoteStart.test(t[b]) && !(b > k && c && h.tableDelimiterRow.test(t[b])); ) b++;
            for (; b < s && h.blockquoteStart.test(t[b]); ) b++;
            let R = t.slice(k, b);
            x && !m && p && !d && Jt(R);
            let S = E;
            for (let I = 0; I < R.length; I++) {
              let y = R[I];
              if (y[0] === ">" || h.blockquoteStart.test(y)) {
                let T = y.indexOf(">") + 1;
                y = y.slice(T);
                let F = y[0] === " " || y[0] === "	";
                if (x) {
                  let A = (f?.(e.length - S) ?? 0) + T;
                  y[0] === "	" && m?.type !== "blockquote" && (y = qe(y, A, h)), L?.set($, A + Number(F));
                }
                F && (y = y.slice(1));
              } else !m && I && h.listSetextUnderline.test(y) ? y = "    " + y.trimStart() : m?.type === "list" && c && h.tableDelimiterRow.test(y) && (y = y.trimStart());
              S += t[k + I].length + 1, $ += y.length + 1, R[I] = y;
            }
            let M = R.join(`
`);
            if (m) {
              let I = m.raw + z, y = I + `
` + M;
              l.lastToken = i.at(-1), l.top = p;
              let T = this[m.type](y);
              i.push(T);
              let F = T.raw.slice(I.length).split(`
`).length - 1;
              if (m.type === "blockquote") {
                y.slice(T.raw.length) === `
` && (F = R.length);
                let A = r.pop();
                r.push(A.slice(0, Math.max(0, A.length - z.length - m.text.length)) + T.text);
              }
              for (let A = 0; A < F; A++) {
                let pe = t[k++];
                E += pe.length + 1, m.type === "list" && r.push(h.blockquoteStart.test(pe) ? R[A] : pe);
              }
              if (m = void 0, k === s || !h.blockquoteStart.test(t[k])) break;
              continue;
            }
            if (k = b, E = S, r.push(M), l.top = true, l.lastToken = P, this.lexer.blockTokens(M, i, true), b === s) break;
            let C = i.length - 1;
            if (z = "", !o) for (; i[C]?.type === "space"; ) z = i[C--].raw + z;
            let G = i[C]?.type;
            if (fr.has(G) || G === "list" && !o && !pt(i[C].items.at(-1)?.tokens)) break;
            (G === "blockquote" || G === "list") && (m = i[C], i.length = C);
          }
        } finally {
          l.lineColumn = f, l.top = p, l.inBlockquote = d, l.lastToken = P;
        }
        return { type: "blockquote", raw: e.slice(0, E - 1), tokens: i, text: r.join(`
`) };
      }
    }
    list(e) {
      let { block: n, other: t } = this.rules, s = n.list.exec(e);
      if (s) {
        let { state: r, inlineQueue: i } = this.lexer, { pedantic: o, gfm: u } = this.options, c = u && !o;
        if (!o && r.lastToken?.type === "text" && !t.listInterruptsParagraph.test(e)) return;
        let l = e, h = s[1].trim(), p = h.length > 1, f = { type: "list", raw: "", ordered: p, start: p ? +h.slice(0, -1) : "", loose: false, items: [] }, d = t.listItemRegex(p ? "\\d{1,9}\\" + h.slice(-1) : o ? "[*+-]" : "\\" + h), { lineColumn: P, top: x } = r, L = [], $ = false, k = !this.options.pedantic && this.fences === a.prototype.fences && !this.options.extensions?.block?.length, E = [];
        for (; e && (s = d.exec(e)) && !n.hr.test(e); ) {
          let b = "", R, S = P?.(e.length) ?? 0, M = e;
          e = e.slice(s[0].length);
          let C = He(s[2]), G = s[1].length, I = o ? De(C, G) : qe(C, S + G, t), y = t.blankLine.test(I), T = y ? He(e) : "", F = y ? 1 : I.search(t.nonSpaceChar);
          F > 4 && (F = 1);
          let A = o ? 2 : G + F;
          if (o ? b = I.replace(t.leadingSpaceTab, "") : y || (I = I.slice(F), b = I), y && t.blankLine.test(T)) do
            e = e.slice(T.length + 1), T = He(e);
          while (e && t.blankLine.test(T));
          else if (e) {
            let he = t.nextBulletRegex(A), de = t.hrRegex(A), gt = t.fencesBeginRegex(A), kt = (o ? t.pedanticHeadingBeginRegex : t.headingBeginRegex)(A), mt = t.htmlBeginRegex(A), sn = t.blockquoteBeginRegex(A), re = false, B = o ? -2 : -1, be = 0, ye = 0, Se = "";
            for (; e; ) {
              let ve = He(e);
              if (T = o ? ve.replace(t.listReplaceNesting, "  ") : ve, he.test(T) || sn.test(T) || gt.test(T) || kt.test(T) || mt.test(T) || de.test(T)) break;
              let se = o ? T : qe(T, 0, t);
              if (se.search(t.nonSpaceChar) >= A || t.blankLine.test(T)) b += `
` + se.slice(A), re = false;
              else {
                if (y) break;
                let ee = c && t.tableDelimiterRow.test(T);
                if (!o && !re) {
                  let N = false, W = "";
                  for (let v of b.slice(ye).split(`
`)) {
                    if (Se = tn(Se, v, this.rules), B === -2) continue;
                    let oe = v.search(t.nonSpaceChar);
                    if (ye += v.length + 1, W && (oe < 0 || oe >= B)) {
                      W = tn(W, v.slice(B), this.rules);
                      continue;
                    }
                    if (W = "", ee && oe < 0 && B > 0 && !be) {
                      N = true;
                      continue;
                    }
                    if (N && oe >= B + 4) continue;
                    if (N = false, B >= 0 && oe >= 0) {
                      let U = v.slice(oe);
                      if (oe >= B + 4 || en(U, t, ee) || ee && t.blockquoteListItemStart.test(U) && !t.listInterruptsParagraph.test(U)) continue;
                    }
                    B = -1;
                    let X = ee ? De(v, S + A) : v, ae = X.includes("	") ? X : nn(X, de, this.rules), Ce = ae.search(t.nonSpaceChar);
                    if (Ce < 0) continue;
                    let Ie = ae.slice(Ce);
                    if (Ce < 4 && en(Ie, t, ee)) {
                      B = X.length - Ie.length;
                      let U = X.indexOf(">");
                      ee && U >= 0 && U < B && (B = U), be = ae === X ? B + 4 : 0;
                    } else if (ee && ae !== X && !t.blockquoteStart.test(X)) {
                      if (Ie[0] === "<") {
                        let U = ae + b.slice(ye - 1);
                        n.html.exec(U)?.[0] === U && (W = "?");
                      } else W = t.blockquoteFenceOpen.exec(ae)?.[1] ?? "";
                      B = X.length - ae.length, be = 0, N = true;
                    } else Ce < 4 && "`~<".includes(Ie[0]) && (B = -2);
                  }
                  if (W || Se && Se !== "?") break;
                  N && (B = -1);
                }
                let ie = I;
                if (!o && !b.includes(`
`) && !I.includes("	") && (ie = nn(I, de, this.rules), t.blankLine.test(ie))) break;
                let Ze = !re && ie.replace(t.tabCharGlobal, "    ").search(t.nonSpaceChar) >= 4;
                if (!re) {
                  if (Ze && B < 0 || gt.test(ie) || kt.test(ie) || mt.test(ie) || de.test(ie)) break;
                  if (!o) {
                    let N = I.replace(t.nestedContainerMarkers, "");
                    if (n.fences.test(N) || n.heading.test(N) || n.hr.test(N)) break;
                  }
                }
                let Ge = !o && t.listSetextUnderline.test(T) && (Ze || re || !T.includes("	") && n.lheading.test(`${I}
${T}`)) ? " ".repeat(Ze ? be : B >= 0 && !be ? 0 : 4) + T.trimStart() : T;
                ee && ((R ??= /* @__PURE__ */ new Set()).add(b.length + 1), Ge = T.trimStart());
                let We = !o && !re && se.startsWith("    ") ? n.list.exec(I) : null;
                if (We?.[2]) {
                  let N = We[1].length, W = qe(We[2], N, t), v = W.search(t.nonSpaceChar);
                  v > 0 && v <= 4 && !t.nestedBlockMarker.test(W.slice(v)) && se.search(t.nonSpaceChar) >= N + v && t.listInterruptsParagraph.test(se.slice(N + v)) && (Ge = `    ${se}`);
                }
                b += `
` + Ge, ye = b.length + 1, re = true;
              }
              y = t.blankLine.test(T), e = e.slice(ve.length + 1), I = se.slice(A);
            }
          }
          let pe = M.slice(0, M.length - e.length);
          if (f.loose || (f.loose = $, $ = t.doubleBlankLine.test(pe)), R || c && b.includes("	") && b.split(`
`).some((he) => t.tableDelimiterRow.test(he.trimStart().replace(t.nestedContainerMarkers, "")))) {
            let he = f.items.length;
            L[he] = (de) => R?.has(f.items[he].text.length - de) ? -1 : S + A;
          }
          f.items.push({ type: "list_item", raw: pe, task: !!u && t.listIsTask.test(b), loose: false, text: b, tokens: [] }), k && E.push(A);
        }
        let m = f.items.at(-1);
        if (m) m.raw = ze(m.raw), m.text = ze(m.text);
        else return;
        f.raw = ze(l.slice(0, l.length - e.length));
        let z = [];
        for (let b = 0; b < f.items.length; b++) {
          let R = f.items[b];
          r.top = false, z.push(i.length), r.lineColumn = L[b];
          try {
            R.tokens = this.lexer.blockTokens(R.text, []);
          } finally {
            r.lineColumn = P, r.top = x;
          }
          if (k && R.raw.includes("	") && R.tokens.some((S) => S.type === "code") && dr(R.tokens, R.text, R.raw, E[b], t), !f.loose) {
            for (let S of R.tokens) if (S.type === "space" && t.anyLine.test(S.raw)) {
              f.loose = true;
              break;
            }
          }
        }
        for (let b = 0; b < f.items.length; b++) {
          let R = f.items[b], S = R.tokens[0];
          if (R.task && (S?.type === "text" || S?.type === "paragraph")) {
            R.text = R.text.replace(t.listReplaceTask, ""), S.raw = S.raw.replace(t.listReplaceTask, ""), S.text = S.text.replace(t.listReplaceTask, "");
            for (let C = z[b]; C < i.length; C++) if (i[C].tokens === S.tokens) {
              i[C].src = i[C].src.replace(t.listReplaceTask, "");
              break;
            }
            let M = t.listTaskCheckbox.exec(R.raw);
            if (M) {
              let C = { type: "checkbox", raw: M[0] + " ", checked: M[0][1] === "x" || M[0][1] === "X" };
              R.checked = C.checked, f.loose ? S.tokens ? (S.raw = C.raw + S.raw, S.text = C.raw + S.text, S.tokens.unshift(C)) : R.tokens.unshift({ type: "paragraph", raw: C.raw, text: C.raw, tokens: [C] }) : R.tokens.unshift(C);
            }
          } else R.task && (R.task = false);
          if (f.loose) {
            R.loose = true;
            for (let M of R.tokens) M.type === "text" && (M.type = "paragraph");
          }
        }
        return f;
      }
    }
    html(e) {
      let n = this.rules.block.html.exec(e);
      if (n) {
        let t = this.lexer.state.lastToken?.type;
        if (!this.options.pedantic && (t === "paragraph" || t === "text") && !this.rules.other.htmlBeginRegex(4).test(e)) return;
        let s = ot(n[0]);
        return { type: "html", block: true, raw: s, pre: n[1] === "pre" || n[1] === "script" || n[1] === "style", text: s };
      }
    }
    def(e) {
      let n = this.rules.block.def.exec(e);
      if (n) {
        if (!this.rules.other.startAngleBracket.test(n[2]) && at(n[2], "()") !== -1) return;
        let t = xe(n[1], this.options.pedantic), s = n[2] ? n[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = n[3] ? n[3].substring(1, n[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : n[3];
        return { type: "def", tag: t, raw: Q(n[0], `
`), href: s, title: r };
      }
    }
    table(e) {
      let { block: n, other: t } = this.rules, s;
      if (this.options.gfm && !this.options.pedantic) {
        let h = e.includes(`
`) && t.tableHeader.exec(e);
        if (!h) return;
        if (s = Fe(h, this.rules), !s || je(e, this.lexer?.state)) {
          this.lexer && (this.lexer.state.rejectedTable = h[0]);
          return;
        }
      }
      let r = n.table.exec(e);
      if (!r || (s ??= Fe(r, this.rules), !s)) return;
      let [i, o] = s, u = r[3] && t.tableContent.test(r[3]) ? r[3].replace(t.tableRowBlankLine, "").split(`
`) : [], c = o.map((h) => t.tableAlignRight.test(h) ? "right" : t.tableAlignCenter.test(h) ? "center" : t.tableAlignLeft.test(h) ? "left" : null), l = (h, p) => h.map((f, d) => ({ text: f, tokens: this.lexer.inline(f), header: p, align: c[d] }));
      return { type: "table", raw: Q(r[0], `
`), header: l(i, true), align: c, rows: u.map((h) => l($e(h, i.length), false)) };
    }
    lheading(e) {
      let { block: n, other: t } = this.rules, r = (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def" ? n.lheadingAfterDef : n.lheading).exec(e);
      if (r) {
        if (this.options.gfm && !this.options.pedantic && t.tableDelimiter.test(r[1])) for (let o = 0, u; (u = r[1].indexOf(`
`, o)) >= 0; o = u + 1) {
          let c = t.tableHeader.exec(r[1].slice(o));
          if (c && !je(e.slice(o), this.lexer?.state)) {
            if (Fe(c, this.rules)) {
              this.lexer && (this.lexer.state.lheadingTableStop = e.length - o);
              return;
            }
            break;
          }
        }
        let i = r[1].trim();
        return !this.options.pedantic && i.includes(`
`) && (i = i.replace(t.setextContinuationIndent, `
`)), { type: "heading", raw: Q(r[0], `
`), depth: r[2].charAt(0) === "=" ? 1 : 2, text: i, tokens: this.lexer.inline(i) };
      }
    }
    paragraph(e) {
      let { block: n, other: t } = this.rules, s = this.lexer.state.rejectedTable, i = (s && e.startsWith(s) ? Lt(n.paragraph) : n.paragraph).exec(e);
      if (i) {
        let o = i[1].endsWith(`
`) ? i[1].slice(0, -1) : i[1], u = o.indexOf(`
`) === -1 && o.charCodeAt(0) > 32 ? o : o.replace(t.leadingSpaceTabGlobal, "");
        return { type: "paragraph", raw: i[0], text: u, tokens: this.lexer.inline(u) };
      }
    }
    text(e) {
      let { block: n, other: t } = this.rules, s = n.text.exec(e);
      if (s) {
        let r = this.lexer?.state, i = this.options.gfm && !this.options.pedantic, o = t.textIndentedContinuation.exec(e.slice(s[0].length))?.[0] ?? "", u = s[0] + o;
        if (o && i) {
          let l = u.lastIndexOf(`
`), h = e.slice(l + 1);
          Fe(t.tableHeader.exec(h), this.rules) && !je(h, r) && (u = u.slice(0, l));
        }
        let c = u;
        return i && (o || je(e, r) || r?.inBlockquote && r.lastToken?.type === "text") ? c = u.replace(t.leadingSpaceTabGlobal, "") : o && (c = s[0] + o.replace(t.codeRemoveIndent, "")), { type: "text", raw: u, text: c, tokens: this.lexer.inline(c) };
      }
    }
    escape(e) {
      if (e.charCodeAt(0) !== 92) return;
      let n = this.rules.inline.escape.exec(e);
      if (n) return { type: "escape", raw: n[0], text: n[1] };
    }
    tag(e) {
      if (e.charCodeAt(0) !== 60) return;
      if (this.rules.inline.tag === Ne) {
        let t = ut(this, e);
        if (t && !we(t, t.src.length - e.length)) return;
      }
      let n = this.rules.inline.tag.exec(e);
      if (n) return !this.lexer.state.inLink && this.rules.other.startATag.test(n[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(n[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(n[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(n[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: n[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: n[0] };
    }
    link(e) {
      if (this.lexer.state.linkParenPossible === false) return;
      let n = e.charCodeAt(0);
      if (n !== 91 && n !== 33) return;
      let t = this.rules.inline.link.exec(e);
      if (t) {
        let s = t[0].charAt(0) === "!" ? 2 : 1;
        if (!this.options.pedantic && rn(e, t[1], s, this.rules, this)) return;
        let r = t[2].trim();
        if (!this.options.pedantic && this.rules.other.startAngleBracket.test(r)) {
          if (!this.rules.other.endAngleBracket.test(r)) return;
          let c = Q(r.slice(0, -1), "\\");
          if ((r.length - c.length) % 2 === 0) return;
        } else {
          let c = at(t[2], "()");
          if (c === -2) return;
          if (c > -1) {
            let h = (t[0].charAt(0) === "!" ? 5 : 4) + t[1].length + c;
            t[2] = t[2].substring(0, c), t[0] = t[0].substring(0, h).trim(), t[3] = "";
          }
        }
        let i = Q(t[0].slice(0, -1), "\\");
        if ((t[0].length - i.length) % 2 === 0) return;
        let o = t[2], u = "";
        if (this.options.pedantic) {
          let c = this.rules.other.pedanticHrefTitle.exec(o);
          c && (o = c[1], u = c[3]);
        } else u = t[3] ? t[3].slice(1, -1) : "";
        return this.options.pedantic && (o = o.trim()), this.rules.other.startAngleBracket.test(o) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(r) ? o = o.slice(1) : o = o.slice(1, -1)), Yt(t, { href: o && o.replace(this.rules.inline.anyPunctuation, "$1"), title: u && u.replace(this.rules.inline.anyPunctuation, "$1") }, t[0], this.lexer, this.rules);
      }
    }
    reflink(e, n) {
      let t = e.charCodeAt(0);
      if (t !== 91 && t !== 33) return;
      let s;
      if ((s = this.rules.inline.reflink.exec(e)) || (s = this.rules.inline.nolink.exec(e))) {
        let r = s[0].charAt(0) === "!" ? 2 : 1;
        if (!this.options.pedantic && rn(e, s[1], r, this.rules, this)) return;
        let i = n[xe(s[2] || s[1], this.options.pedantic)];
        if (!i) {
          let o = s[0].charAt(0);
          return { type: "text", raw: o, text: o };
        }
        return Yt(s, i, s[0], this.lexer, this.rules);
      }
    }
    emStrong(e, n, t = "") {
      let s = e[0];
      if (s !== "*" && s !== "_") return;
      let r = n.length - e.length, i = Me(this, n, s);
      if (i <= r) return;
      let o = this.rules.inline.emStrongLDelim.exec(e);
      if (!o || !o[1] && !o[2] && !o[3] && !o[4]) return;
      let u = t === s, c = r;
      for (; !this.options.pedantic && c > 0 && n[c - 1] === s; ) c--;
      let l = [...n.slice(Math.max(0, c - 2), c)].at(-1) ?? "", h = l === "*" || l === "_" || this.rules.inline.punctuation.test(l);
      c < r && (t = l);
      let p = c < r ? h : t === "*" || t === "_" || this.rules.inline.punctuation.test(t);
      if (o[4] && this.rules.other.unicodeAlphaNumeric.test(t)) return;
      let f = o[1] || o[3] || "";
      if (!f || !t || p) {
        let d = [...o[0]].length - 1, P, x, L = d, $ = 0, k = 0, E = 0, m = 0, z = s === "*" ? "_" : "*", b = r - c + d, R = !this.options.pedantic && !!l.trim() && (!!f || s === "*" && !h), S = s === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, M = r + d;
        if (i < M) return;
        n = n.slice(-1 * e.length + d);
        let C = i - M;
        for (S.lastIndex = 0; (o = S.exec(n)) !== null && !(o.index > C); ) {
          if (P = o[1] || o[2] || o[3] || o[4] || o[5] || o[6], !P) continue;
          x = [...P].length;
          let G = x > L - d, I = x <= k && !!((E + x) % 3 || !(E % 3 || x % 3));
          if (I) {
            for (; m < o.index && n[m] !== z; ) m++;
            I = m >= o.index;
          }
          if (o[3] || o[4]) {
            L += x;
            continue;
          } else if ((o[5] || o[6] || R && G) && b % 3 && !((b + x) % 3)) {
            if (u && (o[5] || o[6])) break;
            I ? ($ -= x, k -= x) : ($ += x, !this.options.pedantic && (o[5] || o[6]) && (k += x, E = x));
            continue;
          }
          if (I && L <= x) {
            if (x !== k || S.lastIndex > C) break;
            k = 0, $ -= x, C = n.indexOf(s, S.lastIndex);
            continue;
          }
          if (L -= x, G && (k = 0), L > 0) continue;
          x = Math.min(x, x + L + $);
          let y = [...o[0]][0].length, T = e.slice(0, d + o.index + y + x);
          if (Math.min(d, x) % 2) {
            let A = T.slice(1, -1);
            return { type: "em", raw: T, text: A, tokens: this.lexer.inlineTokens(A) };
          }
          let F = T.slice(2, -2);
          return { type: "strong", raw: T, text: F, tokens: this.lexer.inlineTokens(F) };
        }
      }
    }
    codespan(e) {
      if (e.charCodeAt(0) !== 96) return;
      let n = this.rules.inline.code.exec(e);
      if (n) {
        let t = n[2].replace(this.rules.other.newLineCharGlobal, " "), s = this.rules.other.nonSpaceChar.test(t), r = this.rules.other.startingSpaceChar.test(t) && this.rules.other.endingSpaceChar.test(t);
        return s && r && (t = t.substring(1, t.length - 1)), { type: "codespan", raw: n[0], text: t };
      }
    }
    br(e) {
      let n = e.charCodeAt(0);
      if (n !== 32 && n !== 92 && n !== 10) return;
      let t = this.rules.inline.br.exec(e);
      if (t) return { type: "br", raw: t[0] };
    }
    del(e, n, t = "") {
      if (e.charCodeAt(0) !== 126) return;
      let s = n.length - e.length, r = Be(this, n);
      if (r <= s) return;
      let i = this.rules.inline.delLDelim.exec(e);
      if (!i) return;
      if (!(i[1] || "") || !t || t === "*" || t === "_" || s > 0 && n[s - 1] === "_" || this.rules.inline.punctuation.test(t)) {
        let u = [...i[0]].length - 1, c, l, h = u, p = this.rules.inline.delRDelim, f = s + u;
        if (r < f) return;
        n = n.slice(-1 * e.length + u);
        let d = r - f;
        for (p.lastIndex = 0; (i = p.exec(n)) !== null && !(i.index > d); ) {
          if (c = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !c || (l = [...c].length, l !== u)) continue;
          if (i[3] || i[4]) {
            h += l;
            continue;
          }
          if (h -= l, h > 0) continue;
          l = Math.min(l, l + h);
          let P = [...i[0]][0].length, x = e.slice(0, u + i.index + P + l), L = x.slice(u, -u);
          return { type: "del", raw: x, text: L, tokens: this.lexer.inlineTokens(L) };
        }
      }
    }
    autolink(e) {
      if (e.charCodeAt(0) !== 60) return;
      let n = this.rules.inline.autolink.exec(e);
      if (n) {
        let t, s;
        return n[2] === "@" ? (t = n[1], s = "mailto:" + t) : (t = n[1], s = t), { type: "link", raw: n[0], text: t, href: s, autolink: true, tokens: [{ type: "text", raw: t, text: t }] };
      }
    }
    url(e) {
      let n;
      if (n = this.rules.inline.url.exec(e)) {
        let t, s;
        return n[2] === "@" ? (t = n[0], s = "mailto:" + t) : (t = n[0].slice(0, Ut(n[0])), n[1] === "www." ? s = "http://" + t : s = t), { type: "link", raw: t, text: t, href: s, autolink: true, tokens: [{ type: "text", raw: t, text: t }] };
      }
    }
    inlineText(e) {
      return dt(e, this.rules.inline.text, this.lexer.state.inRawBlock);
    }
  };
  function dt(a4, e, n) {
    let t = e.exec(a4);
    if (t) return { type: "text", raw: t[0], text: n ? t[0] : Wt(t[0]), escaped: n };
  }
  var q = class a2 {
    tokens;
    options;
    state;
    inlineQueue;
    tokenizer;
    #e;
    #t;
    #n = false;
    constructor(e) {
      this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || j, this.options.tokenizer = this.options.tokenizer || new w(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, linkEmitted: false, linkParenPossible: true, top: true, inBlockquote: false };
      let n = { other: O, block: Te.normal, inline: J.normal };
      this.options.pedantic ? (n.block = Te.pedantic, n.inline = J.pedantic) : this.options.gfm && (n.block = Te.gfm, this.options.breaks ? n.inline = J.breaks : n.inline = J.gfm), this.tokenizer.rules = n;
    }
    #r(e, n) {
      let t = e === this.#t ? this.#n : e.raw.endsWith(`
`);
      e.raw += (t ? "" : `
`) + n, this.#t = e, this.#n = n.length > 0 ? n.endsWith(`
`) : true;
    }
    static get rules() {
      return { block: Te, inline: J };
    }
    static lex(e, n) {
      return new a2(n).lex(e);
    }
    static lexInline(e, n) {
      let t = new a2(n);
      return e.includes("\r") && (e = e.replace(O.carriageReturn, `
`)), t.inlineTokens(e);
    }
    lex(e) {
      e = e.replace(O.carriageReturn, `
`), this.blockTokens(e, this.tokens);
      for (let n = 0; n < this.inlineQueue.length; n++) {
        let t = this.inlineQueue[n];
        this.state.inRawBlock = false, this.inlineTokens(t.src, t.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(e, n = [], t = false) {
      this.tokenizer.lexer = this;
      let s = this.state.lastToken;
      this.options.pedantic && (e = e.replace(O.tabCharGlobal, "    ").replace(O.spaceLine, ""));
      let r = false, i = 0, o = 1 / 0, u, c = this.options.gfm && !this.options.pedantic && this.tokenizer.paragraph === w.prototype.paragraph;
      for (; e; ) {
        if (e.length < o) o = e.length;
        else {
          this.#s(e.charCodeAt(0));
          break;
        }
        this.state.lastToken = n.at(-1);
        let l;
        if (this.options.extensions?.block?.some((p) => (l = p.call({ lexer: this }, e, n)) ? (e = e.substring(l.raw.length), n.push(l), r = false, true) : false)) continue;
        if (l = this.tokenizer.space(e)) {
          e = e.substring(l.raw.length);
          let p = n.at(-1);
          l.raw.length === 1 && p !== void 0 ? (p.raw += l.raw, p === this.#t && (this.#n = l.raw === `
`)) : (n.push(l), r = false);
          continue;
        }
        if (l = this.tokenizer.code(e)) {
          e = e.substring(l.raw.length);
          let p = n.at(-1);
          p?.type === "paragraph" || p?.type === "text" ? (this.#r(p, l.raw), p.text += `
` + l.text, this.inlineQueue.at(-1).src = p.text, r && l.raw.includes(`
`) && O.lheadingContInterrupt.test(l.raw) && (r = false)) : (n.push(l), r = false);
          continue;
        }
        if (l = this.tokenizer.fences(e)) {
          e = e.substring(l.raw.length), n.push(l), r = false;
          continue;
        }
        if (l = this.tokenizer.heading(e)) {
          e = e.substring(l.raw.length), n.push(l), r = false;
          continue;
        }
        if (l = this.tokenizer.hr(e)) {
          e = e.substring(l.raw.length), n.push(l), r = false;
          continue;
        }
        if (l = this.tokenizer.blockquote(e)) {
          e = e.substring(l.raw.length), n.push(l), r = false;
          continue;
        }
        if (l = this.tokenizer.list(e)) {
          e = e.substring(l.raw.length), n.push(l), r = false;
          continue;
        }
        if (l = this.tokenizer.html(e)) {
          e = e.substring(l.raw.length), n.push(l), r = false;
          continue;
        }
        if (l = this.tokenizer.def(e)) {
          e = e.substring(l.raw.length);
          let p = n.at(-1);
          p?.type === "paragraph" || p?.type === "text" ? (this.#r(p, l.raw), p.text += `
` + l.raw, this.inlineQueue.at(-1).src = p.text, r && l.raw.includes(`
`) && O.lheadingContInterrupt.test(l.raw) && (r = false)) : (this.tokens.links[l.tag] || (this.tokens.links[l.tag] = { href: l.href, title: l.title }), n.push(l), r = false);
          continue;
        }
        if (l = this.tokenizer.table(e)) {
          e = e.substring(l.raw.length), n.push(l), r = false;
          continue;
        }
        if (r && e.length < i && (r = false, i = 0), !r) {
          if (l = this.tokenizer.lheading(e)) {
            e = e.substring(l.raw.length), n.push(l), i = 0;
            continue;
          }
          this.state.lheadingTableStop ? (i = this.state.lheadingTableStop, this.state.lheadingTableStop = void 0) : i = 0;
        }
        let h = e;
        if (this.options.extensions?.startBlock) {
          let p = 1 / 0, f = e.slice(1), d;
          this.options.extensions.startBlock.forEach((P) => {
            d = P.call({ lexer: this }, f), typeof d == "number" && d >= 0 && (p = Math.min(p, d));
          }), p < 1 / 0 && p >= 0 && (h = e.substring(0, p + 1));
        }
        if (this.state.top && (l = this.tokenizer.paragraph(h))) {
          let p = n.at(-1);
          (t || p === u && c) && p?.type === "paragraph" ? (this.#r(p, l.raw), p.text += `
` + l.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = p.text, u = p) : (n.push(l), u = l), t = h.length !== e.length, e = e.substring(l.raw.length), r = false;
          continue;
        }
        if (l = this.tokenizer.text(e)) {
          e = e.substring(l.raw.length), e.indexOf(`
`, 1) !== -1 && (this.#e ??= !this.options.pedantic && this.tokenizer.lheading === w.prototype.lheading && this.tokenizer.space === w.prototype.space && this.tokenizer.code === w.prototype.code && this.tokenizer.hr === w.prototype.hr && this.tokenizer.list === w.prototype.list && this.tokenizer.html === w.prototype.html && this.tokenizer.def === w.prototype.def && this.tokenizer.table === w.prototype.table && this.tokenizer.text === w.prototype.text, this.#e && (r ? O.lheadingLineInterrupt.test(l.raw) && (r = false) : !O.lheadingStartBlocker.test(l.raw) && !O.lheadingLineInterrupt.test(l.raw) && (r = true)));
          let p = n.at(-1);
          p?.type === "text" ? (this.#r(p, l.raw), p.text += `
` + l.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = p.text) : n.push(l);
          continue;
        }
        if (e) {
          this.#s(e.charCodeAt(0));
          break;
        }
      }
      return this.state.top = true, this.state.rejectedTable = void 0, this.state.lastToken = s, n;
    }
    inline(e, n = []) {
      return this.inlineQueue.push({ src: e, tokens: n }), n;
    }
    #o(e) {
      if (!e.includes("[")) return false;
      let n = this.tokenizer.rules.inline.link;
      for (let t of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (n.test(t[0]) && e.charAt(t.index - 1) !== "!") return true;
      for (let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
        let s = t[0], r = s.lastIndexOf("[");
        if (!(s.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, xe(s.slice(r + 1, -1), this.options.pedantic))) && !(r > 1 && this.#o(s.slice(1, r - 1)))) return true;
      }
      return false;
    }
    inlineTokens(e, n = []) {
      this.tokenizer.lexer = this;
      let t = this.state.linkParenPossible;
      this.state.linkParenPossible = e.includes(")");
      try {
        return this.#l(e, n);
      } finally {
        this.state.linkParenPossible = t;
      }
    }
    #l(e, n) {
      let t = e.includes("*") || e.includes("_") || e.includes("~"), s = e.indexOf("<"), r = s !== -1 && e.indexOf("<", s + 1) !== -1 ? { src: e, currentSrc: e } : void 0, i = this.tokenizer.emStrong === w.prototype.emStrong && this.tokenizer.del === w.prototype.del, o = t || this.options.hooks?.emStrongMask || !i ? this.#c(e, r) : e;
      if (!t && !r) return this.#a(e, o, n, false);
      let u = t && i && !this.options.extensions?.inline?.length && this.tokenizer.escape === w.prototype.escape && this.tokenizer.tag === w.prototype.tag && this.tokenizer.link === w.prototype.link && this.tokenizer.reflink === w.prototype.reflink && this.tokenizer.codespan === w.prototype.codespan && this.tokenizer.br === w.prototype.br && this.tokenizer.autolink === w.prototype.autolink && this.tokenizer.url === w.prototype.url && this.tokenizer.inlineText === w.prototype.inlineText, c = this.tokenizer;
      Qt(c, t ? o : void 0, r);
      try {
        return this.#a(e, o, n, u, r);
      } finally {
        Kt(c);
      }
    }
    #i(e, n) {
      let t = e.at(-1);
      t?.type === "text" && !!t.escaped === this.state.inRawBlock ? (t.raw += n, t.text += n) : e.push({ type: "text", raw: n, text: n, escaped: this.state.inRawBlock });
    }
    #a(e, n, t, s, r) {
      let i = this.tokenizer.url === w.prototype.url && this.tokenizer.inlineText === w.prototype.inlineText && vt(this.tokenizer.rules.inline), o = e.length, u = i && e.includes("@") ? e.matchAll(i.bare) : void 0, c = u?.next().value, l = false, h = "", p = 1 / 0, f = -1;
      for (; e; ) {
        if (r && (r.currentSrc = e), e.length < p) p = e.length;
        else {
          this.#s(e.charCodeAt(0));
          break;
        }
        l || (h = ""), l = false;
        let d;
        if (this.options.extensions?.inline?.some((k) => (d = k.call({ lexer: this }, e, t)) ? (e = e.substring(d.raw.length), t.push(d), true) : false)) continue;
        if (d = this.tokenizer.escape(e)) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        if (d = this.tokenizer.tag(e)) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        if (d = this.tokenizer.link(e)) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        if (d = this.tokenizer.reflink(e, this.tokens.links)) {
          e = e.substring(d.raw.length);
          let k = t.at(-1);
          d.type === "text" && k?.type === "text" ? (k.raw += d.raw, k.text += d.text) : t.push(d);
          continue;
        }
        let P = s ? e[0] : "";
        if (P === "*" || P === "_") {
          let k = n.length - e.length;
          if (Me(this.tokenizer, n, P) <= k) {
            let m = 1;
            for (; m < e.length && e.charCodeAt(m) === P.charCodeAt(0); ) m++;
            this.#i(t, e.substring(0, m)), e = e.substring(m), h = P, l = true;
            continue;
          } else if (k >= f) {
            let m = false;
            if (P === "_" && u && !this.state.inLink) {
              for (; c && c.index + c[0].length <= k; ) c = u.next().value;
              m = !!c && c.index + c[1].length <= k;
            }
            if (!m) {
              let z = 1;
              for (; z < e.length && e.charCodeAt(z) === P.charCodeAt(0); ) z++;
              if (f = k + z, z > 2) {
                let b = Xt(this.tokenizer, n, P, k + z), R = z - b;
                if (R > 0) {
                  this.#i(t, e.slice(0, R)), e = e.slice(R), P !== "_" && (h = P), l = true;
                  continue;
                }
              }
            }
          }
        } else if (P === "~") {
          let k = n.length - e.length;
          if (Be(this.tokenizer, n) <= k) {
            let m = 1;
            for (; m < e.length && e.charCodeAt(m) === 126; ) m++;
            this.#i(t, e.substring(0, m)), e = e.substring(m), h = P, l = true;
            continue;
          }
        }
        if (d = this.tokenizer.emStrong(e, n, h)) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        if (d = this.tokenizer.codespan(e)) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        if (d = this.tokenizer.br(e)) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        if (d = this.tokenizer.del(e, n, h)) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        if (d = this.tokenizer.autolink(e)) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        let x = 1 / 0, L = 1 / 0;
        if (u && !this.state.inLink) {
          let k = o - e.length;
          for (; c && c.index + c[0].length <= k; ) c = u.next().value;
          c && (x = c.index + c[1].length - k, L = c.index + c[0].length - k);
        }
        if (!this.state.inLink && (!i || x <= 0 || i.urlStart.test(e)) && (d = this.tokenizer.url(e))) {
          e = e.substring(d.raw.length), t.push(d);
          continue;
        }
        let $ = e;
        if (this.options.extensions?.startInline) {
          let k = 1 / 0, E = e.slice(1), m;
          this.options.extensions.startInline.forEach((z) => {
            m = z.call({ lexer: this }, E), typeof m == "number" && m >= 0 && (k = Math.min(k, m));
          }), k < 1 / 0 && k >= 0 && ($ = e.substring(0, k + 1));
        }
        if (x > 0 && L < $.length && ($ = $.slice(0, x)), d = i ? dt($, i.text, this.state.inRawBlock) : this.tokenizer.inlineText($), d) {
          if (e = e.substring(d.raw.length), d.raw.slice(-1) !== "_") {
            let E = d.raw, m = E.charCodeAt(E.length - 1);
            h = m >= 56320 && m <= 57343 && E.length >= 2 && E.charCodeAt(E.length - 2) >= 55296 && E.charCodeAt(E.length - 2) <= 56319 ? E.slice(-2) : E.slice(-1);
          }
          l = true;
          let k = t.at(-1);
          k?.type === "text" ? (k.raw += d.raw, k.text += d.text) : t.push(d);
          continue;
        }
        if (e) {
          this.#s(e.charCodeAt(0));
          break;
        }
      }
      return t;
    }
    #u(e, n, t) {
      let { blockSkip: s, tag: r, autolink: i } = this.tokenizer.rules.inline, o = r === Ne, u = i === ht, c = t && e !== n, l = "", h = 0, p;
      for (s.lastIndex = 0; p = s.exec(e); ) {
        let f = p.index + (p[2] ? p[2].length : 0), d = p.index + p[0].length;
        if (e.charAt(f) === "<") {
          let P = !o || !t || we(t, f), x = !u || !t || p[0] !== "<" || c && (t.lastGt ??= n.lastIndexOf(">")) > f;
          if (!P && !x) {
            s.lastIndex = f + 1;
            continue;
          }
          let L = n.slice(f), $ = P && r.exec(L) || x && i.exec(L);
          if (!$) {
            s.lastIndex = f + 1;
            continue;
          }
          d = f + $[0].length, s.lastIndex = d;
        }
        l += e.slice(h, f) + "[" + "a".repeat(d - f - 2) + "]", h = d;
      }
      return l + e.slice(h);
    }
    #c(e, n) {
      let t = e;
      if (this.tokens.links && e.includes("[")) {
        let s = this.tokenizer.rules.inline.reflinkSearch, r = (i) => {
          let o = i.lastIndexOf("[");
          if (!Object.hasOwn(this.tokens.links, xe(i.slice(o + 1, -1), this.options.pedantic))) return i;
          if (o > 1 && i.charAt(0) !== "!") {
            let u = i.slice(1, o - 1);
            if (this.#o(u)) return "[" + u.replace(s, r) + "][" + "a".repeat(i.length - o - 2) + "]";
          }
          return "[" + "a".repeat(i.length - 2) + "]";
        };
        t = t.replace(s, r);
      }
      return t = t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (s, r, i) => i ? "+".repeat(s.length) : r ? r + s.slice(r.length, -r.length).replaceAll("`", "+") + r : s), t = this.#u(t, e, n), t = this.options.hooks?.emStrongMask?.call({ lexer: this }, t) ?? t, t;
    }
    #s(e) {
      let n = "Infinite loop on byte: " + e;
      if (this.options.silent) console.error(n);
      else throw new Error(n);
    }
  };
  function ft(a4, e = false) {
    let n;
    for (let t = 0; t < a4.length; t++) {
      let s = a4[t], r = s;
      if (s.type === "codespan" || s.type === "escape" || e && s.type === "text") {
        let i = D(s.text, true);
        i !== s.text && (r = { ...s, text: i });
      } else if (s.type === "link" && s.autolink) {
        let i = D(s.text, true), o = s.tokens, u = o && (o.length === 1 && o[0].type === "text" && o[0].text === s.text ? i !== s.text ? [{ ...o[0], text: i }] : o : ft(o, true));
        (i !== s.text || u !== o) && (r = u !== o ? { ...s, text: i, tokens: u } : { ...s, text: i });
      } else if ("tokens" in s && s.tokens) {
        let i = ft(s.tokens, e);
        i !== s.tokens && (r = { ...s, tokens: i });
      }
      r !== s ? (n || (n = a4.slice(0, t)), n.push(r)) : n && n.push(s);
    }
    return n || a4;
  }
  var K = class {
    options;
    parser;
    constructor(e) {
      this.options = e || j;
    }
    space(e) {
      return "";
    }
    code({ text: e, lang: n, escaped: t }) {
      let s = (n || "").trim().match(O.notSpaceStart)?.[0], r = e ? e.replace(O.endingNewline, "") + `
` : "";
      return s ? '<pre><code class="language-' + D(s) + '">' + (t ? r : D(r, true)) + `</code></pre>
` : "<pre><code>" + (t ? r : D(r, true)) + `</code></pre>
`;
    }
    blockquote({ tokens: e }) {
      return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
    }
    html({ text: e }) {
      return e;
    }
    def(e) {
      return "";
    }
    heading({ tokens: e, depth: n }) {
      return `<h${n}>${this.parser.parseInline(e)}</h${n}>
`;
    }
    hr(e) {
      return `<hr>
`;
    }
    list(e) {
      let n = e.ordered, t = e.start, s = "";
      for (let o = 0; o < e.items.length; o++) {
        let u = e.items[o];
        s += this.listitem(u);
      }
      let r = n ? "ol" : "ul", i = n && t !== 1 ? ' start="' + t + '"' : "";
      return "<" + r + i + `>
` + s + "</" + r + `>
`;
    }
    listitem(e) {
      return `<li>${this.parser.parse(e.tokens)}</li>
`;
    }
    checkbox({ checked: e }) {
      return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
    }
    paragraph({ tokens: e }) {
      return `<p>${this.parser.parseInline(e)}</p>
`;
    }
    table(e) {
      let n = "", t = "";
      for (let r = 0; r < e.header.length; r++) t += this.tablecell(e.header[r]);
      n += this.tablerow({ text: t });
      let s = "";
      for (let r = 0; r < e.rows.length; r++) {
        let i = e.rows[r];
        t = "";
        for (let o = 0; o < i.length; o++) t += this.tablecell(i[o]);
        s += this.tablerow({ text: t });
      }
      return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + n + `</thead>
` + s + `</table>
`;
    }
    tablerow({ text: e }) {
      return `<tr>
${e}</tr>
`;
    }
    tablecell(e) {
      let n = this.parser.parseInline(e.tokens), t = e.header ? "th" : "td";
      return (e.align ? `<${t} align="${e.align}">` : `<${t}>`) + n + `</${t}>
`;
    }
    strong({ tokens: e }) {
      return `<strong>${this.parser.parseInline(e)}</strong>`;
    }
    em({ tokens: e }) {
      return `<em>${this.parser.parseInline(e)}</em>`;
    }
    codespan({ text: e }) {
      return `<code>${D(e, true)}</code>`;
    }
    br(e) {
      return "<br>";
    }
    del({ tokens: e }) {
      return `<del>${this.parser.parseInline(e)}</del>`;
    }
    link({ href: e, title: n, text: t, tokens: s, autolink: r }) {
      let i = r ? D(t, true) : this.parser.parseInline(s), o = it(e);
      if (o === null) return i;
      e = D(o, r);
      let u = '<a href="' + e + '"';
      return n && (u += ' title="' + D(n) + '"'), u += ">" + i + "</a>", u;
    }
    image({ href: e, title: n, text: t, tokens: s }) {
      s && (t = this.parser.parseInline(ft(s), this.parser.textRenderer));
      let r = it(e);
      if (r === null) return D(t);
      e = r;
      let i = `<img src="${D(e)}" alt="${D(t)}"`;
      return n && (i += ` title="${D(n)}"`), i += ">", i;
    }
    text(e) {
      return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : D(e.text);
    }
  };
  var Y = class {
    parser;
    strong({ text: e, tokens: n }) {
      return n ? this.parser.parseInline(n, this) : e;
    }
    em({ text: e, tokens: n }) {
      return n ? this.parser.parseInline(n, this) : e;
    }
    codespan({ text: e }) {
      return e;
    }
    del({ text: e, tokens: n }) {
      return n ? this.parser.parseInline(n, this) : e;
    }
    html({ text: e }) {
      return e;
    }
    text({ text: e }) {
      return e;
    }
    link({ text: e, tokens: n }) {
      return n ? this.parser.parseInline(n, this) : e;
    }
    image({ text: e, tokens: n }) {
      return n ? this.parser.parseInline(n, this) : e;
    }
    br() {
      return `
`;
    }
    checkbox({ raw: e }) {
      return e;
    }
  };
  var H = class a3 {
    options;
    renderer;
    textRenderer;
    constructor(e) {
      this.options = e || j, this.options.renderer = this.options.renderer || new K(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Y(), this.textRenderer.parser = this;
    }
    static parse(e, n) {
      return new a3(n).parse(e);
    }
    static parseInline(e, n) {
      return new a3(n).parseInline(e);
    }
    parse(e) {
      this.renderer.parser = this;
      let n = "";
      for (let t = 0; t < e.length; t++) {
        let s = e[t], r = this.options.extensions?.renderers;
        if (r && Object.hasOwn(r, s.type) && r[s.type]) {
          let o = s, u = r[o.type].call({ parser: this }, o);
          if (u !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "checkbox", "html", "def", "paragraph", "text"].includes(o.type)) {
            n += u === false ? "" : u ?? "";
            continue;
          }
        }
        let i = s;
        switch (i.type) {
          case "space": {
            n += this.renderer.space(i);
            break;
          }
          case "hr": {
            n += this.renderer.hr(i);
            break;
          }
          case "heading": {
            n += this.renderer.heading(i);
            break;
          }
          case "code": {
            n += this.renderer.code(i);
            break;
          }
          case "table": {
            n += this.renderer.table(i);
            break;
          }
          case "blockquote": {
            n += this.renderer.blockquote(i);
            break;
          }
          case "list": {
            n += this.renderer.list(i);
            break;
          }
          case "checkbox": {
            n += this.renderer.checkbox(i);
            break;
          }
          case "html": {
            n += this.renderer.html(i);
            break;
          }
          case "def": {
            n += this.renderer.def(i);
            break;
          }
          case "paragraph": {
            n += this.renderer.paragraph(i);
            break;
          }
          case "text": {
            n += this.renderer.text(i);
            break;
          }
          default: {
            let o = 'Token with "' + i.type + '" type was not found.';
            if (this.options.silent) return console.error(o), "";
            throw new Error(o);
          }
        }
      }
      return n;
    }
    parseInline(e, n = this.renderer) {
      n.parser = this;
      let t = "";
      for (let s = 0; s < e.length; s++) {
        let r = e[s], i = this.options.extensions?.renderers;
        if (i && Object.hasOwn(i, r.type) && i[r.type]) {
          let u = i[r.type].call({ parser: this }, r);
          if (u !== false || !["escape", "html", "link", "image", "checkbox", "strong", "em", "codespan", "br", "del", "text"].includes(r.type)) {
            t += u === false ? "" : u ?? "";
            continue;
          }
        }
        let o = r;
        switch (o.type) {
          case "escape": {
            t += n.text(o);
            break;
          }
          case "html": {
            t += n.html(o);
            break;
          }
          case "link": {
            t += n.link(o);
            break;
          }
          case "image": {
            t += n.image(o);
            break;
          }
          case "checkbox": {
            t += n.checkbox(o);
            break;
          }
          case "strong": {
            t += n.strong(o);
            break;
          }
          case "em": {
            t += n.em(o);
            break;
          }
          case "codespan": {
            t += n.codespan(o);
            break;
          }
          case "br": {
            t += n.br(o);
            break;
          }
          case "del": {
            t += n.del(o);
            break;
          }
          case "text": {
            t += n.text(o);
            break;
          }
          default: {
            let u = 'Token with "' + o.type + '" type was not found.';
            if (this.options.silent) return console.error(u), "";
            throw new Error(u);
          }
        }
      }
      return t;
    }
  };
  var Z = class {
    options;
    block;
    constructor(e) {
      this.options = e || j;
    }
    static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
    static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
    preprocess(e) {
      return e;
    }
    postprocess(e) {
      return e;
    }
    processAllTokens(e) {
      return e;
    }
    emStrongMask(e) {
      return e;
    }
    provideLexer(e = this.block) {
      return e ? q.lex : q.lexInline;
    }
    provideParser(e = this.block) {
      return e ? H.parse : H.parseInline;
    }
  };
  var gr = /* @__PURE__ */ new Set(["options", "parser"]);
  var kr = /* @__PURE__ */ new Set(["options", "rules", "lexer"]);
  var mr = /* @__PURE__ */ new Set(["options", "block"]);
  function ne(a4, e) {
    if (Array.isArray(e)) for (let n = 0; n < e.length; n++) a4.push(e[n]);
    else a4.push(e);
  }
  var Pe = class {
    #e = 0;
    defaults = fe();
    options = this.setOptions;
    parse = this.#t(true);
    parseInline = this.#t(false);
    Parser = H;
    Renderer = K;
    TextRenderer = Y;
    Lexer = q;
    Tokenizer = w;
    Hooks = Z;
    constructor(...e) {
      this.use(...e);
    }
    walkTokens(e, n) {
      return this.walkTokensWithExtensions(e, n, this.defaults.extensions);
    }
    walkTokensWithExtensions(e, n, t) {
      let s = [];
      for (let r of e) switch (ne(s, n.call(this, r)), r.type) {
        case "table": {
          let i = r;
          for (let o of i.header) ne(s, this.walkTokensWithExtensions(o.tokens, n, t));
          for (let o of i.rows) for (let u of o) ne(s, this.walkTokensWithExtensions(u.tokens, n, t));
          break;
        }
        case "list": {
          let i = r;
          ne(s, this.walkTokensWithExtensions(i.items, n, t));
          break;
        }
        default: {
          let i = r, o = t?.childTokens && Object.hasOwn(t.childTokens, i.type) ? t.childTokens[i.type] : void 0;
          o ? o.forEach((u) => {
            if (i[u]) {
              let c = i[u].flat(1 / 0);
              ne(s, this.walkTokensWithExtensions(c, n, t));
            }
          }) : i.tokens && ne(s, this.walkTokensWithExtensions(i.tokens, n, t));
        }
      }
      return s;
    }
    use(...e) {
      let n = this.defaults.extensions || { renderers: /* @__PURE__ */ Object.create(null), childTokens: /* @__PURE__ */ Object.create(null) };
      return e.forEach((t) => {
        let s = { ...t };
        if (s.async = this.defaults.async || s.async || false, t.extensions && (t.extensions.forEach((r) => {
          if (!r.name) throw new Error("extension name required");
          if ("renderer" in r && r.renderer) {
            let i = r.renderer, o = n.renderers[r.name];
            o ? n.renderers[r.name] = function(...u) {
              let c = i.apply(this, u);
              return c === false && (c = o.apply(this, u)), c;
            } : n.renderers[r.name] = i;
          }
          if ("tokenizer" in r && r.tokenizer) {
            if (!r.level || r.level !== "block" && r.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            let i = n[r.level];
            i ? i.unshift(r.tokenizer) : n[r.level] = [r.tokenizer], r.start && (r.level === "block" ? n.startBlock ? n.startBlock.push(r.start) : n.startBlock = [r.start] : r.level === "inline" && (n.startInline ? n.startInline.push(r.start) : n.startInline = [r.start]));
          }
          "childTokens" in r && r.childTokens && (n.childTokens[r.name] = r.childTokens);
        }), s.extensions = n), t.renderer) {
          let r = this.defaults.renderer || new K(this.defaults);
          for (let i in t.renderer) {
            if (!(i in r) || i in Object.prototype) throw new Error(`renderer '${i}' does not exist`);
            if (gr.has(i)) continue;
            let o = i, u = t.renderer[o];
            if (u === void 0) continue;
            let c = r[o];
            r[o] = (...l) => {
              let h = u.apply(r, l);
              return h === false && (h = c.apply(r, l)), h === false ? "" : h ?? "";
            };
          }
          s.renderer = r;
        }
        if (t.tokenizer) {
          let r = this.defaults.tokenizer || new w(this.defaults);
          for (let i in t.tokenizer) {
            if (!(i in r) || i in Object.prototype) throw new Error(`tokenizer '${i}' does not exist`);
            if (kr.has(i)) continue;
            let o = i, u = t.tokenizer[o];
            if (u === void 0) continue;
            let c = r[o];
            r[o] = (...l) => {
              let h = u.apply(r, l);
              return h === false && (h = c.apply(r, l)), h;
            };
          }
          s.tokenizer = r;
        }
        if (t.hooks) {
          let r = this.defaults.hooks || new Z();
          for (let i in t.hooks) {
            if (!(i in r) || i in Object.prototype) throw new Error(`hook '${i}' does not exist`);
            if (mr.has(i)) continue;
            let o = i, u = t.hooks[o];
            if (u === void 0) continue;
            let c = r[o];
            if (Z.passThroughHooks.has(i)) {
              let l = Z.passThroughHooksRespectAsync.has(i);
              r[o] = function(h) {
                let p = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? this.lexer?.options?.hooks : void 0 : void 0) ?? r;
                if (l && p.options.async) return (async () => {
                  let d = await u.call(p, h);
                  return c.call(p, d);
                })();
                let f = u.call(p, h);
                return c.call(p, f);
              };
            } else r[o] = function(...l) {
              let h = this && typeof this == "object" && this.options ? this : r;
              if (h.options.async) return (async () => {
                let f = await u.apply(h, l);
                return f === false && (f = await c.apply(h, l)), f;
              })();
              let p = u.apply(h, l);
              return p === false && (p = c.apply(h, l)), p;
            };
          }
          s.hooks = r;
        }
        if (t.walkTokens) {
          let r = this.defaults.walkTokens, i = t.walkTokens;
          s.walkTokens = function(o) {
            let u = [];
            return ne(u, i.call(this, o)), r && ne(u, r.call(this, o)), u;
          };
        }
        this.defaults = { ...this.defaults, ...s };
      }), this;
    }
    setOptions(e) {
      return this.defaults = { ...this.defaults, ...e }, this;
    }
    lexer(e, n) {
      return q.lex(e, n ?? this.defaults);
    }
    parser(e, n) {
      return H.parse(e, n ?? this.defaults);
    }
    #t(e) {
      return (t, s) => {
        let r = { ...s }, i = { ...this.defaults, ...r }, o = this.#n(!!i.silent, !!i.async);
        if (this.defaults.async === true && r.async === false) return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof t > "u" || t === null) return o(new Error("marked(): input parameter is undefined or null"));
        if (typeof t != "string") return o(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
        if (i.hooks && ((i.async || this.#e || i.hooks !== this.defaults.hooks) && Object.getPrototypeOf(i.hooks) === Z.prototype && (i.hooks = Object.assign(Object.create(Z.prototype), i.hooks)), i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
          let c = i.hooks ? await i.hooks.preprocess(t) : t, h = await (i.hooks ? await i.hooks.provideLexer(e) : e ? q.lex : q.lexInline)(c, i), p = i.hooks ? await i.hooks.processAllTokens(h) : h;
          i.walkTokens && await Promise.all(this.walkTokensWithExtensions(p, i.walkTokens, i.extensions));
          let d = await (i.hooks ? await i.hooks.provideParser(e) : e ? H.parse : H.parseInline)(p, i);
          return i.hooks ? await i.hooks.postprocess(d) : d;
        })().catch(o);
        let u = i.hooks;
        try {
          u && (this.#e++, t = u.preprocess(t));
          let l = (i.hooks ? i.hooks.provideLexer(e) : e ? q.lex : q.lexInline)(t, i);
          i.hooks && (l = i.hooks.processAllTokens(l)), i.walkTokens && this.walkTokensWithExtensions(l, i.walkTokens, i.extensions);
          let p = (i.hooks ? i.hooks.provideParser(e) : e ? H.parse : H.parseInline)(l, i);
          return i.hooks && (p = i.hooks.postprocess(p)), p;
        } catch (c) {
          return o(c);
        } finally {
          u && this.#e--;
        }
      };
    }
    #n(e, n) {
      return (t) => {
        let s = t instanceof Error ? t : new Error(String(t)), r = s.message + `
Please report this to https://github.com/markedjs/marked.`;
        if (e) {
          let i = "<p>An error occurred:</p><pre>" + D(r, true) + "</pre>";
          return n ? Promise.resolve(i) : i;
        }
        try {
          s.message = r;
        } catch {
        }
        if (n) return Promise.reject(s);
        throw s;
      };
    }
  };
  var ce = new Pe();
  function _(a4, e) {
    return ce.parse(a4, e);
  }
  function xr(a4, e) {
    return ce.parseInline(a4, e);
  }
  _.options = _.setOptions = function(a4) {
    return ce.setOptions(a4), _.defaults = ce.defaults, Ue(_.defaults), _;
  };
  _.getDefaults = fe;
  _.defaults = j;
  function br(...a4) {
    return ce.use(...a4), _.defaults = ce.defaults, Ue(_.defaults), _;
  }
  _.use = br;
  _.walkTokens = function(a4, e) {
    return ce.walkTokens(a4, e);
  };
  _.parseInline = xr;
  _.Parser = H;
  _.parser = H.parse;
  _.Renderer = K;
  _.TextRenderer = Y;
  _.Lexer = q;
  _.lexer = q.lex;
  _.Tokenizer = w;
  _.Hooks = Z;
  _.parse = _;
  var cs = _.options;
  var ps = _.setOptions;
  var hs = _.walkTokens;
  var ds = _.parseInline;
  var gs = H.parse;
  var ks = q.lex;

  // node_modules/dompurify/dist/purify.es.mjs
  function _OverloadYield(e, d) {
    this.v = e, this.k = d;
  }
  function _arrayLikeToArray(r, a4) {
    (null == a4 || a4 > r.length) && (a4 = r.length);
    for (var e = 0, n = Array(a4); e < a4; e++) n[e] = r[e];
    return n;
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
    if (null != t) {
      var e, n, i, a4, o = [], u = true, f = false;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          u = false;
        } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
      } catch (r2) {
        f = true, n = r2;
      } finally {
        try {
          if (!u && null != (a4 = t.return) && (a4 = a4.call(t), Object(a4) !== a4)) return;
        } finally {
          if (f) throw n;
        }
      }
      return o;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _slicedToArray(r, e) {
    return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _unsupportedIterableToArray(r, a4) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a4);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a4) : void 0;
    }
  }
  function AsyncGenerator(e) {
    var t, n;
    function resume(t2, n2) {
      try {
        var r = e[t2](n2), o = r.value, u = o instanceof _OverloadYield;
        Promise.resolve(u ? o.v : o).then(function(n3) {
          if (u) {
            var i = "return" === t2 && o.k ? t2 : "next";
            if (!o.k || n3.done) return resume(i, n3);
            n3 = e[i](n3).value;
          }
          settle(!!r.done, n3);
        }, function(e2) {
          resume("throw", e2);
        });
      } catch (e2) {
        settle(2, e2);
      }
    }
    function settle(e2, r) {
      2 === e2 ? t.reject(r) : t.resolve({
        value: r,
        done: e2
      }), (t = t.next) ? resume(t.key, t.arg) : n = null;
    }
    this._invoke = function(e2, r) {
      return new Promise(function(o, u) {
        var i = {
          key: e2,
          arg: r,
          resolve: o,
          reject: u,
          next: null
        };
        n ? n = n.next = i : (t = n = i, resume(e2, r));
      });
    }, "function" != typeof e.return && (this.return = void 0);
  }
  AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
    return this;
  }, AsyncGenerator.prototype.next = function(e) {
    return this._invoke("next", e);
  }, AsyncGenerator.prototype.throw = function(e) {
    return this._invoke("throw", e);
  }, AsyncGenerator.prototype.return = function(e) {
    return this._invoke("return", e);
  };
  var entries = Object.entries;
  var objectKeys = Object.keys;
  var setPrototypeOf = Object.setPrototypeOf;
  var getPrototypeOf = Object.getPrototypeOf;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var freeze = Object.freeze;
  var seal = Object.seal;
  var create = Object.create;
  var apply = Reflect.apply;
  var construct = Reflect.construct;
  var NODE_TYPE = {
    element: 1,
    text: 3,
    processingInstruction: 7,
    comment: 8,
    document: 9,
    documentFragment: 11
  };
  var arrayForEach = unapply(Array.prototype.forEach);
  var arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
  var arrayPop = unapply(Array.prototype.pop);
  var arrayPush = unapply(Array.prototype.push);
  var arraySlice = unapply(Array.prototype.slice);
  var arraySplice = unapply(Array.prototype.splice);
  var arrayIsArray = Array.isArray;
  var setCreate = unconstruct(Set);
  var setAdd = unapply(Set.prototype.add);
  var setHas = unapply(Set.prototype.has);
  var setDelete = unapply(Set.prototype.delete);
  var mapCreate = unconstruct(Map);
  var mapGet = unapply(Map.prototype.get);
  var mapSet = unapply(Map.prototype.set);
  var stringToLowerCase = unapply(String.prototype.toLowerCase);
  var stringToString = unapply(String.prototype.toString);
  var stringMatch = unapply(String.prototype.match);
  var stringReplace = unapply(String.prototype.replace);
  var stringIndexOf = unapply(String.prototype.indexOf);
  var stringTrim = unapply(String.prototype.trim);
  var numberToString = unapply(Number.prototype.toString);
  var booleanToString = unapply(Boolean.prototype.toString);
  var bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
  var symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
  var objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
  var objectToString = unapply(Object.prototype.toString);
  var regExpTestRaw = RegExp.prototype.test;
  var regExpTest = function regExpTest2(regExp, value) {
    if (regExp instanceof RegExp) regExp.lastIndex = 0;
    return apply(regExpTestRaw, regExp, [value]);
  };
  var typeErrorCreate = unconstruct(TypeError);
  function unapply(func) {
    return function(thisArg) {
      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) args[_key - 1] = arguments[_key];
      return apply(func, thisArg, args);
    };
  }
  function unconstruct(Func) {
    return function() {
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) args[_key2] = arguments[_key2];
      return construct(Func, args);
    };
  }
  function addToSet(set, array) {
    let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
    setPrototypeOf(set, null);
    if (!arrayIsArray(array)) return set;
    let l = array.length;
    while (l--) {
      const element = array[l];
      set[typeof element === "string" ? transformCaseFunc(element) : element] = true;
    }
    return set;
  }
  function cleanArray(array) {
    const copy = [];
    for (let index = 0; index < array.length; index++) copy[index] = objectHasOwnProperty(array, index) ? array[index] : null;
    return copy;
  }
  function clone(object) {
    const newObject = create(null);
    for (const _ref of entries(object)) {
      var _ref2 = _slicedToArray(_ref, 2);
      const property = _ref2[0];
      const value = _ref2[1];
      if (arrayIsArray(value)) newObject[property] = cleanArray(value);
      else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
      else newObject[property] = value;
    }
    return newObject;
  }
  function cloneSet(set) {
    const newSet = create(null);
    const keys = objectKeys(set);
    let l = keys.length;
    while (l--) newSet[keys[l]] = set[keys[l]];
    return newSet;
  }
  function stringifyValue(value) {
    switch (typeof value) {
      case "string":
        return value;
      case "number":
        return numberToString(value);
      case "boolean":
        return booleanToString(value);
      case "bigint":
        return bigintToString ? bigintToString(value) : "0";
      case "symbol":
        return symbolToString ? symbolToString(value) : "Symbol()";
      case "undefined":
        return objectToString(value);
      case "function":
      case "object": {
        if (value === null) return objectToString(value);
        const valueAsRecord = value;
        const valueToString = lookupGetter(valueAsRecord, "toString");
        if (typeof valueToString === "function") {
          const stringified = valueToString(valueAsRecord);
          return typeof stringified === "string" ? stringified : objectToString(stringified);
        }
        return objectToString(value);
      }
      default:
        return objectToString(value);
    }
  }
  function lookupGetter(object, prop) {
    while (object !== null) {
      const desc = getOwnPropertyDescriptor(object, prop);
      if (desc) {
        if (desc.get) return unapply(desc.get);
        if (typeof desc.value === "function") return unapply(desc.value);
      }
      object = getPrototypeOf(object);
    }
    function fallbackValue() {
      return null;
    }
    return fallbackValue;
  }
  function lookupAccessor(object, prop) {
    while (object !== null) {
      const desc = getOwnPropertyDescriptor(object, prop);
      if (desc) return desc.get ? unapply(desc.get) : null;
      object = getPrototypeOf(object);
    }
    return null;
  }
  function isRegex(value) {
    if (!value) return false;
    try {
      regExpTest(value, "");
      return true;
    } catch (_unused) {
      return false;
    }
  }
  var html$1 = freeze([
    "a",
    "abbr",
    "acronym",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "bdi",
    "bdo",
    "big",
    "blink",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "center",
    "cite",
    "code",
    "col",
    "colgroup",
    "content",
    "data",
    "datalist",
    "dd",
    "decorator",
    "del",
    "details",
    "dfn",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "element",
    "em",
    "fieldset",
    "figcaption",
    "figure",
    "font",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "img",
    "input",
    "ins",
    "kbd",
    "label",
    "legend",
    "li",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meter",
    "nav",
    "nobr",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "search",
    "section",
    "select",
    "shadow",
    "slot",
    "small",
    "source",
    "spacer",
    "span",
    "strike",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "template",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "track",
    "tt",
    "u",
    "ul",
    "var",
    "video",
    "wbr"
  ]);
  var svg$1 = freeze([
    "svg",
    "a",
    "altglyph",
    "altglyphdef",
    "altglyphitem",
    "animatecolor",
    "animatemotion",
    "animatetransform",
    "circle",
    "clippath",
    "defs",
    "desc",
    "ellipse",
    "filter",
    "font",
    "g",
    "glyph",
    "glyphref",
    "hkern",
    "image",
    "line",
    "lineargradient",
    "marker",
    "mask",
    "metadata",
    "mpath",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialgradient",
    "rect",
    "stop",
    "style",
    "switch",
    "symbol",
    "text",
    "textpath",
    "title",
    "tref",
    "tspan",
    "view",
    "vkern"
  ]);
  var svgFilters = freeze([
    "feBlend",
    "feColorMatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feDropShadow",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence"
  ]);
  var svgDisallowed = freeze([
    "animate",
    "color-profile",
    "cursor",
    "discard",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "foreignobject",
    "hatch",
    "hatchpath",
    "mesh",
    "meshgradient",
    "meshpatch",
    "meshrow",
    "missing-glyph",
    "script",
    "set",
    "solidcolor",
    "unknown",
    "use"
  ]);
  var mathMl$1 = freeze([
    "math",
    "menclose",
    "merror",
    "mfenced",
    "mfrac",
    "mglyph",
    "mi",
    "mlabeledtr",
    "mmultiscripts",
    "mn",
    "mo",
    "mover",
    "mpadded",
    "mphantom",
    "mroot",
    "mrow",
    "ms",
    "mspace",
    "msqrt",
    "mstyle",
    "msub",
    "msup",
    "msubsup",
    "mtable",
    "mtd",
    "mtext",
    "mtr",
    "munder",
    "munderover",
    "mprescripts"
  ]);
  var mathMlDisallowed = freeze([
    "maction",
    "maligngroup",
    "malignmark",
    "mlongdiv",
    "mscarries",
    "mscarry",
    "msgroup",
    "mstack",
    "msline",
    "msrow",
    "semantics",
    "annotation",
    "annotation-xml",
    "none"
  ]);
  var text = freeze(["#text"]);
  var html = freeze([
    "accept",
    "action",
    "align",
    "alt",
    "autocapitalize",
    "autocomplete",
    "autopictureinpicture",
    "autoplay",
    "background",
    "bgcolor",
    "border",
    "capture",
    "cellpadding",
    "cellspacing",
    "checked",
    "cite",
    "class",
    "clear",
    "color",
    "cols",
    "colspan",
    "command",
    "commandfor",
    "controls",
    "controlslist",
    "coords",
    "crossorigin",
    "datetime",
    "decoding",
    "default",
    "dir",
    "disabled",
    "disablepictureinpicture",
    "disableremoteplayback",
    "download",
    "draggable",
    "enctype",
    "enterkeyhint",
    "exportparts",
    "face",
    "for",
    "headers",
    "height",
    "hidden",
    "high",
    "href",
    "hreflang",
    "id",
    "inert",
    "inputmode",
    "integrity",
    "ismap",
    "kind",
    "label",
    "lang",
    "list",
    "loading",
    "loop",
    "low",
    "max",
    "maxlength",
    "media",
    "method",
    "min",
    "minlength",
    "multiple",
    "muted",
    "name",
    "nonce",
    "noshade",
    "novalidate",
    "nowrap",
    "open",
    "optimum",
    "part",
    "pattern",
    "placeholder",
    "playsinline",
    "popover",
    "popovertarget",
    "popovertargetaction",
    "poster",
    "preload",
    "pubdate",
    "radiogroup",
    "readonly",
    "rel",
    "required",
    "rev",
    "reversed",
    "role",
    "rows",
    "rowspan",
    "spellcheck",
    "scope",
    "selected",
    "shape",
    "size",
    "sizes",
    "slot",
    "span",
    "srclang",
    "start",
    "src",
    "srcset",
    "step",
    "style",
    "summary",
    "tabindex",
    "title",
    "translate",
    "type",
    "usemap",
    "valign",
    "value",
    "width",
    "wrap",
    "xmlns"
  ]);
  var svg = freeze([
    "accent-height",
    "accumulate",
    "additive",
    "alignment-baseline",
    "amplitude",
    "ascent",
    "attributename",
    "attributetype",
    "azimuth",
    "basefrequency",
    "baseline-shift",
    "begin",
    "bias",
    "by",
    "class",
    "clip",
    "clippathunits",
    "clip-path",
    "clip-rule",
    "color",
    "color-interpolation",
    "color-interpolation-filters",
    "color-profile",
    "color-rendering",
    "cx",
    "cy",
    "d",
    "dx",
    "dy",
    "diffuseconstant",
    "direction",
    "display",
    "divisor",
    "dominant-baseline",
    "dur",
    "edgemode",
    "elevation",
    "end",
    "exponent",
    "fill",
    "fill-opacity",
    "fill-rule",
    "filter",
    "filterunits",
    "flood-color",
    "flood-opacity",
    "font-family",
    "font-size",
    "font-size-adjust",
    "font-stretch",
    "font-style",
    "font-variant",
    "font-weight",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyph-name",
    "glyphref",
    "gradientunits",
    "gradienttransform",
    "height",
    "href",
    "id",
    "image-rendering",
    "in",
    "in2",
    "intercept",
    "k",
    "k1",
    "k2",
    "k3",
    "k4",
    "kerning",
    "keypoints",
    "keysplines",
    "keytimes",
    "lang",
    "lengthadjust",
    "letter-spacing",
    "kernelmatrix",
    "kernelunitlength",
    "lighting-color",
    "local",
    "marker-end",
    "marker-mid",
    "marker-start",
    "markerheight",
    "markerunits",
    "markerwidth",
    "maskcontentunits",
    "maskunits",
    "max",
    "mask",
    "mask-type",
    "media",
    "method",
    "mode",
    "min",
    "name",
    "numoctaves",
    "offset",
    "operator",
    "opacity",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "paint-order",
    "path",
    "pathlength",
    "patterncontentunits",
    "patterntransform",
    "patternunits",
    "pointer-events",
    "points",
    "preservealpha",
    "preserveaspectratio",
    "primitiveunits",
    "r",
    "rx",
    "ry",
    "radius",
    "refx",
    "refy",
    "repeatcount",
    "repeatdur",
    "restart",
    "result",
    "rotate",
    "scale",
    "seed",
    "shape-rendering",
    "slope",
    "specularconstant",
    "specularexponent",
    "spreadmethod",
    "startoffset",
    "stddeviation",
    "stitchtiles",
    "stop-color",
    "stop-opacity",
    "stroke-dasharray",
    "stroke-dashoffset",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-opacity",
    "stroke",
    "stroke-width",
    "style",
    "surfacescale",
    "systemlanguage",
    "tabindex",
    "tablevalues",
    "targetx",
    "targety",
    "transform",
    "transform-origin",
    "text-anchor",
    "text-decoration",
    "text-orientation",
    "text-rendering",
    "textlength",
    "type",
    "u1",
    "u2",
    "unicode",
    "values",
    "vector-effect",
    "viewbox",
    "visibility",
    "version",
    "vert-adv-y",
    "vert-origin-x",
    "vert-origin-y",
    "width",
    "word-spacing",
    "wrap",
    "writing-mode",
    "xchannelselector",
    "ychannelselector",
    "x",
    "x1",
    "x2",
    "xmlns",
    "y",
    "y1",
    "y2",
    "z",
    "zoomandpan"
  ]);
  var mathMl = freeze([
    "accent",
    "accentunder",
    "align",
    "bevelled",
    "close",
    "columnalign",
    "columnlines",
    "columnspacing",
    "columnspan",
    "denomalign",
    "depth",
    "dir",
    "display",
    "displaystyle",
    "encoding",
    "fence",
    "frame",
    "height",
    "href",
    "id",
    "largeop",
    "length",
    "linethickness",
    "lquote",
    "lspace",
    "mathbackground",
    "mathcolor",
    "mathsize",
    "mathvariant",
    "maxsize",
    "minsize",
    "movablelimits",
    "notation",
    "numalign",
    "open",
    "rowalign",
    "rowlines",
    "rowspacing",
    "rowspan",
    "rspace",
    "rquote",
    "scriptlevel",
    "scriptminsize",
    "scriptsizemultiplier",
    "selection",
    "separator",
    "separators",
    "stretchy",
    "subscriptshift",
    "supscriptshift",
    "symmetric",
    "voffset",
    "width",
    "xmlns"
  ]);
  var xml = freeze([
    "xlink:href",
    "xml:id",
    "xlink:title",
    "xml:space",
    "xmlns:xlink"
  ]);
  var MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
  var ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
  var TMPLIT_EXPR = seal(/\${[\w\W]*/g);
  var TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
  var TMPL_MARKER_TRAILING = seal(/[{}%$<]+$/g);
  var NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
  var NUL = seal(/\u0000/g);
  var DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
  var ARIA_ATTR = seal(/^aria-[\-\w]+$/);
  var IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
  var IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
  var ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
  var DOCTYPE_NAME = seal(/^html$/i);
  var CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
  var ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
  var COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
  var COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
  var FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
  var SELF_CLOSING_TAG = seal(/\/>/i);
  var ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
  var LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
  function createInPlaceSanitizer(env) {
    const getAttributes = env.getAttributes, getChildNodes = env.getChildNodes, getParentNode = env.getParentNode, getShadowRoot = env.getShadowRoot, removeChild = env.removeChild, MutationObserver = env.MutationObserver, readNodeType = env.readNodeType, readNodeName = env.readNodeName, isDocumentFragment = env.isDocumentFragment, stripAttributeNode = env.stripAttributeNode, isPatchLinkageAttribute = env.isPatchLinkageAttribute, transformCase = env.transformCase, isAllowedAttribute = env.isAllowedAttribute, isSafeForXml = env.isSafeForXml, getRemoved = env.getRemoved, createNodeIterator = env.createNodeIterator, sanitizeNode = env.sanitizeNode, runShadowNodeHooks = env.runShadowNodeHooks;
    let visitedNodes = null;
    let returnCounts = null;
    const saveTracking = function saveTracking2() {
      return {
        visitedNodes,
        returnCounts
      };
    };
    const startTracking = function startTracking2() {
      visitedNodes = setCreate();
      returnCounts = mapCreate();
    };
    const restoreTracking = function restoreTracking2(saved) {
      visitedNodes = saved.visitedNodes;
      returnCounts = saved.returnCounts;
    };
    const walkTree = function walkTree2(root, visit) {
      let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
      const stack = [root];
      while (stack.length > 0) {
        const node = stack.pop();
        if (visit(node) === false) continue;
        if (intoShadow && readNodeType(node) === NODE_TYPE.element) {
          const shadowRoot = getShadowRoot(node);
          if (isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
        }
        const childNodes = getChildNodes(node);
        if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
      }
    };
    const stripAttributes = function stripAttributes2(element, keepAllowed) {
      const attributes = getAttributes(element);
      if (!attributes) return;
      for (let i = attributes.length - 1; i >= 0; --i) {
        const attribute = attributes[i];
        const name = attribute && attribute.name;
        if (typeof name === "string" && !(keepAllowed && isAllowedAttribute(name))) stripAttributeNode(element, attribute, name);
      }
    };
    const neutralizeSubtree = function neutralizeSubtree2(root) {
      walkTree(root, (node) => {
        if (readNodeType(node) === NODE_TYPE.element) stripAttributes(node, true);
      });
    };
    const neutralizeRoot = function neutralizeRoot2(root) {
      neutralizeSubtree(root);
      const childNodes = getChildNodes(root);
      if (childNodes) arrayForEach(arraySlice(childNodes), (child) => {
        try {
          removeChild(root, child);
        } catch (_2) {
        }
      });
      if (readNodeType(root) === NODE_TYPE.element) stripAttributes(root, false);
    };
    const collectLiveNodes = function collectLiveNodes2(root) {
      const nodes = [];
      walkTree(root, (node) => {
        nodes.push(node);
      }, true);
      return nodes;
    };
    const observeMirrorTargets = function observeMirrorTargets2(before) {
      let observer = null;
      if (!MutationObserver) return observer;
      arrayForEach(before, (node) => {
        if (readNodeType(node) === NODE_TYPE.element && transformCase(readNodeName(node)) === "selectedcontent") {
          observer = observer || new MutationObserver(() => void 0);
          observer.observe(node, { childList: true });
        }
      });
      return observer;
    };
    const neutralizeMirrorCopies = function neutralizeMirrorCopies2(observer) {
      arrayForEach(observer.takeRecords(), (record) => {
        arrayForEach(record.addedNodes, neutralizeSubtree);
        arrayForEach(record.removedNodes, neutralizeSubtree);
      });
      observer.disconnect();
    };
    const neutralizeEscapedElements = function neutralizeEscapedElements2(root, before) {
      const reachable = setCreate();
      arrayForEach(collectLiveNodes(root), (node) => {
        if (readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
      });
      arrayForEach(before, (node) => {
        if (readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) stripAttributes(node, true);
      });
    };
    const neutralizeDiscarded = function neutralizeDiscarded2(root, before) {
      let rootRemoved = false;
      arrayForEach(getRemoved(), (entry) => {
        if (entry.element) {
          rootRemoved = rootRemoved || entry.element === root;
          neutralizeSubtree(entry.element);
        }
      });
      neutralizeEscapedElements(root, before);
      return rootRemoved;
    };
    const failClosed = function failClosed2(root, before) {
      neutralizeRoot(root);
      neutralizeDiscarded(root, before);
    };
    const MAX_UNVISITED_ROUNDS = 8;
    const TREE_KEPT_CHANGING = "the tree kept changing during in-place sanitization; refusing to return it";
    const markVisited = function markVisited2(node) {
      if (!visitedNodes) return;
      setAdd(visitedNodes, node);
      const returns = mapGet(returnCounts, node);
      if (returns === void 0) return;
      if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
      mapSet(returnCounts, node, returns + 1);
    };
    const unmarkVisited = function unmarkVisited2(node) {
      if (!visitedNodes) return;
      setDelete(visitedNodes, node);
      if (mapGet(returnCounts, node) === void 0) mapSet(returnCounts, node, 0);
    };
    const sanitizeUnvisitedIn = function sanitizeUnvisitedIn2(container, inShadow, root, original) {
      const iterator = createNodeIterator(container);
      let node;
      while (node = iterator.nextNode()) {
        if (!setHas(original, node) || setHas(visitedNodes, node)) continue;
        if (inShadow) runShadowNodeHooks(node);
        sanitizeNode(node, root);
      }
    };
    return {
      saveTracking,
      startTracking,
      restoreTracking,
      markVisited,
      unmarkVisited,
      neutralizeSubtree,
      neutralizePatchLinkage: function neutralizePatchLinkage(root) {
        if (!isSafeForXml()) return;
        walkTree(root, (node) => {
          const nodeType = readNodeType(node);
          if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
            const parentNode = node === root ? null : getParentNode(node);
            if (parentNode) {
              arrayPush(getRemoved(), { element: node });
              removeChild(parentNode, node);
            }
            return false;
          }
          if (nodeType === NODE_TYPE.element) {
            const element = node;
            const lcTag = transformCase(readNodeName(node));
            try {
              if (element.hasAttribute && element.hasAttribute("patchsrc")) element.removeAttribute("patchsrc");
              if (element.hasAttribute && element.hasAttribute("for") && isPatchLinkageAttribute("for", lcTag)) element.removeAttribute("for");
            } catch (_2) {
            }
          }
          return true;
        });
      },
      collectLiveNodes,
      observeMirrorTargets,
      neutralizeMirrorCopies,
      sanitizeUnvisitedNodes: function sanitizeUnvisitedNodes(root, before) {
        const visited = visitedNodes;
        let original = null;
        const getOriginal = () => {
          if (!original) {
            original = setCreate();
            arrayForEach(before, (beforeNode) => {
              setAdd(original, beforeNode);
            });
          }
          return original;
        };
        for (let round = 0; ; round++) {
          const live = collectLiveNodes(root);
          const containers = [root];
          let pending = false;
          arrayForEach(live, (node) => {
            if (readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
            else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
          });
          if (!pending) return;
          if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
          arrayForEach(containers, (container, index) => {
            sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
          });
        }
      },
      neutralizeDiscarded,
      failClosed
    };
  }
  var LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
    "style",
    "script",
    "xmp",
    "iframe",
    "noembed",
    "noframes",
    "plaintext",
    "noscript"
  ]));
  var ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
  var VOID_ELEMENTS = freeze(addToSet({}, [
    "area",
    "base",
    "basefont",
    "bgsound",
    "br",
    "col",
    "embed",
    "frame",
    "hr",
    "img",
    "input",
    "keygen",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr"
  ]));
  var getGlobal = function getGlobal2() {
    return typeof window === "undefined" ? null : window;
  };
  var _createTrustedTypesPolicy = function _createTrustedTypesPolicy2(trustedTypes, purifyHostElement) {
    if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
    let suffix = null;
    const ATTR_NAME = "data-tt-policy-suffix";
    if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
    const policyName = "dompurify" + (suffix ? "#" + suffix : "");
    try {
      return trustedTypes.createPolicy(policyName, {
        createHTML(html2) {
          return html2;
        },
        createScriptURL(scriptUrl) {
          return scriptUrl;
        }
      });
    } catch (_2) {
      console.warn("TrustedTypes policy " + policyName + " could not be created.");
      return null;
    }
  };
  var _createHooksMap = function _createHooksMap2() {
    return {
      afterSanitizeAttributes: [],
      afterSanitizeElements: [],
      afterSanitizeShadowDOM: [],
      beforeSanitizeAttributes: [],
      beforeSanitizeElements: [],
      beforeSanitizeShadowDOM: [],
      uponSanitizeAttribute: [],
      uponSanitizeElement: [],
      uponSanitizeShadowNode: []
    };
  };
  var _resolveSetOption = function _resolveSetOption2(cfg, key, fallback, options) {
    return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform) : fallback;
  };
  var _resolveObjectOption = function _resolveObjectOption2(cfg, key, fallback) {
    const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
    return value && typeof value === "object" ? clone(value) : fallback;
  };
  function createDOMPurify() {
    let window2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
    const DOMPurify = (root) => createDOMPurify(root);
    DOMPurify.version = "3.5.2";
    DOMPurify.removed = [];
    if (!window2 || !window2.document || window2.document.nodeType !== NODE_TYPE.document || !window2.Element) {
      DOMPurify.isSupported = false;
      return DOMPurify;
    }
    let document2 = window2.document;
    const originalDocument = document2;
    const HTMLTemplateElement = window2.HTMLTemplateElement, Node = window2.Node, Element = window2.Element, NodeFilter = window2.NodeFilter, DOMParser = window2.DOMParser, MutationObserver = window2.MutationObserver, trustedTypes = window2.trustedTypes;
    const ElementPrototype = Element.prototype;
    const removeChild = lookupGetter(ElementPrototype, "removeChild");
    const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
    const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
    const closest = lookupGetter(ElementPrototype, "closest");
    const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
    const getParentNode = lookupGetter(ElementPrototype, "parentNode");
    const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
    const getAttributes = lookupGetter(ElementPrototype, "attributes");
    const getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
    const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
    const getOwnerDocument = Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
    const _readNodeType = function _readNodeType2(node) {
      return getNodeType ? getNodeType(node) : node.nodeType;
    };
    const _readNodeName = function _readNodeName2(node) {
      return getNodeName ? getNodeName(node) : node.nodeName;
    };
    const hostScript = originalDocument.currentScript;
    const currentScript = hostScript && getNodeName && stringToLowerCase(getNodeName(hostScript)) === "script" ? hostScript : null;
    const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
    const _readNamespaceURI = function _readNamespaceURI2(element) {
      return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
    };
    const _readAttributes = function _readAttributes2(node) {
      return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
    };
    if (typeof HTMLTemplateElement === "function") {
      const template = document2.createElement("template");
      if (template.content && template.content.ownerDocument) document2 = template.content.ownerDocument;
    }
    let trustedTypesPolicy;
    let emptyHTML = "";
    let defaultTrustedTypesPolicy;
    let defaultTrustedTypesPolicyResolved = false;
    let IN_TRUSTED_TYPES_POLICY = 0;
    const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy2() {
      if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
    };
    const _callTrustedTypesPolicy = function _callTrustedTypesPolicy2(method, value) {
      _assertNotInTrustedTypesPolicy();
      IN_TRUSTED_TYPES_POLICY++;
      try {
        return trustedTypesPolicy[method](value);
      } finally {
        IN_TRUSTED_TYPES_POLICY--;
      }
    };
    const _createTrustedHTML = function _createTrustedHTML2(html2) {
      return _callTrustedTypesPolicy("createHTML", html2);
    };
    const _createTrustedScriptURL = function _createTrustedScriptURL2(scriptUrl) {
      return _callTrustedTypesPolicy("createScriptURL", scriptUrl);
    };
    const _signOutput = function _signOutput2(html2) {
      return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html2) : html2;
    };
    const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy2() {
      if (!defaultTrustedTypesPolicyResolved) {
        defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
        defaultTrustedTypesPolicyResolved = true;
      }
      return defaultTrustedTypesPolicy;
    };
    const _document = document2, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
    const importNode = originalDocument.importNode;
    let hooks = _createHooksMap();
    DOMPurify.isSupported = Boolean(implementation) && typeof implementation.createDocument === "function";
    const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
    let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
    let ALLOWED_TAGS = null;
    const DEFAULT_ALLOWED_TAGS = addToSet({}, [
      ...html$1,
      ...svg$1,
      ...svgFilters,
      ...mathMl$1,
      ...text
    ]);
    let ALLOWED_ATTR = null;
    const DEFAULT_ALLOWED_ATTR = addToSet({}, [
      ...html,
      ...svg,
      ...mathMl,
      ...xml
    ]);
    let CUSTOM_ELEMENT_HANDLING = null;
    let FORBID_TAGS = null;
    let FORBID_ATTR = null;
    let extraTagCheck = null;
    let extraAttrCheck = null;
    let ALLOW_ARIA_ATTR = true;
    let ALLOW_DATA_ATTR = true;
    let ALLOW_UNKNOWN_PROTOCOLS = false;
    let ALLOW_SELF_CLOSE_IN_ATTR = true;
    let SAFE_FOR_TEMPLATES = false;
    let SAFE_FOR_XML = true;
    let WHOLE_DOCUMENT = false;
    let SET_CONFIG = false;
    let SET_CONFIG_ALLOWED_TAGS = null;
    let SET_CONFIG_ALLOWED_ATTR = null;
    let FORCE_BODY = false;
    let RETURN_DOM = false;
    let RETURN_DOM_FRAGMENT = false;
    let RETURN_TRUSTED_TYPE = false;
    let SANITIZE_DOM = true;
    let SANITIZE_NAMED_PROPS = false;
    const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
    let KEEP_CONTENT = true;
    let IN_PLACE = false;
    let SANITIZED_SHADOW_ROOTS = null;
    let USE_PROFILES = false;
    let FORBID_CONTENTS = null;
    const DEFAULT_FORBID_CONTENTS = addToSet({}, [
      "annotation-xml",
      "audio",
      "colgroup",
      "desc",
      "foreignobject",
      "head",
      "iframe",
      "math",
      "mi",
      "mn",
      "mo",
      "ms",
      "mtext",
      "noembed",
      "noframes",
      "noscript",
      "plaintext",
      "script",
      "selectedcontent",
      "style",
      "svg",
      "template",
      "thead",
      "title",
      "video",
      "xmp"
    ]);
    let DATA_URI_TAGS = null;
    const DEFAULT_DATA_URI_TAGS = addToSet({}, [
      "audio",
      "video",
      "img",
      "source",
      "image",
      "track"
    ]);
    let URI_SAFE_ATTRIBUTES = null;
    const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
      "alt",
      "class",
      "for",
      "id",
      "label",
      "name",
      "pattern",
      "placeholder",
      "role",
      "summary",
      "title",
      "value",
      "style",
      "xmlns"
    ]);
    const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
    const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
    const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
    let NAMESPACE = HTML_NAMESPACE;
    let ALLOWED_NAMESPACES = null;
    const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
      MATHML_NAMESPACE,
      SVG_NAMESPACE,
      HTML_NAMESPACE
    ], stringToString);
    const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
      "mi",
      "mo",
      "mn",
      "ms",
      "mtext"
    ]));
    let MATHML_TEXT_INTEGRATION_POINTS = null;
    const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
    let HTML_INTEGRATION_POINTS = null;
    const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
    const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
      "title",
      "style",
      "font",
      "a",
      "script"
    ]);
    let PARSER_MEDIA_TYPE = null;
    const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
    const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
    let transformCaseFunc = null;
    let CONFIG = null;
    let ACTIVE_CONFIG = null;
    const formElement = document2.createElement("form");
    const isRegexOrFunction = function isRegexOrFunction2(testValue) {
      return testValue instanceof RegExp || testValue instanceof Function;
    };
    const _parseConfig = function _parseConfig2() {
      let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!cfg || typeof cfg !== "object") cfg = {};
      cfg = clone(cfg);
      PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
      transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
      ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
      ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
      ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
      URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
        transform: transformCaseFunc,
        base: DEFAULT_URI_SAFE_ATTRIBUTES
      });
      DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
        transform: transformCaseFunc,
        base: DEFAULT_DATA_URI_TAGS
      });
      FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
      FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
      FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
      USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
      ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
      ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
      ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
      ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
      SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
      SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
      WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
      RETURN_DOM = cfg.RETURN_DOM || false;
      RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
      RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
      FORCE_BODY = cfg.FORCE_BODY || false;
      SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
      SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
      KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
      IN_PLACE = cfg.IN_PLACE || false;
      IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
      NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
      MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
      HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
      const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
      CUSTOM_ELEMENT_HANDLING = create(null);
      if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
      if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
      if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
      seal(CUSTOM_ELEMENT_HANDLING);
      if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
      if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
      if (USE_PROFILES) {
        if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
        ALLOWED_TAGS = addToSet({}, text);
        ALLOWED_ATTR = create(null);
        if (USE_PROFILES.html === true) {
          addToSet(ALLOWED_TAGS, html$1);
          addToSet(ALLOWED_ATTR, html);
        }
        if (USE_PROFILES.svg === true) {
          addToSet(ALLOWED_TAGS, svg$1);
          addToSet(ALLOWED_ATTR, svg);
          addToSet(ALLOWED_ATTR, xml);
        }
        if (USE_PROFILES.svgFilters === true) {
          addToSet(ALLOWED_TAGS, svgFilters);
          addToSet(ALLOWED_ATTR, svg);
          addToSet(ALLOWED_ATTR, xml);
        }
        if (USE_PROFILES.mathMl === true) {
          addToSet(ALLOWED_TAGS, mathMl$1);
          addToSet(ALLOWED_ATTR, mathMl);
          addToSet(ALLOWED_ATTR, xml);
        }
      }
      extraTagCheck = null;
      extraAttrCheck = null;
      if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
        if (typeof cfg.ADD_TAGS === "function") extraTagCheck = cfg.ADD_TAGS;
        else if (arrayIsArray(cfg.ADD_TAGS)) {
          if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
          addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
        }
      }
      if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
        if (typeof cfg.ADD_ATTR === "function") extraAttrCheck = cfg.ADD_ATTR;
        else if (arrayIsArray(cfg.ADD_ATTR)) {
          if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
          addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
        }
      }
      if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
        if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
        addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
      }
      if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
      if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
        "html",
        "head",
        "body"
      ]);
      if (ALLOWED_TAGS.table) {
        ALLOWED_TAGS.tbody = true;
        delete FORBID_TAGS.tbody;
      }
      if (cfg.TRUSTED_TYPES_POLICY) {
        if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        const previousTrustedTypesPolicy = trustedTypesPolicy;
        trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
        try {
          emptyHTML = _createTrustedHTML("");
        } catch (error) {
          trustedTypesPolicy = previousTrustedTypesPolicy;
          throw error;
        }
      } else if (cfg.TRUSTED_TYPES_POLICY === null) {
        trustedTypesPolicy = void 0;
        emptyHTML = "";
      } else {
        if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
        if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
      }
      CONFIG = freeze(cfg);
    };
    const ALL_SVG_TAGS = addToSet({}, [
      ...svg$1,
      ...svgFilters,
      ...svgDisallowed
    ]);
    const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
    const _checkSvgNamespace = function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
      if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
      return Boolean(ALL_SVG_TAGS[tagName]);
    };
    const _checkMathMlNamespace = function _checkMathMlNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
      if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
      return Boolean(ALL_MATHML_TAGS[tagName]);
    };
    const _checkHtmlNamespace = function _checkHtmlNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
      if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
      return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
    };
    const _checkValidNamespace = function _checkValidNamespace2(element) {
      const elementNamespace = _readNamespaceURI(element);
      const tagName = stringToLowerCase(_readNodeName(element));
      const parentNode = getParentNode(element);
      let parentNamespace = NAMESPACE;
      let parentTagName = "template";
      if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
        parentNamespace = _readNamespaceURI(parentNode);
        parentTagName = stringToLowerCase(_readNodeName(parentNode));
      }
      if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
      if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
      if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
      if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
      return PARSER_MEDIA_TYPE === "application/xhtml+xml";
    };
    const _forceRemove = function _forceRemove2(node) {
      arrayPush(DOMPurify.removed, { element: node });
      inPlaceTree.unmarkVisited(node);
      const parentNode = node ? getParentNode(node) : null;
      if (!parentNode) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
      removeChild(parentNode, node);
    };
    const _stripAttributeNode = function _stripAttributeNode2(element, attribute, name) {
      try {
        removeAttributeNode(element, attribute);
      } catch (_2) {
        try {
          element.removeAttribute(name);
        } catch (_3) {
        }
      }
    };
    const _removeAttribute = function _removeAttribute2(name, element, attr) {
      if (!attr) try {
        attr = element.getAttributeNode(name);
      } catch (_2) {
        attr = null;
      }
      arrayPush(DOMPurify.removed, {
        attribute: attr || null,
        from: element
      });
      if (attr) _stripAttributeNode(element, attr, name);
      else try {
        element.removeAttribute(name);
      } catch (_2) {
      }
      if (name === "is") {
        if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
          _forceRemove(element);
        } catch (_2) {
        }
        else try {
          element.setAttribute(name, "");
        } catch (_2) {
        }
      }
    };
    const _isPatchLinkageAttribute = function _isPatchLinkageAttribute2(lcName, lcTag) {
      if (!SAFE_FOR_XML) return false;
      if (lcName === "patchsrc") return true;
      return lcName === "for" && lcTag !== "label" && lcTag !== "output";
    };
    const inPlaceTree = createInPlaceSanitizer({
      getAttributes,
      getChildNodes,
      getParentNode,
      getShadowRoot,
      removeChild,
      MutationObserver,
      readNodeType: _readNodeType,
      readNodeName: _readNodeName,
      isDocumentFragment: (value) => _isDocumentFragment(value),
      stripAttributeNode: _stripAttributeNode,
      isPatchLinkageAttribute: _isPatchLinkageAttribute,
      transformCase: (name) => transformCaseFunc(name),
      isAllowedAttribute: (name) => Boolean(ALLOWED_ATTR[transformCaseFunc(name)]),
      isSafeForXml: () => SAFE_FOR_XML,
      getRemoved: () => DOMPurify.removed,
      createNodeIterator: (root) => _createNodeIterator(root),
      sanitizeNode(node, root) {
        _sanitizeNode(node, root);
      },
      runShadowNodeHooks(node) {
        _executeHooks(hooks.uponSanitizeShadowNode, node, null);
      }
    });
    const _removeForceBodyMarker = function _removeForceBodyMarker2(body) {
      const marker = getChildNodes(body)[0];
      if (marker && stringToLowerCase(_readNodeName(marker)) === "remove") _forceRemove(marker);
    };
    const _initDocument = function _initDocument2(dirty) {
      let doc = null;
      let leadingWhitespace = null;
      if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
      else {
        const matches = stringMatch(dirty, LEADING_WHITESPACE);
        leadingWhitespace = matches && matches[0];
      }
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
      const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
      if (NAMESPACE === HTML_NAMESPACE) try {
        doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
      } catch (_2) {
      }
      if (!doc || !doc.documentElement) {
        doc = implementation.createDocument(NAMESPACE, "template", null);
        try {
          doc.documentElement.innerHTML = dirtyPayload;
        } catch (_2) {
        }
      }
      const body = doc.body || doc.documentElement;
      if (FORCE_BODY) _removeForceBodyMarker(body);
      if (dirty && leadingWhitespace) body.insertBefore(document2.createTextNode(leadingWhitespace), body.childNodes[0] || null);
      if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
      return WHOLE_DOCUMENT ? doc.documentElement : body;
    };
    const _createNodeIterator = function _createNodeIterator2(root) {
      let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
      const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
      return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
    };
    const _stripTemplateExpressions = function _stripTemplateExpressions2(value) {
      value = stringReplace(value, MUSTACHE_EXPR$1, " ");
      value = stringReplace(value, ERB_EXPR$1, " ");
      value = stringReplace(value, TMPLIT_EXPR$1, " ");
      return value;
    };
    const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
      var _node$querySelectorAl;
      _scrubOwnCharacterData(node);
      const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
      if (templates) arrayForEach(templates, (tmpl) => {
        if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
      });
    };
    const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
    const TABLE_REORDERING_PARTS = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr";
    const TABLE_CONTENT = addToSet({}, [
      "caption",
      "colgroup",
      "col",
      "thead",
      "tbody",
      "tfoot",
      "tr",
      "td",
      "th",
      "style",
      "script",
      "template"
    ]);
    const _fosterTableContent = function _fosterTableContent2(root) {
      var _root$querySelectorAl;
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
      const structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
      if (!structures || structures.length === 0) return;
      arrayForEach(structures, (structure) => {
        arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
          const nodeType = _readNodeType(child);
          if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
          let table = structure;
          while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root ? null : getParentNode(table);
          const tableParent = table && table !== root ? getParentNode(table) : null;
          if (tableParent) try {
            tableParent.insertBefore(child, table);
          } catch (_2) {
          }
        });
      });
    };
    const _tablePartReorders = function _tablePartReorders2(root) {
      var _root$querySelectorAl2;
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return false;
      const parts = (_root$querySelectorAl2 = root.querySelectorAll) === null || _root$querySelectorAl2 === void 0 ? void 0 : _root$querySelectorAl2.call(root, TABLE_REORDERING_PARTS);
      if (!parts || parts.length === 0) return false;
      let reorders = false;
      arrayForEach(parts, (part) => {
        if (reorders) return;
        const parent = getParentNode(part);
        const nearest = parent && _readNodeType(parent) === NODE_TYPE.element ? closest(parent, "table,caption,td,th") : null;
        if (nearest && stringToLowerCase(_readNodeName(nearest)) !== "table") reorders = true;
      });
      return reorders;
    };
    const MARKER_TAIL_CHARS = "{}%$<";
    const MARKER_HEAD_CHARS = "{}%>";
    const _mayFormMarker = function _mayFormMarker2(trailing, leading) {
      return stringIndexOf(trailing, "{") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "}") !== -1 && stringIndexOf(leading, "}") !== -1 || stringIndexOf(trailing, "$") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "<") !== -1 && stringIndexOf(leading, "%") !== -1 || stringIndexOf(trailing, "%") !== -1 && stringIndexOf(leading, ">") !== -1;
    };
    const _scrubOwnCharacterData = function _scrubOwnCharacterData2(node) {
      _fosterTableContent(node);
      node.normalize();
      const walker = _createNodeIterator(node, true);
      let previousText = null;
      const trailingHalfNodes = [];
      let trailingChars = "";
      let leadingChars = "";
      let currentNode = walker.nextNode();
      while (currentNode) {
        let data = currentNode.data;
        if (regExpTest(NUL, data)) {
          data = stringReplace(data, NUL, "");
          currentNode.data = data;
        }
        if (regExpTest(TMPL_MARKER, data)) {
          data = _stripTemplateExpressions(data);
          currentNode.data = data;
        }
        if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
          const first = data[0];
          const last = data.slice(-1);
          if (stringIndexOf(MARKER_TAIL_CHARS, last) !== -1) {
            trailingChars += last;
            arrayPush(trailingHalfNodes, currentNode);
          }
          if (stringIndexOf(MARKER_HEAD_CHARS, first) !== -1) leadingChars += first;
          if (previousText) {
            const tail = previousText.data;
            const boundary = tail[tail.length - 1] + data[0];
            if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
          }
          previousText = currentNode;
        }
        currentNode = walker.nextNode();
      }
      if (_mayFormMarker(trailingChars, leadingChars) && _tablePartReorders(node)) arrayForEach(trailingHalfNodes, (textNode) => {
        textNode.data = stringReplace(textNode.data, TMPL_MARKER_TRAILING, "");
      });
    };
    const _isClobbered = function _isClobbered2(element) {
      const realTagName = getNodeName ? getNodeName(element) : null;
      if (typeof realTagName !== "string") return false;
      if (transformCaseFunc(realTagName) !== "form") return false;
      return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType(element) || element.childNodes !== getChildNodes(element);
    };
    const _nodeTypeOf = function _nodeTypeOf2(value) {
      if (!getNodeType || typeof value !== "object" || value === null) return null;
      try {
        const nodeType = getNodeType(value);
        return typeof nodeType === "number" ? nodeType : null;
      } catch (_2) {
        return null;
      }
    };
    const _isDocumentFragment = function _isDocumentFragment2(value) {
      return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
    };
    const _isNode = function _isNode2(value) {
      return _nodeTypeOf(value) !== null;
    };
    function _executeHooks(hooks2, currentNode, data) {
      if (hooks2.length === 0) return;
      arrayForEach(hooks2, (hook) => {
        hook.call(DOMPurify, currentNode, data, CONFIG);
      });
    }
    const _isMalformedElement = function _isMalformedElement2(currentNode, tagName) {
      const isVoid = Boolean(VOID_ELEMENTS[tagName]);
      const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
      if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
      if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
      if (isVoid) return currentNode.hasChildNodes();
      if (_isNode(currentNode.firstElementChild)) return true;
      return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
    };
    const _isUnsafeNode = function _isUnsafeNode2(currentNode, tagName, nodeType, root) {
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && !(tagName === "body" && getParentNode(currentNode) === root) && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
      if (nodeType === NODE_TYPE.processingInstruction) return true;
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
      return false;
    };
    const _matchesNameCheck = function _matchesNameCheck2(check, name) {
      if (check instanceof RegExp) return regExpTest(check, name);
      if (check instanceof Function) {
        for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
        return Boolean(check(name, ...args));
      }
      return false;
    };
    const _sanitizeDisallowedNode = function _sanitizeDisallowedNode2(currentNode, tagName, root) {
      if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
      if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
        const parentNode = getParentNode(currentNode);
        const childNodes = getChildNodes(currentNode);
        if (childNodes && parentNode && currentNode !== root) {
          const childCount = childNodes.length;
          for (let i = childCount - 1; i >= 0; --i) parentNode.insertBefore(childNodes[i], getNextSibling(currentNode));
        }
      }
      _forceRemove(currentNode);
      return true;
    };
    const _forkSharedAllowlist = function _forkSharedAllowlist2(hookList, set, defaultSet, setConfigSet) {
      if (hookList.length === 0) return set;
      return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
    };
    const _handleHookDetachedNode = function _handleHookDetachedNode2(currentNode, root) {
      if (currentNode === root || getParentNode(currentNode) !== null) return false;
      if (IN_PLACE) inPlaceTree.neutralizeSubtree(currentNode);
      inPlaceTree.unmarkVisited(currentNode);
      return true;
    };
    const _sanitizeElements = function _sanitizeElements2(currentNode, root) {
      inPlaceTree.markVisited(currentNode);
      _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
      if (_handleHookDetachedNode(currentNode, root)) return true;
      if (_isClobbered(currentNode)) {
        _forceRemove(currentNode);
        return true;
      }
      const tagName = transformCaseFunc(_readNodeName(currentNode));
      const nodeType = _readNodeType(currentNode);
      ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
      _executeHooks(hooks.uponSanitizeElement, currentNode, {
        tagName,
        allowedTags: ALLOWED_TAGS
      });
      if (_handleHookDetachedNode(currentNode, root)) return true;
      if (_isUnsafeNode(currentNode, tagName, nodeType, root)) {
        _forceRemove(currentNode);
        return true;
      }
      if ((FORBID_TAGS[tagName] || !ALLOWED_TAGS[tagName] && !(extraTagCheck && extraTagCheck(tagName))) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
      if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
        _forceRemove(currentNode);
        return true;
      }
      if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
        _forceRemove(currentNode);
        return true;
      }
      if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
        const text2 = currentNode.textContent;
        const content = _stripTemplateExpressions(text2);
        if (text2 !== content) {
          arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
          currentNode.textContent = content;
        }
      }
      _executeHooks(hooks.afterSanitizeElements, currentNode, null);
      return _handleHookDetachedNode(currentNode, root);
    };
    const _isValidAttribute = function _isValidAttribute2(lcTag, lcName, value) {
      if (FORBID_ATTR[lcName]) return false;
      if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
      if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document2 || value in formElement)) return false;
      if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
      if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
      if (!(ALLOWED_ATTR[lcName] || extraAttrCheck && extraAttrCheck(lcName, lcTag))) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
      if (URI_SAFE_ATTRIBUTES[lcName]) return true;
      const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
      if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
      if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
      if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
      return !value;
    };
    const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
      "annotation-xml",
      "color-profile",
      "font-face",
      "font-face-format",
      "font-face-name",
      "font-face-src",
      "font-face-uri",
      "missing-glyph"
    ]);
    const _isBasicCustomElement = function _isBasicCustomElement2(tagName) {
      return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
    };
    const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute2(lcTag, lcName, namespaceURI, value) {
      if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
        case "TrustedHTML":
          return _createTrustedHTML(value);
        case "TrustedScriptURL":
          return _createTrustedScriptURL(value);
      }
      return value;
    };
    const _setAttributeValue = function _setAttributeValue2(currentNode, name, namespaceURI, value) {
      try {
        if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
        else currentNode.setAttribute(name, value);
        if (_isClobbered(currentNode)) {
          _forceRemove(currentNode);
          return false;
        }
        return true;
      } catch (_2) {
        _removeAttribute(name, currentNode);
        return false;
      }
    };
    const _isUnsafeAttributeValue = function _isUnsafeAttributeValue2(name, value) {
      if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
      return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
    };
    const _sanitizeAttributes = function _sanitizeAttributes2(currentNode, root) {
      _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
      if (_handleHookDetachedNode(currentNode, root)) return;
      const attributes = _readAttributes(currentNode);
      if (!attributes || _isClobbered(currentNode)) return;
      ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
      const hookEvent = {
        attrName: "",
        attrValue: "",
        keepAttr: true,
        allowedAttributes: ALLOWED_ATTR,
        forceKeepAttr: void 0
      };
      let l = attributes.length;
      const lcTag = transformCaseFunc(_readNodeName(currentNode));
      while (l--) {
        const attr = attributes[l];
        if (!attr) continue;
        const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
        const lcName = transformCaseFunc(name);
        const initValue = attrValue;
        let value = name === "value" ? initValue : stringTrim(initValue);
        let recreatedNamedProp = false;
        hookEvent.attrName = lcName;
        hookEvent.attrValue = value;
        hookEvent.keepAttr = true;
        hookEvent.forceKeepAttr = void 0;
        _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
        value = hookEvent.attrValue;
        if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
          _removeAttribute(name, currentNode, attr);
          value = SANITIZE_NAMED_PROPS_PREFIX + value;
          recreatedNamedProp = true;
        }
        if (_isUnsafeAttributeValue(name, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (hookEvent.forceKeepAttr) continue;
        if (!hookEvent.keepAttr) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
        if (!_isValidAttribute(lcTag, lcName, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
        if (value !== initValue) {
          if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
        }
      }
      _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
      _handleHookDetachedNode(currentNode, root);
    };
    const _sanitizeNode = function _sanitizeNode2(node, root) {
      _sanitizeElements(node, root);
      _sanitizeAttributes(node, root);
      if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
    };
    const _sanitizeMirrorCopies = function _sanitizeMirrorCopies2(root) {
      var _root$querySelectorAl3;
      if (!ALLOWED_TAGS.selectedcontent && !extraTagCheck) return;
      const mirrors = (_root$querySelectorAl3 = root.querySelectorAll) === null || _root$querySelectorAl3 === void 0 ? void 0 : _root$querySelectorAl3.call(root, "selectedcontent");
      if (!mirrors || mirrors.length === 0) return;
      arrayForEach(arraySlice(mirrors), (mirror) => {
        const iterator = _createNodeIterator(mirror);
        let node = iterator.nextNode();
        while (node = iterator.nextNode()) _sanitizeNode(node, mirror);
      });
    };
    const _isSanitizedShadowRoot = function _isSanitizedShadowRoot2(shadowRoot) {
      return SANITIZED_SHADOW_ROOTS !== null && setHas(SANITIZED_SHADOW_ROOTS, shadowRoot);
    };
    const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
      if (SANITIZED_SHADOW_ROOTS) setAdd(SANITIZED_SHADOW_ROOTS, fragment);
      let shadowNode = null;
      const shadowIterator = _createNodeIterator(fragment);
      _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
      while (shadowNode = shadowIterator.nextNode()) {
        _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
        _sanitizeNode(shadowNode, fragment);
        if (_readNodeType(shadowNode) === NODE_TYPE.element) {
          const innerSr = getShadowRoot(shadowNode);
          if (_isDocumentFragment(innerSr) && !_isSanitizedShadowRoot(innerSr)) {
            _sanitizeAttachedShadowRoots(innerSr);
            _sanitizeShadowDOM2(innerSr);
          }
        }
      }
      _sanitizeMirrorCopies(fragment);
      if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
      _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
    };
    const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots2(root) {
      const stack = [{
        node: root,
        shadow: null
      }];
      while (stack.length > 0) {
        const item = stack.pop();
        if (item.shadow) {
          if (!_isSanitizedShadowRoot(item.shadow)) _sanitizeShadowDOM2(item.shadow);
          continue;
        }
        const node = item.node;
        const isElement = _readNodeType(node) === NODE_TYPE.element;
        const childNodes = getChildNodes(node);
        if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push({
          node: childNodes[i],
          shadow: null
        });
        if (isElement) {
          const rootName = getNodeName ? getNodeName(node) : null;
          if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
            const content = node.content;
            if (_isDocumentFragment(content)) stack.push({
              node: content,
              shadow: null
            });
          }
        }
        if (isElement) {
          const sr2 = getShadowRoot(node);
          if (_isDocumentFragment(sr2)) stack.push({
            node: null,
            shadow: sr2
          }, {
            node: sr2,
            shadow: null
          });
        }
      }
    };
    const _sanitize = function _sanitize2(dirty) {
      let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      let body = null;
      let importedNode = null;
      let currentNode = null;
      let returnNode = null;
      if (!dirty) dirty = "";
      if (typeof dirty !== "string" && !_isNode(dirty)) {
        dirty = stringifyValue(dirty);
        if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
      }
      if (!DOMPurify.isSupported) return dirty;
      if (SET_CONFIG) {
        ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
        ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
      } else _parseConfig(cfg);
      ACTIVE_CONFIG = CONFIG;
      DOMPurify.removed = [];
      const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
      let inPlaceNodes = [];
      const outerTracking = inPlaceTree.saveTracking();
      SANITIZED_SHADOW_ROOTS = _isNode(dirty) ? setCreate() : null;
      if (inPlace) {
        inPlaceTree.neutralizePatchLinkage(dirty);
        inPlaceNodes = inPlaceTree.collectLiveNodes(dirty);
        const nn2 = _readNodeName(dirty);
        if (typeof nn2 === "string") {
          const tagName = transformCaseFunc(nn2);
          if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
            inPlaceTree.failClosed(dirty, inPlaceNodes);
            throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
          }
        }
        if (_isClobbered(dirty)) {
          inPlaceTree.failClosed(dirty, inPlaceNodes);
          throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
        }
        inPlaceTree.startTracking();
      } else if (_isNode(dirty)) {
        body = _initDocument("<!---->");
        const scratchDocument = body.ownerDocument;
        importedNode = scratchDocument.importNode(dirty, true);
        const isHtmlElement = importedNode.nodeType === NODE_TYPE.element && _readNamespaceURI(importedNode) === HTML_NAMESPACE;
        if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
          scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
          body = importedNode;
        } else if (isHtmlElement && importedNode.nodeName === "HTML") {
          scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
          body = importedNode;
        } else body.appendChild(importedNode);
        _sanitizeAttachedShadowRoots(body);
      } else {
        if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
        body = _initDocument(dirty);
        if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
      }
      const walkRoot = inPlace ? dirty : body;
      let mirrorObserver = null;
      try {
        if (inPlace) {
          mirrorObserver = inPlaceTree.observeMirrorTargets(inPlaceNodes);
          _sanitizeAttachedShadowRoots(dirty);
        }
        const nodeIterator = _createNodeIterator(walkRoot);
        while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
        if (inPlace) inPlaceTree.sanitizeUnvisitedNodes(dirty, inPlaceNodes);
        else _sanitizeMirrorCopies(body);
      } catch (error) {
        if (inPlace) inPlaceTree.failClosed(dirty, inPlaceNodes);
        throw error;
      } finally {
        if (mirrorObserver) inPlaceTree.neutralizeMirrorCopies(mirrorObserver);
        inPlaceTree.restoreTracking(outerTracking);
      }
      if (inPlace) {
        if (inPlaceTree.neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
        if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
        return dirty;
      }
      if (RETURN_DOM) {
        if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
        if (RETURN_DOM_FRAGMENT) {
          returnNode = createDocumentFragment.call(body.ownerDocument);
          while (body.firstChild) returnNode.appendChild(body.firstChild);
        } else returnNode = body;
        if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
        return returnNode;
      }
      if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
      let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
      if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
      return _signOutput(serializedHTML);
    };
    DOMPurify.sanitize = function(dirty) {
      let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      const outerConfig = ACTIVE_CONFIG;
      const outerTags = ALLOWED_TAGS;
      const outerAttr = ALLOWED_ATTR;
      const outerRemoved = DOMPurify.removed;
      const outerShadowRoots = SANITIZED_SHADOW_ROOTS;
      ACTIVE_CONFIG = null;
      try {
        return _sanitize(dirty, cfg);
      } finally {
        ACTIVE_CONFIG = outerConfig;
        SANITIZED_SHADOW_ROOTS = outerShadowRoots;
        if (outerConfig) {
          if (!SET_CONFIG) _parseConfig(outerConfig);
          ALLOWED_TAGS = outerTags;
          ALLOWED_ATTR = outerAttr;
          DOMPurify.removed = outerRemoved;
        }
      }
    };
    DOMPurify.setConfig = function() {
      let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      _parseConfig(cfg);
      SET_CONFIG = true;
      SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
      SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
    };
    DOMPurify.clearConfig = function() {
      CONFIG = null;
      SET_CONFIG = false;
      SET_CONFIG_ALLOWED_TAGS = null;
      SET_CONFIG_ALLOWED_ATTR = null;
      trustedTypesPolicy = defaultTrustedTypesPolicy;
      emptyHTML = "";
    };
    DOMPurify.isValidAttribute = function(tag, attr, value) {
      if (!CONFIG) _parseConfig({});
      const lcTag = transformCaseFunc(tag);
      const lcName = transformCaseFunc(attr);
      if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
      return _isValidAttribute(lcTag, lcName, value);
    };
    DOMPurify.addHook = function(entryPoint, hookFunction) {
      if (typeof hookFunction !== "function") return;
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      arrayPush(hooks[entryPoint], hookFunction);
    };
    DOMPurify.removeHook = function(entryPoint, hookFunction) {
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      if (hookFunction !== void 0) {
        const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
        return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
      }
      return arrayPop(hooks[entryPoint]);
    };
    DOMPurify.removeHooks = function(entryPoint) {
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      hooks[entryPoint] = [];
    };
    DOMPurify.removeAllHooks = function() {
      hooks = _createHooksMap();
    };
    return DOMPurify;
  }
  var purify_default = createDOMPurify();

  // app.jsx
  var { useState, useEffect, useCallback } = React;
  const APP_VERSION = "v72";
  var LAUNCH = readLaunchIntent();
  var GOOGLE_BACK = GAuth.takeReturn();
  var GCAL_BACK = GOOGLE_BACK;
  if (typeof window !== "undefined") window.GCAL_BACK = GCAL_BACK;
  var EMPTY_FORM = { title: "", projectId: "", context: "@anywhere", dueDate: "", dueTime: "", duration: "", startDate: "", waitingFor: "", energy: "", time: "", recurrence: "" };
  var NAV_DAY = ["today", "calendar", "workout"];
  var NAV_TASKS = ["inbox", "next", "waiting", "projects"];
  var NAV_MORE = ["someday", "reference", "done", "review", "chat"];
  if (!META.feed) META.feed = { icon: "👥", label: "Feed", hint: "Training newsfeed from athletes you follow" };
  var isPhone = () => window.matchMedia("(max-width: 760px), (max-height: 460px) and (max-width: 960px)").matches;
  var ICONS = {
    today: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
    calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
    workout: "M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12",
    inbox: "M4 5h16v14H4zM4 13h4.5l1.5 2.5h4l1.5-2.5H20",
    next: "M9 6h11M9 12h11M9 18h11M4 6l1 1 1.6-2M4 12l1 1 1.6-2M4 18l1 1 1.6-2",
    waiting: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2",
    projects: "M4 4h6v7H4zM14 4h6v4h-6zM4 15h6v5H4zM14 12h6v8h-6z",
    someday: "M6 4h12v17l-6-4-6 4z",
    reference: "M3 6h6l2 2h10v11H3z",
    done: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 12l3 3 5-6",
    review: "M20 12a8 8 0 1 1-2.4-5.7M20 4v4h-4",
    chat: "M4 5h16v11H9l-5 4z",
    settings: "M4 7h9M17 7h3M4 17h3M11 17h9M15 4.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4M9 14.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4",
    run: "M3 7.5v8A1.5 1.5 0 0 0 4.5 17H20a1 1 0 0 0 1-1c0-2-1.4-3.2-3.6-3.7L14 11.2 10.7 6.5 9 8.2C7.4 9.6 5.2 9.2 3 7.5M3 14h18M11.3 10.3l1.7-1.2M13.6 12.2l1.3-1.6",
    ball: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8l3.8 2.8-1.5 4.4H9.7l-1.5-4.4zM12 8V3.2M15.8 10.8l4.6-1.5M14.3 15.2l2.8 3.9M9.7 15.2l-2.8 3.9M8.2 10.8 3.6 9.3",
    cardio: "M6 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8M18 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8M6 16l4-7h5l3 7M10 9l3.5 7L15 9M9 7h3M15 9l-.7-3H17",
    plus: "M12 5v14M5 12h14",
    up: "M6 15l6-6 6 6",
    down: "M6 9l6 6 6-6",
    x: "M6 6l12 12M18 6 6 18",
    timer: "M12 6a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15M12 10v4M9.5 3h5",
    star: "M12 4l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z",
    more: "M5 12h.01M12 12h.01M19 12h.01",
    undo: "M9 7 5 11l4 4M5 11h9a5 5 0 0 1 0 10h-2",
    back: "M15 5l-7 7 7 7",
    chev: "M9 5l7 7-7 7",
    check: "M5 12.5l4.5 4.5L19 7.5",
    open: "M8 16l8.5-8.5M9.5 7.5h7v7",
    edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
    trash: "M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13M10.5 11v5M13.5 11v5",
    spark: "M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM18.5 15.5v5M16 18h5",
    bolt: "M13 3 5 13.5h5.5L10 21l8.5-11H13z",
    cloud: "M7 18.5h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.6 4.5 4.5 0 0 0 7 18.5z",
    flag: "M6 21V4M6 5h11.5l-2.5 4 2.5 4H6",
    clip: "M19 11l-7.5 7.5a4.5 4.5 0 0 1-6.4-6.4L13 4.3a3 3 0 0 1 4.2 4.2l-7.6 7.6a1.4 1.4 0 0 1-2-2L14.5 7.5",
    expand: "M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7",
    shrink: "M20 10h-6V4M14 10l6-6M4 14h6v6M10 14l-6 6",
    cup: "M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3v3M12.5 3v3",
    mute: "M6 17v-6a6 6 0 0 1 9-5.2M18 10v7M4 17h12M10 20h4M4 4l16 16",
    send: "M12 19V5M6 11l6-6 6 6",
    stop: "M7.5 7.5h9v9h-9z",
    person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4.5 20a7.5 7.5 0 0 1 15 0",
    down2: "M12 4v11M7 10.5l5 5 5-5M5 20h14",
    repeat: "M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3",
    feed: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    heart: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
    comment: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z",
    trophy: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3",
    bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.35-4.35",
    globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
    lock: "M5 11h14v10H5zM7 11V7a5 5 0 0 1 10 0v4",
    sidebar: "M4 5h16v14H4zM9 5v14",
    filter: "M4 6h16M7 12h10M10 18h4",
    pin: "M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
    video: "M3 7h12v10H3zM15 10l6-3v10l-6-3",
    moon: "M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"
  };
  var Ico = ({ n, s = 20, fill }) => /* @__PURE__ */ React.createElement(
    "svg",
    {
      className: "ico",
      width: s,
      height: s,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      fill: fill ? "currentColor" : "none",
      stroke: "currentColor",
      strokeWidth: n === "more" ? 3 : 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    /* @__PURE__ */ React.createElement("path", { d: ICONS[n] || "" })
  );
  if (typeof window !== "undefined") window.Ico = Ico;
  var dayText = (d) => {
    const n = Math.round((/* @__PURE__ */ new Date(d + "T12:00") - /* @__PURE__ */ new Date(isoDate(/* @__PURE__ */ new Date()) + "T12:00")) / 864e5);
    return n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday" : (/* @__PURE__ */ new Date(d + "T12:00")).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", ...Math.abs(n) > 300 ? { year: "numeric" } : {} }).replace(",", "");
  };
  function Sheet({ title, onClose, onBack, action, half, label, children }) {
    const box = React.useRef(null), from = React.useRef(0);
    const drag = {
      // the top edge can be pulled down to dismiss
      onTouchStart: (e) => {
        from.current = e.touches[0].clientY;
      },
      onTouchMove: (e) => {
        const s = box.current.style;
        s.transition = "none";
        s.transform = `translateY(${Math.max(0, e.touches[0].clientY - from.current)}px)`;
      },
      onTouchEnd: (e) => {
        const s = box.current.style;
        s.transition = s.transform = "";
        if (e.changedTouches[0].clientY - from.current > 90) onClose();
      }
    };
    return /* @__PURE__ */ React.createElement("div", { className: "ov", onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { ref: box, className: "sheet" + (half ? " glass" : ""), role: "dialog", "aria-modal": "true", "aria-label": label || title }, /* @__PURE__ */ React.createElement("div", { className: "sheet-h", ...drag }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "gbtn", onClick: onBack || onClose, "aria-label": onBack ? "Back" : "Close" }, /* @__PURE__ */ React.createElement(Ico, { n: onBack ? "back" : "x" })), /* @__PURE__ */ React.createElement("strong", null, title), action || /* @__PURE__ */ React.createElement("i", null)), /* @__PURE__ */ React.createElement("div", { className: "sheet-b" }, children)));
  }
  var Choice = ({ icon, tone, title, sub, ...rest }) => /* @__PURE__ */ React.createElement("button", { type: "button", className: "row choice", ...rest }, /* @__PURE__ */ React.createElement("span", { className: "ci" + (tone ? " " + tone : "") }, /* @__PURE__ */ React.createElement(Ico, { n: icon })), /* @__PURE__ */ React.createElement("span", { className: "row-main" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, title), sub && /* @__PURE__ */ React.createElement("span", { className: "meta" }, sub)), /* @__PURE__ */ React.createElement(Ico, { n: "chev", s: 16 }));
  var Field = ({ name, hint, children, ...rest }) => /* @__PURE__ */ React.createElement("label", { className: "frow", ...rest }, /* @__PURE__ */ React.createElement("span", null, name, hint && /* @__PURE__ */ React.createElement("small", null, hint)), children);
  var Pick = ({ name, value, onChange, options, none, label }) => /* @__PURE__ */ React.createElement(Field, { name }, /* @__PURE__ */ React.createElement("select", { className: "in", value, "aria-label": label || name, onChange: (e) => onChange(e.target.value) }, none !== void 0 && /* @__PURE__ */ React.createElement("option", { value: "" }, none), options.map((o) => Array.isArray(o) ? /* @__PURE__ */ React.createElement("option", { key: o[0], value: o[0] }, o[1]) : /* @__PURE__ */ React.createElement("option", { key: o, value: o }, o))));
  var DateFields = ({ start, setStart, due, setDue, time, setTime }) => /* @__PURE__ */ React.createElement(React.Fragment, null, setStart && /* @__PURE__ */ React.createElement(Field, { name: "Start", hint: "Hidden until then" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "date", "aria-label": "Start date (defer until)", value: start, onChange: (e) => setStart(e.target.value) })), /* @__PURE__ */ React.createElement(Field, { name: "Due", hint: datesClash(start, due) ? /* @__PURE__ */ React.createElement("span", { role: "alert", className: "late" }, "Before the start date") : null }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "date", "aria-label": "Due date", value: due, onChange: (e) => {
    setDue(e.target.value);
    if (!e.target.value && setTime) setTime("");
  } })), due && setTime && /* @__PURE__ */ React.createElement(Field, { name: "Time", hint: "Only for an appointment" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "time", "aria-label": "Due time", value: time, onChange: (e) => setTime(e.target.value) })));
  var Tag = ({ tone, children }) => /* @__PURE__ */ React.createElement("span", { className: "tag" + (tone ? " " + tone : "") }, children);
  var Seg = ({ options, value, onChange, label }) => /* @__PURE__ */ React.createElement("div", { className: "seg fit", role: "group", "aria-label": label }, options.map(([v, t]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: v, className: value === v ? "on" : "", "aria-pressed": value === v, onClick: () => onChange(v) }, t)));
  var resolveSmartTitle = (value, dismissed, nowDate) => {
    const src = String(value == null ? "" : value);
    const parsed = parseTaskInput(src, nowDate || /* @__PURE__ */ new Date());
    const dateDismissed = !!(parsed.match && dismissed && dismissed.has(parsed.match.text.toLowerCase()));
    const durDismissed = !!(parsed.durationMatch && dismissed && dismissed.has(parsed.durationMatch.text.toLowerCase()));
    if (!dateDismissed && !durDismissed) return parsed;
    const match = dateDismissed ? null : parsed.match;
    const durationMatch = durDismissed ? null : parsed.durationMatch;
    const matches = [];
    if (match) matches.push({ ...match, kind: "date" });
    if (durationMatch) matches.push({ ...durationMatch, kind: "duration" });
    matches.sort((a4, b) => a4.start - b.start);
    let cleanTitle = src.trim();
    if (matches.length) {
      let stripped = "", cursor = 0;
      matches.forEach((sp) => {
        stripped += src.slice(cursor, sp.start) + " ";
        cursor = sp.end;
      });
      stripped = (stripped + src.slice(cursor)).replace(/\s+/g, " ").trim();
      cleanTitle = stripped || src.trim();
    }
    return {
      cleanTitle,
      dueDate: dateDismissed ? "" : parsed.dueDate,
      dueTime: dateDismissed ? "" : parsed.dueTime,
      recurrence: dateDismissed ? "" : parsed.recurrence,
      duration: durDismissed ? 0 : parsed.duration,
      match,
      durationMatch,
      matches
    };
  };
  function SmartTitleInput({ value, onChange, dismissed, onDismiss, manual, onEnter, placeholder, ariaLabel, autoFocus, box, id }) {
    const inputRef = React.useRef(null);
    const mirrorRef = React.useRef(null);
    const parsed = resolveSmartTitle(value, dismissed);
    const m = parsed.match;
    const dm = parsed.durationMatch;
    const spans = parsed.matches || [];
    const syncScroll = () => {
      if (inputRef.current && mirrorRef.current) mirrorRef.current.scrollLeft = inputRef.current.scrollLeft;
    };
    const dismissSpan = (sp) => {
      if (sp && onDismiss) onDismiss(sp.text.toLowerCase());
    };
    const showDateChip = !!(m && (parsed.dueDate && !(manual && manual.dueDate) || parsed.dueTime && !(manual && manual.dueTime)));
    const showRecChip = !!(m && parsed.recurrence && !(manual && manual.recurrence));
    const showDurChip = !!(dm && parsed.duration > 0 && !(manual && manual.duration));
    const dateText = [
      parsed.dueDate && !(manual && manual.dueDate) ? dayText(parsed.dueDate) : "",
      parsed.dueTime && !(manual && manual.dueTime) ? parsed.dueTime : ""
    ].filter(Boolean).join(" ");
    const renderMirror = () => {
      if (!spans.length) return value;
      const out = [];
      let cursor = 0;
      spans.forEach((sp, idx) => {
        if (sp.start > cursor) out.push(value.slice(cursor, sp.start));
        out.push(/* @__PURE__ */ React.createElement("mark", { key: idx, className: "date-hl", onClick: () => dismissSpan(sp) }, value.slice(sp.start, sp.end)));
        cursor = sp.end;
      });
      if (cursor < value.length) out.push(value.slice(cursor));
      return out;
    };
    return /* @__PURE__ */ React.createElement("div", { className: "smart-in" + (box ? " smart-in-box" : "") }, /* @__PURE__ */ React.createElement("div", { className: "smart-in-wrap" }, /* @__PURE__ */ React.createElement("div", { ref: mirrorRef, className: "smart-in-mirror", "aria-hidden": "true" }, renderMirror()), /* @__PURE__ */ React.createElement(
      "input",
      {
        ref: inputRef,
        id,
        autoFocus,
        className: "smart-in-input",
        value,
        placeholder,
        "aria-label": ariaLabel,
        onChange: (e) => {
          onChange(e.target.value);
          syncScroll();
        },
        onScroll: syncScroll,
        onInput: syncScroll,
        onKeyUp: syncScroll,
        onClick: (e) => {
          if (e.target.selectionStart === e.target.selectionEnd) {
            const hit = spans.find((sp) => e.target.selectionStart > sp.start && e.target.selectionStart < sp.end);
            if (hit) dismissSpan(hit);
          }
        },
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing && onEnter) {
            e.preventDefault();
            onEnter();
          }
        }
      }
    )), (showDateChip || showRecChip || showDurChip) && /* @__PURE__ */ React.createElement("div", { className: "smart-chips" }, showDateChip && /* @__PURE__ */ React.createElement("span", { className: "smart-chip" }, /* @__PURE__ */ React.createElement(Ico, { n: "calendar", s: 13 }), /* @__PURE__ */ React.createElement("span", null, dateText), /* @__PURE__ */ React.createElement("button", { type: "button", className: "smart-chip-x", onClick: () => dismissSpan(m), title: "Keep as plain text", "aria-label": "Dismiss parsed date" }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 13 }))), showRecChip && /* @__PURE__ */ React.createElement("span", { className: "smart-chip rec" }, /* @__PURE__ */ React.createElement(Ico, { n: "repeat", s: 13 }), /* @__PURE__ */ React.createElement("span", null, parsed.recurrence), /* @__PURE__ */ React.createElement("button", { type: "button", className: "smart-chip-x", onClick: () => dismissSpan(m), title: "Keep as plain text", "aria-label": "Dismiss parsed recurrence" }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 13 }))), showDurChip && /* @__PURE__ */ React.createElement("span", { className: "smart-chip dur" }, /* @__PURE__ */ React.createElement(Ico, { n: "timer", s: 13 }), /* @__PURE__ */ React.createElement("span", null, fmtDuration(parsed.duration)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "smart-chip-x", onClick: () => dismissSpan(dm), title: "Keep as plain text", "aria-label": "Dismiss parsed duration" }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 13 })))));
  }
  function App() {
    const authAvailable = Auth.available();
    const [authSession, setAuthSession] = useState(() => authAvailable ? Auth.session() : null);
    const [legacyPrompt, setLegacyPrompt] = useState(false);
    const [cloudSyncFailed, setCloudSyncFailed] = useState(false);
    const [shareCand, setShareCand] = useState(null);
    const [items, setItems] = useState(null);
    const backView = GOOGLE_BACK.view && META[GOOGLE_BACK.view] ? GOOGLE_BACK.view : "";
    const [active, setActive] = useState(LAUNCH.view || (GOOGLE_BACK.err && GOOGLE_BACK.view !== "settings" ? "calendar" : backView) || "today");
    const [ctx, setCtx] = useState("all");
    const [capture, setCapture] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [added, setAdded] = useState("");
    const [form, setForm] = useState(EMPTY_FORM);
    const [formManual, setFormManual] = useState({ dueDate: false, dueTime: false, recurrence: false });
    const [formDismissed, setFormDismissed] = useState(() => /* @__PURE__ */ new Set());
    const [capDismissed, setCapDismissed] = useState(() => /* @__PURE__ */ new Set());
    const [quickAddOpen, setQuickAddOpen] = useState(false);
    const [shortcutsOpen, setShortcutsOpen] = useState(false);
    const [enerF, setEnerF] = useState("all");
    const [timeF, setTimeF] = useState("all");
    const [procItem, setProcItem] = useState(null);
    const [complCand, setComplCand] = useState(null);
    const [promoteCand, setPromoteCand] = useState(null);
    const [editCand, setEditCand] = useState(null);
    const [history, setHistory] = useState([]);
    const [showData, setShowData] = useState(() => GOOGLE_BACK.view === "settings");
    const [navOpen, setNavOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
      try {
        return localStorage.getItem("gtd_sidebar_collapsed_v1") === "1";
      } catch {
        return false;
      }
    });
    const [theme, setTheme] = useState(() => {
      try {
        const saved = localStorage.getItem("gtd_theme_v1");
        if (saved === "dark" || saved === "light") return saved;
      } catch {
      }
      return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    });
    useEffect(() => {
      try {
        const saved = localStorage.getItem("gtd_theme_v1");
        document.documentElement.classList.toggle("dark", saved === "dark");
        document.documentElement.classList.toggle("light", saved === "light");
      } catch {
      }
    }, [theme]);
    const toggleTheme = useCallback(() => {
      setTheme((prev) => {
        const next = prev === "dark" ? "light" : "dark";
        try {
          localStorage.setItem("gtd_theme_v1", next);
          document.documentElement.classList.toggle("dark", next === "dark");
          document.documentElement.classList.toggle("light", next === "light");
        } catch {
        }
        return next;
      });
    }, []);
    const toggleSidebar = useCallback(() => {
      setSidebarCollapsed((c) => {
        const next = !c;
        try {
          localStorage.setItem("gtd_sidebar_collapsed_v1", next ? "1" : "0");
        } catch {
        }
        return next;
      });
    }, []);
    const [capsuleOpen, setCapsuleOpen] = useState(false);
    const [agentDocked, setAgentDocked] = useState(() => {
      try {
        return localStorage.getItem("gtd_agent_docked_v1") === "1";
      } catch {
        return false;
      }
    });
    const toggleAgentDocked = useCallback(() => {
      setAgentDocked((d) => {
        const next = !d;
        try {
          localStorage.setItem("gtd_agent_docked_v1", next ? "1" : "0");
        } catch {
        }
        return next;
      });
    }, []);
    const [phone, setPhone] = useState(isPhone);
    useEffect(() => {
      const mq = window.matchMedia("(max-width: 760px), (max-height: 460px) and (max-width: 960px)");
      const onChange = () => setPhone(mq.matches);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }, []);
    const dockedOpen = capsuleOpen && agentDocked && !phone;
    const toggleAgentPanel = useCallback(() => setCapsuleOpen((o) => !o), []);
    const [agentSheetOpen, setAgentSheetOpen] = useState(false);
    const [moreNav, setMoreNav] = useState(false);
    const [capOpen, setCapOpen] = useState(LAUNCH.focusCapture && isPhone());
    const [q2, setQ] = useState("");
    const [inboxSkip, setInboxSkip] = useState(0);
    const [odSyncFailed, setOdSyncFailed] = useState(false);
    const [gdSyncFailed, setGdSyncFailed] = useState(false);
    const [gdError, setGdError] = useState("");
    const [gAuthErr, setGAuthErr] = useState(GOOGLE_BACK.err);
    const [gAuthTick, setGAuthTick] = useState(0);
    const [day, setDay] = useState(() => isoDate(/* @__PURE__ */ new Date()));
    const [updateReady, setUpdateReady] = useState(false);
    const fileInputRef = React.useRef(null);
    const importMode = React.useRef("merge");
    const [odAccount, setOdAccount] = useState(() => Drive.account());
    const [syncing, setSyncing] = useState(false);
    const [aiKeyTick, setAiKeyTick] = useState(0);
    const [aiModel, setAiModel] = useState(() => Ai.model());
    const [aiTest, setAiTest] = useState(null);
    const [syncTick, setSyncTick] = useState(0);
    const [archive, setArchiveState] = useState([]);
    const itemsRef = React.useRef(null);
    const archiveRef = React.useRef([]);
    const lastSyncRef = React.useRef(0);
    const odLastSyncRef = React.useRef(0);
    const gdLastSyncRef = React.useRef(0);
    const cloudLastSyncRef = React.useRef(0);
    const refreshedUidRef = React.useRef("");
    const driveTimer = React.useRef(null);
    const setArchive = (a4) => {
      archiveRef.current = a4;
      setArchiveState(a4);
      Store.saveArchive(a4);
    };
    useEffect(() => {
      itemsRef.current = items;
    }, [items]);
    useEffect(() => {
      const onAuth = () => {
        const sess = Auth.available() ? Auth.session() : null;
        setAuthSession(sess);
        if (!sess) {
          Store.setUser(null);
          CloudStore.reset();
          refreshedUidRef.current = "";
          itemsRef.current = null;
          archiveRef.current = [];
          setItems(null);
          setArchiveState([]);
          setHistory([]);
          setLegacyPrompt(false);
          setShareCand(null);
          setCloudSyncFailed(false);
          cloudLastSyncRef.current = 0;
          setShowData(false);
          window.dispatchEvent(new Event("gtd:workout"));
        }
      };
      window.addEventListener("gtd:auth", onAuth);
      return () => window.removeEventListener("gtd:auth", onAuth);
    }, []);
    useEffect(() => {
      if (!items || !WidgetBridge.available()) return;
      const pm = projIndex(items);
      WidgetBridge.publish(
        items,
        isoDate(/* @__PURE__ */ new Date()),
        (i) => i && i.projectId && pm.get(i.projectId) || null
      );
    }, [items]);
    useEffect(() => {
      if (!items || LAUNCH.headless || !Feed.available()) return;
      const send = () => Feed.push(itemsRef.current).catch(() => {
      });
      const id = setTimeout(send, 2e3);
      window.addEventListener("online", send);
      window.addEventListener("gtd:feed", send);
      return () => {
        clearTimeout(id);
        window.removeEventListener("online", send);
        window.removeEventListener("gtd:feed", send);
      };
    }, [items && items.done]);
    const onGoogleAuthChange = useCallback(() => {
      setGAuthTick((t) => t + 1);
      if (GAuth.live() && GAuth.hasScope(GAUTH_EMAIL) && !GAuth.email()) {
        GAuth.fetchEmail().then(() => setGAuthTick((t) => t + 1)).catch(() => {
        });
      }
      if (GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope()) {
        fullSyncRef.current();
      }
    }, []);
    const odSynced = !!odAccount && Drive.enabled() && !!odLastSyncRef.current && !odSyncFailed;
    const gdSynced = GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope() && !!gdLastSyncRef.current && !gdSyncFailed;
    const cloudSynced = CloudStore.enabled() && !!cloudLastSyncRef.current && !cloudSyncFailed;
    const google = useGoogle(items, odSynced || gdSynced || cloudSynced, gAuthTick, onGoogleAuthChange);
    useEffect(() => {
      if (!GAuth.live()) return;
      if (GAuth.hasScope(GAUTH_EMAIL)) {
        GAuth.fetchEmail().then(() => setGAuthTick((t) => t + 1)).catch(() => {
        });
      }
    }, []);
    useEffect(() => {
      const h = () => setUpdateReady(true);
      window.addEventListener("gtd:update-ready", h);
      return () => window.removeEventListener("gtd:update-ready", h);
    }, []);
    useEffect(() => {
      const m = Drive.init();
      if (!m) return;
      m.handleRedirectPromise().then((res) => {
        if (res && res.account) {
          m.setActiveAccount(res.account);
          try {
            localStorage.setItem(OD_FLAG, "1");
          } catch {
          }
          setOdAccount(Drive.account());
          syncNow();
        }
      }).catch(() => {
      });
    }, []);
    const adopt = useCallback((merged) => {
      const cur = itemsRef.current || fresh();
      const final = mergeStates(cur, merged);
      if (!sameState(final, cur)) {
        setItems(final);
        setHistory([]);
      }
      Store.saveLocal(final);
      return final;
    }, []);
    useEffect(() => {
      const onStorage = (e) => {
        if (e.key !== Store.key(LS_KEY) || !e.newValue) return;
        let theirs = null;
        try {
          theirs = migrate(JSON.parse(e.newValue));
        } catch {
        }
        if (!theirs) return;
        const cur = itemsRef.current || fresh(), final = mergeStates(cur, theirs);
        if (sameState(final, cur)) return;
        itemsRef.current = final;
        setItems(final);
        setHistory([]);
      };
      window.addEventListener("storage", onStorage);
      return () => window.removeEventListener("storage", onStorage);
    }, []);
    const fullSync = useCallback(async () => {
      const cur = itemsRef.current || fresh();
      const useOd = Drive.available() && Drive.enabled() && !!Drive.account();
      const useGd = GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope();
      const useCloud = CloudStore.enabled();
      const [drive, dArch, gdrive, gdArch, cloudState, cloudArch] = await Promise.all([
        useOd ? Drive.pull() : null,
        useOd ? Drive.pullArchive() : null,
        useGd ? GDrive.pull() : null,
        useGd ? GDrive.pullArchive() : null,
        useCloud ? CloudStore.pull() : null,
        useCloud ? CloudStore.pullArchive() : null
      ]);
      let merged = cur;
      if (drive && drive.data) merged = mergeStates(merged, drive.data);
      if (gdrive && gdrive.data) merged = mergeStates(merged, gdrive.data);
      if (cloudState) merged = mergeStates(merged, cloudState);
      let arch = archiveRef.current;
      if (dArch && dArch.data) arch = mergeArchive(arch, dArch.data);
      if (gdArch && gdArch.data) arch = mergeArchive(arch, gdArch.data);
      if (cloudArch) arch = mergeArchive(arch, cloudArch);
      const rot = splitArchive(merged, arch);
      if (rot) {
        merged = rot.state;
        arch = rot.archive;
      }
      let final = adopt(merged);
      if (!sameState(arch, archiveRef.current) || rot) setArchive(arch);
      const archOutdated = (rem) => !Array.isArray(rem) || rem.length !== arch.length;
      let odFailed = false;
      if (useOd) {
        odFailed = !drive;
        if (!drive || !sameState(drive.data, final)) {
          const res = await Drive.push(final);
          if (res.merged) final = adopt(res.merged);
          if (!res.ok) odFailed = true;
        }
        if (arch.length && archOutdated(dArch && dArch.data)) Drive.pushArchive(arch);
        if (!odFailed) odLastSyncRef.current = Date.now();
      }
      let gdFailed = false;
      if (useGd) {
        gdFailed = !gdrive;
        if (gdrive && !sameState(gdrive.data, final)) {
          const res = await GDrive.push(final);
          if (res.merged) final = adopt(res.merged);
          if (!res.ok) gdFailed = true;
        }
        if (!gdFailed && arch.length && archOutdated(gdArch && gdArch.data)) GDrive.pushArchive(arch);
        if (!gdFailed) gdLastSyncRef.current = Date.now();
        setGdError(gdFailed ? GDrive.lastError || "Google Drive sync failed." : "");
      } else if (GDrive.available() && GDrive.enabled()) {
        setGdError(GAuth.live() && !GDrive.hasScope() ? "Google Drive permission was not granted. Reconnect Google and allow app data access." : "");
      }
      let cloudFailed = false;
      if (useCloud) {
        cloudFailed = !cloudState;
        if (cloudState && !sameState(cloudState, final)) {
          const res = await CloudStore.push(final);
          if (res.merged) final = adopt(res.merged);
          if (!res.ok) cloudFailed = true;
        }
        if (!cloudFailed && arch.length && archOutdated(cloudArch)) CloudStore.pushArchive(arch);
        if (!cloudFailed) cloudLastSyncRef.current = Date.now();
      }
      if (useOd && !odFailed || useGd && !gdFailed || useCloud && !cloudFailed) lastSyncRef.current = Date.now();
      setOdSyncFailed(odFailed);
      setGdSyncFailed(gdFailed);
      setCloudSyncFailed(cloudFailed);
      setGAuthTick((t) => t + 1);
      setSyncTick((t) => t + 1);
    }, [adopt]);
    const fullSyncRef = React.useRef(fullSync);
    useEffect(() => {
      fullSyncRef.current = fullSync;
    }, [fullSync]);
    const authUid = authAvailable ? authSession && authSession.user ? authSession.user.id : null : "__local__";
    const authEmail = authAvailable && authSession && authSession.user && authSession.user.email ? authSession.user.email.toLowerCase() : "";
    useEffect(() => {
      if (authAvailable && !authUid) return;
      let claimed = null;
      if (authAvailable) {
        Store.setUser(authUid);
        if (Store.hasUnclaimedLegacy()) {
          const ownerEmail = typeof window !== "undefined" && window.__CADENCE_OWNER_EMAIL ? String(window.__CADENCE_OWNER_EMAIL).trim().toLowerCase() : "";
          const autoClaim = !!(authSession && authSession.user && authSession.user.isOwner) || !!ownerEmail && authEmail === ownerEmail;
          if (autoClaim) {
            claimed = Store.claimLegacy();
            setLegacyPrompt(false);
          } else {
            setLegacyPrompt(true);
          }
        } else {
          setLegacyPrompt(false);
        }
        if (refreshedUidRef.current !== authUid) {
          refreshedUidRef.current = authUid;
          Auth.refreshMe().catch(() => {
          });
        }
      } else {
        Store.setUser(null);
        setLegacyPrompt(false);
      }
      window.dispatchEvent(new Event("gtd:workout"));
      const local = claimed || Store.loadLocal() || fresh();
      const shared = LAUNCH.capture;
      const seeded = shared ? stampChanges(local, { ...local, inbox: [mk(shared), ...local.inbox] }) : local;
      itemsRef.current = seeded;
      setItems(seeded);
      Store.saveLocal(seeded);
      archiveRef.current = Store.loadArchive();
      setArchiveState(archiveRef.current);
      setHistory([]);
      fullSyncRef.current();
    }, [authAvailable, authUid, authEmail]);
    useEffect(() => {
      const id = setInterval(async () => {
        const useOd = Drive.available() && Drive.enabled() && !!Drive.account();
        const useGd = GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope();
        const useCloud = CloudStore.enabled();
        if (!useOd && !useGd && !useCloud) return;
        const [drive, gdrive, cloudState] = await Promise.all([
          useOd ? Drive.pull() : null,
          useGd ? GDrive.pull() : null,
          useCloud ? CloudStore.pull() : null
        ]);
        if (useOd) setOdSyncFailed(!drive);
        if (useGd) {
          setGdSyncFailed(!gdrive);
          setGdError(!gdrive ? GDrive.lastError || "Google Drive sync failed." : "");
          if (!gdrive) setGAuthTick((t) => t + 1);
        }
        if (useCloud) setCloudSyncFailed(!cloudState);
        if (!(drive && drive.data) && !(gdrive && gdrive.data) && !cloudState) return;
        const cur = itemsRef.current || fresh();
        let merged = cur;
        if (drive && drive.data) merged = mergeStates(merged, drive.data);
        if (gdrive && gdrive.data) merged = mergeStates(merged, gdrive.data);
        if (cloudState) merged = mergeStates(merged, cloudState);
        let final = adopt(merged);
        if (useOd && drive && !sameState(drive.data, final)) {
          const res = await Drive.push(final);
          if (res.merged) final = adopt(res.merged);
          if (!res.ok) setOdSyncFailed(true);
        }
        if (useGd && gdrive && !sameState(gdrive.data, final)) {
          const res = await GDrive.push(final);
          if (res.merged) final = adopt(res.merged);
          if (!res.ok) {
            setGdSyncFailed(true);
            setGdError(GDrive.lastError || "Google Drive sync failed.");
            setGAuthTick((t) => t + 1);
          }
        }
        if (useCloud && cloudState && !sameState(cloudState, final)) {
          const res = await CloudStore.push(final);
          if (res.merged) final = adopt(res.merged);
          if (!res.ok) setCloudSyncFailed(true);
        }
        if (useOd && drive) odLastSyncRef.current = Date.now();
        if (useGd && gdrive) gdLastSyncRef.current = Date.now();
        if (useCloud && cloudState) cloudLastSyncRef.current = Date.now();
        if (!sameState(final, cur)) {
          lastSyncRef.current = Date.now();
          setSyncTick((t) => t + 1);
        }
      }, 45e3);
      return () => clearInterval(id);
    }, [adopt]);
    const cloudPush = useCallback((d) => {
      const useOd = Drive.available() && Drive.enabled() && !!Drive.account();
      const useGd = GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope();
      const useCloud = CloudStore.enabled();
      if (!useOd && !useGd && !useCloud) return;
      if (driveTimer.current) clearTimeout(driveTimer.current);
      driveTimer.current = setTimeout(async () => {
        let latest = d;
        let anyOk = false;
        if (useOd) {
          const res = await Drive.push(latest);
          setOdSyncFailed(!res.ok);
          if (res.ok) {
            anyOk = true;
            odLastSyncRef.current = Date.now();
            if (res.merged) latest = adopt(res.merged);
          }
        }
        if (useGd) {
          const res = await GDrive.push(latest);
          setGdSyncFailed(!res.ok);
          if (res.ok) {
            anyOk = true;
            gdLastSyncRef.current = Date.now();
            setGdError("");
            if (res.merged) latest = adopt(res.merged);
          } else {
            setGdError(GDrive.lastError || "Google Drive sync failed.");
            setGAuthTick((t) => t + 1);
          }
        }
        if (useCloud) {
          const res = await CloudStore.push(latest);
          setCloudSyncFailed(!res.ok);
          if (res.ok) {
            anyOk = true;
            cloudLastSyncRef.current = Date.now();
            if (res.merged) latest = adopt(res.merged);
          }
        }
        if (anyOk) {
          lastSyncRef.current = Date.now();
          setSyncTick((t) => t + 1);
        }
      }, 2e3);
    }, [adopt]);
    const persist = useCallback((d) => {
      Store.saveLocal(d);
      cloudPush(d);
    }, [cloudPush]);
    const syncNow = useCallback(async () => {
      setSyncing(true);
      try {
        await fullSync();
      } finally {
        setSyncing(false);
      }
    }, [fullSync]);
    const connectDrive = useCallback(async () => {
      if (typeof msal === "undefined") {
        alert("The Microsoft sign-in library couldn't load (network or content blocker). Check your connection and reload, then try again.");
        return;
      }
      if (WidgetBridge.available()) {
        try {
          Drive.init();
          Drive._msal.loginRedirect({ scopes: MS_SCOPES });
          return;
        } catch {
        }
      }
      try {
        const a4 = await Drive.connect();
        setOdAccount(a4);
        if (a4) await syncNow();
        else alert("Sign-in didn't complete — the popup may have been blocked. Allow popups for this site and try again.");
      } catch (err) {
        const code = err && (err.errorCode || err.name) || "";
        if (/popup/i.test(code) || /popup/i.test(err && err.message || "")) {
          try {
            Drive.init();
            Drive._msal.loginRedirect({ scopes: MS_SCOPES });
            return;
          } catch {
          }
        }
        alert("Could not connect to OneDrive: " + (err && err.message ? err.message : "check your client ID / app registration / redirect URI."));
      }
    }, [syncNow]);
    const disconnectDrive = useCallback(async () => {
      await Drive.disconnect();
      setOdAccount(null);
      setOdSyncFailed(false);
      setSyncTick((t) => t + 1);
    }, []);
    const connectGoogle = useCallback(async (fromView) => {
      setGAuthErr("");
      try {
        await GAuth.signIn(fromView || "settings");
        setGAuthTick((t) => t + 1);
        if (GDrive.enabled() && GDrive.hasScope()) await syncNow();
      } catch (e) {
        setGAuthErr(e && e.message || "Google sign-in failed.");
      }
    }, [syncNow]);
    const signOutGoogle = useCallback(() => {
      GAuth.signOut();
      setGAuthErr("");
      setGdSyncFailed(false);
      setGdError("");
      setGAuthTick((t) => t + 1);
      setSyncTick((t) => t + 1);
    }, []);
    const connectGDrive = useCallback(async (fromView) => {
      setGAuthErr("");
      setGdError("");
      try {
        const a4 = await GDrive.connect(fromView || "settings");
        setGAuthTick((t) => t + 1);
        if (a4) await syncNow();
        else if (GAuth.live() && !GDrive.hasScope()) {
          setGdError("Google Drive permission was not granted. Reconnect Google and allow app data access.");
        }
      } catch (e) {
        setGdError(e && e.message || "Could not connect Google Drive.");
      }
    }, [syncNow]);
    const disconnectGDrive = useCallback(() => {
      GDrive.disconnect(false);
      setGdSyncFailed(false);
      setGdError("");
      setSyncTick((t) => t + 1);
    }, []);
    const aiOn = React.useMemo(() => Ai.enabled(), [aiKeyTick]);
    const aiOnline = Ai.online();
    const saveAiKey = useCallback((k) => {
      Ai.setKey(k);
      setAiTest(null);
      setAiKeyTick((t) => t + 1);
    }, []);
    const pickModel = useCallback((id) => {
      Ai.setModel(id);
      setAiModel(id);
    }, []);
    const testAiKey = useCallback(async () => {
      setAiTest("…");
      const r = await Ai.ping();
      setAiTest(r.ok ? { ok: true } : { ok: false, msg: r.msg });
    }, []);
    const upd = useCallback((d) => {
      const stamped = stampChanges(items, d);
      setHistory((h) => [...h.slice(-19), items]);
      setItems(stamped);
      persist(stamped);
    }, [items, persist]);
    const [pomo, setPomo] = useState(() => Pomo.load());
    const loaded = !!items;
    useEffect(() => {
      if (!loaded || LAUNCH.headless) return;
      const baseTitle = document.title;
      let badge = null;
      const tick = () => {
        const cur = Pomo.load(), now = Date.now();
        const { timer, credited, finished } = pomoTick(cur, now);
        if (timer !== cur) Pomo.save(timer);
        if (credited) {
          const live = itemsRef.current, next = pomoCredit(live, timer.itemId, isoDate(cur.endsAt));
          if (next !== live) {
            itemsRef.current = next;
            setItems(next);
            setHistory([]);
            persist(next);
          }
        }
        if (finished && now - cur.endsAt < 12e4) {
          Pomo.alert(POMO_MSG[finished], finished === "work");
          if (window.GTDDesktop && window.GTDDesktop.flash) window.GTDDesktop.flash();
        }
        setPomo((p) => sameState(p, timer) ? p : timer);
        setDay((d) => {
          const t = isoDate(now);
          return d === t ? d : t;
        });
        document.title = timer && timer.endsAt ? `${pomoClock(timer.endsAt - now)} ${timer.phase === "work" ? "🍅" : "☕"} ${baseTitle}` : timer && timer.phase === "rest" ? `☕ Session done · ${baseTitle}` : timer && timer.phase === "idle" ? `🍅 Break over · ${baseTitle}` : baseTitle;
        const ms = timer && timer.endsAt ? timer.endsAt - now : 0, last = ms <= 6e4;
        const left = ms && timer.span ? Math.ceil(100 * ms / timer.span) / 100 : 0;
        const b = [ms ? String(Math.ceil(ms / (last ? 1e3 : 6e4))) : "", timer && timer.phase === "work" ? POMO_RED : POMO_GREEN, last, left];
        if (b.join() !== badge) {
          badge = b.join();
          Pomo.badge(...b);
        }
      };
      tick();
      const id = setInterval(tick, 1e3);
      return () => {
        clearInterval(id);
        document.title = baseTitle;
        Pomo.badge("");
      };
    }, [loaded, persist]);
    const savePomo = (t) => {
      Pomo.save(t);
      setPomo(t);
    };
    const startPomo = (item) => {
      Pomo.arm();
      savePomo(pomoStart(Pomo.load(), item, Date.now(), itemsRef.current.pomoConfig));
    };
    const canStartPomo = !pomo || pomo.phase !== "work";
    const captureThought = (t) => {
      upd({ ...items, inbox: [mk(t), ...items.inbox] });
      const cur = Pomo.load();
      if (cur && cur.phase === "work") savePomo({ ...cur, marks: (cur.marks || 0) + 1 });
    };
    const agent = useAgentSession(items, archive, pomo, authUid);
    const syncAgentState = useCallback(async (scope) => {
      if (!CloudStore.enabled()) return;
      if (scope === "archive") {
        const arch = await CloudStore.pullArchive();
        if (arch) setArchive(mergeArchive(archiveRef.current, arch));
      } else if (scope === "feed") {
        window.dispatchEvent(new Event("gtd:feed-refresh"));
      } else {
        const remote = await CloudStore.pull();
        if (remote) adopt(mergeStates(itemsRef.current || fresh(), remote));
      }
    }, [adopt]);
    const dispatchUiAction = useCallback((action, payload) => {
      const p = payload || {};
      if (action === "navigate") {
        const view = p.view || p.to;
        if (view && (NAV.includes(view) || view === "feed" && Auth.available())) {
          setActive(view);
          setCtx(p.context || "all");
          setShowForm(false);
          setNavOpen(false);
        } else if (p.context) {
          setCtx(p.context);
        }
        return;
      }
      if (action === "pomo") {
        const cmd = p.command || p.action;
        if (cmd === "start") {
          const curItems = itemsRef.current || fresh();
          let target = null;
          if (p.itemId != null) {
            for (const l of LISTS) {
              const hit = (curItems[l] || []).find((i) => String(i.id) === String(p.itemId));
              if (hit) {
                target = hit;
                break;
              }
            }
          }
          startPomo(target || { id: p.itemId || null, title: p.title || "Focus session" });
        } else if (cmd === "stop") {
          savePomo(null);
        } else if (cmd === "break") {
          const curPomo = Pomo.load();
          if (curPomo) {
            const ms = p.minutes ? Number(p.minutes) * 6e4 : void 0;
            savePomo(pomoBreakStart(curPomo, Date.now(), (itemsRef.current || {}).pomoConfig, ms));
          }
        } else if (cmd === "skip") {
          const curPomo = Pomo.load();
          if (curPomo) savePomo({ ...curPomo, phase: "idle", endsAt: 0 });
        }
        return;
      }
      if (action === "workout_draft") {
        const cmd = p.command || p.action;
        const curItems = itemsRef.current || fresh();
        if (cmd === "start") {
          const log = workoutLog(curItems, archiveRef.current);
          const plan = p.plan || { title: p.title || "Workout", ex: p.exercises || p.ex || ["Bench Press"] };
          WorkoutDraft.save(workoutStart(log, plan, /* @__PURE__ */ new Date()));
        } else if (cmd === "log_set") {
          const d = WorkoutDraft.load();
          if (!d || !d.ex.length) return;
          let exIdx = typeof p.exerciseIndex === "number" ? p.exerciseIndex : -1;
          if (exIdx < 0 && p.exercise) {
            const needle = String(p.exercise).toLowerCase();
            exIdx = d.ex.findIndex((e) => String(e.n || "").toLowerCase() === needle || String(e.n || "").toLowerCase().includes(needle));
          }
          if (exIdx < 0 || exIdx >= d.ex.length) exIdx = 0;
          const ex = d.ex[exIdx];
          let setIdx = typeof p.setIndex === "number" ? p.setIndex : ex.sets.findIndex((s) => !s.ok);
          if (setIdx < 0 || setIdx >= ex.sets.length) setIdx = ex.sets.length - 1;
          if (setIdx < 0) return;
          const nextEx = d.ex.map((e, k) => {
            if (k !== exIdx) return e;
            return {
              ...e,
              sets: e.sets.map((s, j2) => {
                if (j2 !== setIdx) return s;
                const patch = {};
                if (p.w != null) patch.w = Number(p.w);
                if (p.r != null) patch.r = Number(p.r);
                if (p.min != null) patch.min = Number(p.min);
                if (p.km != null) patch.km = Number(p.km);
                return { ...s, ...patch, ok: false };
              })
            };
          });
          WorkoutDraft.save(workoutTick({ ...d, ex: nextEx }, exIdx, setIdx, Date.now()));
        } else if (cmd === "set_rest") {
          const d = WorkoutDraft.load();
          if (!d) return;
          if (p.delta != null) {
            WorkoutDraft.save(workoutRestAdd(d, Number(p.delta), Date.now()));
          } else if (p.seconds != null && d.ex.length) {
            const exIdx = typeof p.exerciseIndex === "number" ? p.exerciseIndex : 0;
            const was = d.ex[exIdx].rest || WORKOUT_REST;
            WorkoutDraft.save(workoutRestSet(d, exIdx, Number(p.seconds) - was, Date.now()));
          }
        } else if (cmd === "finish") {
          const d = WorkoutDraft.load();
          const it2 = d && workoutItem(d, /* @__PURE__ */ new Date());
          if (it2) {
            upd({ ...curItems, done: [it2, ...curItems.done || []] });
            WorkoutDraft.save(null);
          }
        } else if (cmd === "discard") {
          WorkoutDraft.save(null);
        }
        return;
      }
      if (action === "gcal_refresh") {
        if (google && google.live && google.refresh) google.refresh();
      }
    }, [adopt, startPomo, savePomo, upd, google]);
    const serverAgent = useServerAgentSession({
      authUid,
      activeView: active,
      todayISO: day,
      pomo,
      onStateChanged: syncAgentState,
      onUiAction: dispatchUiAction
    });
    const renderPomoBar = (compact) => /* @__PURE__ */ React.createElement(
      PomoBar,
      {
        pomo,
        compact,
        onStop: () => savePomo(null),
        onCapture: captureThought,
        onBreak: (ms) => savePomo(pomoBreakStart(pomo, Date.now(), itemsRef.current.pomoConfig, ms)),
        config: items && items.pomoConfig,
        onSkip: () => savePomo({ ...pomo, phase: "idle", endsAt: 0 }),
        onNext: () => startPomo({ id: pomo.itemId, title: pomo.title })
      }
    );
    const [aiJob, setAiJob] = useState(null);
    const [reviewJob, setReviewJob] = useState(null);
    useEffect(() => {
      if (active === "chat" && !Ai.enabled()) setActive("today");
    }, [active, aiKeyTick]);
    const aiAbort = React.useRef({});
    const runAi = useCallback(async (kind, target) => {
      const slot = kind === "review" ? "review" : "job", setJob = kind === "review" ? setReviewJob : setAiJob;
      if (aiAbort.current[slot]) aiAbort.current[slot].abort();
      const ctrl = new AbortController();
      aiAbort.current[slot] = ctrl;
      setJob({ kind, target, busy: true, error: "", data: null, refs: {} });
      const cur = itemsRef.current || fresh(), day2 = isoDate(/* @__PURE__ */ new Date());
      const r = kind === "clarify" ? await AiTasks.clarify(cur, target, day2, { ref: "c1", signal: ctrl.signal }) : kind === "breakdown" ? await AiTasks.breakdown(cur, target, day2, { signal: ctrl.signal }) : await AiTasks.review(cur, target, day2, { signal: ctrl.signal });
      if (ctrl.signal.aborted) return;
      setJob((j2) => j2 && j2.kind === kind ? { ...j2, busy: false, error: r.ok ? "" : r.msg, data: r.ok ? r.data : null, refs: r.refs || {} } : j2);
    }, []);
    const closeAi = useCallback((kind) => {
      const slot = kind === "review" ? "review" : "job";
      if (aiAbort.current[slot]) {
        aiAbort.current[slot].abort();
        aiAbort.current[slot] = null;
      }
      (kind === "review" ? setReviewJob : setAiJob)(null);
    }, []);
    const closeProc = () => {
      setProcItem(null);
      closeAi();
    };
    const applyAi = useCallback((ops, refs) => {
      const cur = itemsRef.current || fresh();
      const res = applyAiOps(cur, ops, { refs: refs || {}, todayISO: isoDate(/* @__PURE__ */ new Date()) });
      if (res.state !== cur) upd(res.state);
      return res;
    }, [upd]);
    const previewOf = (job) => {
      if (!job || !job.data) return null;
      const ops = job.data.ops || [];
      return { ops, results: applyAiOps(items, ops, { refs: job.refs, todayISO: isoDate(/* @__PURE__ */ new Date()) }).results };
    };
    const aiPreview = React.useMemo(() => previewOf(aiJob), [aiJob, items]);
    const reviewPreview = React.useMemo(() => previewOf(reviewJob), [reviewJob, items]);
    const aiPanel = (kind) => {
      if (!aiOn) return null;
      const job = kind === "review" ? reviewJob : aiJob && aiJob.kind === kind ? aiJob : null;
      const pv = kind === "review" ? reviewPreview : aiPreview;
      const d = job && job.data;
      const settle = () => kind === "review" && d && (d.ops || []).length ? setReviewJob((j2) => j2 && j2.data ? { ...j2, data: { ...j2.data, ops: [] } } : j2) : closeAi(kind);
      const notes = !d ? [] : kind === "clarify" ? [d.reasoning].filter(Boolean) : kind === "breakdown" ? [d.outcome && "Outcome: " + d.outcome, d.nextAction && "Next action: " + d.nextAction].filter(Boolean) : [d.headline].filter(Boolean);
      return {
        online: aiOnline,
        active: !!job,
        busy: !!(job && job.busy),
        error: job ? job.error : "",
        data: d || null,
        notes,
        ops: pv ? pv.ops : [],
        results: pv ? pv.results : [],
        onApply: (chosen) => {
          const ops = (pv ? pv.ops : []).filter((_2, i) => chosen.indexOf(i) >= 0);
          applyAi(ops, job ? job.refs : {});
          settle();
        },
        onClose: settle
      };
    };
    const drainWidgetOps = useCallback(() => {
      const ops = WidgetBridge.drain();
      if (!ops.length) return null;
      const cur = itemsRef.current || fresh();
      const n = applyWidgetOps(cur, ops, ts(), isoDate(/* @__PURE__ */ new Date()));
      if (n === cur) return null;
      const stamped = stampChanges(cur, n);
      itemsRef.current = stamped;
      setHistory((h) => [...h.slice(-19), cur]);
      setItems(stamped);
      persist(stamped);
      return stamped;
    }, [persist]);
    useEffect(() => {
      if (!WidgetBridge.available()) return;
      drainWidgetOps();
      const onVis = () => {
        if (document.visibilityState === "visible") drainWidgetOps();
      };
      document.addEventListener("visibilitychange", onVis);
      return () => document.removeEventListener("visibilitychange", onVis);
    }, [drainWidgetOps]);
    const headlessRef = React.useRef(false);
    useEffect(() => {
      if (!LAUNCH.headless || !items || headlessRef.current || !WidgetBridge.available()) return;
      headlessRef.current = true;
      (async () => {
        try {
          drainWidgetOps();
          await fullSyncRef.current();
          if (Drive.enabled() && Drive.account()) await Drive.push(itemsRef.current);
          if (GDrive.enabled() && GAuth.live() && GDrive.hasScope()) await GDrive.push(itemsRef.current);
          if (CloudStore.enabled()) await CloudStore.push(itemsRef.current);
        } catch {
        }
        WidgetBridge.ready();
      })();
    }, [items, drainWidgetOps]);
    const undo = useCallback(() => {
      if (history.length === 0) return;
      const prev = stampChanges(items, history[history.length - 1]);
      setHistory((h) => h.slice(0, -1));
      setItems(prev);
      persist(prev);
    }, [history, items, persist]);
    const dismissShare = () => {
      if (!shareCand) return;
      const cur = itemsRef.current || fresh();
      upd({ ...cur, done: [shareCand.item, ...cur.done || []] });
      setShareCand(null);
    };
    const closeTop = () => {
      if (shortcutsOpen) setShortcutsOpen(false);
      else if (quickAddOpen) setQuickAddOpen(false);
      else if (shareCand) dismissShare();
      else if (complCand) setComplCand(null);
      else if (promoteCand) setPromoteCand(null);
      else if (editCand) setEditCand(null);
      else if (procItem) closeProc();
      else if (aiJob) closeAi();
      else if (showData) setShowData(false);
      else if (agentSheetOpen) setAgentSheetOpen(false);
      else if (capsuleOpen) setCapsuleOpen(false);
      else if (capOpen) setCapOpen(false);
      else if (navOpen) setNavOpen(false);
      else if (showForm) setShowForm(false);
      else return false;
      return true;
    };
    const closeTopRef = React.useRef(closeTop);
    closeTopRef.current = closeTop;
    const gChordRef = React.useRef({ pending: false, timer: null });
    const keyCtxRef = React.useRef({});
    keyCtxRef.current = {
      undo,
      go: (l) => {
        setActive(l);
        setCtx("all");
        setShowForm(false);
        setNavOpen(false);
      },
      hasBlockingModal: !!(complCand || promoteCand || editCand || procItem || aiJob || showData || agentSheetOpen || capOpen || navOpen || showForm || quickAddOpen || shortcutsOpen || shareCand || legacyPrompt)
    };
    useEffect(() => {
      const G_CHORDS = { t: "today", i: "inbox", n: "next", c: "calendar", p: "projects", w: "waiting", s: "someday", d: "done" };
      const clearChord = () => {
        if (gChordRef.current.timer) {
          clearTimeout(gChordRef.current.timer);
          gChordRef.current.timer = null;
        }
        gChordRef.current.pending = false;
      };
      const onKey = (e) => {
        if (e.key === "Escape") {
          clearChord();
          closeTopRef.current();
          return;
        }
        const t = e.target;
        const inField = !!(t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable || t.closest && t.closest("[contenteditable]")));
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey && !e.altKey) {
          if (inField) return;
          e.preventDefault();
          keyCtxRef.current.undo();
          return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || inField) return;
        if (e.key === "?") {
          clearChord();
          e.preventDefault();
          setShortcutsOpen((o) => !o);
          return;
        }
        if (keyCtxRef.current.hasBlockingModal) {
          clearChord();
          return;
        }
        if (gChordRef.current.pending) {
          clearChord();
          const dest = G_CHORDS[e.key.toLowerCase()];
          if (dest) {
            e.preventDefault();
            keyCtxRef.current.go(dest);
          }
          return;
        }
        if (e.key === "g" && !e.repeat) {
          e.preventDefault();
          clearChord();
          gChordRef.current.pending = true;
          gChordRef.current.timer = setTimeout(clearChord, 1e3);
          return;
        }
        if (e.key === "q" && !e.repeat) {
          e.preventDefault();
          setQuickAddOpen(true);
          return;
        }
        if (e.key === "[" && !e.repeat) {
          e.preventDefault();
          toggleSidebar();
          return;
        }
        if (e.key === "]" && !e.repeat) {
          e.preventDefault();
          toggleAgentPanel();
          return;
        }
        if (e.key === "/") {
          e.preventDefault();
          const el = document.querySelector("[data-search]");
          if (el) {
            el.focus();
            if (el.select) el.select();
          }
        }
      };
      window.addEventListener("keydown", onKey);
      return () => {
        clearChord();
        window.removeEventListener("keydown", onKey);
      };
    }, []);
    useEffect(() => {
      window.gtdBack = () => closeTopRef.current();
      if (window.GTDDesktop && window.GTDDesktop.onCapture)
        window.GTDDesktop.onCapture(() => {
          const el = document.querySelector("[data-capture]");
          if (el) el.focus();
        });
      const onView = (e) => {
        if (NAV.includes(e.detail) || e.detail === "feed" && Auth.available()) {
          setActive(e.detail);
          setCtx("all");
          setNavOpen(false);
        }
      };
      window.addEventListener("gtd:view", onView);
      return () => window.removeEventListener("gtd:view", onView);
    }, []);
    const triggerImport = (mode) => {
      importMode.current = mode;
      if (fileInputRef.current) fileInputRef.current.click();
    };
    const onImportFile = (e) => {
      const f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        let parsed;
        try {
          parsed = JSON.parse(reader.result);
        } catch {
          alert("Could not read that file — is it a valid GTD backup (.json)?");
          return;
        }
        if (!looksLikeState(parsed)) {
          alert("That doesn't look like a GTD backup file.");
          return;
        }
        const mig = migrate(parsed);
        const next = importMode.current === "replace" ? (() => {
          const keep = /* @__PURE__ */ new Set();
          LISTS.forEach((l) => (mig[l] || []).forEach((i) => keep.add(i.id)));
          const tombs = { ...mig.tombstones };
          LISTS.forEach((l) => (items[l] || []).forEach((i) => {
            if (!keep.has(i.id)) tombs[i.id] = Date.now();
          }));
          return { ...mig, tombstones: tombs };
        })() : mergeStates(items, mig);
        if (Array.isArray(parsed.archive) && parsed.archive.length) {
          setArchive(importMode.current === "replace" ? parsed.archive : mergeArchive(archiveRef.current, parsed.archive));
        } else if (importMode.current === "replace") {
          setArchive([]);
        }
        upd(next);
        setShowData(false);
        alert(importMode.current === "replace" ? "Data replaced from backup." : "Backup merged in.");
      };
      reader.readAsText(f);
    };
    const quickCapture = () => {
      if (!capture.trim()) return;
      captureThought(capture);
      setCapture("");
    };
    const quickCaptureSmart = () => {
      if (!capture.trim()) return;
      const parsed = resolveSmartTitle(capture, capDismissed);
      const title = parsed.matches && parsed.matches.length ? parsed.cleanTitle : capture.trim();
      const dur = parsed.duration || 0;
      const item = { ...mk(title), dueDate: parsed.dueDate || "", dueTime: parsed.dueDate ? parsed.dueTime || "" : "", duration: dur, time: dur > 0 ? durationToTimeBucket(dur) : "", recurrence: parsed.recurrence || "" };
      upd({ ...items, inbox: [item, ...items.inbox] });
      const cur = Pomo.load();
      if (cur && cur.phase === "work") savePomo({ ...cur, marks: (cur.marks || 0) + 1 });
      setCapture("");
      setCapDismissed(/* @__PURE__ */ new Set());
    };
    const formList = LISTS.includes(active) && active !== "done" ? active : "inbox";
    const addItem = () => {
      const parsed = resolveSmartTitle(form.title, formDismissed);
      const effTitle = parsed.matches && parsed.matches.length ? parsed.cleanTitle : form.title.trim();
      const effDue = formManual.dueDate ? form.dueDate : parsed.dueDate || form.dueDate;
      const effTime = effDue ? formManual.dueTime ? form.dueTime : parsed.dueTime || form.dueTime : "";
      const manualDur = Math.max(0, Math.min(1440, parseInt(form.duration, 10) || 0));
      const effDur = formManual.duration ? manualDur : parsed.duration || manualDur;
      const effRecRaw = formManual.recurrence ? form.recurrence : parsed.recurrence || form.recurrence;
      const effRecP = effRecRaw.trim() ? parseRecurrence(effRecRaw) : null;
      if (!effTitle || datesClash(form.startDate, effDue) || effRecRaw.trim() && !effRecP) return;
      const linkable = formList === "next" || formList === "waiting";
      const linked = linkable ? linkByPrefix(effTitle, items) : { title: effTitle, projectId: "" };
      const picked = linkable && (items.projects || []).find((p) => String(p.id) === form.projectId);
      const effBucket = form.time || (effDur > 0 ? durationToTimeBucket(effDur) : "");
      const item = { ...mk(linked.title), projectId: picked ? picked.id : linked.projectId, context: form.context, dueDate: effDue, dueTime: effTime, duration: effDur, startDate: form.startDate, waitingFor: form.waitingFor, energy: formList === "next" ? form.energy : "", time: formList === "next" ? effBucket : "", recurrence: effRecP ? effRecP.rule : "" };
      upd({ ...items, [formList]: [item, ...items[formList]] });
      setAdded(item.title);
      setForm({ ...EMPTY_FORM, projectId: form.projectId, context: form.context });
      setFormManual({ dueDate: false, dueTime: false, recurrence: false, duration: false });
      setFormDismissed(/* @__PURE__ */ new Set());
    };
    const move = (from, id, to, patch = {}) => {
      const item = items[from].find((i) => i.id === id);
      if (!item) return;
      const moved = relist({ ...item, ...to === "done" ? { doneFrom: from } : {}, ...patch }, from, to, isoDate(/* @__PURE__ */ new Date()));
      upd({ ...items, [from]: items[from].filter((i) => i.id !== id), [to]: [moved, ...items[to]] });
      if (procItem) closeProc();
    };
    const relocate = (from, item, to) => {
      const moved = relist(item, from, to, isoDate(/* @__PURE__ */ new Date()));
      upd({ ...items, [from]: items[from].filter((i) => i.id !== item.id), [to]: [moved, ...items[to] || []] });
      if (to === "waiting" && !moved.waitingFor) setEditCand({ list: "waiting", item: moved });
    };
    const restore = (id) => {
      const it2 = (items.done || []).find((i) => i.id === id);
      if (it2) move("done", id, restoreList(items, it2), { doneAt: void 0, doneFrom: void 0 });
    };
    const del = (list, id) => upd({
      ...items,
      [list]: items[list].filter((i) => i.id !== id),
      tombstones: { ...items.tombstones, [id]: Date.now() }
    });
    const applyEdit = (list, item, patch) => {
      if (list === "projects") {
        upd({ ...items, projects: items.projects.map((p) => p.id === item.id ? { ...p, title: patch.title, note: patch.note, dueDate: patch.dueDate, dueTime: patch.dueTime, startDate: patch.startDate, recurrence: patch.recurrence !== void 0 ? patch.recurrence : p.recurrence || "" } : p) });
        return;
      }
      upd({ ...items, [list]: items[list].map((i) => i.id === item.id ? {
        ...i,
        title: patch.title,
        note: patch.note,
        projectId: patch.projectId !== void 0 ? patch.projectId : i.projectId,
        context: patch.context,
        dueDate: patch.dueDate,
        dueTime: patch.dueTime,
        startDate: patch.startDate,
        waitingFor: patch.waitingFor,
        energy: patch.energy,
        time: patch.time,
        recurrence: patch.recurrence !== void 0 ? patch.recurrence : i.recurrence || ""
      } : i) });
    };
    const toggleFocus = (id) => {
      const t = isoDate(/* @__PURE__ */ new Date());
      upd({ ...items, next: items.next.map((i) => i.id === id ? { ...i, focusDate: i.focusDate === t ? "" : t } : i) });
    };
    const handleStalledDecision = (decision, proj, extra) => {
      let n = { ...items };
      if (decision === "next" && extra) {
        const a4 = { ...mk(extra.title), projectId: proj.id, context: extra.context, dueDate: extra.dueDate };
        n = { ...n, next: [a4, ...n.next] };
      }
      if (decision === "waiting" && extra) {
        const w2 = { ...mk(extra.waitingFor), waitingFor: extra.waitingFor, projectId: proj.id };
        n = { ...n, waiting: [w2, ...n.waiting] };
      }
      if (decision === "someday")
        n = { ...n, projects: n.projects.filter((p) => p.id !== proj.id), someday: [proj, ...n.someday] };
      if (decision === "close")
        n = { ...n, projects: n.projects.filter((p) => p.id !== proj.id), done: [{ ...proj, doneAt: ts(), doneFrom: "projects" }, ...n.done] };
      upd(n);
    };
    const confirmComplete = (list, id, decision, nextAct) => {
      const item = (items[list] || []).find((i) => i.id === id);
      if (!item) return;
      const pid = item.projectId || "";
      let n = completeItem(items, list, id, isoDate(/* @__PURE__ */ new Date()));
      if (decision === "next" && nextAct) n = { ...n, next: [nextAct, ...n.next] };
      if (decision === "close" && pid) {
        const p = n.projects.find((p2) => p2.id === pid);
        if (p) n = { ...n, projects: n.projects.filter((x) => x.id !== pid), done: [{ ...p, doneAt: ts(), doneFrom: "projects" }, ...n.done] };
      }
      if (decision === "waiting" && nextAct && pid) {
        const waitItem = { ...mk(nextAct.waitingFor), waitingFor: nextAct.waitingFor, projectId: pid };
        n = { ...n, waiting: [waitItem, ...n.waiting] };
      }
      if (decision === "someday" && pid) {
        const p = n.projects.find((p2) => p2.id === pid);
        if (p) n = { ...n, projects: n.projects.filter((x) => x.id !== pid), someday: [p, ...n.someday] };
        n = { ...n, next: n.next.filter((a4) => a4.projectId !== pid), someday: [...n.someday, ...n.next.filter((a4) => a4.projectId === pid)] };
      }
      upd(n);
      setComplCand(null);
    };
    const renderChat = (compact) => /* @__PURE__ */ React.createElement(
      ChatView,
      {
        compact,
        agent,
        model: aiModel,
        onModel: pickModel,
        items,
        todayISO: isoDate(/* @__PURE__ */ new Date()),
        onApply: applyAi,
        onSaveContext: (text2) => upd({ ...itemsRef.current, agentContext: text2 })
      }
    );
    const renderReview = (onGoto) => {
      const at2 = items._reviewedAt || 0;
      return /* @__PURE__ */ React.createElement(
        WeeklyReview,
        {
          items,
          todayISO: isoDate(/* @__PURE__ */ new Date()),
          reviewedAt: at2,
          daysSinceReview: at2 ? Math.floor((Date.now() - at2) / 864e5) : null,
          reviewDay: items._reviewDay == null ? 6 : items._reviewDay,
          onSetReviewDay: (d) => upd({ ...items, _reviewDay: d }),
          onComplete: () => {
            upd({ ...items, _reviewedAt: Date.now() });
            closeAi("review");
          },
          onGoto,
          ai: aiOn ? { ...aiPanel("review"), onRun: (facts) => runAi("review", facts) } : null
        }
      );
    };
    const [deskFloat, setDeskFloat] = useState(false);
    keyCtxRef.current.hasBlockingModal = keyCtxRef.current.hasBlockingModal || deskFloat;
    React.useEffect(() => {
      if (window.GTDDesktop) window.GTDDesktop.onMode((m) => setDeskFloat(m === "float"));
    }, []);
    const showMain = () => {
      if (window.GTDDesktop) window.GTDDesktop.expand();
      window.focus();
    };
    const floatComplete = (list, it2) => it2.projectId && !(it2.recurrence && parseRecurrence(it2.recurrence)) ? (setComplCand({ list, item: it2 }), showMain()) : confirmComplete(list, it2.id, "later", null);
    const renderFloat = () => {
      const today = day;
      const pm = projIndex(items);
      return /* @__PURE__ */ React.createElement(
        FloatToday,
        {
          items,
          todayISO: today,
          pnameOf: (i) => i && i.projectId && pm.get(i.projectId) || null,
          onComplete: floatComplete,
          onToggleFocus: toggleFocus,
          canUndo: history.length > 0,
          onUndo: undo,
          onOpen: (v) => {
            setActive(v);
            setCtx("all");
            setShowForm(false);
            showMain();
          },
          onCapture: captureThought,
          onStartPomo: canStartPomo ? startPomo : null,
          pomoBar: renderPomoBar(true),
          updateReady,
          onReload: () => window.location.reload(),
          inbox: {
            next: (it2, title) => move("inbox", it2.id, "next", { title, context: "@anywhere" }),
            start: canStartPomo ? (it2, title) => {
              move("inbox", it2.id, "next", { title, context: "@anywhere" });
              startPomo({ id: it2.id, title });
            } : null,
            to: (it2, list, patch) => move("inbox", it2.id, list, patch),
            trash: (it2) => del("inbox", it2.id),
            more: (it2) => {
              setProcItem(it2);
              showMain();
            },
            sort: aiOn ? () => agent.send(AGENT_SORT_INBOX) : null
          },
          renderView: (v, onGoto) => v === "chat" ? renderChat(true) : v === "review" ? renderReview(onGoto) : v === "calendar" ? /* @__PURE__ */ React.createElement(
            CalendarView,
            {
              compact: true,
              google,
              items,
              pnameOf: (i) => i && i.projectId && pm.get(i.projectId) || null,
              onComplete: floatComplete,
              onEdit: (list, item) => {
                setEditCand({ list, item });
                showMain();
              },
              onGoto
            }
          ) : null,
          onClose: showMain
        }
      );
    };
    const captureRef = React.useRef(null);
    const mainRef = React.useRef(null);
    const dockRef = useCallback((el) => {
      if (el) new ResizeObserver(() => {
        if (mainRef.current) mainRef.current.style.setProperty("--dock", el.offsetHeight + "px");
      }).observe(el);
    }, []);
    React.useEffect(() => {
      if (!LAUNCH.focusCapture) return;
      const t = setTimeout(() => {
        try {
          captureRef.current && captureRef.current.focus();
        } catch (e) {
        }
      }, 60);
      return () => clearTimeout(t);
    }, []);
    if (authAvailable && !authSession) return /* @__PURE__ */ React.createElement(AuthGate, null);
    if (authAvailable && authSession && !(authSession.profile && authSession.profile.handle)) {
      return /* @__PURE__ */ React.createElement(ProfileOnboarding, { session: authSession, onSignOut: () => Auth.signOut() });
    }
    if (!items) return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", color: "var(--muted)", fontSize: 14 } }, "Loading…");
    if (deskFloat) return renderFloat();
    const searchable = ["next", "waiting", "projects", "someday", "reference", "done"].includes(active);
    const raw = (items[active] || []).filter((i) => !searchable || matchesText(i, q2));
    const shown = active === "next" ? raw.filter((i) => (ctx === "all" || i.context === ctx) && fitsLevel(ENERGIES, i.energy, enerF) && fitsLevel(TIMES, i.time, timeF)) : raw;
    const counts = Object.fromEntries(LISTS.map((l) => [l, (items[l] || []).length]));
    const todayStart = /* @__PURE__ */ new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayDone = (items.done || []).filter((i) => new Date(i.doneAt || i.created) >= todayStart).length;
    const plannedCount = DATED.reduce((n, l) => n + (items[l] || []).filter((i) => i.dueDate).length, 0);
    const todayISO = day;
    const canDefer = active === "next" || active === "waiting";
    const liveShown = canDefer ? engageSort(shown.filter((i) => !isDeferred(i, todayISO)), todayISO) : shown;
    const deferredShown = canDefer ? shown.filter((i) => isDeferred(i, todayISO)).sort((a4, b) => a4.startDate.localeCompare(b.startDate)) : [];
    const todayList = todayRows(items, todayISO);
    const todayFocus = { count: todayList.length, overdue: todayList.some((r) => r._kind === "overdue") };
    const pmap = projIndex(items);
    const pnameOf = (i) => i && i.projectId && pmap.get(i.projectId) || null;
    const ctxs = items.contexts && items.contexts.length ? items.contexts : CONTEXTS;
    const projActions = {};
    const projWaiting = {};
    (items.next || []).forEach((a4) => {
      if (a4.projectId) (projActions[a4.projectId] = projActions[a4.projectId] || []).push(a4);
    });
    (items.waiting || []).forEach((a4) => {
      if (a4.projectId) (projWaiting[a4.projectId] = projWaiting[a4.projectId] || []).push(a4);
    });
    const reviewedAt = items._reviewedAt || 0;
    const reviewDay = items._reviewDay == null ? 6 : items._reviewDay;
    const daysSinceReview = reviewedAt ? Math.floor((Date.now() - reviewedAt) / 864e5) : null;
    const reviewWindowStart = (() => {
      const d = /* @__PURE__ */ new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - (d.getDay() - reviewDay + 7) % 7);
      return d.getTime();
    })();
    const reviewDue = reviewedAt < reviewWindowStart;
    const odReady = Drive.available();
    const odOn = odReady && Drive.enabled() && !!odAccount;
    const gdReady = GDrive.available();
    const gdEnabled = gdReady && GDrive.enabled();
    const gdExpired = gdEnabled && !GAuth.live();
    const gdNoScope = gdEnabled && GAuth.live() && !GDrive.hasScope();
    const gdOn = gdEnabled && GAuth.live() && GDrive.hasScope();
    const cloudOn = CloudStore.enabled();
    const anyCloudReady = odReady || gdReady || cloudOn;
    const anyCloudOn = odOn || gdOn || cloudOn;
    const anySyncFailed = odOn && odSyncFailed || gdOn && gdSyncFailed || gdNoScope || cloudOn && cloudSyncFailed;
    const syncLabel = !anyCloudReady ? null : !anyCloudOn && !gdEnabled ? "Connect cloud sync" : syncing ? "Syncing…" : typeof navigator !== "undefined" && navigator.onLine === false ? "Offline" : anySyncFailed ? "Sync failed — open Settings" : gdExpired && !odOn && !cloudOn ? "Reconnect Google" : lastSyncRef.current ? `Synced ${relTime(lastSyncRef.current)}` : "Connected";
    const go = (l) => {
      setActive(l);
      setCtx("all");
      setShowForm(false);
      setNavOpen(false);
    };
    const badgeOf = (l) => l === "today" ? todayFocus.count : l === "inbox" ? counts.inbox : 0;
    const navDay = authAvailable ? [...NAV_DAY, "feed"] : NAV_DAY;
    const navMore = NAV_MORE.filter((l) => l !== "chat" || aiOn);
    const moreShown = moreNav || navMore.includes(active);
    const navRow = (l) => /* @__PURE__ */ React.createElement("button", { key: l, className: "nav-row" + (active === l ? " on" : ""), "aria-current": active === l ? "page" : void 0, onClick: () => go(l) }, /* @__PURE__ */ React.createElement(Ico, { n: l }), /* @__PURE__ */ React.createElement("span", null, META[l].label), l === "review" && reviewDue ? /* @__PURE__ */ React.createElement("em", null, "due") : badgeOf(l) > 0 && /* @__PURE__ */ React.createElement("b", { className: l === "today" && todayFocus.overdue ? "late" : "" }, badgeOf(l)));
    const inTasks = NAV_TASKS.includes(active) || navMore.includes(active);
    const inboxNow = active === "inbox" && shown.length ? shown[shown.length - 1 - inboxSkip % shown.length] : null;
    const card = (item) => /* @__PURE__ */ React.createElement(
      ItemCard,
      {
        key: item.id,
        item,
        list: active,
        pname: pnameOf(item),
        onComplete: () => setComplCand({ list: active, item }),
        onDelete: () => del(active, item.id),
        onMove: (to) => relocate(active, item, to),
        onPromote: active === "next" ? () => setPromoteCand(item) : null,
        onEdit: () => setEditCand({ list: active, item }),
        onToggleFocus: active === "next" && !isDeferred(item, todayISO) ? () => toggleFocus(item.id) : null,
        focused: active === "next" && item.focusDate === todayISO,
        onStartPomo: active === "next" && canStartPomo && !isDeferred(item, todayISO) ? () => startPomo(item) : null
      }
    );
    return /* @__PURE__ */ React.createElement("div", { className: "app-shell" + (sidebarCollapsed ? " side-collapsed" : "") + (dockedOpen ? " agent-docked" : "") }, /* @__PURE__ */ React.createElement("aside", { className: "app-sidebar", "aria-hidden": sidebarCollapsed || void 0 }, /* @__PURE__ */ React.createElement("div", { className: "sb-head" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, "Cadence"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: toggleSidebar, title: "Hide sidebar ([)", "aria-label": "Hide sidebar", style: { minWidth: 36, minHeight: 36 } }, /* @__PURE__ */ React.createElement(Ico, { n: "sidebar", s: 18 }))), /* @__PURE__ */ React.createElement("div", { className: "sb-capture" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        ref: captureRef,
        "data-capture": "",
        className: "in",
        value: capture,
        onChange: (e) => setCapture(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && quickCapture(),
        placeholder: "New thought",
        "aria-label": "Capture to Inbox"
      }
    ), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: quickCapture, "aria-label": "Add to Inbox", style: { padding: 0, flex: "0 0 44px" } }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 18 }))), /* @__PURE__ */ React.createElement("nav", null, navDay.map(navRow), /* @__PURE__ */ React.createElement("div", { className: "nav-head" }, "Tasks"), NAV_TASKS.map(navRow), /* @__PURE__ */ React.createElement("button", { className: "nav-head", "aria-expanded": moreShown, onClick: () => setMoreNav((m) => !m) }, "More ", /* @__PURE__ */ React.createElement(Ico, { n: moreShown ? "up" : "down", s: 14 })), moreShown && navMore.map(navRow)), /* @__PURE__ */ React.createElement("div", { className: "sb-foot" }, /* @__PURE__ */ React.createElement("button", { className: "nav-row", onClick: () => setShowData(true) }, /* @__PURE__ */ React.createElement(Ico, { n: "settings" }), /* @__PURE__ */ React.createElement("span", null, "Settings")), syncLabel && /* @__PURE__ */ React.createElement("button", { className: "sync-row" + (anySyncFailed || gdExpired && !odOn ? " late" : ""), onClick: () => setShowData(true) }, syncLabel), /* @__PURE__ */ React.createElement("div", { className: "sync-row" }, "Cadence ", APP_VERSION))), /* @__PURE__ */ React.createElement("div", { className: "app-main", ref: mainRef }, /* @__PURE__ */ React.createElement("div", { className: "main-body" + (active === "calendar" ? " roomy" : ["today", "review", "chat"].includes(active) ? "" : " narrow"), key: active, onScroll: (e) => e.currentTarget.classList.toggle("scrolled", e.currentTarget.scrollTop > 4) }, /* @__PURE__ */ React.createElement("header", { className: "main-head" }, /* @__PURE__ */ React.createElement("div", { className: "head-left" }, sidebarCollapsed && /* @__PURE__ */ React.createElement("button", { type: "button", className: "gbtn wide-only", onClick: toggleSidebar, title: "Show sidebar ([)", "aria-label": "Show sidebar" }, /* @__PURE__ */ React.createElement(Ico, { n: "sidebar", s: 18 })), /* @__PURE__ */ React.createElement("div", { className: "titles" }, active === "today" && /* @__PURE__ */ React.createElement("small", null, (/* @__PURE__ */ new Date(day + "T12:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "")), /* @__PURE__ */ React.createElement("h1", null, META[active].label))), /* @__PURE__ */ React.createElement("div", { className: "tools" }, history.length > 0 && /* @__PURE__ */ React.createElement("button", { onClick: undo, title: "Undo (Ctrl+Z)", "aria-label": "Undo", className: "gbtn" }, /* @__PURE__ */ React.createElement(Ico, { n: "undo" })), canStartPomo && ["inbox", "next", "review"].includes(active) && /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => startPomo({ id: null, title: active === "next" && ctx !== "all" ? `Batch ${ctx}` : META[active].label }),
        title: "Start a pomodoro on this view — clear the Inbox, run the review, or batch small actions in one context",
        "aria-label": "Start a pomodoro on this view",
        className: "gbtn"
      },
      /* @__PURE__ */ React.createElement(Ico, { n: "timer" })
    ), window.GTDDesktop && /* @__PURE__ */ React.createElement("button", { onClick: window.GTDDesktop.float, title: "Shrink to a floating, always-on-top window", className: "gbtn" }, /* @__PURE__ */ React.createElement(Ico, { n: "shrink", s: 18 }), " Float"), (anySyncFailed || gdExpired && !odOn) && /* @__PURE__ */ React.createElement("button", { onClick: () => setShowData(true), title: gdExpired && !odOn ? "Google session ended. Open Settings to reconnect." : "The last cloud sync failed. Open Settings.", "aria-label": "Sync needs attention. Open Settings", className: "gbtn warn" }, /* @__PURE__ */ React.createElement(Ico, { n: "cloud" }), " !"), formList === active && active !== "inbox" && /* @__PURE__ */ React.createElement("button", { onClick: () => {
      setAdded("");
      setFormManual({ dueDate: false, dueTime: false, recurrence: false, duration: false });
      setFormDismissed(/* @__PURE__ */ new Set());
      setShowForm(true);
    }, className: "gbtn", "aria-label": "Add", title: "Add" }, /* @__PURE__ */ React.createElement(Ico, { n: "plus" })), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "gbtn wide-only",
        onClick: toggleTheme,
        title: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        "aria-label": theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      },
      /* @__PURE__ */ React.createElement(Ico, { n: theme === "dark" ? "today" : "moon", s: 18 })
    ), /* @__PURE__ */ React.createElement("button", { className: "gbtn phone-only", onClick: () => setShowData(true), "aria-label": "Settings" }, /* @__PURE__ */ React.createElement(Ico, { n: "settings" })))), inTasks && /* @__PURE__ */ React.createElement("nav", { className: "task-tabs seg phone-only", "aria-label": "Task lists" }, NAV_TASKS.map((l) => /* @__PURE__ */ React.createElement("button", { key: l, className: active === l ? "on" : "", "aria-current": active === l ? "page" : void 0, onClick: () => go(l) }, META[l].label, l === "inbox" && counts.inbox > 0 ? " " + counts.inbox : "")), /* @__PURE__ */ React.createElement("button", { className: navMore.includes(active) ? "on" : "", "aria-expanded": navOpen, onClick: () => setNavOpen(true) }, "More")), active === "next" && /* @__PURE__ */ React.createElement("div", { className: "filter-bar" }, ["all", ...ctxs].map((c) => /* @__PURE__ */ React.createElement("button", { key: c, onClick: () => setCtx(c), "aria-pressed": ctx === c, className: "chip" + (ctx === c ? " on" : "") }, c === "all" ? "All" : c)), /* @__PURE__ */ React.createElement("select", { value: enerF, onChange: (e) => setEnerF(e.target.value), title: "Filter by energy available", "aria-label": "Energy available", className: "chip" + (enerF !== "all" ? " on" : "") }, /* @__PURE__ */ React.createElement("option", { value: "all" }, "Any energy"), ENERGIES.map((e) => /* @__PURE__ */ React.createElement("option", { key: e, value: e }, e, " energy"))), /* @__PURE__ */ React.createElement("select", { value: timeF, onChange: (e) => setTimeF(e.target.value), title: "Filter by time available", "aria-label": "Time available", className: "chip" + (timeF !== "all" ? " on" : "") }, /* @__PURE__ */ React.createElement("option", { value: "all" }, "Any time"), TIMES.map((t) => /* @__PURE__ */ React.createElement("option", { key: t, value: t }, t)))), /* @__PURE__ */ React.createElement("div", { className: active === "chat" ? "fills" : active === "calendar" ? "cal-page" : active === "today" || active === "review" ? "" : "col" }, searchable && ((items[active] || []).length > 5 || q2) && /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "search",
        "data-search": "",
        className: "in find",
        value: q2,
        onChange: (e) => setQ(e.target.value),
        placeholder: "Search " + META[active].label + "…",
        "aria-label": "Search " + META[active].label
      }
    ), active === "today" ? /* @__PURE__ */ React.createElement(
      TodayView,
      {
        items,
        google,
        archive,
        todayISO,
        pnameOf,
        reviewDue,
        onComplete: (list, item) => setComplCand({ list, item }),
        onToggleFocus: toggleFocus,
        onStartPomo: canStartPomo ? startPomo : null,
        onEdit: (list, item) => setEditCand({ list, item }),
        onGoto: go
      }
    ) : active === "calendar" ? /* @__PURE__ */ React.createElement(
      CalendarView,
      {
        items,
        google,
        pnameOf,
        onComplete: (list, item) => setComplCand({ list, item }),
        onEdit: (list, item) => setEditCand({ list, item }),
        onRescheduleTask: (list, id, patch) => {
          const cur = itemsRef.current;
          upd({ ...cur, [list]: (cur[list] || []).map((i) => i.id === id ? { ...i, ...patch } : i) });
        },
        onGoto: go
      }
    ) : active === "workout" ? /* @__PURE__ */ React.createElement(
      WorkoutView,
      {
        items,
        archive,
        onPlans: (p) => upd({ ...itemsRef.current, workoutPlans: p }),
        onFinish: (it2) => {
          const cur = itemsRef.current || fresh();
          if (authAvailable && authSession) {
            setShareCand({ item: it2, priorLog: workoutLog(cur, archiveRef.current) });
          } else {
            upd({ ...cur, done: [it2, ...cur.done || []] });
          }
        }
      }
    ) : active === "feed" && authAvailable ? /* @__PURE__ */ React.createElement(
      FeedView,
      {
        currentUserId: authSession && authSession.user ? authSession.user.id : "",
        onSavePlan: (post) => {
          const plan = workoutPlanFromPost(post);
          const cur = itemsRef.current || fresh();
          upd({ ...cur, workoutPlans: [...workoutPlans(cur), plan] });
        }
      }
    ) : active === "chat" ? renderChat(false) : active === "review" ? renderReview(go) : active === "projects" ? shown.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { list: "projects" }) : shown.map((p) => /* @__PURE__ */ React.createElement(
      ProjCard,
      {
        key: p.id,
        proj: p,
        actions: projActions[p.id] || [],
        waiting: projWaiting[p.id] || [],
        ctxs,
        onDelete: () => del("projects", p.id),
        onEdit: () => setEditCand({ list: "projects", item: p }),
        onEditAction: (l, a4) => setEditCand({ list: l, item: a4 }),
        onCompleteAction: (l, id) => setComplCand({ list: l, item: (items[l] || []).find((i) => i.id === id) }),
        onDeleteAction: (l, id) => del(l, id),
        onStalledDecision: handleStalledDecision,
        onAiBreakdown: aiOn ? (pr2) => runAi("breakdown", pr2) : null
      }
    )) : active === "done" ? /* @__PURE__ */ React.createElement(DoneView, { items: shown, pnameOf, archiveCount: archive.length, onRestore: restore, del }) : active === "inbox" ? !inboxNow ? /* @__PURE__ */ React.createElement(EmptyState, { list: "inbox" }) : /* @__PURE__ */ React.createElement(
      InboxFocus,
      {
        item: inboxNow,
        total: shown.length,
        rest: shown.filter((i) => i !== inboxNow),
        onProcess: () => setProcItem(inboxNow),
        onSkip: shown.length > 1 ? () => setInboxSkip((s) => s + 1) : null,
        onPick: (it2) => setInboxSkip(shown.length - 1 - shown.indexOf(it2)),
        onEdit: () => setEditCand({ list: "inbox", item: inboxNow }),
        onSort: aiOn ? () => {
          agent.send(AGENT_SORT_INBOX);
          setActive("chat");
        } : null
      }
    ) : liveShown.length === 0 && deferredShown.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { list: active, ctx }) : /* @__PURE__ */ React.createElement("div", null, active === "next" && /* @__PURE__ */ React.createElement(GoogleDay, { google, brief: true }), liveShown.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "panel" }, liveShown.map(card)), deferredShown.length > 0 && /* @__PURE__ */ React.createElement(DeferredSection, { count: deferredShown.length }, deferredShown.map(card))))), /* @__PURE__ */ React.createElement("div", { className: "siri-backdrop" + (capsuleOpen && !dockedOpen ? " open" : ""), "aria-hidden": "true", onClick: () => setCapsuleOpen(false) }), /* @__PURE__ */ React.createElement("div", { className: "dock", ref: dockRef }, updateReady && /* @__PURE__ */ React.createElement("div", { className: "bubble glass toast" }, /* @__PURE__ */ React.createElement("span", null, "A new version is ready."), /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri btn-sm", onClick: () => window.location.reload() }, "Reload"), /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => setUpdateReady(false), title: "Dismiss", "aria-label": "Dismiss" }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 18 }))), /* @__PURE__ */ React.createElement(
      DynamicCapsule,
      {
        open: capsuleOpen && !dockedOpen,
        agentDocked,
        onToggleDock: toggleAgentDocked,
        onOpen: () => setCapsuleOpen(true),
        onClose: () => setCapsuleOpen(false),
        pomo,
        pomoConfig: items && items.pomoConfig,
        onStopPomo: () => savePomo(null),
        onCaptureThought: captureThought,
        onBreakPomo: (ms) => savePomo(pomoBreakStart(pomo, Date.now(), itemsRef.current.pomoConfig, ms)),
        onSkipPomo: () => savePomo({ ...pomo, phase: "idle", endsAt: 0 }),
        onNextPomo: () => startPomo({ id: pomo.itemId, title: pomo.title }),
        session: serverAgent,
        legacyAgent: agent,
        legacyAiOn: aiOn,
        legacyModel: aiModel,
        onLegacyModel: pickModel,
        items,
        todayISO: day,
        onApplyLegacy: applyAi,
        onSaveContext: (txt) => upd({ ...itemsRef.current, agentContext: txt }),
        onOpenSettings: () => setShowData(true)
      }
    ), /* @__PURE__ */ React.createElement(RestBar, { onOpen: () => go("workout"), awake: active === "workout" }), /* @__PURE__ */ React.createElement("div", { className: "tabbar phone-only" }, /* @__PURE__ */ React.createElement("nav", { className: "tabs glass", "aria-label": "Main" }, [["today", "Today"], ["tasks", "Tasks"], ["calendar", "Calendar"], ["workout", "Training"], ...authAvailable ? [["feed", "Feed"]] : []].map(([l, label]) => {
      const on2 = l === "tasks" ? inTasks : active === l;
      return /* @__PURE__ */ React.createElement("button", { key: l, className: on2 ? "on" : "", "aria-current": on2 ? "page" : void 0, onClick: () => {
        if (active === (l === "tasks" ? "next" : l)) mainRef.current.firstChild.scrollTo({ top: 0, behavior: "smooth" });
        else go(l === "tasks" ? "next" : l);
      } }, /* @__PURE__ */ React.createElement(Ico, { n: l === "tasks" ? "next" : l, s: 24 }), /* @__PURE__ */ React.createElement("span", null, label), l === "tasks" && counts.inbox > 0 && /* @__PURE__ */ React.createElement("i", { "aria-label": counts.inbox + " in the Inbox" }));
    })), /* @__PURE__ */ React.createElement("button", { className: "tab-add", onClick: () => setCapOpen(true), "aria-label": "Capture a thought" }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 28 }))))), dockedOpen && /* @__PURE__ */ React.createElement("aside", { className: "app-agent-sidebar wide-only", "aria-label": "Cadence AI sidebar" }, /* @__PURE__ */ React.createElement("div", { className: "siri-top" }, /* @__PURE__ */ React.createElement("div", { className: "siri-top-left" }, /* @__PURE__ */ React.createElement("div", { className: "ai-orb", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("b", null, "Cadence AI")), /* @__PURE__ */ React.createElement("div", { className: "agent-head-acts" }, serverAgent.serverEnabled && serverAgent.messages.length > 0 && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: serverAgent.newChat }, "New chat"), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "ibtn wide-only",
        onClick: toggleAgentDocked,
        "aria-label": "Shrink to capsule",
        title: "Return to floating capsule",
        style: { minWidth: 34, minHeight: 34 }
      },
      /* @__PURE__ */ React.createElement(Ico, { n: "shrink", s: 16 })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "ibtn",
        onClick: () => setCapsuleOpen(false),
        title: "Close assistant (Esc)",
        "aria-label": "Close assistant",
        style: { minWidth: 34, minHeight: 34 }
      },
      /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 })
    ))), /* @__PURE__ */ React.createElement(
      AssistantPanel,
      {
        inCapsule: true,
        capsuleOpen,
        agentDocked,
        session: serverAgent,
        legacyAgent: agent,
        legacyAiOn: aiOn,
        legacyModel: aiModel,
        onLegacyModel: pickModel,
        items,
        todayISO: day,
        onApplyLegacy: applyAi,
        onSaveContext: (txt) => upd({ ...itemsRef.current, agentContext: txt }),
        onOpenSettings: () => setShowData(true)
      }
    )), agentSheetOpen && /* @__PURE__ */ React.createElement(Sheet, { title: "Assistant", onClose: () => setAgentSheetOpen(false) }, /* @__PURE__ */ React.createElement(
      AssistantPanel,
      {
        session: serverAgent,
        legacyAgent: agent,
        legacyAiOn: aiOn,
        legacyModel: aiModel,
        onLegacyModel: pickModel,
        items,
        todayISO: day,
        onApplyLegacy: applyAi,
        onSaveContext: (txt) => upd({ ...itemsRef.current, agentContext: txt }),
        onOpenSettings: () => {
          setAgentSheetOpen(false);
          setShowData(true);
        }
      }
    )), navOpen && /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "More", onClose: () => setNavOpen(false) }, navMore.map(navRow)), capOpen && /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "What's on your mind?", label: "Capture", onClose: () => setCapOpen(false) }, /* @__PURE__ */ React.createElement("form", { style: { display: "flex", gap: 8, alignItems: "flex-start" }, onSubmit: (e) => {
      e.preventDefault();
      if (capture.trim()) quickCaptureSmart();
      setCapOpen(false);
    } }, /* @__PURE__ */ React.createElement(
      SmartTitleInput,
      {
        id: "cap",
        box: true,
        autoFocus: true,
        value: capture,
        onChange: setCapture,
        dismissed: capDismissed,
        onDismiss: (k) => setCapDismissed((s) => {
          const n = new Set(s);
          n.add(k);
          return n;
        }),
        onEnter: () => {
          if (capture.trim()) quickCaptureSmart();
          setCapOpen(false);
        },
        placeholder: "Goes to your Inbox",
        ariaLabel: "What's on your mind?"
      }
    ), /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", style: { minHeight: 50 } }, "Save"))), showForm && formList === active && (() => {
      const recTrim = form.recurrence.trim();
      const recParsed = recTrim ? parseRecurrence(recTrim) : null;
      const recInvalid = !!(recTrim && !recParsed);
      return /* @__PURE__ */ React.createElement(
        Sheet,
        {
          title: "Add to " + META[active].label,
          onClose: () => setShowForm(false),
          action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: addItem, disabled: !form.title.trim() || recInvalid }, "Add")
        },
        /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow", style: { alignItems: "stretch" } }, /* @__PURE__ */ React.createElement(
          SmartTitleInput,
          {
            autoFocus: true,
            value: form.title,
            ariaLabel: "Title",
            onChange: (v) => setForm((f) => ({ ...f, title: v })),
            dismissed: formDismissed,
            onDismiss: (k) => setFormDismissed((s) => {
              const n = new Set(s);
              n.add(k);
              return n;
            }),
            manual: formManual,
            onEnter: addItem,
            placeholder: placeFor(formList)
          }
        )), active === "waiting" && /* @__PURE__ */ React.createElement(Field, { name: "From whom" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: form.waitingFor, onChange: (e) => setForm({ ...form, waitingFor: e.target.value }), placeholder: "Person or source" }))),
        added && /* @__PURE__ */ React.createElement("div", { className: "note-line form", role: "status", style: { paddingTop: 0 } }, "Added “", added, "”. Add another, or close."),
        ["next", "projects", "waiting"].includes(active) && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, (active === "next" || active === "waiting") && items.projects.length > 0 && /* @__PURE__ */ React.createElement(Pick, { name: "Project", none: "None", value: form.projectId, onChange: (v) => setForm({ ...form, projectId: v }), options: items.projects.map((p) => [p.id, p.title]) }), active === "next" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: form.context, onChange: (v) => setForm({ ...form, context: v }), options: ctxs }), /* @__PURE__ */ React.createElement(Pick, { name: "Energy", none: "Any", value: form.energy, onChange: (v) => setForm({ ...form, energy: v }), options: ENERGIES }), /* @__PURE__ */ React.createElement(Pick, { name: "Time needed", none: "Not set", value: form.time, onChange: (v) => setForm({ ...form, time: v }), options: TIMES })), /* @__PURE__ */ React.createElement(
          DateFields,
          {
            start: form.startDate,
            setStart: (v) => setForm((f) => ({ ...f, startDate: v })),
            due: form.dueDate,
            setDue: (v) => {
              setFormManual((m) => ({ ...m, dueDate: true }));
              setForm((f) => ({ ...f, dueDate: v, dueTime: v ? f.dueTime : "" }));
            },
            time: form.dueTime,
            setTime: (v) => {
              setFormManual((m) => ({ ...m, dueTime: true }));
              setForm((f) => ({ ...f, dueTime: v }));
            }
          }
        ), /* @__PURE__ */ React.createElement(Field, { name: "Duration (min)" }, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "number",
            min: "0",
            max: "1440",
            className: "in",
            "aria-label": "Duration (minutes)",
            value: form.duration,
            placeholder: "e.g. 120",
            onChange: (e) => {
              setFormManual((m) => ({ ...m, duration: true }));
              setForm((f) => ({ ...f, duration: e.target.value }));
            }
          }
        )), /* @__PURE__ */ React.createElement(Field, { name: "Repeat", hint: recInvalid ? /* @__PURE__ */ React.createElement("span", { role: "alert", className: "late" }, "Unrecognized rule") : recParsed ? recParsed.rule : null }, /* @__PURE__ */ React.createElement(
          "input",
          {
            className: "in",
            "aria-label": "Recurrence",
            value: form.recurrence,
            placeholder: "every weekday, every! 3 days",
            onChange: (e) => {
              setFormManual((m) => ({ ...m, recurrence: true }));
              setForm((f) => ({ ...f, recurrence: e.target.value }));
            }
          }
        ), form.recurrence && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: () => {
          setFormManual((m) => ({ ...m, recurrence: true }));
          setForm((f) => ({ ...f, recurrence: "" }));
        }, title: "Clear recurrence", "aria-label": "Clear recurrence", style: { minWidth: 32, minHeight: 32 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 }))))
      );
    })(), quickAddOpen && /* @__PURE__ */ React.createElement(
      QuickAddSheet,
      {
        defaultList: formList,
        ctxs,
        projects: items.projects,
        items,
        onAdd: (dest, item) => {
          upd({ ...items, [dest]: [item, ...items[dest] || []] });
          setQuickAddOpen(false);
        },
        onClose: () => setQuickAddOpen(false)
      }
    ), shortcutsOpen && /* @__PURE__ */ React.createElement(ShortcutsSheet, { onClose: () => setShortcutsOpen(false) }), /* @__PURE__ */ React.createElement(
      "input",
      {
        ref: fileInputRef,
        type: "file",
        accept: "application/json,.json",
        onChange: onImportFile,
        style: { display: "none" }
      }
    ), legacyPrompt && /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "Import existing tasks?", onClose: () => {
      Store.dismissLegacy();
      setLegacyPrompt(false);
    } }, /* @__PURE__ */ React.createElement("div", { className: "meta", style: { marginBottom: 16, lineHeight: 1.5 } }, "This browser has tasks saved before you signed in. Import them into your account, or start fresh?"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri wide", style: { marginBottom: 8 }, onClick: () => {
      const claimed = Store.claimLegacy();
      const next = claimed || Store.loadLocal() || fresh();
      itemsRef.current = next;
      setItems(next);
      const arch = Store.loadArchive();
      archiveRef.current = arch;
      setArchiveState(arch);
      setHistory([]);
      setLegacyPrompt(false);
      fullSyncRef.current();
    } }, "Import existing tasks into my account"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost wide", onClick: () => {
      Store.dismissLegacy();
      setLegacyPrompt(false);
    } }, "Start fresh")), shareCand && /* @__PURE__ */ React.createElement(
      ShareWorkoutSheet,
      {
        item: shareCand.item,
        priorLog: shareCand.priorLog,
        onSaveLocal: (it2) => {
          const cur = itemsRef.current || fresh();
          upd({ ...cur, done: [it2, ...cur.done || []] });
        },
        onClose: () => setShareCand(null)
      }
    ), showData && /* @__PURE__ */ React.createElement(
      DataModal,
      {
        counts,
        archiveCount: archive.length,
        account: authAvailable && authSession ? {
          session: authSession,
          syncing,
          lastSynced: cloudLastSyncRef.current,
          failed: cloudSyncFailed,
          onSyncNow: syncNow,
          onSignOut: () => {
            setShowData(false);
            Auth.signOut();
          }
        } : null,
        pomoConfig: items.pomoConfig,
        onPomoConfig: (c) => upd({ ...itemsRef.current, pomoConfig: c }),
        contexts: ctxs,
        onAddContext: (c) => {
          let x = (c || "").trim();
          if (!x) return;
          if (!x.startsWith("@")) x = "@" + x;
          if (items.contexts.some((e) => e.toLowerCase() === x.toLowerCase())) return;
          upd({ ...items, contexts: [...items.contexts, x] });
        },
        onDelContext: (c) => {
          if (c === "@anywhere") return;
          upd({ ...items, contexts: items.contexts.filter((x) => x !== c) });
        },
        onExport: () => exportData({ ...items, archive }),
        onImport: triggerImport,
        cloud: {
          ready: odReady,
          configured: !!MS_CLIENT_ID,
          account: odAccount,
          syncing,
          lastSynced: odLastSyncRef.current,
          failed: odSyncFailed,
          onConnect: connectDrive,
          onDisconnect: disconnectDrive,
          onSyncNow: syncNow
        },
        gAuth: {
          configured: GAuth.configured(),
          available: GAuth.available(),
          live: GAuth.live(),
          email: GAuth.email(),
          err: gAuthErr,
          onConnect: connectGoogle,
          onSignOut: signOutGoogle
        },
        gdrive: {
          ready: gdReady,
          enabled: gdEnabled,
          hasScope: GDrive.hasScope(),
          syncing,
          lastSynced: gdLastSyncRef.current,
          failed: gdSyncFailed,
          error: gdError,
          onConnect: connectGDrive,
          onDisconnect: disconnectGDrive,
          onSyncNow: syncNow
        },
        google,
        view: active,
        ai: {
          hasKey: aiOn,
          masked: Ai.masked(),
          model: aiModel,
          onModel: pickModel,
          online: aiOnline,
          test: aiTest,
          onSave: saveAiKey,
          onClear: () => saveAiKey(""),
          onTest: testAiKey
        },
        onClose: () => setShowData(false)
      }
    ), complCand && complCand.item && /* @__PURE__ */ React.createElement(
      CompleteModal,
      {
        item: complCand.item,
        list: complCand.list,
        pname: pnameOf(complCand.item),
        ctxs,
        onConfirm: (d, a4) => confirmComplete(complCand.list, complCand.item.id, d, a4),
        onClose: () => setComplCand(null)
      }
    ), promoteCand && /* @__PURE__ */ React.createElement(
      PromoteModal,
      {
        item: promoteCand,
        onConfirm: (outcome) => {
          const proj = { ...mk(outcome), dueDate: promoteCand.dueDate || "" };
          upd({
            ...items,
            next: items.next.map((a4) => a4.id === promoteCand.id ? { ...a4, projectId: proj.id } : a4),
            projects: [proj, ...items.projects]
          });
          setPromoteCand(null);
        },
        onClose: () => setPromoteCand(null)
      }
    ), editCand && /* @__PURE__ */ React.createElement(
      EditModal,
      {
        item: editCand.item,
        list: editCand.list,
        ctxs,
        projects: items.projects,
        onConfirm: (patch) => {
          applyEdit(editCand.list, editCand.item, patch);
          setEditCand(null);
        },
        onClose: () => setEditCand(null)
      }
    ), aiJob && aiJob.kind === "breakdown" && /* @__PURE__ */ React.createElement(
      AiModal,
      {
        title: "Break down a project",
        subtitle: aiJob.target ? aiJob.target.title : "",
        ai: { ...aiPanel("breakdown"), onRun: () => runAi("breakdown", aiJob.target) }
      }
    ), procItem && /* @__PURE__ */ React.createElement(
      ProcessModal,
      {
        item: procItem,
        ctxs,
        projects: items.projects,
        ai: aiOn ? ((p) => ({ ...p, onRun: () => runAi("clarify", procItem), onApply: (c) => {
          p.onApply(c);
          setProcItem(null);
        } }))(aiPanel("clarify")) : null,
        onMove: (to, patch) => move("inbox", procItem.id, to, patch),
        onMoveAsProject: (patch, first) => {
          const src = items.inbox.find((i) => i.id === procItem.id);
          if (!src) return;
          let n = { ...items, inbox: items.inbox.filter((i) => i.id !== procItem.id), projects: [{ ...src, ...patch }, ...items.projects] };
          if (first.type === "next") {
            const a4 = { ...mk(first.title), projectId: src.id, context: first.context, dueDate: first.dueDate, dueTime: first.dueTime || "", startDate: first.startDate };
            n = { ...n, next: [a4, ...n.next] };
          } else {
            const w2 = { ...mk(first.waitingFor), waitingFor: first.waitingFor, projectId: src.id };
            n = { ...n, waiting: [w2, ...n.waiting] };
          }
          upd(n);
          closeProc();
        },
        onTrash: () => {
          del("inbox", procItem.id);
          closeProc();
        },
        onClose: closeProc
      }
    ));
  }
  function DoneView({ items, pnameOf, archiveCount, onRestore, del }) {
    const [groupBy, setGroupBy] = useState("time");
    const archiveNote = archiveCount > 0 && /* @__PURE__ */ React.createElement("div", { className: "note-line" }, archiveCount, " older item", archiveCount !== 1 ? "s" : "", " in the archive (rotated out after ", ARCHIVE_DAYS, " days, included in backup files).");
    if (items.length === 0) return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(EmptyState, { list: "done" }), archiveNote);
    const groups = groupBy === "time" ? doneByTime(items) : doneByProject(items, pnameOf);
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Seg, { label: "Group by", value: groupBy, onChange: setGroupBy, options: [["time", "By date"], ["project", "By project"]] }), groups.map((g2) => /* @__PURE__ */ React.createElement(Fold, { key: g2.label, title: g2.label, count: g2.items.length, start: g2.defaultOpen }, g2.items.map((item) => /* @__PURE__ */ React.createElement(
      ItemCard,
      {
        key: item.id,
        item,
        list: "done",
        pname: pnameOf ? pnameOf(item) : null,
        onRestore: () => onRestore(item.id),
        onDelete: () => del("done", item.id)
      }
    )))), archiveNote);
  }
  function Fold({ title, count, start, children }) {
    const [open, setOpen] = useState(!!start);
    return /* @__PURE__ */ React.createElement("section", { className: "panel fold" + (open ? " open" : "") }, /* @__PURE__ */ React.createElement("button", { className: "fold-h", "aria-expanded": open, onClick: () => setOpen((o) => !o) }, /* @__PURE__ */ React.createElement("span", null, title), /* @__PURE__ */ React.createElement("span", { className: "meta" }, count), /* @__PURE__ */ React.createElement(Ico, { n: "down", s: 18 })), open && children);
  }
  function ProjCard({ proj, actions, waiting, ctxs, onDelete, onEdit, onEditAction, onCompleteAction, onDeleteAction, onStalledDecision, onAiBreakdown }) {
    const [open, setOpen] = useState(false);
    const [stalledPhase, setStalledPhase] = useState(null);
    const [naTitle, setNaTitle] = useState("");
    const [naCtx, setNaCtx] = useState("@anywhere");
    const [naDue, setNaDue] = useState("");
    const [waitTxt, setWaitTxt] = useState("");
    const stalled = actions.length === 0 && waiting.length === 0;
    const delegated = actions.length === 0 && waiting.length > 0;
    const resetStalled = () => {
      setStalledPhase(null);
      setNaTitle("");
      setNaDue("");
      setWaitTxt("");
    };
    const [sure, setSure] = useState(false);
    const addAction = () => {
      if (naTitle.trim()) {
        onStalledDecision("next", proj, { title: naTitle.trim(), context: naCtx, dueDate: naDue });
        resetStalled();
      }
    };
    const addWait = () => {
      if (waitTxt.trim()) {
        onStalledDecision("waiting", proj, { waitingFor: waitTxt.trim() });
        resetStalled();
      }
    };
    const line = (l, i) => /* @__PURE__ */ React.createElement("div", { className: "row", key: i.id }, /* @__PURE__ */ React.createElement("button", { className: "tick", onClick: () => onCompleteAction(l, i.id), title: l === "waiting" ? "Received / resolved" : "Mark done", "aria-label": "Mark done: " + i.title }), /* @__PURE__ */ React.createElement("button", { className: "row-main", onClick: () => onEditAction(l, i), title: "Edit" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, i.title), /* @__PURE__ */ React.createElement(ItemTags, { item: i, ov: isOver(i.dueDate), wait: l === "waiting" })), /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onDeleteAction(l, i.id), "aria-label": "Delete: " + i.title, title: "Delete" }, /* @__PURE__ */ React.createElement(Ico, { n: "trash", s: 18 })));
    return /* @__PURE__ */ React.createElement("section", { className: "panel fold" + (open ? " open" : "") }, /* @__PURE__ */ React.createElement("button", { className: "fold-h", "aria-expanded": open, onClick: () => setOpen((o) => !o) }, /* @__PURE__ */ React.createElement("span", null, proj.title, /* @__PURE__ */ React.createElement("span", { className: "meta", style: { fontWeight: 400 } }, actions.length, " next action", actions.length !== 1 ? "s" : "", waiting.length ? ` · ${waiting.length} waiting` : "", proj.dueDate ? ` · due ${dayText(proj.dueDate)}` : "")), stalled && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, "Stalled"), delegated && /* @__PURE__ */ React.createElement(Tag, null, "Waiting"), /* @__PURE__ */ React.createElement(Ico, { n: "down", s: 18 })), open && /* @__PURE__ */ React.createElement("div", { className: "fold-b" }, stalledPhase === null && !stalled && /* @__PURE__ */ React.createElement("div", { className: "panel", style: { marginBottom: 12 } }, actions.map((a4) => line("next", a4)), waiting.map((w2) => line("waiting", w2))), stalledPhase === null && stalled && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "0 2px 10px" } }, "Nothing moves this project forward right now. What should happen?"), /* @__PURE__ */ React.createElement("div", { className: "panel", style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement(Choice, { icon: "next", title: "Define next action", sub: "Keep it moving", onClick: () => setStalledPhase("define") }), onAiBreakdown && /* @__PURE__ */ React.createElement(Choice, { icon: "spark", title: "Ask Claude", sub: "It names the very next action", onClick: () => onAiBreakdown(proj) }), /* @__PURE__ */ React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting for…", sub: "The next step is someone else's", onClick: () => setStalledPhase("waiting") }), /* @__PURE__ */ React.createElement(Choice, { icon: "someday", tone: "off", title: "Someday/Maybe", sub: "Not a priority now", onClick: () => onStalledDecision("someday", proj, null) }), /* @__PURE__ */ React.createElement(Choice, { icon: "done", tone: "ok", title: "Mark complete", sub: "The outcome is achieved", onClick: () => onStalledDecision("close", proj, null) }))), stalledPhase === "define" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        className: "in whole",
        value: naTitle,
        onChange: (e) => setNaTitle(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) addAction();
        },
        placeholder: "What is the very next physical action?",
        "aria-label": "Next action for " + proj.title
      }
    )), /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }), /* @__PURE__ */ React.createElement(DateFields, { due: naDue, setDue: setNaDue })), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", onClick: addAction, disabled: !naTitle.trim() }, "Add action"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: resetStalled }, "Cancel"))), stalledPhase === "waiting" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        className: "in whole",
        value: waitTxt,
        onChange: (e) => setWaitTxt(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) addWait();
        },
        placeholder: "What are you waiting for?",
        "aria-label": "What are you waiting for?"
      }
    ))), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", onClick: addWait, disabled: !waitTxt.trim() }, "Add to Waiting"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: resetStalled }, "Cancel"))), /* @__PURE__ */ React.createElement("div", { className: "acts" }, !stalled && stalledPhase === null && /* @__PURE__ */ React.createElement("button", { onClick: () => setStalledPhase("define"), className: "btn btn-ghost btn-sm" }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 16 }), "Next action"), !stalled && onAiBreakdown && /* @__PURE__ */ React.createElement("button", { onClick: () => onAiBreakdown(proj), title: "Ask Claude for the next action", className: "btn btn-ghost btn-sm" }, /* @__PURE__ */ React.createElement(Ico, { n: "spark", s: 16 }), "Ask Claude"), /* @__PURE__ */ React.createElement("button", { onClick: onEdit, className: "btn btn-ghost btn-sm" }, "Edit"), !stalled && /* @__PURE__ */ React.createElement("button", { onClick: () => onStalledDecision("close", proj, null), title: "The outcome is achieved: move the project to Done", className: "btn btn-ghost btn-sm" }, "Mark complete"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
      if (sure) onDelete();
      else {
        setSure(true);
        setTimeout(() => setSure(false), 4e3);
      }
    }, className: "btn btn-red btn-sm" }, sure ? "Tap again to remove for good" : "Remove"))));
  }
  var DeferredSection = ({ count, children }) => /* @__PURE__ */ React.createElement(Fold, { title: "Starts later", count }, children);
  function ItemCard({ item, list, pname, onComplete, onDelete, onRestore, onMove, onPromote, onToggleFocus, onStartPomo, onEdit, focused }) {
    const [menuPos, setMenuPos] = useState(null);
    const moveRef = React.useRef(null);
    const btnRef = React.useRef(null);
    const menuRef = React.useRef(null);
    const showMove = !!menuPos;
    const openMenu = () => {
      const r = btnRef.current.getBoundingClientRect();
      const right = Math.max(8, window.innerWidth - r.right);
      const below = window.innerHeight - r.bottom;
      if (below < 380) setMenuPos({ bottom: window.innerHeight - r.top + 4, right, transformOrigin: "100% 100%" });
      else setMenuPos({ top: r.bottom + 4, right, transformOrigin: "100% 0" });
    };
    useEffect(() => {
      if (!showMove) return;
      const close = (e) => {
        if (moveRef.current && moveRef.current.contains(e.target)) return;
        if (menuRef.current && menuRef.current.contains(e.target)) return;
        setMenuPos(null);
      };
      const dismiss = () => setMenuPos(null);
      document.addEventListener("mousedown", close);
      window.addEventListener("scroll", dismiss, true);
      window.addEventListener("resize", dismiss);
      return () => {
        document.removeEventListener("mousedown", close);
        window.removeEventListener("scroll", dismiss, true);
        window.removeEventListener("resize", dismiss);
      };
    }, [showMove]);
    const ov = isOver(item.dueDate) && list !== "done";
    const MOVE_TARGETS = { next: ["waiting", "someday", "reference"], waiting: ["next", "someday"], someday: ["next", "waiting", "projects"], reference: ["next", "someday"] };
    const targets = onMove ? MOVE_TARGETS[list] || [] : [];
    const pick = (fn2) => () => {
      setMenuPos(null);
      fn2();
    };
    return /* @__PURE__ */ React.createElement("div", { className: "item-card row" + (list === "done" ? " is-done" : "") }, list === "done" ? /* @__PURE__ */ React.createElement("span", { className: "tick on" }, /* @__PURE__ */ React.createElement(Ico, { n: "done", s: 22 })) : /* @__PURE__ */ React.createElement("button", { onClick: onComplete, className: "tick", title: "Mark done", "aria-label": "Mark done: " + item.title }), /* @__PURE__ */ React.createElement("div", { className: "row-main", onClick: onEdit || void 0, style: onEdit ? { cursor: "pointer" } : void 0 }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, item.title.replace(/^🏋️\s*/, "")), item.note && /* @__PURE__ */ React.createElement("div", { className: "note" }, item.note), /* @__PURE__ */ React.createElement(ItemTags, { item, ov, wait: list === "waiting", pname })), /* @__PURE__ */ React.createElement("div", { className: "row-acts" }, onRestore && /* @__PURE__ */ React.createElement("button", { onClick: onRestore, className: "btn btn-ghost btn-sm" }, "Restore"), onStartPomo && /* @__PURE__ */ React.createElement("button", { onClick: onStartPomo, title: "Start a pomodoro", "aria-label": "Start a pomodoro", className: "ibtn wide-only" }, /* @__PURE__ */ React.createElement(Ico, { n: "timer" })), onToggleFocus && /* @__PURE__ */ React.createElement(StarBtn, { on: focused, title: item.title, onClick: onToggleFocus }), /* @__PURE__ */ React.createElement("div", { ref: moveRef }, /* @__PURE__ */ React.createElement("button", { ref: btnRef, onClick: () => showMove ? setMenuPos(null) : openMenu(), className: "ibtn", title: "More", "aria-label": "More: " + item.title, "aria-expanded": showMove }, /* @__PURE__ */ React.createElement(Ico, { n: "more" })), showMove && ReactDOM.createPortal(
      /* @__PURE__ */ React.createElement("div", { ref: menuRef, className: "menu glass", style: menuPos }, onStartPomo && /* @__PURE__ */ React.createElement("button", { onClick: pick(onStartPomo) }, /* @__PURE__ */ React.createElement(Ico, { n: "timer" }), "Start a pomodoro"), onEdit && /* @__PURE__ */ React.createElement("button", { onClick: pick(onEdit) }, /* @__PURE__ */ React.createElement(Ico, { n: "edit" }), "Edit"), targets.map((t) => /* @__PURE__ */ React.createElement("button", { key: t, onClick: pick(() => onMove(t)) }, /* @__PURE__ */ React.createElement(Ico, { n: t }), "Move to ", META[t].label)), onPromote && /* @__PURE__ */ React.createElement("button", { onClick: pick(onPromote) }, /* @__PURE__ */ React.createElement(Ico, { n: "projects" }), "Make into project"), /* @__PURE__ */ React.createElement("button", { className: "late", onClick: pick(onDelete) }, /* @__PURE__ */ React.createElement(Ico, { n: "trash" }), "Delete")),
      document.body
    ))));
  }
  function TodayView({ items, google, archive, todayISO, pnameOf, reviewDue, onComplete, onToggleFocus, onStartPomo, onGoto, onEdit }) {
    const rows = todayRows(items, todayISO);
    const inbox = (items.inbox || []).length;
    return /* @__PURE__ */ React.createElement("div", { className: "home" }, /* @__PURE__ */ React.createElement("div", { className: "home-main" }, /* @__PURE__ */ React.createElement(TrainingCard, { items, archive, onOpen: () => onGoto("workout") }), /* @__PURE__ */ React.createElement(PhoneCalendarCard, { items }), /* @__PURE__ */ React.createElement("section", { "aria-label": "Tasks" }, /* @__PURE__ */ React.createElement("h2", null, "Tasks"), rows.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "panel" }, rows.map((i) => /* @__PURE__ */ React.createElement("div", { className: "row", key: i.id }, /* @__PURE__ */ React.createElement("button", { className: "tick", onClick: () => onComplete(i._list, { ...i }), title: "Mark done", "aria-label": "Mark done: " + i.title }), /* @__PURE__ */ React.createElement("button", { className: "row-main", onClick: () => onEdit(i._list, i), title: "Edit" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, i.title), /* @__PURE__ */ React.createElement(ItemTags, { item: i, ov: i._kind === "overdue", wait: i._list === "waiting", pname: pnameOf(i) })), i._list === "next" && /* @__PURE__ */ React.createElement("span", { className: "row-acts" }, onStartPomo && /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title }, /* @__PURE__ */ React.createElement(Ico, { n: "timer" })), /* @__PURE__ */ React.createElement(StarBtn, { on: i.focusDate === todayISO, title: i.title, onClick: () => onToggleFocus(i.id) }))))), /* @__PURE__ */ React.createElement("div", { className: "pick" }, rows.length === 0 && /* @__PURE__ */ React.createElement("span", null, "Nothing planned for today."), inbox > 0 && /* @__PURE__ */ React.createElement("button", { className: "link", onClick: () => onGoto("inbox") }, "Sort ", inbox, " in Inbox"), /* @__PURE__ */ React.createElement("button", { className: "link", onClick: () => onGoto("next") }, "Choose from Next")))), /* @__PURE__ */ React.createElement("div", { className: "home-side" }, /* @__PURE__ */ React.createElement(GoogleDay, { google, onMore: () => onGoto("calendar") }), /* @__PURE__ */ React.createElement(WeekCard, { items, archive, onOpen: () => onGoto("workout") }), reviewDue && /* @__PURE__ */ React.createElement("button", { className: "panel review-line", onClick: () => onGoto("review") }, /* @__PURE__ */ React.createElement("span", { className: "ci now" }, /* @__PURE__ */ React.createElement(Ico, { n: "review" })), /* @__PURE__ */ React.createElement("span", null, "Weekly review is due"), /* @__PURE__ */ React.createElement("span", { className: "link" }, "Start"))));
  }
  var StarBtn = ({ on: on2, title, onClick }) => /* @__PURE__ */ React.createElement("button", { className: "ibtn star" + (on2 ? " on" : ""), onClick, "aria-pressed": !!on2, title: on2 ? "Remove from Today" : "Do today", "aria-label": (on2 ? "Remove from Today: " : "Do today: ") + title }, /* @__PURE__ */ React.createElement(Ico, { n: "star", fill: on2 }));
  function PhoneCalendarCard({ items }) {
    const can = typeof AndroidWidget !== "undefined" && AndroidWidget && AndroidWidget.calendar;
    const read = () => {
      try {
        return can ? JSON.parse(AndroidWidget.calendar() || "null") : null;
      } catch {
        return null;
      }
    };
    const [events, setEvents] = useState(read);
    useEffect(() => {
      if (!can) return;
      const again = () => {
        if (!document.hidden) setEvents(read());
      };
      const timer = setInterval(again, 6e4);
      document.addEventListener("visibilitychange", again);
      window.addEventListener("gtd:calendar", again);
      return () => {
        clearInterval(timer);
        document.removeEventListener("visibilitychange", again);
        window.removeEventListener("gtd:calendar", again);
      };
    }, []);
    if (!can) return null;
    if (!events) return /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost wide", onClick: () => AndroidWidget.askCalendar() }, /* @__PURE__ */ React.createElement(Ico, { n: "calendar" }), "Show my calendar here");
    const mine = new Set(googleEvents(items, "").map((v) => v.summary + (v.start.date || v.start.dateTime.slice(0, 10))));
    const dayOf = (e) => {
      const d = /* @__PURE__ */ new Date();
      d.setDate(d.getDate() + e.day);
      return isoDate(d);
    };
    const shown = events.filter((e) => !mine.has(e.title + dayOf(e)));
    const today = shown.filter((e) => e.day === 0), all = today.length ? today : shown, list = all.slice(0, 5);
    const time = (ms) => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    return /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, today.length || !list.length ? "Coming up" : "Tomorrow"), /* @__PURE__ */ React.createElement("div", { className: "panel agenda" }, !list.length && /* @__PURE__ */ React.createElement("div", { className: "meta" }, "Nothing else on your calendar."), list.map((e, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: !e.allDay && e.begin <= Date.now() ? "on" : "" }, /* @__PURE__ */ React.createElement("span", null, e.allDay ? "All day" : time(e.begin) + "–" + time(e.end)), /* @__PURE__ */ React.createElement("span", null, e.title || "(No title)"))), all.length > 5 && /* @__PURE__ */ React.createElement("div", { className: "meta" }, "+", all.length - 5, " more")));
  }
  function useGoogle(items, synced, authTick, onAuthChange) {
    const on2 = GCal.available() && !LAUNCH.headless;
    const [copy, setCopy] = useState(() => on2 ? GCal.cached() : null);
    const [err, setErr] = useState(GOOGLE_BACK.err);
    const [busy, setBusy] = useState(false);
    const [sent, setSent] = useState(0);
    const [pushes, setPushes] = useState(() => GCal.pushes());
    const [hiddenCals, setHiddenCals] = useState(() => GCal.hiddenCalendars());
    const latest = React.useRef(items);
    latest.current = items;
    const copyRef = React.useRef(copy);
    copyRef.current = copy;
    const onAuthRef = React.useRef(onAuthChange);
    onAuthRef.current = onAuthChange;
    const read = useCallback(async (ask, view) => {
      setBusy(true);
      try {
        const next = await GCal.refresh(ask, view);
        setCopy(next);
        setErr("");
        if (ask && onAuthRef.current) onAuthRef.current();
      } catch (e) {
        setErr(e.message);
        if (onAuthRef.current) onAuthRef.current();
      }
      setBusy(false);
    }, []);
    useEffect(() => {
      if (!on2) return;
      if (GCal.live()) read(false);
      const id = setInterval(() => {
        if (GCal.live() && GCal.cached()) read(false);
      }, 6e5);
      return () => clearInterval(id);
    }, []);
    useEffect(() => {
      if (!on2 || !authTick) return;
      if (GCal.live() && GCal.cached()) read(false);
    }, [authTick]);
    const lists = items ? DATED.map((l) => items[l]) : [];
    useEffect(() => {
      if (!on2 || !items || !synced || !copy || !GCal.canWrite() || !pushes) return;
      const id = setTimeout(() => GCal.push(latest.current).then(() => setSent(Date.now()), (e) => {
        setErr("Your tasks didn't reach Google: " + e.message);
        if (onAuthRef.current) onAuthRef.current();
      }), 3e3);
      return () => clearTimeout(id);
    }, [...lists, synced, pushes, copy && copy.at, authTick]);
    const toggleCal = useCallback((calId) => {
      setHiddenCals((prev) => {
        const next = prev.includes(calId) ? prev.filter((x) => x !== calId) : [...prev, calId];
        GCal.setHiddenCalendars(next);
        return next;
      });
    }, []);
    const mutate = useCallback(async (optimisticOp, apiFn, afterFn) => {
      const prev = copyRef.current;
      if (optimisticOp && prev) {
        const next = patchGcalCache(prev, optimisticOp);
        copyRef.current = next;
        setCopy(next);
        GCal.saveCache(next);
      }
      try {
        const res = await apiFn();
        setErr("");
        if (afterFn) await afterFn(res);
        return res;
      } catch (e) {
        copyRef.current = prev;
        setCopy(prev);
        if (prev) GCal.saveCache(prev);
        setErr(e.message || "Google Calendar update failed.");
        if (onAuthRef.current) onAuthRef.current();
        throw e;
      }
    }, []);
    const createEvent = useCallback(async (calId, draft) => {
      const tempId = "tmp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
      const { s, e } = draft.allDay ? {
        s: (/* @__PURE__ */ new Date((draft.startDate || isoDate(draft.s)) + "T00:00:00")).getTime(),
        e: (/* @__PURE__ */ new Date(addDaysISO(draft.endDate || draft.startDate || isoDate(draft.s), 1) + "T00:00:00")).getTime()
      } : clampEventRange(draft.s, draft.e);
      const tempEv = {
        id: tempId,
        calId,
        s,
        e,
        title: String(draft.title || "").trim() || "(No title)",
        ...draft.allDay ? { allDay: 1 } : {},
        ...draft.desc ? { desc: draft.desc } : {},
        ...draft.loc ? { loc: draft.loc } : {}
      };
      return mutate(
        { type: "create", event: tempEv },
        () => GCal.createEvent(calId, draft),
        (created) => {
          const cur = copyRef.current;
          if (cur && created) {
            const next = patchGcalCache(cur, { type: "replace", tempId, event: created });
            copyRef.current = next;
            setCopy(next);
            GCal.saveCache(next);
          }
        }
      );
    }, [mutate]);
    const updateEvent = useCallback(async (ev, draft, opts = {}) => {
      const targetCal = draft.calId || ev.calId;
      const movingCal = targetCal && ev.calId && targetCal !== ev.calId && opts.scope !== "all";
      const { s, e } = draft.allDay ? {
        s: (/* @__PURE__ */ new Date((draft.startDate || isoDate(draft.s)) + "T00:00:00")).getTime(),
        e: (/* @__PURE__ */ new Date(addDaysISO(draft.endDate || draft.startDate || isoDate(draft.s), 1) + "T00:00:00")).getTime()
      } : clampEventRange(draft.s, draft.e);
      const patch = {
        calId: targetCal,
        s,
        e,
        title: draft.title !== void 0 ? String(draft.title).trim() || "(No title)" : ev.title,
        allDay: draft.allDay ? 1 : void 0,
        ...draft.desc !== void 0 ? { desc: draft.desc } : {},
        ...draft.loc !== void 0 ? { loc: draft.loc } : {}
      };
      return mutate(
        { type: "update", id: ev.id, calId: ev.calId, patch },
        async () => {
          let calForUpdate = ev.calId;
          let idForUpdate = ev.id;
          if (movingCal) {
            const moved = await GCal.moveEvent(ev.calId, ev.id, targetCal);
            calForUpdate = targetCal;
            idForUpdate = moved && moved.id || ev.id;
          }
          return GCal.updateEvent(calForUpdate, idForUpdate, draft, {
            ...opts,
            recurringEventId: ev.recurringEventId,
            oldS: ev.s,
            oldE: ev.e,
            timeChanged: s !== ev.s || e !== ev.e || !!draft.allDay !== !!ev.allDay
          });
        },
        async (res) => {
          if (res && res.resync) {
            await read(false);
          } else if (res && res.id) {
            const cur = copyRef.current;
            if (cur) {
              const next = patchGcalCache(cur, { type: "update", id: ev.id, calId: targetCal, patch: res });
              copyRef.current = next;
              setCopy(next);
              GCal.saveCache(next);
            }
          }
        }
      );
    }, [mutate, read]);
    const deleteEvent = useCallback(async (ev, opts = {}) => {
      const op = opts.scope === "all" && ev.recurringEventId ? { type: "deleteSeries", recurringEventId: ev.recurringEventId, calId: ev.calId } : { type: "delete", id: ev.id, calId: ev.calId };
      return mutate(
        op,
        () => GCal.deleteEvent(ev.calId, ev.id, { ...opts, recurringEventId: ev.recurringEventId }),
        async () => {
          if (opts.scope === "all") await read(false);
        }
      );
    }, [mutate, read]);
    const calendars = copy && Array.isArray(copy.calendars) ? copy.calendars : [];
    return {
      on: on2,
      copy,
      err,
      busy,
      sent,
      pushes,
      synced,
      calendars,
      hiddenCals,
      toggleCal,
      live: on2 && GCal.live(),
      canEditEvents: on2 && GCal.canEditEvents(),
      canWrite: on2 && GCal.canWrite(),
      refresh: (view) => read(true, view),
      createEvent,
      updateEvent,
      deleteEvent,
      setPushes: (v) => {
        GCal.setPushes(v);
        setPushes(v);
      },
      forget: () => {
        GCal.forget();
        setCopy(null);
        setErr("");
        setSent(0);
        if (onAuthRef.current) onAuthRef.current();
      }
    };
  }
  var clock24 = (ms) => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  var GoogleFoot = ({ google: g2, view }) => /* @__PURE__ */ React.createElement("div", { className: "note-line gfoot" }, /* @__PURE__ */ React.createElement("span", { role: g2.err ? "alert" : void 0, className: g2.err ? "late" : void 0 }, g2.busy ? window.GTDDesktop && !g2.live ? "Waiting for Google in your browser…" : "Reading Google Calendar…" : g2.err || "Google Calendar, read " + relTime(g2.copy.at)), !g2.busy && /* @__PURE__ */ React.createElement("button", { className: "link", onClick: () => g2.refresh(view) }, "Refresh"));
  function GoogleDay({ google: g2, brief, onMore }) {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
      const id = setInterval(() => setNow(Date.now()), 3e4);
      return () => clearInterval(id);
    }, []);
    if (!g2.on || !g2.copy) return null;
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    if (now >= g2.copy.to) return /* @__PURE__ */ React.createElement(GoogleFoot, { google: g2, view: brief ? "next" : "today" });
    const rows = calendarRows(g2.copy.events, now, midnight.getTime()), head = rows[0];
    const from = head && head.gap ? 1 : 0;
    const whole = eventsByDay(g2.copy.events.filter((v) => v.allDay))[isoDate(now)] || [];
    const line = !head ? "Nothing more today" : head.gap ? head.e >= midnight.getTime() ? "Free for the rest of today" : `Free until ${clock24(head.e)} · ${fmtSpan(head.e - now)}` : head.s <= now ? `${head.title} until ${clock24(head.e)}` : `${head.title} at ${clock24(head.s)}`;
    if (brief) return /* @__PURE__ */ React.createElement("div", { className: "gbrief" }, /* @__PURE__ */ React.createElement(Ico, { n: "calendar", s: 18 }), /* @__PURE__ */ React.createElement("b", null, line), rows[1] && /* @__PURE__ */ React.createElement("span", { className: "meta" }, "then ", rows[1].gap ? "free " + fmtSpan(rows[1].e - rows[1].s) : rows[1].title));
    return /* @__PURE__ */ React.createElement("section", { "aria-label": "Google Calendar", className: "gday" }, /* @__PURE__ */ React.createElement("div", { className: "panel agenda short" }, /* @__PURE__ */ React.createElement("strong", null, line), whole.map((v, k) => /* @__PURE__ */ React.createElement("div", { key: "d" + k }, /* @__PURE__ */ React.createElement("span", null, "All day"), /* @__PURE__ */ React.createElement("span", { title: v.title }, v.title))), rows.slice(from, from + 5).map((r, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: r.gap ? "free" : r.s <= now ? "on" : void 0 }, /* @__PURE__ */ React.createElement("span", null, r.s <= now ? "Now" : clock24(r.s)), /* @__PURE__ */ React.createElement("span", { title: r.title }, r.gap ? "Free" : r.title), /* @__PURE__ */ React.createElement("span", null, fmtSpan(r.e - r.s)))), /* @__PURE__ */ React.createElement("button", { className: "link", onClick: onMore }, rows.length > from + 5 ? `+${rows.length - from - 5} more today` : "Open Calendar")), (g2.err || g2.busy || now - g2.copy.at > 36e5) && /* @__PURE__ */ React.createElement(GoogleFoot, { google: g2, view: "today" }));
  }
  function GoogleSettings({ google: g2, gAuth, gdrive: gd, view }) {
    if (!GAuth.configured() || window.AndroidWidget) return null;
    if (!g2.on) return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Google"), /* @__PURE__ */ React.createElement("div", { className: "callout" }, "Update the Windows app to connect Google: pull the repo, then close Cadence and open it again."));
    const auth = gAuth || {};
    const drv = gd || {};
    const out = !g2.pushes ? "Off on this device" : g2.live && !g2.canWrite ? "Google's page was left without this permission. Disconnect, then connect again to give it." : !g2.synced ? "Waits for OneDrive or Google Drive to sync first, so every device sends the same tasks" : !g2.live ? "Goes out the next time you refresh" : g2.sent ? "Up to date" : "Sending…";
    const drvStatus = drv.syncing ? "Syncing…" : !auth.live ? "Session ended — reconnect Google to sync" : !drv.hasScope ? "Missing Google Drive permission" : drv.failed ? "Sync failed" : drv.lastSynced ? `Last synced ${relTime(drv.lastSynced)}` : "Connected";
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Google"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, !auth.live && !auth.email && !drv.enabled && !g2.copy ? /* @__PURE__ */ React.createElement(
      Choice,
      {
        icon: "person",
        title: g2.busy ? "Waiting for Google…" : "Sign in with Google",
        disabled: g2.busy,
        onClick: () => auth.onConnect("settings"),
        sub: "One Gmail sign-in for Google Drive sync and Google Calendar"
      }
    ) : /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Google account", /* @__PURE__ */ React.createElement("small", { style: { wordBreak: "break-all" } }, auth.live ? auth.email || "Signed in" : auth.email ? `${auth.email} · Session ended` : "Not signed in")), !auth.live ? /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri btn-sm", disabled: g2.busy, onClick: () => auth.onConnect("settings") }, auth.email ? "Reconnect" : "Sign in") : /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: auth.onSignOut }, "Sign out"))), auth.err && /* @__PURE__ */ React.createElement("div", { className: "note-line form late", role: "alert" }, auth.err), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, !drv.enabled ? /* @__PURE__ */ React.createElement(Choice, { icon: "cloud", title: "Connect Google Drive", sub: "Sync tasks and archive to your Google Drive app folder, alongside or instead of OneDrive.", onClick: () => drv.onConnect("settings") }) : /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Google Drive sync", /* @__PURE__ */ React.createElement("small", { className: drv.failed || auth.live && !drv.hasScope ? "late" : void 0 }, drvStatus)), auth.live && drv.hasScope ? /* @__PURE__ */ React.createElement("button", { onClick: drv.onSyncNow, disabled: drv.syncing, className: "btn btn-ghost btn-sm" }, drv.syncing ? "Syncing…" : "Sync now") : /* @__PURE__ */ React.createElement("button", { onClick: () => drv.onConnect("settings"), disabled: drv.syncing, className: "btn btn-pri btn-sm" }, "Reconnect"), /* @__PURE__ */ React.createElement("button", { onClick: drv.onDisconnect, className: "btn btn-red btn-sm" }, "Disconnect"))), drv.error && /* @__PURE__ */ React.createElement("div", { className: "note-line form late", role: "alert" }, drv.error), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, !g2.copy ? /* @__PURE__ */ React.createElement(
      Choice,
      {
        icon: "calendar",
        title: g2.busy ? "Waiting for Google…" : "Connect Google Calendar",
        disabled: g2.busy,
        onClick: () => g2.refresh(view),
        sub: "Shows your events here, and your dated tasks in a separate Google calendar named Cadence"
      }
    ) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Your events", /* @__PURE__ */ React.createElement("small", null, g2.busy ? "Reading…" : "Read " + relTime(g2.copy.at))), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost btn-sm", disabled: g2.busy, onClick: () => g2.refresh(view) }, "Refresh"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-red btn-sm", onClick: g2.forget }, "Disconnect")), /* @__PURE__ */ React.createElement(Field, { name: "Dated tasks in Google", hint: out }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: g2.pushes, onChange: (e) => g2.setPushes(e.target.checked) })))), g2.err && /* @__PURE__ */ React.createElement("div", { className: "note-line form late", role: "alert" }, g2.err), g2.copy && g2.copy.missed.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Couldn't read: ", g2.copy.missed.join(", "), "."), g2.live && !g2.canEditEvents && /* @__PURE__ */ React.createElement("div", { className: "note-line form late" }, "Read-only calendar permission: Reconnect Google to create, edit, and drag Google Calendar events directly in Cadence."), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Writable Google Calendars can be created, edited, dragged, and resized directly in Cadence. The optional Cadence mirror calendar is one way for dated GTD tasks. Google gives access for an hour at a time, then asks for a click on Reconnect or Refresh."));
  }
  function usePomoControls(pomo, onStop, onCapture) {
    const [, setNow] = useState(0);
    const [thought, setThought] = useState("");
    const [big, setBig] = useState(false);
    const [sure, setSure] = useState(false);
    const box = React.useRef(null);
    const active = !!pomo;
    useEffect(() => {
      if (!active) return;
      const id = setInterval(() => setNow(Date.now()), 1e3);
      return () => clearInterval(id);
    }, [active]);
    useEffect(() => {
      if (!pomo) setBig(false);
    }, [pomo]);
    useEffect(() => {
      if (big && box.current) box.current.focus();
    }, [big]);
    const stop = () => {
      if (!pomo || pomo.phase !== "work" || sure) {
        setSure(false);
        onStop();
      } else {
        setSure(true);
        setTimeout(() => setSure(false), 3e3);
      }
    };
    const fire = () => {
      const t = thought.trim();
      if (!t) return;
      onCapture(t);
      setThought("");
    };
    return { thought, setThought, big, setBig, sure, box, stop, fire };
  }
  var pomoClockLabel = (pomo) => {
    if (!pomo) return "";
    if (pomo.phase === "idle") return "Break over";
    if (pomo.phase === "rest") return "Session done";
    return pomoClock(pomo.endsAt - Date.now());
  };
  function PomoButtons({ pomo, config, ctrl, compact, onBreak, onSkip, onNext, stopProp, roundCls }) {
    const notif = window.Notification ? Notification.permission : "granted";
    const { phase } = pomo, cfg = config || POMO_DEFAULTS;
    const first = phase === "rest" ? pomoBreakMs(pomo.done, config, Date.now()) : 0;
    const wrap = (fn2) => (e) => {
      if (stopProp) e.stopPropagation();
      fn2(e);
    };
    const iconBtn = roundCls || "ibtn";
    const icoSize = compact && !ctrl.big ? 14 : 18;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, notif !== "granted" && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        disabled: notif === "denied",
        onClick: wrap(() => {
          window.focus();
          Pomo.arm();
        }),
        className: "btn btn-ghost btn-sm",
        "aria-label": notif === "denied" ? "Notifications are blocked" : "Turn on notifications",
        title: notif === "denied" ? "Blocked: allow notifications for this site in the browser's settings" : "Get a notification when the timer ends. The prompt appears in the main window."
      },
      /* @__PURE__ */ React.createElement(Ico, { n: "mute", s: 16 }),
      /* @__PURE__ */ React.createElement("span", { className: ctrl.big ? void 0 : "wide-only" }, notif === "denied" ? "Blocked" : "Turn on")
    ), first > 0 && [first, ...[cfg.short, cfg.long].map((m) => m * 6e4).filter((ms) => ms !== first)].map((ms, k) => /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        key: ms,
        onClick: wrap(() => onBreak(ms)),
        className: "btn btn-sm " + (k ? "btn-ghost" : "btn-pri"),
        title: k ? "Take this break instead of the suggested one" : void 0
      },
      k ? ms / 6e4 + " min" : "Start " + ms / 6e4 + " min break"
    )), (phase === "break" || phase === "rest") && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: wrap(onSkip), className: "btn btn-ghost btn-sm" }, "Skip"), phase === "idle" && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: wrap(onNext), className: "btn btn-pri btn-sm" }, "Next"), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: wrap(() => ctrl.setBig((b) => !b)),
        title: ctrl.big ? "Back to the small timer (Esc)" : "Enlarge the clock",
        "aria-label": ctrl.big ? "Back to the small timer" : "Enlarge the clock",
        className: iconBtn
      },
      /* @__PURE__ */ React.createElement(Ico, { n: ctrl.big ? "shrink" : "expand", s: icoSize })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: wrap(ctrl.stop),
        title: "Stop (an unfinished session isn't counted)",
        "aria-label": "Stop timer",
        className: ctrl.sure ? "btn btn-sm btn-red" : iconBtn
      },
      ctrl.sure ? "Stop?" : /* @__PURE__ */ React.createElement(Ico, { n: "x", s: compact && !ctrl.big ? 14 : 20 })
    ));
  }
  function PomoBigClock({ pomo, config, ctrl, onBreak, onSkip, onNext, onCapture }) {
    const { phase } = pomo, stopped = phase === "idle" || phase === "rest";
    const clockSize = stopped ? "min(13vw,30vh)" : "min(28vw,50vh)";
    return ReactDOM.createPortal(
      /* @__PURE__ */ React.createElement(
        "div",
        {
          role: "timer",
          ref: ctrl.box,
          tabIndex: -1,
          onKeyDown: (e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              ctrl.setBig(false);
            }
          },
          className: "pomo big" + (phase === "rest" || phase === "break" ? " calm" : phase === "idle" ? " idle" : "")
        },
        /* @__PURE__ */ React.createElement("b", { style: { fontSize: clockSize } }, pomoClockLabel(pomo)),
        /* @__PURE__ */ React.createElement("span", { className: "what" }, phase === "break" ? "Break — step away" : pomo.title),
        /* @__PURE__ */ React.createElement("div", null, pomo.done > 0 && /* @__PURE__ */ React.createElement("span", { className: "n", title: "Sessions finished in this run" }, "× ", pomo.done), phase === "work" && pomo.marks > 0 && /* @__PURE__ */ React.createElement("span", { className: "n", title: "Thoughts captured during this session" }, "’ ", pomo.marks), /* @__PURE__ */ React.createElement(PomoButtons, { pomo, config, ctrl, onBreak, onSkip, onNext })),
        onCapture && phase === "work" && /* @__PURE__ */ React.createElement(
          "input",
          {
            value: ctrl.thought,
            onChange: (e) => ctrl.setThought(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && ctrl.fire(),
            placeholder: "Something on your mind? It goes to the Inbox",
            "aria-label": "Capture to Inbox",
            className: "in"
          }
        )
      ),
      document.body
    );
  }
  function PomoBar({ pomo, config, compact, onStop, onBreak, onSkip, onNext, onCapture }) {
    const ctrl = usePomoControls(pomo, onStop, onCapture);
    if (!pomo) return null;
    if (ctrl.big) {
      return /* @__PURE__ */ React.createElement(PomoBigClock, { pomo, config, ctrl, onBreak, onSkip, onNext, onCapture });
    }
    const { phase } = pomo;
    return /* @__PURE__ */ React.createElement("div", { role: "timer", className: "pomo " + (compact ? "strip" : "bubble glass") + (phase === "rest" || phase === "break" ? " calm" : phase === "idle" ? " idle" : "") }, /* @__PURE__ */ React.createElement("b", null, pomoClockLabel(pomo)), /* @__PURE__ */ React.createElement("span", { className: "what" }, phase === "break" ? "Break — step away" : pomo.title), /* @__PURE__ */ React.createElement("div", { style: { display: "contents" } }, pomo.done > 0 && /* @__PURE__ */ React.createElement("span", { className: "n", title: "Sessions finished in this run" }, "× ", pomo.done), phase === "work" && pomo.marks > 0 && /* @__PURE__ */ React.createElement("span", { className: "n", title: "Thoughts captured during this session" }, "’ ", pomo.marks), /* @__PURE__ */ React.createElement(PomoButtons, { pomo, config, ctrl, compact, onBreak, onSkip, onNext })), onCapture && phase === "work" && !compact && /* @__PURE__ */ React.createElement(
      "input",
      {
        value: ctrl.thought,
        onChange: (e) => ctrl.setThought(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && ctrl.fire(),
        placeholder: "Something on your mind? It goes to the Inbox",
        "aria-label": "Capture to Inbox",
        className: "in"
      }
    ));
  }
  function DynamicCapsule({
    open,
    agentDocked,
    onToggleDock,
    onOpen,
    onClose,
    pomo,
    pomoConfig,
    onStopPomo,
    onCaptureThought,
    onBreakPomo,
    onSkipPomo,
    onNextPomo,
    session,
    legacyAgent,
    legacyAiOn,
    legacyModel,
    onLegacyModel,
    items,
    todayISO,
    onApplyLegacy,
    onSaveContext,
    onOpenSettings
  }) {
    const ctrl = usePomoControls(pomo, onStopPomo, onCaptureThought);
    const phase = pomo ? pomo.phase : "";
    const clockText = pomoClockLabel(pomo);
    const first = pomo && phase === "rest" ? pomoBreakMs(pomo.done, pomoConfig, Date.now()) : 0;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, ctrl.big && pomo && /* @__PURE__ */ React.createElement(
      PomoBigClock,
      {
        pomo,
        config: pomoConfig,
        ctrl,
        onBreak: onBreakPomo,
        onSkip: onSkipPomo,
        onNext: onNextPomo,
        onCapture: onCaptureThought
      }
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "dynamic-capsule glass" + (open ? " open" : "") + (pomo ? " has-pomo" : ""),
        onClick: () => {
          if (!open) onOpen();
        }
      },
      !open ? /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "cap-compact" + (pomo ? phase === "rest" || phase === "break" ? " calm" : phase === "idle" ? " idle" : "" : ""),
          role: pomo ? "timer" : void 0,
          "aria-label": pomo ? "Pomodoro timer" : "Cadence AI capsule"
        },
        /* @__PURE__ */ React.createElement("div", { className: "ai-orb", "aria-hidden": "true", title: "Cadence AI" }),
        pomo ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "cap-label" }, /* @__PURE__ */ React.createElement(
          "b",
          {
            className: "cap-pomo-time" + (phase === "rest" || phase === "break" ? " calm" : phase === "idle" ? " idle" : ""),
            style: { color: phase === "rest" || phase === "break" ? "var(--ok)" : phase === "idle" ? "var(--ink)" : "var(--red)" }
          },
          clockText
        ), /* @__PURE__ */ React.createElement("small", null, "· ", phase === "break" ? "Break — step away" : pomo.title), pomo.done > 0 && /* @__PURE__ */ React.createElement("span", { className: "n", title: "Sessions finished in this run" }, "× ", pomo.done), phase === "work" && pomo.marks > 0 && /* @__PURE__ */ React.createElement("span", { className: "n", title: "Thoughts captured during this session" }, "’ ", pomo.marks)), phase !== "rest" && /* @__PURE__ */ React.createElement("span", { className: "cap-hint" }, "Ask AI"), /* @__PURE__ */ React.createElement("div", { className: "cap-acts", style: { display: "inline-flex", alignItems: "center", gap: 6, flexWrap: "wrap", flexShrink: 0 }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement(
          PomoButtons,
          {
            pomo,
            config: pomoConfig,
            ctrl,
            compact: true,
            onBreak: onBreakPomo,
            onSkip: onSkipPomo,
            onNext: onNextPomo,
            stopProp: true,
            roundCls: "pomo-act"
          }
        ))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "cap-label" }, /* @__PURE__ */ React.createElement("small", null, "Ask Cadence AI…")), /* @__PURE__ */ React.createElement("span", { className: "cap-hint" }, "Ask AI"))
      ) : /* @__PURE__ */ React.createElement("div", { className: "cap-expanded", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { className: "siri-top" }, /* @__PURE__ */ React.createElement("div", { className: "siri-top-left" }, /* @__PURE__ */ React.createElement("div", { className: "ai-orb", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("b", null, "Cadence AI"), pomo && /* @__PURE__ */ React.createElement("span", { className: "siri-pomo-chip", role: "timer", "aria-label": "Pomodoro timer" }, /* @__PURE__ */ React.createElement("span", null, clockText), first > 0 && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri btn-sm", onClick: () => onBreakPomo(first), style: { minHeight: 26, padding: "0 9px", fontSize: 12 } }, first / 6e4, "m break"), (phase === "break" || phase === "rest") && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: onSkipPomo, style: { minHeight: 26, padding: "0 8px", fontSize: 12 } }, "Skip"), phase === "idle" && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri btn-sm", onClick: onNextPomo, style: { minHeight: 26, padding: "0 9px", fontSize: 12 } }, "Next"), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: ctrl.sure ? "btn btn-sm btn-red" : "ibtn",
          onClick: ctrl.stop,
          title: "Stop (an unfinished session isn't counted)",
          "aria-label": "Stop timer",
          style: ctrl.sure ? { minHeight: 26, padding: "0 8px", fontSize: 12 } : { width: 24, height: 24, minWidth: 24, minHeight: 24 }
        },
        ctrl.sure ? "Stop?" : /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 13 })
      ))), /* @__PURE__ */ React.createElement("div", { className: "agent-head-acts" }, session.serverEnabled && session.messages.length > 0 && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: session.newChat }, "New chat"), onToggleDock && /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "ibtn wide-only",
          onClick: onToggleDock,
          "aria-label": "Enlarge to sidebar",
          title: "Dock to right sidebar",
          style: { minWidth: 34, minHeight: 34 }
        },
        /* @__PURE__ */ React.createElement(Ico, { n: "expand", s: 16 })
      ), /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: onClose, title: "Close assistant (Esc)", "aria-label": "Close assistant", style: { minWidth: 34, minHeight: 34 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 })))), /* @__PURE__ */ React.createElement(
        AssistantPanel,
        {
          inCapsule: true,
          capsuleOpen: open,
          agentDocked,
          session,
          legacyAgent,
          legacyAiOn,
          legacyModel,
          onLegacyModel,
          items,
          todayISO,
          onApplyLegacy,
          onSaveContext,
          onOpenSettings
        }
      ))
    ));
  }
  function ItemTags({ item, ov, wait, pname }) {
    const age = wait ? waitDays(item, Date.now()) : 0, n = pomoTotal(item);
    const bits = [
      item.dueDate && /* @__PURE__ */ React.createElement("span", { key: "d", className: ov ? "late" : "" }, ov ? "Overdue, " : "Due ", dayText(item.dueDate), item.dueTime ? " " + item.dueTime : ""),
      item.recurrence && /* @__PURE__ */ React.createElement("span", { key: "r", className: "rec-badge", title: "Repeats: " + item.recurrence }, /* @__PURE__ */ React.createElement(Ico, { n: "repeat", s: 13 }), item.recurrence),
      pname,
      item.context && item.context !== "@anywhere" && item.context,
      item.waitingFor && "from " + item.waitingFor,
      wait && /* @__PURE__ */ React.createElement("span", { key: "w", className: age >= 7 ? "late" : "" }, age === 0 ? "since today" : age === 1 ? "1 day" : age + " days"),
      item.energy && item.energy + " energy",
      item.duration > 0 ? fmtDuration(item.duration) : item.time,
      item.startDate && "starts " + dayText(item.startDate),
      n > 0 && n + (n === 1 ? " pomodoro" : " pomodoros") + (!item.doneAt && n >= POMO_SPLIT ? ", break it down?" : ""),
      item.doneAt && "done " + dayText(isoDate(item.doneAt))
    ].filter(Boolean);
    if (!bits.length) return null;
    return /* @__PURE__ */ React.createElement("span", { className: "meta" }, bits.map((b, k) => /* @__PURE__ */ React.createElement(React.Fragment, { key: k }, k > 0 && " · ", b)));
  }
  function FloatToday({ items, todayISO, pnameOf, canUndo, onUndo, onOpen, onComplete, onToggleFocus, onStartPomo, pomoBar, onCapture, onClose, updateReady, onReload, renderView, inbox }) {
    const [tab, setTab] = useState("today");
    const [text2, setText] = useState("");
    const fire = () => {
      const t = text2.trim();
      if (!t) return;
      onCapture(t);
      setText("");
    };
    const today = todayRows(items, todayISO);
    const listRows = (l) => (l === "next" || l === "waiting" ? engageSort((items[l] || []).filter((i) => !isDeferred(i, todayISO)), todayISO) : items[l] || []).map((i) => ({ ...i, _list: l }));
    const rows = tab === "today" ? today : tab === "done" ? listRows("done").slice(0, 50) : listRows(tab);
    const count = (v) => v === "today" ? today.length : v === "inbox" ? (items.inbox || []).length : 0;
    const special = renderView(tab, setTab);
    const card = tab === "inbox" && rows.length ? rows[rows.length - 1] : null;
    const listed = card ? rows.slice(0, -1) : rows;
    const waitingInbox = (tab === "today" || tab === "next") && (items.inbox || []).length;
    return /* @__PURE__ */ React.createElement("div", { className: "float" }, /* @__PURE__ */ React.createElement("nav", null, NAV.filter((v) => v !== "workout" && (v !== "chat" || Ai.enabled())).map((v) => /* @__PURE__ */ React.createElement("button", { key: v, onClick: () => setTab(v), title: META[v].label, "aria-label": META[v].label, className: tab === v ? "on" : "" }, /* @__PURE__ */ React.createElement(Ico, { n: v, s: 17 }), count(v) > 0 && /* @__PURE__ */ React.createElement("i", { className: v === "inbox" ? "in-i" : "" }, count(v)))), canUndo && /* @__PURE__ */ React.createElement("button", { onClick: onUndo, title: "Undo", "aria-label": "Undo" }, /* @__PURE__ */ React.createElement(Ico, { n: "undo", s: 16 })), /* @__PURE__ */ React.createElement("button", { onClick: onClose, title: "Back to the main window", "aria-label": "Back to the main window" }, /* @__PURE__ */ React.createElement(Ico, { n: "expand", s: 15 }))), pomoBar, updateReady && /* @__PURE__ */ React.createElement("div", { className: "f-cap", style: { alignItems: "center", fontSize: 12 } }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1 } }, "A new version is ready."), /* @__PURE__ */ React.createElement("button", { onClick: onReload, className: "link", style: { minHeight: 0, fontSize: 12 } }, "Refresh")), tab !== "chat" && /* @__PURE__ */ React.createElement("div", { className: "f-cap" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        "data-capture": "",
        value: text2,
        onChange: (e) => setText(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && fire(),
        placeholder: "Capture a thought…",
        "aria-label": "Capture to Inbox",
        className: "in"
      }
    ), onStartPomo && /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onStartPomo({ id: null, title: META[tab].label }), title: "Start a pomodoro on " + META[tab].label, "aria-label": "Start a pomodoro on " + META[tab].label }, /* @__PURE__ */ React.createElement(Ico, { n: "timer", s: 17 }))), special ? /* @__PURE__ */ React.createElement("div", { className: "f-body f-pad" }, special) : /* @__PURE__ */ React.createElement("div", { className: "f-body" }, card && /* @__PURE__ */ React.createElement(FloatProcess, { key: card.id, item: card, total: rows.length, inbox, onSorted: () => setTab("chat") }), !card && rows.length === 0 && /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", padding: 12 } }, waitingInbox ? /* @__PURE__ */ React.createElement("button", { onClick: () => setTab("inbox"), className: "link", style: { fontSize: 13 } }, (items.inbox || []).length, " in the Inbox. Turn them into next actions") : /* @__PURE__ */ React.createElement("span", { className: "meta" }, "Nothing here.")), listed.map((i) => {
      const foc = i._list === "next" && i.focusDate === todayISO;
      const late = i.dueDate && i.dueDate < todayISO && i._list !== "done";
      const pname = pnameOf(i);
      return /* @__PURE__ */ React.createElement("div", { key: i.id, className: "f-row" }, (i._list === "next" || i._list === "waiting") && /* @__PURE__ */ React.createElement("button", { onClick: () => onComplete(i._list, i), title: "Mark done", "aria-label": "Mark done: " + i.title, className: "tick" }), /* @__PURE__ */ React.createElement("button", { className: "t" + (late ? " late" : ""), onClick: () => onOpen(i._list), title: (pname ? pname + " · " : "") + i.title + " (open in the main window)" }, i.title), i.dueDate && /* @__PURE__ */ React.createElement("small", { className: late ? "late" : "" }, dueLabel(i.dueDate, i.dueTime)), i.recurrence && /* @__PURE__ */ React.createElement("small", { className: "rec-badge", title: "Repeats: " + i.recurrence }, /* @__PURE__ */ React.createElement(Ico, { n: "repeat", s: 11 })), pomoTotal(i) > 0 && /* @__PURE__ */ React.createElement("small", { title: "Pomodoros so far" }, "×", pomoTotal(i)), i._list === "next" && onStartPomo && /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title }, /* @__PURE__ */ React.createElement(Ico, { n: "timer", s: 16 })), i._list === "next" && /* @__PURE__ */ React.createElement("button", { className: "ibtn star" + (foc ? " on" : ""), onClick: () => onToggleFocus(i.id), title: foc ? "Unfocus" : "Focus for today", "aria-label": (foc ? "Unfocus: " : "Focus for today: ") + i.title }, /* @__PURE__ */ React.createElement(Ico, { n: "star", s: 16, fill: foc })));
    })));
  }
  function FloatProcess({ item, total, inbox, onSorted }) {
    const [title, setTitle] = useState(item.title);
    const t = title.trim();
    const small = (label, tip, fn2) => /* @__PURE__ */ React.createElement("button", { onClick: fn2, title: tip, className: "btn btn-ghost" }, label);
    return /* @__PURE__ */ React.createElement("div", { className: "f-card" }, /* @__PURE__ */ React.createElement("div", { className: "meta", style: { fontSize: 12, marginBottom: 4 } }, total, " to sort · what's the next physical action?"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4, marginBottom: 5 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        value: title,
        onChange: (e) => setTitle(e.target.value),
        onFocus: (e) => e.target.select(),
        "aria-label": "Next action",
        onKeyDown: (e) => {
          if (e.key === "Enter" && t && !e.nativeEvent.isComposing) inbox.next(item, t);
        },
        className: "in in-sm",
        style: { flex: 1, minWidth: 0 }
      }
    ), /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.next(item, t), disabled: !t, title: "Make it a next action (Enter)", "aria-label": "Make it a next action", className: "btn btn-pri" }, /* @__PURE__ */ React.createElement(Ico, { n: "check", s: 15 })), inbox.start && /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.start(item, t), disabled: !t, title: "Make it a next action and start a pomodoro on it", "aria-label": "Make it a next action and start a pomodoro", className: "btn btn-ghost" }, /* @__PURE__ */ React.createElement(Ico, { n: "timer", s: 15 }))), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { gap: 4 } }, small("Done", "Took under two minutes: already done", () => inbox.to(item, "done", { doneAt: ts() })), small("Someday", void 0, () => inbox.to(item, "someday", {})), small("Reference", void 0, () => inbox.to(item, "reference", {})), small("Trash", void 0, () => inbox.trash(item)), small("More…", "Project, waiting for, dates (opens the main window)", () => inbox.more(item)), inbox.sort && small("Sort all", "The Agent proposes for the whole inbox; nothing changes until you approve", () => {
      inbox.sort();
      onSorted();
    })));
  }
  function RecurrenceScopePrompt({ actionLabel, onPick, onCancel }) {
    return /* @__PURE__ */ React.createElement(Sheet, { title: actionLabel || "Edit recurring event", half: true, onClose: onCancel }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Apply this change to"))), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 14, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", onClick: () => onPick("this") }, "This event"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: () => onPick("all") }, "All events"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: onCancel }, "Cancel")));
  }
  function EventSheet({ mode, event, initialDraft, google: g2, onClose }) {
    const calendars = g2.calendars || [];
    const writableCals = calendars.filter((c) => c.writable);
    const calObj = event && event.calId ? calendars.find((c) => c.id === event.calId) : null;
    const isCalWritable = mode === "create" ? true : !!(event && event.id && event.calId && (!calObj || calObj.writable));
    const editable = !!(g2.canEditEvents && isCalWritable);
    const defaultCalId = event && event.calId || (writableCals.find((c) => c.primary) || writableCals[0] || {}).id || "primary";
    const initS = (event ? event.s : initialDraft && initialDraft.s) || Date.now();
    const initE = (event ? event.e : initialDraft && initialDraft.e) || initS + 36e5;
    const initAllDay = !!(event ? event.allDay : initialDraft && initialDraft.allDay);
    const [title, setTitle] = useState(() => event ? event.title : initialDraft && initialDraft.title || "");
    const [calId, setCalId] = useState(defaultCalId);
    const [allDay, setAllDay] = useState(initAllDay);
    const [startDate, setStartDate] = useState(() => initialDraft && initialDraft.startDate || isoDate(initS));
    const [endDate, setEndDate] = useState(() => {
      if (initialDraft && initialDraft.endDate) return initialDraft.endDate;
      return initAllDay ? isoDate(Math.max(initS, initE - 1)) : isoDate(initE);
    });
    const [startTime, setStartTime] = useState(() => clock24(initS));
    const [endTime, setEndTime] = useState(() => clock24(initE));
    const [loc, setLoc] = useState(() => event && event.loc || "");
    const [desc, setDesc] = useState(() => event && event.desc || "");
    const [saving, setSaving] = useState(false);
    const [sureDel, setSureDel] = useState(false);
    const [localErr, setLocalErr] = useState("");
    const [scopeAsk, setScopeAsk] = useState(null);
    const buildDraft = () => {
      if (allDay) {
        const sd2 = startDate || isoDate(Date.now());
        const ed2 = endDate && endDate >= sd2 ? endDate : sd2;
        return {
          title: title.trim() || "(No title)",
          calId,
          allDay: true,
          startDate: sd2,
          endDate: ed2,
          s: (/* @__PURE__ */ new Date(sd2 + "T00:00:00")).getTime(),
          e: (/* @__PURE__ */ new Date(addDaysISO(ed2, 1) + "T00:00:00")).getTime(),
          loc: loc.trim(),
          desc
        };
      }
      const sd = startDate || isoDate(Date.now());
      const ed = endDate && endDate >= sd ? endDate : sd;
      const s = (/* @__PURE__ */ new Date(`${sd}T${startTime || "09:00"}:00`)).getTime();
      const rawE = (/* @__PURE__ */ new Date(`${ed}T${endTime || "10:00"}:00`)).getTime();
      const { e } = clampEventRange(s, rawE);
      return { title: title.trim() || "(No title)", calId, allDay: false, s, e, loc: loc.trim(), desc };
    };
    const commitSave = async (scope) => {
      setSaving(true);
      setLocalErr("");
      try {
        const draft = buildDraft();
        if (mode === "create") await g2.createEvent(draft.calId, draft);
        else await g2.updateEvent(event, draft, scope ? { scope } : {});
        onClose();
      } catch (e) {
        setLocalErr(e && e.message || "Could not save event.");
      }
      setSaving(false);
    };
    const commitDelete = async (scope) => {
      setSaving(true);
      setLocalErr("");
      try {
        await g2.deleteEvent(event, scope ? { scope } : {});
        onClose();
      } catch (e) {
        setLocalErr(e && e.message || "Could not delete event.");
      }
      setSaving(false);
    };
    const handleSave = () => {
      if (!editable || saving) return;
      if (mode === "edit" && event && event.recurringEventId) {
        setScopeAsk({ kind: "save" });
        return;
      }
      commitSave();
    };
    const handleDelete = () => {
      if (!editable || saving || !event) return;
      if (event.recurringEventId) {
        setScopeAsk({ kind: "delete" });
        return;
      }
      if (!sureDel) {
        setSureDel(true);
        return;
      }
      commitDelete();
    };
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      Sheet,
      {
        title: mode === "create" ? "New event" : editable ? "Edit event" : "Event details",
        onClose,
        action: editable ? /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri btn-sm", disabled: saving, onClick: handleSave }, saving ? "Saving…" : "Save") : null
      },
      !editable && /* @__PURE__ */ React.createElement("div", { className: "callout info", style: { marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", null, !g2.canEditEvents ? "Reconnect Google to create, edit, or drag Google Calendar events." : "This calendar is read-only."), !g2.canEditEvents && g2.on && /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri btn-sm", disabled: g2.busy, onClick: () => {
        onClose();
        g2.refresh("calendar");
      } }, "Reconnect Google")),
      localErr && /* @__PURE__ */ React.createElement("div", { className: "callout", role: "alert", style: { marginBottom: 14, color: "var(--red)" } }, localErr),
      /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Field, { name: "Title" }, /* @__PURE__ */ React.createElement(
        "input",
        {
          className: "in",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          placeholder: "Event title",
          disabled: !editable,
          autoFocus: mode === "create" && editable,
          onKeyDown: (e) => {
            if (e.key === "Enter" && editable) handleSave();
          }
        }
      )), /* @__PURE__ */ React.createElement(Field, { name: "Calendar" }, editable && writableCals.length > 0 ? /* @__PURE__ */ React.createElement("select", { className: "in", value: calId, onChange: (e) => setCalId(e.target.value), "aria-label": "Calendar" }, writableCals.map((c) => /* @__PURE__ */ React.createElement("option", { key: c.id, value: c.id }, c.summary, c.primary ? " (Primary)" : ""))) : /* @__PURE__ */ React.createElement("span", { className: "cal-badge-inline" }, calObj && calObj.color && /* @__PURE__ */ React.createElement("i", { className: "cal-dot", style: { "--cal-c": calObj.color } }), /* @__PURE__ */ React.createElement("span", null, calObj && calObj.summary || event && event.calId || "Google Calendar"))), /* @__PURE__ */ React.createElement(Field, { name: "All day" }, /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "checkbox",
          role: "switch",
          className: "sw",
          checked: allDay,
          disabled: !editable,
          onChange: (e) => setAllDay(e.target.checked)
        }
      )), /* @__PURE__ */ React.createElement(Field, { name: "Starts" }, /* @__PURE__ */ React.createElement("div", { className: "ev-dt-row" }, /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "date",
          className: "in",
          value: startDate,
          disabled: !editable,
          onChange: (e) => {
            const v = e.target.value;
            setStartDate(v);
            if (v > endDate) setEndDate(v);
          }
        }
      ), !allDay && /* @__PURE__ */ React.createElement("input", { type: "time", className: "in", value: startTime, disabled: !editable, onChange: (e) => setStartTime(e.target.value) }))), /* @__PURE__ */ React.createElement(Field, { name: "Ends" }, /* @__PURE__ */ React.createElement("div", { className: "ev-dt-row" }, /* @__PURE__ */ React.createElement("input", { type: "date", className: "in", value: endDate, min: startDate, disabled: !editable, onChange: (e) => setEndDate(e.target.value) }), !allDay && /* @__PURE__ */ React.createElement("input", { type: "time", className: "in", value: endTime, disabled: !editable, onChange: (e) => setEndTime(e.target.value) }))), /* @__PURE__ */ React.createElement(Field, { name: "Location" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: loc, onChange: (e) => setLoc(e.target.value), placeholder: "Add location", disabled: !editable })), /* @__PURE__ */ React.createElement(Field, { name: "Description" }, /* @__PURE__ */ React.createElement("textarea", { className: "in", rows: 3, value: desc, onChange: (e) => setDesc(e.target.value), placeholder: "Notes or agenda", disabled: !editable }))),
      event && (event.meetLink || event.htmlLink) && /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 14, flexWrap: "wrap" } }, event.meetLink && /* @__PURE__ */ React.createElement("a", { className: "btn btn-pri btn-sm", href: event.meetLink, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement(Ico, { n: "video", s: 16 }), "Join meeting"), event.htmlLink && /* @__PURE__ */ React.createElement("a", { className: "btn btn-ghost btn-sm", href: event.htmlLink, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement(Ico, { n: "open", s: 16 }), "Open in Google Calendar")),
      editable && mode === "edit" && event && /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 18 } }, /* @__PURE__ */ React.createElement("button", { className: "btn btn-red btn-sm", disabled: saving, onClick: handleDelete }, /* @__PURE__ */ React.createElement(Ico, { n: "trash", s: 16 }), sureDel ? "Confirm delete?" : "Delete event"))
    ), scopeAsk && /* @__PURE__ */ React.createElement(
      RecurrenceScopePrompt,
      {
        actionLabel: scopeAsk.kind === "delete" ? "Delete recurring event" : "Edit recurring event",
        onCancel: () => setScopeAsk(null),
        onPick: (scope) => {
          const k = scopeAsk.kind;
          setScopeAsk(null);
          if (k === "delete") commitDelete(scope);
          else commitSave(scope);
        }
      }
    ));
  }
  var HOUR_PX = 56;
  function TimeGrid({ days, items, google: g2, todayISO, onSelectDay, onClickEvent, onClickTask, onCreateSlot, onCommitMove, onCommitResize }) {
    const [now, setNow] = useState(() => Date.now());
    const [drag, setDrag] = useState(null);
    const scrollRef = React.useRef(null);
    const colsRef = React.useRef(null);
    const dragRef = React.useRef(null);
    dragRef.current = drag;
    useEffect(() => {
      const id = setInterval(() => setNow(Date.now()), 6e4);
      return () => clearInterval(id);
    }, []);
    useEffect(() => {
      if (!scrollRef.current) return;
      const d = /* @__PURE__ */ new Date();
      const targetHour = Math.max(6, Math.min(18, d.getHours() - 1));
      scrollRef.current.scrollTop = targetHour * HOUR_PX;
    }, [days.length]);
    const dayData = days.map((iso) => {
      const from = (/* @__PURE__ */ new Date(iso + "T00:00:00")).getTime();
      const to = (/* @__PURE__ */ new Date(addDaysISO(iso, 1) + "T00:00:00")).getTime();
      const { allDay, timed } = calendarItemsForDay(iso, items, g2.on ? g2.copy : null, g2.hiddenCals, g2.canEditEvents);
      const lanes = dayLanes(timed, from, to);
      return { iso, from, to, allDay, timed, lanes };
    });
    const yToMin = (clientY) => {
      if (!colsRef.current) return 540;
      const rect = colsRef.current.getBoundingClientRect();
      const relY = clientY - rect.top;
      return snapMinutes(relY / HOUR_PX * 60, 15);
    };
    const xToDayIdx = (clientX) => {
      if (!colsRef.current || days.length <= 1) return 0;
      const rect = colsRef.current.getBoundingClientRect();
      const colW = rect.width / days.length;
      return Math.max(0, Math.min(days.length - 1, Math.floor((clientX - rect.left) / colW)));
    };
    useEffect(() => {
      if (!drag) return;
      const onMove = (e) => {
        const cur = dragRef.current;
        if (!cur) return;
        const dist = Math.hypot(e.clientX - cur.startX, e.clientY - cur.startY);
        const moved = cur.moved || dist > 6;
        if (cur.mode === "create") {
          setDrag({ ...cur, moved, curMin: yToMin(e.clientY) });
        } else if (cur.mode === "move") {
          const nextDay = xToDayIdx(e.clientX);
          const rawStart = yToMin(e.clientY) - cur.offsetMin;
          const clampedStart = Math.max(0, Math.min(1440 - cur.durMin, snapMinutes(rawStart, 15)));
          setDrag({ ...cur, moved, curDayIdx: nextDay, curStartMin: clampedStart });
        } else if (cur.mode === "resize") {
          const rawEnd = yToMin(e.clientY);
          const clampedEnd = Math.max(cur.startMin + 15, Math.min(1440, rawEnd));
          setDrag({ ...cur, moved, curEndMin: clampedEnd });
        }
      };
      const onUp = () => {
        const cur = dragRef.current;
        setDrag(null);
        if (!cur) return;
        if (cur.mode === "create") {
          const iso = days[cur.dayIdx];
          const base = (/* @__PURE__ */ new Date(iso + "T00:00:00")).getTime();
          const sMin = cur.moved ? Math.min(cur.startMin, cur.curMin) : cur.startMin;
          const eMin = cur.moved ? Math.max(sMin + 15, Math.max(cur.startMin, cur.curMin)) : Math.min(1440, cur.startMin + 60);
          onCreateSlot({ iso, s: base + sMin * 6e4, e: base + eMin * 6e4 });
        } else if (cur.mode === "move") {
          if (!cur.moved) {
            if (cur.item.kind === "gcal") onClickEvent(cur.item.raw);
            else onClickTask(cur.item.list, cur.item.raw);
          } else if (cur.curDayIdx !== cur.origDayIdx || cur.curStartMin !== cur.origStartMin) {
            const targetIso = days[cur.curDayIdx];
            const base = (/* @__PURE__ */ new Date(targetIso + "T00:00:00")).getTime();
            onCommitMove(cur.item, targetIso, base + cur.curStartMin * 6e4, base + (cur.curStartMin + cur.durMin) * 6e4);
          }
        } else if (cur.mode === "resize") {
          if (cur.moved && cur.curEndMin !== cur.origEndMin) {
            const iso = days[cur.dayIdx];
            const base = (/* @__PURE__ */ new Date(iso + "T00:00:00")).getTime();
            onCommitResize(cur.item, iso, base + cur.startMin * 6e4, base + cur.curEndMin * 6e4);
          }
        }
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      return () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      };
    }, [!!drag, days.join(",")]);
    const startSlotCreate = (dayIdx, e) => {
      if (e.button !== 0) return;
      const m = yToMin(e.clientY);
      setDrag({ mode: "create", dayIdx, startMin: m, curMin: m, startX: e.clientX, startY: e.clientY, moved: false });
    };
    const startItemMove = (dayIdx, item, dayFrom, e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      if (!item.writable) {
        if (item.kind === "gcal") onClickEvent(item.raw);
        else onClickTask(item.list, item.raw);
        return;
      }
      const startMin = Math.max(0, Math.round((item.s - dayFrom) / 6e4));
      const durMin = Math.max(15, Math.round((item.e - item.s) / 6e4));
      const clickMin = yToMin(e.clientY);
      setDrag({
        mode: "move",
        item,
        origDayIdx: dayIdx,
        curDayIdx: dayIdx,
        origStartMin: startMin,
        curStartMin: startMin,
        durMin,
        offsetMin: Math.max(0, Math.min(durMin, clickMin - startMin)),
        startX: e.clientX,
        startY: e.clientY,
        moved: false
      });
    };
    const startItemResize = (dayIdx, item, dayFrom, e) => {
      if (e.button !== 0 || !item.writable) return;
      e.stopPropagation();
      const startMin = Math.max(0, Math.round((item.s - dayFrom) / 6e4));
      const endMin = Math.min(1440, Math.max(startMin + 15, Math.round((item.e - dayFrom) / 6e4)));
      setDrag({
        mode: "resize",
        item,
        dayIdx,
        startMin,
        origEndMin: endMin,
        curEndMin: endMin,
        startX: e.clientX,
        startY: e.clientY,
        moved: false
      });
    };
    const hasAllDay = dayData.some((d) => d.allDay.length > 0);
    const H2 = 36e5;
    const colsStyle = { "--cols": days.length };
    return /* @__PURE__ */ React.createElement("div", { className: "panel tg-shell" + (days.length === 1 ? " is-day" : " is-week"), style: colsStyle }, /* @__PURE__ */ React.createElement("div", { className: "tg-head" }, /* @__PURE__ */ React.createElement("div", { className: "tg-gutter" }), /* @__PURE__ */ React.createElement("div", { className: "tg-head-cols" }, dayData.map((d, idx) => {
      const dt2 = /* @__PURE__ */ new Date(d.iso + "T12:00:00");
      const isT = d.iso === todayISO;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: d.iso,
          type: "button",
          className: "tg-day-h" + (isT ? " today" : ""),
          onClick: () => onSelectDay && onSelectDay(d.iso)
        },
        /* @__PURE__ */ React.createElement("small", null, dt2.toLocaleDateString("en-US", { weekday: "short" })),
        /* @__PURE__ */ React.createElement("b", null, dt2.getDate())
      );
    }))), hasAllDay && /* @__PURE__ */ React.createElement("div", { className: "tg-allday" }, /* @__PURE__ */ React.createElement("div", { className: "tg-gutter" }, /* @__PURE__ */ React.createElement("span", null, "All day")), /* @__PURE__ */ React.createElement("div", { className: "tg-allday-cols" }, dayData.map((d) => /* @__PURE__ */ React.createElement("div", { key: d.iso, className: "tg-allday-col" }, d.allDay.map((it2) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: it2.key,
        type: "button",
        className: "tg-chip " + (it2.kind === "task" ? "is-task" : "is-gcal"),
        style: it2.color ? { "--cal-c": it2.color } : void 0,
        title: it2.title,
        onClick: () => it2.kind === "gcal" ? onClickEvent(it2.raw) : onClickTask(it2.list, it2.raw)
      },
      it2.kind === "task" && /* @__PURE__ */ React.createElement("i", { className: it2.taskKind === "start" ? "start" : it2.list }),
      /* @__PURE__ */ React.createElement("span", null, it2.taskKind === "start" ? "Starts: " : "", it2.title)
    )))))), /* @__PURE__ */ React.createElement("div", { className: "tg-scroll", ref: scrollRef }, /* @__PURE__ */ React.createElement("div", { className: "tg-body", style: { height: 24 * HOUR_PX } }, /* @__PURE__ */ React.createElement("div", { className: "tg-gutter tg-hours" }, Array.from({ length: 24 }, (_2, h) => /* @__PURE__ */ React.createElement("small", { key: h, style: { top: h * HOUR_PX } }, h === 0 ? "" : `${pad2(h)}:00`))), /* @__PURE__ */ React.createElement("div", { className: "tg-cols", ref: colsRef }, Array.from({ length: 24 }, (_2, h) => /* @__PURE__ */ React.createElement("div", { key: h, className: "tg-hline", style: { top: h * HOUR_PX } })), dayData.map((d, dayIdx) => {
      const nowAt = (now - d.from) / H2 * HOUR_PX;
      const live = now >= d.from && now < d.to;
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: d.iso,
          className: "tg-col" + (d.iso === todayISO ? " today" : ""),
          onPointerDown: (e) => startSlotCreate(dayIdx, e)
        },
        d.lanes.map((r) => {
          const it2 = r.v;
          const isMoving = drag && drag.moved && drag.mode === "move" && drag.item.key === it2.key;
          const isResizing = drag && drag.moved && drag.mode === "resize" && drag.item.key === it2.key;
          const top = (r.s - d.from) / H2 * HOUR_PX;
          const dispEnd = isResizing ? d.from + drag.curEndMin * 6e4 : Math.max(r.e, r.s + SLOT_MIN);
          const tall = Math.max((dispEnd - r.s) / H2 * HOUR_PX, 18);
          const timeTxt = `${clock24(r.s)}–${clock24(dispEnd)}`;
          return /* @__PURE__ */ React.createElement(
            "div",
            {
              key: it2.key,
              className: "tg-ev " + (it2.kind === "task" ? "is-task" : "is-gcal") + (tall < 38 ? " one" : "") + (it2.free ? " free" : "") + (it2.writable ? " writable" : " ro") + (isMoving ? " dragging" : "") + (r.e <= now ? " past" : r.s <= now ? " on" : ""),
              style: {
                top,
                height: tall - 2,
                left: `calc(${r.col / r.cols * 100}% + 2px)`,
                width: `calc(${1 / r.cols * 100}% - 4px)`,
                ...it2.color ? { "--cal-c": it2.color } : {}
              },
              title: `${it2.title} · ${timeTxt}`,
              onPointerDown: (e) => startItemMove(dayIdx, it2, d.from, e)
            },
            /* @__PURE__ */ React.createElement("b", null, it2.title),
            /* @__PURE__ */ React.createElement("span", null, timeTxt),
            it2.writable && /* @__PURE__ */ React.createElement(
              "div",
              {
                className: "tg-resize",
                title: "Drag to resize",
                onPointerDown: (e) => startItemResize(dayIdx, it2, d.from, e)
              }
            )
          );
        }),
        drag && drag.moved && drag.mode === "create" && drag.dayIdx === dayIdx && (() => {
          const sMin = Math.min(drag.startMin, drag.curMin);
          const eMin = Math.max(sMin + 15, Math.max(drag.startMin, drag.curMin));
          return /* @__PURE__ */ React.createElement("div", { className: "tg-ghost", style: { top: sMin / 60 * HOUR_PX, height: Math.max((eMin - sMin) / 60 * HOUR_PX, 18) } }, /* @__PURE__ */ React.createElement("b", null, "New event"), /* @__PURE__ */ React.createElement("span", null, `${pad2(Math.floor(sMin / 60))}:${pad2(sMin % 60)}–${pad2(Math.floor(eMin / 60))}:${pad2(eMin % 60)}`));
        })(),
        drag && drag.moved && drag.mode === "move" && drag.curDayIdx === dayIdx && /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "tg-ghost",
            style: {
              top: drag.curStartMin / 60 * HOUR_PX,
              height: Math.max(drag.durMin / 60 * HOUR_PX, 18),
              ...drag.item.color ? { "--cal-c": drag.item.color } : {}
            }
          },
          /* @__PURE__ */ React.createElement("b", null, drag.item.title),
          /* @__PURE__ */ React.createElement("span", null, `${pad2(Math.floor(drag.curStartMin / 60))}:${pad2(drag.curStartMin % 60)}`)
        ),
        live && /* @__PURE__ */ React.createElement("i", { className: "tg-now", style: { top: nowAt } })
      );
    })))));
  }
  var WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var CAL_VIEW_LS = "gtd_cal_view_v1";
  function CalendarView({ compact, google: g2, items, pnameOf, onComplete, onGoto, onEdit, onRescheduleTask }) {
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    const todayISO = isoDate(today);
    const [viewMode, setViewMode] = useState(() => {
      if (compact) return "month";
      try {
        const saved = localStorage.getItem(CAL_VIEW_LS);
        if (saved === "day" || saved === "week" || saved === "month") return saved;
      } catch {
      }
      return isPhone() ? "day" : "week";
    });
    const [selected, setSelected] = useState(todayISO);
    const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [showFilter, setShowFilter] = useState(false);
    const [eventSheet, setEventSheet] = useState(null);
    const [pendingRec, setPendingRec] = useState(null);
    const [dropDay, setDropDay] = useState("");
    const dots = compact || isPhone();
    const changeView = (next) => {
      setViewMode(next);
      if (!compact) try {
        localStorage.setItem(CAL_VIEW_LS, next);
      } catch {
      }
    };
    const selectDate = (iso) => {
      setSelected(iso);
      const d = /* @__PURE__ */ new Date(iso + "T12:00:00");
      setCursor(new Date(d.getFullYear(), d.getMonth(), 1));
    };
    const stepPeriod = (n) => {
      if (viewMode === "day") {
        selectDate(addDaysISO(selected, n));
      } else if (viewMode === "week") {
        selectDate(addDaysISO(selected, n * 7));
      } else {
        const next = new Date(cursor.getFullYear(), cursor.getMonth() + n, 1);
        setCursor(next);
        setSelected(isoDate(next));
      }
    };
    const goToday = () => {
      setSelected(todayISO);
      setCursor(new Date(today.getFullYear(), today.getMonth(), 1));
    };
    const openCreate = (draft) => {
      setEventSheet({ mode: "create", initialDraft: draft });
    };
    const commitEventUpdate = (ev, nextS, nextE, allDay) => {
      const draft = allDay ? { title: ev.title, calId: ev.calId, allDay: true, startDate: isoDate(nextS), endDate: isoDate(Math.max(nextS, nextE - 1)), s: nextS, e: nextE, loc: ev.loc, desc: ev.desc } : { title: ev.title, calId: ev.calId, allDay: false, s: nextS, e: nextE, loc: ev.loc, desc: ev.desc };
      if (ev.recurringEventId) {
        setPendingRec({
          label: "Update recurring event",
          onScope: (scope) => g2.updateEvent(ev, draft, { scope }).catch(() => {
          })
        });
        return;
      }
      g2.updateEvent(ev, draft).catch(() => {
      });
    };
    const handleCommitMove = (item, targetIso, nextS, nextE) => {
      if (item.kind === "gcal") {
        commitEventUpdate(item.raw, nextS, nextE, false);
      } else if (onRescheduleTask) {
        onRescheduleTask(item.list, item.id, { dueDate: targetIso, dueTime: clock24(nextS) });
      }
    };
    const handleCommitResize = (item, iso, nextS, nextE) => {
      if (item.kind === "gcal") {
        commitEventUpdate(item.raw, nextS, nextE, false);
      } else if (onRescheduleTask) {
        const mins = Math.max(15, Math.round((nextE - nextS) / 6e4));
        onRescheduleTask(item.list, item.id, { duration: mins });
      }
    };
    const hiddenSet = new Set(g2.hiddenCals || []);
    const calMap = new Map((g2.calendars || []).map((c) => [c.id, c]));
    const byDate = {};
    if (!hiddenSet.has("__tasks__")) {
      DATED.forEach((l) => (items[l] || []).forEach((i) => {
        if (i.dueDate) (byDate[i.dueDate] = byDate[i.dueDate] || []).push({ ...i, _list: l, _kind: "due" });
        if (i.startDate) (byDate[i.startDate] = byDate[i.startDate] || []).push({ ...i, _list: l, _kind: "start" });
      }));
    }
    const sortKey = (x) => x._kind === "start" ? "25:00" : x.dueTime || "24:00";
    Object.values(byDate).forEach((arr) => arr.sort((a4, b) => sortKey(a4).localeCompare(sortKey(b))));
    const visibleGcalEvents = (g2.on && g2.copy ? g2.copy.events : []).filter((v) => !v.calId || !hiddenSet.has(v.calId));
    const events = eventsByDay(visibleGcalEvents);
    const month = isoDate(cursor).slice(0, 8);
    const usual = routines(Object.fromEntries(Object.entries(events).filter(([d]) => d.startsWith(month))));
    const y = cursor.getFullYear(), mo = cursor.getMonth();
    const startDow = (new Date(y, mo, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(y, mo + 1, 0).getDate();
    const cells = [...Array(startDow).fill(null), ...Array.from({ length: daysInMonth }, (_2, d) => new Date(y, mo, d + 1))];
    while (cells.length % 7) cells.push(null);
    const selItems = byDate[selected] || [], selEvents = events[selected] || [];
    const unread = g2.on && g2.copy && (new Date(y, mo + 1, 1) <= g2.copy.from || new Date(y, mo, 1) >= g2.copy.to);
    const mark = (i, iso) => i._kind === "start" ? "start" : iso < todayISO ? "od" : i._list;
    const weekDays = weekDates(selected);
    const periodTitle = viewMode === "day" ? (/* @__PURE__ */ new Date(selected + "T12:00:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(",", "") : viewMode === "week" ? (() => {
      const a4 = /* @__PURE__ */ new Date(weekDays[0] + "T12:00:00"), b = /* @__PURE__ */ new Date(weekDays[6] + "T12:00:00");
      const sameMo = a4.getMonth() === b.getMonth();
      return sameMo ? `${a4.getDate()}–${b.getDate()} ${b.toLocaleDateString("en-US", { month: "long", year: "numeric" })}` : `${a4.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} – ${b.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
    })() : cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const handleMonthDrop = (targetIso, e) => {
      e.preventDefault();
      setDropDay("");
      let data;
      try {
        data = JSON.parse(e.dataTransfer.getData("text/plain"));
      } catch {
        return;
      }
      if (!data || data.fromIso === targetIso) return;
      if (data.kind === "gcal") {
        const ev = visibleGcalEvents.find((v) => v.id === data.id && (!data.calId || v.calId === data.calId));
        if (!ev) return;
        const shifted = shiftEventByDays(ev, targetIso);
        commitEventUpdate(ev, shifted.s, shifted.e, !!ev.allDay);
      } else if (data.kind === "task" && onRescheduleTask) {
        const patch = data.taskKind === "start" ? { startDate: targetIso } : { dueDate: targetIso };
        onRescheduleTask(data.list, data.id, patch);
      }
    };
    if (compact) {
      return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "panel cal small" }, /* @__PURE__ */ React.createElement("div", { className: "tcal-h" }, /* @__PURE__ */ React.createElement("strong", null, cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" })), /* @__PURE__ */ React.createElement("span", null, (selected !== todayISO || cursor.getMonth() !== today.getMonth() || y !== today.getFullYear()) && /* @__PURE__ */ React.createElement("button", { onClick: goToday, className: "link" }, "Today"), /* @__PURE__ */ React.createElement("button", { onClick: () => stepPeriod(-1), className: "ibtn", title: "Previous month", "aria-label": "Previous month" }, /* @__PURE__ */ React.createElement(Ico, { n: "back" })), /* @__PURE__ */ React.createElement("button", { onClick: () => stepPeriod(1), className: "ibtn", title: "Next month", "aria-label": "Next month" }, /* @__PURE__ */ React.createElement(Ico, { n: "chev" })))), /* @__PURE__ */ React.createElement("div", { className: "cal-g", style: { "--weeks": cells.length / 7 } }, WEEKDAYS.map((w2) => /* @__PURE__ */ React.createElement("small", { key: w2 }, w2)), cells.map((d, idx) => {
        if (!d) return /* @__PURE__ */ React.createElement("div", { key: idx });
        const iso = isoDate(d), list = byDate[iso] || [], evs = events[iso] || [];
        const own = evs.filter((v) => !usual.has(habit(v))), room = Math.max(0, 3 - list.length);
        return /* @__PURE__ */ React.createElement("button", { key: idx, onClick: () => setSelected(iso), "aria-pressed": iso === selected, className: "cal-d" + (iso === todayISO ? " today" : "") + (iso === selected ? " on" : "") }, /* @__PURE__ */ React.createElement("b", null, d.getDate()), /* @__PURE__ */ React.createElement("span", { className: "dots" }, list.slice(0, 3).map((i) => /* @__PURE__ */ React.createElement("i", { key: i.id + i._kind, className: mark(i, iso) })), room > 0 && own.length > 0 && /* @__PURE__ */ React.createElement("i", { className: "g" })));
      }))), /* @__PURE__ */ React.createElement("section", { className: "cal-day" }, /* @__PURE__ */ React.createElement("h2", null, selected === todayISO ? "Today, " : "", (/* @__PURE__ */ new Date(selected + "T00:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "")), selItems.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, selEvents.length ? "No tasks." : "Nothing scheduled.") : /* @__PURE__ */ React.createElement("div", { className: "panel" }, selItems.map((i) => /* @__PURE__ */ React.createElement("div", { key: i.id + i._kind, className: "row" }, i._list !== "projects" ? /* @__PURE__ */ React.createElement("button", { className: "tick", onClick: () => onComplete(i._list, { ...i }), title: "Mark done", "aria-label": "Mark done: " + i.title }) : /* @__PURE__ */ React.createElement("span", { className: "tick", style: { cursor: "default", color: "var(--accent)" } }, /* @__PURE__ */ React.createElement(Ico, { n: "projects" })), /* @__PURE__ */ React.createElement("button", { className: "row-main", onClick: () => onEdit(i._list, i), title: "Edit" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, i.title))))), selEvents.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", { style: { marginTop: 22 } }, "Google Calendar"), /* @__PURE__ */ React.createElement("div", { className: "panel agenda" }, selEvents.map((v, k) => {
        const from = isoDate(v.s) < selected ? "…" : clock24(v.s), to = isoDate(v.e - 1) > selected ? "…" : clock24(v.e);
        return /* @__PURE__ */ React.createElement("div", { key: k, className: !v.allDay && !v.free && v.s <= Date.now() && v.e > Date.now() ? "on" : void 0 }, /* @__PURE__ */ React.createElement("span", null, v.allDay ? "All day" : from + "–" + to), /* @__PURE__ */ React.createElement("span", { title: v.title }, v.title));
      })))));
    }
    return /* @__PURE__ */ React.createElement("div", { className: "cal-v2" }, /* @__PURE__ */ React.createElement("div", { className: "cal-toolbar" }, /* @__PURE__ */ React.createElement("div", { className: "cal-tb-left" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: goToday }, "Today"), /* @__PURE__ */ React.createElement("div", { className: "cal-nav-btns" }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => stepPeriod(-1), className: "ibtn", title: "Previous", "aria-label": "Previous" }, /* @__PURE__ */ React.createElement(Ico, { n: "back" })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => stepPeriod(1), className: "ibtn", title: "Next", "aria-label": "Next" }, /* @__PURE__ */ React.createElement(Ico, { n: "chev" }))), /* @__PURE__ */ React.createElement("strong", { className: "cal-period" }, periodTitle)), /* @__PURE__ */ React.createElement("div", { className: "cal-tb-right" }, /* @__PURE__ */ React.createElement("div", { className: "cal-seg", role: "tablist", "aria-label": "Calendar view" }, [["day", "Day"], ["week", "Week"], ["month", "Month"]].map(([k, lbl]) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: k,
        type: "button",
        role: "tab",
        "aria-selected": viewMode === k,
        className: viewMode === k ? "on" : void 0,
        onClick: () => changeView(k)
      },
      lbl
    ))), /* @__PURE__ */ React.createElement("div", { className: "cal-filter-wrap" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "gbtn",
        "aria-label": "Filter calendars",
        title: "Filter calendars",
        "aria-expanded": showFilter,
        onClick: () => setShowFilter((v) => !v)
      },
      /* @__PURE__ */ React.createElement(Ico, { n: "filter", s: 18 })
    ), showFilter && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "cal-filter-bg", onClick: () => setShowFilter(false) }), /* @__PURE__ */ React.createElement("div", { className: "menu glass cal-filter-menu", role: "menu", "aria-label": "Visible calendars" }, /* @__PURE__ */ React.createElement("div", { className: "cal-filter-title" }, "Calendars"), /* @__PURE__ */ React.createElement("label", { className: "cal-filter-row" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: !hiddenSet.has("__tasks__"), onChange: () => g2.toggleCal("__tasks__") }), /* @__PURE__ */ React.createElement("i", { className: "cal-dot", style: { "--cal-c": "var(--accent)" } }), /* @__PURE__ */ React.createElement("span", null, "Cadence tasks")), (g2.calendars || []).map((c) => /* @__PURE__ */ React.createElement("label", { key: c.id, className: "cal-filter-row" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: !hiddenSet.has(c.id), onChange: () => g2.toggleCal(c.id) }), /* @__PURE__ */ React.createElement("i", { className: "cal-dot", style: c.color ? { "--cal-c": c.color } : void 0 }), /* @__PURE__ */ React.createElement("span", { title: c.summary }, c.summary), !c.writable && /* @__PURE__ */ React.createElement("small", { className: "meta" }, "RO"))), (!g2.calendars || g2.calendars.length === 0) && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "6px 10px", fontSize: 13 } }, g2.copy ? "Refresh Google Calendar to load calendar colors & filters." : "Connect Google Calendar to filter your calendars.")))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri btn-sm", onClick: () => {
      const base = (/* @__PURE__ */ new Date(selected + "T09:00:00")).getTime();
      openCreate({ s: base, e: base + 36e5, startDate: selected, endDate: selected });
    } }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 16 }), /* @__PURE__ */ React.createElement("span", null, "Event")))), g2.err && /* @__PURE__ */ React.createElement("div", { className: "callout", role: "alert", style: { marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", { className: "late" }, g2.err), g2.on && /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri btn-sm", disabled: g2.busy, onClick: () => g2.refresh("calendar") }, "Reconnect")), g2.on && !g2.copy && /* @__PURE__ */ React.createElement("div", { className: "panel form", style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement(
      Choice,
      {
        icon: "calendar",
        title: g2.busy ? "Waiting for Google…" : "Connect Google Calendar",
        disabled: g2.busy,
        onClick: () => g2.refresh("calendar"),
        sub: "View, create, edit, drag, and resize your Google Calendar events alongside your Cadence tasks"
      }
    )), viewMode === "day" || viewMode === "week" ? /* @__PURE__ */ React.createElement(
      TimeGrid,
      {
        days: viewMode === "day" ? [selected] : weekDays,
        items,
        google: g2,
        todayISO,
        onSelectDay: (iso) => {
          selectDate(iso);
          if (viewMode === "week") changeView("day");
        },
        onClickEvent: (ev) => setEventSheet({ mode: "edit", event: ev }),
        onClickTask: (list, item) => onEdit(list, item),
        onCreateSlot: ({ iso, s, e }) => openCreate({ s, e, startDate: iso, endDate: iso }),
        onCommitMove: handleCommitMove,
        onCommitResize: handleCommitResize
      }
    ) : /* @__PURE__ */ React.createElement("div", { className: "cal-wrap" }, /* @__PURE__ */ React.createElement("div", { className: "panel cal" + (dots ? " small" : "") }, /* @__PURE__ */ React.createElement("div", { className: "cal-g", style: { "--weeks": cells.length / 7 } }, WEEKDAYS.map((w2) => /* @__PURE__ */ React.createElement("small", { key: w2 }, w2)), cells.map((d, idx) => {
      if (!d) return /* @__PURE__ */ React.createElement("div", { key: idx });
      const iso = isoDate(d), list = byDate[iso] || [], evs = events[iso] || [];
      const own = evs.filter((v) => !usual.has(habit(v))), room = Math.max(0, 3 - list.length), over = list.length + own.length - 3;
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: idx,
          role: "button",
          tabIndex: 0,
          onClick: () => setSelected(iso),
          onDoubleClick: () => {
            const base = (/* @__PURE__ */ new Date(iso + "T09:00:00")).getTime();
            openCreate({ s: base, e: base + 36e5, startDate: iso, endDate: iso });
          },
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelected(iso);
            }
          },
          onDragOver: (e) => {
            e.preventDefault();
            if (dropDay !== iso) setDropDay(iso);
          },
          onDragLeave: () => {
            if (dropDay === iso) setDropDay("");
          },
          onDrop: (e) => handleMonthDrop(iso, e),
          "aria-pressed": iso === selected,
          className: "cal-d" + (iso === todayISO ? " today" : "") + (iso === selected ? " on" : "") + (list.length + own.length < 3 ? " airy" : "") + (dropDay === iso ? " drop-on" : ""),
          "aria-label": d.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + (list.length ? `, ${list.length} item${list.length > 1 ? "s" : ""}` : "") + (evs.length ? `, ${evs.length} event${evs.length > 1 ? "s" : ""}` : "")
        },
        /* @__PURE__ */ React.createElement("b", null, d.getDate()),
        !dots && evs.length > 0 && /* @__PURE__ */ React.createElement("small", null, evs.length, " event", evs.length > 1 ? "s" : ""),
        dots ? /* @__PURE__ */ React.createElement("span", { className: "dots" }, list.slice(0, 3).map((i) => /* @__PURE__ */ React.createElement("i", { key: i.id + i._kind, className: mark(i, iso) })), room > 0 && own.length > 0 && /* @__PURE__ */ React.createElement("i", { className: "g" })) : list.slice(0, 3).map((i) => /* @__PURE__ */ React.createElement(
          "span",
          {
            key: i.id + i._kind,
            draggable: true,
            onDragStart: (e) => {
              e.stopPropagation();
              e.dataTransfer.setData("text/plain", JSON.stringify({ kind: "task", id: i.id, list: i._list, taskKind: i._kind, fromIso: iso }));
            },
            onClick: (e) => {
              e.stopPropagation();
              onEdit(i._list, i);
            },
            title: (i._kind === "start" ? "Starts: " : "") + i.title,
            className: "cal-chip" + (mark(i, iso) === "od" ? " late" : "")
          },
          /* @__PURE__ */ React.createElement("i", { className: mark(i, iso) }),
          /* @__PURE__ */ React.createElement("em", null, i._kind !== "start" && i.dueTime ? i.dueTime + " " : "", i.title)
        )),
        !dots && own.slice(0, room).map((v, k) => {
          const cal = v.calId ? calMap.get(v.calId) : null;
          const canDrag = !!(g2.canEditEvents && v.id && v.calId && (!cal || cal.writable));
          return /* @__PURE__ */ React.createElement(
            "span",
            {
              key: "g" + (v.id || k),
              draggable: canDrag,
              onDragStart: (e) => {
                if (!canDrag) return;
                e.stopPropagation();
                e.dataTransfer.setData("text/plain", JSON.stringify({ kind: "gcal", id: v.id, calId: v.calId, fromIso: iso }));
              },
              onClick: (e) => {
                e.stopPropagation();
                setEventSheet({ mode: "edit", event: v });
              },
              title: v.title,
              style: cal && cal.color ? { "--cal-c": cal.color } : void 0,
              className: "cal-chip g" + (v.allDay ? " whole" : "")
            },
            /* @__PURE__ */ React.createElement("i", { className: "g" }),
            /* @__PURE__ */ React.createElement("em", null, v.allDay || isoDate(v.s) !== iso ? "" : clock24(v.s) + " ", v.title)
          );
        }),
        !dots && over > 0 && /* @__PURE__ */ React.createElement("span", { className: "meta", style: { fontSize: 12 } }, "+", over, " more")
      );
    })), usual.size > 0 && /* @__PURE__ */ React.createElement("div", { className: "meta cal-note" }, "Events that repeat on most days are left out here. Pick a day to see them all.")), /* @__PURE__ */ React.createElement("section", { className: "cal-day" }, /* @__PURE__ */ React.createElement("div", { className: "cal-day-head" }, /* @__PURE__ */ React.createElement("h2", null, selected === todayISO ? "Today, " : "", (/* @__PURE__ */ new Date(selected + "T00:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", onClick: () => {
      const base = (/* @__PURE__ */ new Date(selected + "T09:00:00")).getTime();
      openCreate({ s: base, e: base + 36e5, startDate: selected, endDate: selected });
    } }, "+ Event")), selItems.length === 0 && selEvents.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "Nothing scheduled."), selItems.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "panel" }, selItems.map((i) => {
      const isStart = i._kind === "start", bits = [isStart ? "Starts" : i.dueTime, META[i._list].label, pnameOf(i), i.context && i.context !== "@anywhere" && i.context, i.waitingFor && "from " + i.waitingFor].filter(Boolean);
      return /* @__PURE__ */ React.createElement("div", { key: i.id + i._kind, className: "row" }, i._list !== "projects" ? /* @__PURE__ */ React.createElement("button", { className: "tick", onClick: () => onComplete(i._list, { ...i }), title: "Mark done", "aria-label": "Mark done: " + i.title }) : /* @__PURE__ */ React.createElement("span", { className: "tick", style: { cursor: "default", color: "var(--accent)" } }, /* @__PURE__ */ React.createElement(Ico, { n: "projects" })), /* @__PURE__ */ React.createElement("button", { className: "row-main", onClick: () => onEdit(i._list, i), title: "Edit" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, i.title), /* @__PURE__ */ React.createElement("span", { className: "meta" }, mark(i, selected) === "od" && /* @__PURE__ */ React.createElement("span", { className: "late" }, "Overdue · "), bits.join(" · "), i.recurrence && /* @__PURE__ */ React.createElement(React.Fragment, null, bits.length > 0 && " · ", /* @__PURE__ */ React.createElement("span", { className: "rec-badge", title: "Repeats: " + i.recurrence }, /* @__PURE__ */ React.createElement(Ico, { n: "repeat", s: 13 }), i.recurrence)))), /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onGoto(i._list), title: "Open " + META[i._list].label, "aria-label": "Open " + META[i._list].label }, /* @__PURE__ */ React.createElement(Ico, { n: "open" })));
    })), selEvents.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "panel agenda", style: { marginTop: selItems.length ? 12 : 0 } }, selEvents.map((v, k) => {
      const cal = v.calId ? calMap.get(v.calId) : null;
      const from = isoDate(v.s) < selected ? "…" : clock24(v.s), to = isoDate(v.e - 1) > selected ? "…" : clock24(v.e);
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: v.id || k,
          type: "button",
          className: "cal-ev-row" + (!v.allDay && !v.free && v.s <= Date.now() && v.e > Date.now() ? " on" : ""),
          style: cal && cal.color ? { "--cal-c": cal.color } : void 0,
          onClick: () => setEventSheet({ mode: "edit", event: v })
        },
        /* @__PURE__ */ React.createElement("i", { className: "cal-dot" }),
        /* @__PURE__ */ React.createElement("span", { className: "cal-ev-t" }, v.allDay ? "All day" : from + "–" + to),
        /* @__PURE__ */ React.createElement("span", { className: "cal-ev-title", title: v.title }, v.title)
      );
    })))), unread && /* @__PURE__ */ React.createElement("div", { className: "note-line" }, "Google Calendar is read from last month to ", GCAL_MONTHS, " months ahead."), g2.on && g2.copy && /* @__PURE__ */ React.createElement(GoogleFoot, { google: g2, view: "calendar" }), eventSheet && /* @__PURE__ */ React.createElement(
      EventSheet,
      {
        mode: eventSheet.mode,
        event: eventSheet.event,
        initialDraft: eventSheet.initialDraft,
        google: g2,
        onClose: () => setEventSheet(null)
      }
    ), pendingRec && /* @__PURE__ */ React.createElement(
      RecurrenceScopePrompt,
      {
        actionLabel: pendingRec.label,
        onCancel: () => setPendingRec(null),
        onPick: (scope) => {
          const fn2 = pendingRec.onScope;
          setPendingRec(null);
          fn2(scope);
        }
      }
    ));
  }
  function WeeklyReview({ items, todayISO, reviewedAt, daysSinceReview, reviewDay, onSetReviewDay, onComplete, onGoto, ai }) {
    const [done, setDone] = useState(() => {
      try {
        const s = JSON.parse(localStorage.getItem("gtd_review_v1"));
        return s && s.at === reviewedAt && Date.now() - s.t < 864e5 ? s.done : {};
      } catch {
        return {};
      }
    });
    useEffect(() => {
      try {
        localStorage.setItem("gtd_review_v1", JSON.stringify({ at: reviewedAt, t: Date.now(), done }));
      } catch {
      }
    }, [done]);
    const toggle = (k) => setDone((d) => ({ ...d, [k]: !d[k] }));
    const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const inbox = (items.inbox || []).length;
    const nextC = (items.next || []).length;
    const someC = (items.someday || []).length;
    const waiting = items.waiting || [];
    const staleWait = waiting.filter((w2) => waitDays(w2, Date.now()) > 7).length;
    const projects = items.projects || [];
    const linkedActive = /* @__PURE__ */ new Set();
    ["next", "waiting"].forEach((l) => (items[l] || []).forEach((a4) => {
      if (a4.projectId) linkedActive.add(a4.projectId);
    }));
    const stalled = projects.filter((p) => !linkedActive.has(p.id));
    let overdue = 0, upcoming = 0;
    DATED.forEach((l) => (items[l] || []).forEach((i) => {
      if (i.dueDate) {
        i.dueDate < todayISO ? overdue++ : upcoming++;
      }
    }));
    const phases = [
      { name: "1. Get clear", key: "clear", steps: [
        { k: "collect", label: "Collect loose papers & materials", hint: "Round up stray notes, receipts, cards — drop them in your Inbox." },
        { k: "inbox", label: "Sort your Inbox to zero", hint: "Decide what each item is and where it belongs — don't put anything back.", goto: "inbox", count: inbox, danger: inbox > 0, note: inbox === 0 ? "empty" : null },
        { k: "mind", label: "Empty your head", hint: "Capture any uncaptured commitments, ideas, or open loops." }
      ] },
      { name: "2. Get current", key: "current", steps: [
        { k: "next", label: "Review Next", hint: "Tick off completed ones; is each still the real next step?", goto: "next", count: nextC },
        { k: "cal", label: "Review Calendar — past & upcoming", hint: "Check last week for loose ends, the week ahead for commitments.", goto: "calendar", count: overdue + upcoming, danger: overdue > 0, note: overdue > 0 ? `${overdue} overdue` : null },
        { k: "waiting", label: "Review Waiting", hint: "Anyone to follow up on or nudge?", goto: "waiting", count: waiting.length, note: staleWait > 0 ? `${staleWait} over a week old` : null },
        { k: "projects", label: "Review Projects", hint: "Every active project needs a defined next action.", goto: "projects", count: projects.length, danger: stalled.length > 0, note: stalled.length > 0 ? `${stalled.length} stalled` : null },
        { k: "someday", label: "Review Someday", hint: "Anything ready to activate? Anything to let go?", goto: "someday", count: someC }
      ] },
      { name: "3. Get creative", key: "creative", steps: [
        { k: "creative", label: "Add new ideas & projects", hint: "What's possible now? Capture anything fresh that surfaced." }
      ] }
    ];
    const pomoWeek = pomoTally(items, isoDate((/* @__PURE__ */ new Date(todayISO + "T12:00")).getTime() - 6 * 864e5), todayISO);
    const facts = [
      `inbox: ${inbox}`,
      `next actions: ${nextC}`,
      `waiting: ${waiting.length} (${staleWait} over a week old)`,
      `projects: ${projects.length} (${stalled.length} stalled: ${stalled.map((p) => p.title).join("; ") || "none"})`,
      `someday: ${someC}`,
      `dated: ${overdue} overdue, ${upcoming} upcoming`,
      `weekly review: ${daysSinceReview === null ? "never run" : daysSinceReview + " days since the last one"}`,
      `pomodoros in the last 7 days: ${pomoWeek}`
    ].join("\n");
    const obsFor = (key) => (ai && ai.data && ai.data.observations || []).filter((o) => o.phase === key);
    const allSteps = phases.flatMap((p) => p.steps);
    const completed = allSteps.filter((s) => done[s.k]).length;
    const pct = Math.round(completed / allSteps.length * 100);
    const finish = () => {
      onComplete();
      setDone({});
    };
    const lastTxt = reviewedAt ? daysSinceReview === 0 ? "Last reviewed today." : `Last reviewed ${daysSinceReview} day${daysSinceReview === 1 ? "" : "s"} ago.` : "You haven't run a weekly review yet.";
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { padding: "0 16px 12px", fontSize: 15 } }, /* @__PURE__ */ React.createElement("span", { style: daysSinceReview >= 7 || daysSinceReview === null ? { color: "var(--now)" } : void 0 }, lastTxt), " Walk through each step, then finish.", pomoWeek > 0 && ` ${pomoWeek} focused sessions in the last 7 days.`), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, padding: "0 16px 18px" } }, /* @__PURE__ */ React.createElement("div", { className: "bar" }, /* @__PURE__ */ React.createElement("i", { className: pct === 100 ? "full" : "", style: { width: pct + "%" } })), /* @__PURE__ */ React.createElement("div", { className: "meta" }, completed, "/", allSteps.length, " steps")), ai && (ai.active ? /* @__PURE__ */ React.createElement(
      AiOpsReview,
      {
        ops: ai.ops,
        results: ai.results,
        notes: ai.notes,
        busy: ai.busy,
        error: ai.error,
        applyLabel: "Apply",
        onApply: ai.onApply,
        onRetry: () => ai.onRun(facts),
        onCancel: ai.onClose
      }
    ) : /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(
      Choice,
      {
        icon: "spark",
        title: "Coach me through this review",
        onClick: () => ai.onRun(facts),
        disabled: !ai.online,
        sub: ai.online ? "Reads your lists and says what needs attention. Nothing changes without your OK." : "Offline. Claude needs a connection."
      }
    ))), /* @__PURE__ */ React.createElement("div", { className: "phases" }, phases.map((ph) => /* @__PURE__ */ React.createElement("section", { key: ph.name }, /* @__PURE__ */ React.createElement("h2", null, ph.name), obsFor(ph.key).map((o, k) => /* @__PURE__ */ React.createElement("div", { key: "obs" + k, className: "callout info", style: { marginBottom: 8 } }, o.text)), /* @__PURE__ */ React.createElement("div", { className: "panel" }, ph.steps.map((s) => {
      const on2 = !!done[s.k];
      return /* @__PURE__ */ React.createElement("div", { key: s.k, className: "row" + (on2 ? " done" : "") }, /* @__PURE__ */ React.createElement("button", { className: "tick" + (on2 ? " on" : ""), onClick: () => toggle(s.k), "aria-pressed": on2, title: on2 ? "Mark not done" : "Mark done", "aria-label": (on2 ? "Mark not done: " : "Mark done: ") + s.label }, on2 && /* @__PURE__ */ React.createElement(Ico, { n: "done", s: 24 })), /* @__PURE__ */ React.createElement("div", { className: "row-main" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, s.label), /* @__PURE__ */ React.createElement("span", { className: "meta" }, s.hint), s.note && /* @__PURE__ */ React.createElement("span", { className: "meta" + (s.danger ? " late" : "") }, s.note)), s.goto && /* @__PURE__ */ React.createElement("button", { onClick: () => onGoto(s.goto), title: "Open " + META[s.goto].label, "aria-label": "Open " + META[s.goto].label, className: "btn btn-ghost btn-sm", style: { alignSelf: "center" } }, s.count || 0, /* @__PURE__ */ React.createElement(Ico, { n: "chev", s: 14 })));
    }))))), /* @__PURE__ */ React.createElement("button", { onClick: finish, className: "btn wide " + (pct === 100 ? "btn-ok" : "btn-pri") }, pct === 100 ? "Finish weekly review" : "Finish anyway"), onSetReviewDay && /* @__PURE__ */ React.createElement("div", { className: "panel form", style: { marginTop: 18 } }, /* @__PURE__ */ React.createElement(Pick, { name: "Review day", value: reviewDay, onChange: (v) => onSetReviewDay(Number(v)), options: WD.map((d, i) => [i, d]) })), /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "You get a reminder from this day each week until the review is finished."));
  }
  function CompleteModal({ item, list, pname, ctxs, onConfirm, onClose }) {
    const rec = item.recurrence ? parseRecurrence(item.recurrence) : null;
    const rollDue = rec ? nextRecurrenceDate(item.recurrence, item.dueDate, isoDate(/* @__PURE__ */ new Date())) : "";
    const [phase, setPhase] = useState(pname && !rec ? "decide" : "simple");
    const [nextTitle, setNextTitle] = useState("");
    const [nextCtx, setNextCtx] = useState(item.context || "@anywhere");
    const [nextDue, setNextDue] = useState("");
    const [waitingFor, setWaitingFor] = useState("");
    const addNext = () => {
      if (nextTitle.trim()) onConfirm("next", { ...mk(nextTitle.trim()), projectId: item.projectId, context: nextCtx, dueDate: nextDue });
    };
    const addWait = () => {
      if (waitingFor.trim()) onConfirm("waiting", { waitingFor: waitingFor.trim() });
    };
    const back = () => setPhase("decide");
    if (phase === "simple") return /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "Mark as done?", onClose }, /* @__PURE__ */ React.createElement("div", { className: "quote" }, item.title, rec && rollDue && /* @__PURE__ */ React.createElement("span", { className: "meta", style: { fontWeight: 400, marginTop: 6 } }, "Repeats (", rec.rule, ") · next due ", dayText(rollDue))), /* @__PURE__ */ React.createElement("button", { onClick: () => onConfirm("later", null), className: "btn btn-pri wide" }, "Done"));
    if (phase === "decide") return /* @__PURE__ */ React.createElement(Sheet, { title: "Done. What's next?", onClose }, /* @__PURE__ */ React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } }, item.title, /* @__PURE__ */ React.createElement("span", { className: "meta", style: { fontWeight: 400 } }, pname)), /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement(Choice, { icon: "next", title: "Define the next action now", sub: "Keeps the project moving", onClick: () => setPhase("define") }), /* @__PURE__ */ React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting for someone", sub: "The next step is theirs", onClick: () => setPhase("waiting") }), /* @__PURE__ */ React.createElement(Choice, { icon: "review", title: "Decide at the next weekly review", sub: "The project shows as stalled until then", onClick: () => onConfirm("later", null) }), /* @__PURE__ */ React.createElement(Choice, { icon: "someday", tone: "off", title: "Move to Someday/Maybe", sub: "Its other next actions are parked with it", onClick: () => onConfirm("someday", null) }), /* @__PURE__ */ React.createElement(Choice, { icon: "done", tone: "ok", title: "The project is complete", sub: "Close it: the outcome is achieved", onClick: () => onConfirm("close", null) })));
    if (phase === "define") return /* @__PURE__ */ React.createElement(Sheet, { title: "Next action", onClose, onBack: back, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: addNext, disabled: !nextTitle.trim() }, "Add") }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        className: "in whole",
        value: nextTitle,
        onChange: (e) => setNextTitle(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) addNext();
        },
        placeholder: "e.g. Gọi điện cho anh Sơn về tiến độ",
        "aria-label": "Next action"
      }
    )), /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: nextCtx, onChange: setNextCtx, options: ctxs }), /* @__PURE__ */ React.createElement(DateFields, { due: nextDue, setDue: setNextDue })), /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "The very next physical, visible step for ", pname, "."));
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Waiting for", onClose, onBack: back, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: addWait, disabled: !waitingFor.trim() }, "Add") }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        className: "in whole",
        value: waitingFor,
        onChange: (e) => setWaitingFor(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) addWait();
        },
        placeholder: "e.g. John's approval on the proposal",
        "aria-label": "What or who are you waiting for?"
      }
    ))), /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "What or who ", pname, " needs before it can move."));
  }
  var AI_REASON = {
    "no-such-item": "that item is gone",
    "no-such-list": "not a valid list",
    "no-such-project": "no such project",
    "empty-title": "empty title",
    "wrong-list": "only next actions can be focused",
    "noop": "already true",
    "unknown-op": "unsupported action",
    "bad-shape": "malformed",
    "too-many": "batch too long"
  };
  function AiOpsReview({ ops, results, notes, busy, error, onApply, onRetry, onCancel, applyLabel }) {
    const [off, setOff] = useState({});
    const [secs, setSecs] = useState(0);
    useEffect(() => {
      setOff({});
    }, [ops]);
    useEffect(() => {
      if (!busy) {
        setSecs(0);
        return;
      }
      const t = setInterval(() => setSecs((n) => n + 1), 1e3);
      return () => clearInterval(t);
    }, [busy]);
    const rows = results || [];
    const chosen = rows.filter((r) => r.ok && !off[r.i]).map((r) => r.i);
    if (busy) return /* @__PURE__ */ React.createElement("div", { className: "callout info" }, /* @__PURE__ */ React.createElement("b", null, "Asking Claude… ", secs > 2 ? `${secs}s` : ""), secs > 20 && /* @__PURE__ */ React.createElement("div", null, "Longer than usual. It gives up at 60s — check DevTools → Network → “messages” if this repeats."), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm", style: { marginTop: 8 } }, "Cancel"));
    if (error) return /* @__PURE__ */ React.createElement("div", { className: "callout red" }, error, /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 8 } }, onRetry && /* @__PURE__ */ React.createElement("button", { onClick: onRetry, className: "btn btn-pri btn-sm" }, "Try again"), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Dismiss")));
    if (!rows.length && !(notes || []).length) return null;
    return /* @__PURE__ */ React.createElement("div", { className: "callout info" }, (notes || []).map((n, k) => /* @__PURE__ */ React.createElement("div", { key: k, style: { marginBottom: 6 } }, n)), rows.map((r) => {
      const op = (ops || [])[r.i] || {};
      return /* @__PURE__ */ React.createElement("label", { key: r.i, style: { display: "flex", gap: 10, alignItems: "flex-start", padding: "7px 0", cursor: r.ok ? "pointer" : "default", opacity: r.ok ? 1 : 0.6 } }, /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "checkbox",
          disabled: !r.ok,
          checked: r.ok && !off[r.i],
          onChange: () => setOff((o) => ({ ...o, [r.i]: !o[r.i] })),
          style: { width: 20, height: 20, flexShrink: 0, accentColor: "var(--accent)" }
        }
      ), /* @__PURE__ */ React.createElement("span", { style: { flex: 1, minWidth: 0 } }, r.effect || op.op, !r.ok && /* @__PURE__ */ React.createElement("span", { className: "late" }, " — skipped: ", AI_REASON[r.reason] || r.reason), op.why && /* @__PURE__ */ React.createElement("span", { className: "meta" }, op.why), r.ok && r.clamped && r.clamped.length > 0 && /* @__PURE__ */ React.createElement("span", { className: "meta", style: { color: "var(--now)" } }, "ignored: ", r.clamped.join(", "))));
    }), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 9 } }, rows.length ? /* @__PURE__ */ React.createElement("button", { onClick: () => onApply(chosen), disabled: !chosen.length, className: "btn btn-pri btn-sm", style: { flex: 1 } }, applyLabel || "Apply", " ", chosen.length ? `${chosen.length} of ${rows.length}` : "") : onRetry && /* @__PURE__ */ React.createElement("button", { onClick: onRetry, className: "btn btn-ghost btn-sm" }, "Ask again"), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, rows.length ? "Discard" : "Dismiss")));
  }
  var AiModal = ({ title, subtitle, ai }) => /* @__PURE__ */ React.createElement(Sheet, { title, onClose: ai.onClose }, subtitle && /* @__PURE__ */ React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } }, subtitle), /* @__PURE__ */ React.createElement(
    AiOpsReview,
    {
      ops: ai.ops,
      results: ai.results,
      notes: ai.notes,
      busy: ai.busy,
      error: ai.error,
      applyLabel: "Add",
      onApply: ai.onApply,
      onRetry: ai.onRun,
      onCancel: ai.onClose
    }
  ));
  function useServerAgentSession({ authUid, activeView, todayISO, pomo, onStateChanged, onUiAction }) {
    const serverEnabled = AgentApi.enabled();
    const [messages, setMessages] = useState([]);
    const [sessionId, setSessionId] = useState(null);
    const [status, setStatus] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const abortRef = React.useRef(null);
    const onStateRef = React.useRef(onStateChanged);
    onStateRef.current = onStateChanged;
    const onUiRef = React.useRef(onUiAction);
    onUiRef.current = onUiAction;
    useEffect(() => {
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }
      setMessages([]);
      setSessionId(null);
      setError("");
      setBusy(false);
      if (!AgentApi.enabled()) {
        setStatus(null);
        return;
      }
      let cancelled = false;
      AgentApi.status().then((s) => {
        if (!cancelled && s) setStatus(s);
      }).catch(() => {
      });
      return () => {
        cancelled = true;
      };
    }, [authUid, serverEnabled]);
    const send = useCallback(async (text2) => {
      const q2 = String(text2 || "").trim();
      if (!q2 || abortRef.current) return;
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      const userMsg = { id: "u-" + Date.now(), role: "user", text: q2 };
      const asstId = "a-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
      setMessages((m) => [...m, userMsg, { id: asstId, role: "assistant", text: "", tools: [] }]);
      setError("");
      setBusy(true);
      const gcalCopy = typeof GCal !== "undefined" && typeof GCal.cached === "function" ? GCal.cached() : null;
      const gcalLive = typeof GAuth !== "undefined" && GAuth.live();
      const gcal = gcalLive || gcalCopy && (gcalCopy.events && gcalCopy.events.length || gcalCopy.calendars && gcalCopy.calendars.length) ? {
        connected: !!gcalLive,
        canWrite: typeof GCal !== "undefined" && !!GCal.canEditEvents(),
        token: gcalLive ? GAuth.token() : "",
        timeZone: Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
        calendars: (gcalCopy && Array.isArray(gcalCopy.calendars) ? gcalCopy.calendars : []).map((c) => ({
          id: c.id,
          name: c.name || c.summary || c.id,
          primary: !!c.primary,
          writable: !!c.writable,
          color: c.color || ""
        })),
        events: (gcalCopy && Array.isArray(gcalCopy.events) ? gcalCopy.events : []).slice(0, 500).map((e) => ({
          id: e.id || "",
          calendarId: e.calendarId || "",
          title: e.title || "",
          start: e.start || "",
          end: e.end || "",
          allDay: !!e.allDay,
          location: e.location || "",
          description: e.description || "",
          recurringEventId: e.recurringEventId || ""
        }))
      } : null;
      const clientContext = {
        activeView,
        todayISO,
        pomo: pomo || null,
        workoutDraft: typeof WorkoutDraft !== "undefined" ? WorkoutDraft.load() : null,
        gcal
      };
      try {
        await AgentApi.chat({ sessionId, message: q2, clientContext }, {
          signal: ctrl.signal,
          onEvent: (ev, data) => {
            const d = data && typeof data === "object" ? data : {};
            if (ev === "session") {
              if (d.sessionId) setSessionId(d.sessionId);
            } else if (ev === "delta") {
              const chunk = d.text || "";
              if (!chunk) return;
              setMessages((m) => m.map((msg) => msg.id === asstId ? { ...msg, text: msg.text + chunk } : msg));
            } else if (ev === "tool") {
              const name = d.name || "tool";
              const st2 = normalizeToolStatus(d.status);
              const summary = d.summary || "";
              const toolCallId = d.toolCallId || d.id || "";
              const label = formatToolBadge({ name, summary });
              setMessages((m) => m.map((msg) => {
                if (msg.id !== asstId) return msg;
                const tools = msg.tools || [];
                const idx = tools.findIndex(
                  (t) => toolCallId && t.toolCallId && t.toolCallId === toolCallId || formatToolBadge(t) === label
                );
                if (idx >= 0) {
                  const next = tools.slice();
                  const prev = next[idx];
                  next[idx] = {
                    toolCallId: toolCallId || prev.toolCallId || "",
                    name,
                    status: st2,
                    summary: summary || prev.summary || ""
                  };
                  return { ...msg, tools: next };
                }
                return { ...msg, tools: [...tools, { toolCallId, name, status: st2, summary }] };
              }));
            } else if (ev === "state_changed") {
              if (onStateRef.current) onStateRef.current(d.scope || "state");
            } else if (ev === "ui_action") {
              if (onUiRef.current && d.action) onUiRef.current(d.action, d.payload || {});
            } else if (ev === "done") {
              if (d.sessionId) setSessionId(d.sessionId);
            } else if (ev === "error") {
              setError(d.message || "Assistant error.");
            }
          }
        });
      } catch (e) {
        if (!ctrl.signal.aborted) {
          setError(e && e.message || "Could not reach assistant.");
        }
      } finally {
        if (abortRef.current === ctrl) abortRef.current = null;
        setBusy(false);
      }
    }, [activeView, todayISO, pomo, sessionId]);
    const stop = useCallback(() => {
      if (abortRef.current) abortRef.current.abort();
    }, []);
    const newChat = useCallback(() => {
      if (abortRef.current) abortRef.current.abort();
      const sid = sessionId;
      setMessages([]);
      setSessionId(null);
      setError("");
      setBusy(false);
      if (sid && AgentApi.enabled()) AgentApi.deleteSession(sid).catch(() => {
      });
    }, [sessionId]);
    const refreshStatus = useCallback(async () => {
      if (!AgentApi.enabled()) {
        setStatus(null);
        return null;
      }
      try {
        const s = await AgentApi.status();
        if (s) setStatus(s);
        return s || null;
      } catch {
        return null;
      }
    }, []);
    return { serverEnabled, messages, sessionId, status, busy, error, send, stop, newChat, refreshStatus };
  }
  var domPurifyHooked = false;
  function renderMarkdownHtml(text2) {
    if (!domPurifyHooked && typeof purify_default.addHook === "function") {
      purify_default.addHook("afterSanitizeAttributes", (node) => {
        if (node.tagName === "A") {
          const href = node.getAttribute("href") || "";
          if (/^https?:\/\//i.test(href)) {
            node.setAttribute("target", "_blank");
            node.setAttribute("rel", "noopener noreferrer");
          }
        }
      });
      domPurifyHooked = true;
    }
    const raw = _.parse(String(text2 || ""), { gfm: true, breaks: true });
    return purify_default.sanitize(raw, { ADD_ATTR: ["target", "rel"] });
  }
  function MarkdownMessage({ text: text2 }) {
    const html2 = React.useMemo(() => renderMarkdownHtml(text2), [text2]);
    return /* @__PURE__ */ React.createElement("div", { className: "say-md", dangerouslySetInnerHTML: { __html: html2 } });
  }
  var FRIENDLY_TOOL_LABELS = {
    query_today: "Checked Today",
    list_items: "Listed tasks",
    create_item: "Created task",
    update_item: "Updated task",
    complete_item: "Completed task",
    delete_item: "Deleted task",
    query_calendar: "Checked Calendar",
    create_event: "Created event",
    update_event: "Updated event",
    delete_event: "Deleted event",
    gcal_list_calendars: "Checked Google Calendars",
    gcal_list_events: "Checked Google Calendar",
    gcal_create_event: "Created calendar event",
    gcal_update_event: "Updated calendar event",
    gcal_delete_event: "Deleted calendar event",
    get_workout_week: "Checked workouts",
    log_workout: "Logged workout",
    ui_navigate: "Opened view",
    ui_pomo: "Updated timer",
    get_state: "Read workspace"
  };
  function normalizeToolStatus(raw) {
    const s = String(raw || "").toLowerCase();
    if (s === "completed" || s === "done") return "done";
    if (s === "failed" || s === "error") return "error";
    return "running";
  }
  function formatToolBadge(t) {
    const rawName = String(t && t.name || "tool");
    const rawSummary = String(t && t.summary || "");
    const combined = rawSummary || rawName;
    const m = combined.match(/\/tool\/([a-z0-9_]+)/i);
    if (m) {
      const toolKey = m[1];
      return FRIENDLY_TOOL_LABELS[toolKey] || toolKey.replace(/_/g, " ");
    }
    if (rawName === "run_command" && /127\.0\.0\.1/.test(rawSummary)) {
      return "Ran workspace tool";
    }
    return rawSummary ? `${rawName}: ${rawSummary}` : rawName;
  }
  function AssistantPanel({ inCapsule, capsuleOpen, agentDocked, session, legacyAgent, legacyAiOn, legacyModel, onLegacyModel, items, todayISO, onApplyLegacy, onSaveContext, onOpenSettings, onCollapse }) {
    const [draft, setDraft] = useState("");
    const [loginFlow, setLoginFlow] = useState(null);
    const [loginCode, setLoginCode] = useState("");
    const [loginBusy, setLoginBusy] = useState(false);
    const [loginError, setLoginError] = useState("");
    const footRef = React.useRef(null);
    const inputRef = React.useRef(null);
    const needsLogin = !!(session.status && session.status.available && session.status.loggedIn === false);
    useEffect(() => {
      if (!needsLogin) {
        setLoginFlow(null);
        setLoginCode("");
        setLoginBusy(false);
        setLoginError("");
      }
    }, [needsLogin]);
    useEffect(() => {
      if (footRef.current) footRef.current.scrollIntoView({ block: "end" });
    }, [session.messages, session.busy, session.error]);
    useEffect(() => {
      if (!inCapsule || !capsuleOpen) return;
      const focusNow = () => {
        if (inputRef.current && document.activeElement !== inputRef.current) inputRef.current.focus();
      };
      const raf = requestAnimationFrame(focusNow);
      const t = setTimeout(focusNow, 30);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(t);
      };
    }, [inCapsule, capsuleOpen, agentDocked, session.serverEnabled, needsLogin]);
    useEffect(() => {
      const t = inputRef.current;
      if (!t) return;
      t.style.height = "auto";
      t.style.height = Math.min(t.scrollHeight, 140) + "px";
    }, [draft]);
    if (!session.serverEnabled) {
      if (legacyAiOn) {
        return /* @__PURE__ */ React.createElement("div", { className: "agent-panel" }, !inCapsule && /* @__PURE__ */ React.createElement("div", { className: "agent-head" }, /* @__PURE__ */ React.createElement("div", { className: "agent-head-title" }, /* @__PURE__ */ React.createElement(Ico, { n: "spark", s: 18 }), /* @__PURE__ */ React.createElement("span", null, "Assistant")), onCollapse && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: onCollapse, title: "Hide assistant (])", "aria-label": "Hide assistant", style: { minWidth: 34, minHeight: 34 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 }))), /* @__PURE__ */ React.createElement(ChatView, { compact: true, agent: legacyAgent, model: legacyModel, onModel: onLegacyModel, items, todayISO, onApply: onApplyLegacy, onSaveContext }));
      }
      return /* @__PURE__ */ React.createElement("div", { className: "agent-panel" }, !inCapsule && /* @__PURE__ */ React.createElement("div", { className: "agent-head" }, /* @__PURE__ */ React.createElement("div", { className: "agent-head-title" }, /* @__PURE__ */ React.createElement(Ico, { n: "spark", s: 18 }), /* @__PURE__ */ React.createElement("span", null, "Assistant")), onCollapse && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: onCollapse, title: "Hide assistant (])", "aria-label": "Hide assistant", style: { minWidth: 34, minHeight: 34 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 }))), /* @__PURE__ */ React.createElement("div", { className: "agent-empty" }, /* @__PURE__ */ React.createElement("strong", null, "Gemini Hydrogen Assistant"), /* @__PURE__ */ React.createElement("p", null, "Sign in to the Cadence server for zero-key AI, or add an Anthropic API key in Settings for offline mode."), onOpenSettings && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: onOpenSettings }, "Open Settings")));
    }
    const submit = () => {
      const q2 = draft.trim();
      if (!q2 || session.busy) return;
      setDraft("");
      session.send(q2);
    };
    const started = session.messages.length > 0;
    const unavailable = session.status && session.status.available === false;
    const startSignIn = async () => {
      if (loginBusy) return;
      setLoginBusy(true);
      setLoginError("");
      try {
        const res = await AgentApi.startLogin();
        if (!res || !res.ok || !res.url || !res.loginId) {
          throw new Error(res && res.error || "Could not start Google sign-in.");
        }
        setLoginFlow({ loginId: res.loginId, url: res.url });
        setLoginCode("");
      } catch (e) {
        setLoginError(e && e.message || "Could not start Google sign-in.");
      } finally {
        setLoginBusy(false);
      }
    };
    const submitSignIn = async (e) => {
      if (e) e.preventDefault();
      const code = loginCode.trim();
      if (!loginFlow || !code || loginBusy) return;
      setLoginBusy(true);
      setLoginError("");
      try {
        const res = await AgentApi.submitLogin(loginFlow.loginId, code);
        if (!res || !res.ok) {
          throw new Error(res && res.error || "Sign-in failed.");
        }
        await session.refreshStatus();
        setLoginFlow(null);
        setLoginCode("");
      } catch (e2) {
        setLoginError(e2 && e2.message || "Sign-in failed.");
      } finally {
        setLoginBusy(false);
      }
    };
    return /* @__PURE__ */ React.createElement("div", { className: "agent-panel" }, !inCapsule && /* @__PURE__ */ React.createElement("div", { className: "agent-head" }, /* @__PURE__ */ React.createElement("div", { className: "agent-head-title" }, /* @__PURE__ */ React.createElement(Ico, { n: "spark", s: 18 }), /* @__PURE__ */ React.createElement("span", null, "Assistant")), /* @__PURE__ */ React.createElement("div", { className: "agent-head-acts" }, started && !needsLogin && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: session.newChat }, "New chat"), onCollapse && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: onCollapse, title: "Hide assistant (])", "aria-label": "Hide assistant", style: { minWidth: 34, minHeight: 34 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 })))), unavailable && /* @__PURE__ */ React.createElement("div", { className: "agent-status" }, session.status.error || "Agent CLI unavailable on server."), /* @__PURE__ */ React.createElement("div", { className: "agent-msgs" }, needsLogin && /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: 16, margin: "auto 0", display: "flex", flexDirection: "column", gap: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 600, fontSize: 15, color: "var(--ink)" } }, "Sign in to Antigravity (Google AI Plus)"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: 13, lineHeight: 1.45, color: "var(--muted)" } }, "Connect your Google account once on this server to unlock the assistant."), loginError && /* @__PURE__ */ React.createElement("div", { className: "callout red", style: { marginBottom: 0 } }, loginError), !loginFlow ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri btn-sm", onClick: startSignIn, disabled: loginBusy, style: { alignSelf: "flex-start" } }, loginBusy ? "Starting sign-in…" : "Sign in with Google") : /* @__PURE__ */ React.createElement("form", { onSubmit: submitSignIn, style: { display: "flex", flexDirection: "column", gap: 10 } }, /* @__PURE__ */ React.createElement("a", { href: loginFlow.url, target: "_blank", rel: "noopener noreferrer", className: "btn btn-ghost btn-sm", style: { alignSelf: "flex-start", textDecoration: "none" } }, "Open Google Sign-In"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        className: "in",
        value: loginCode,
        onChange: (e) => setLoginCode(e.target.value),
        placeholder: "Paste authorization code…",
        "aria-label": "Authorization code",
        disabled: loginBusy,
        style: { width: "100%", boxSizing: "border-box" }
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn btn-pri btn-sm", disabled: loginBusy || !loginCode.trim() }, loginBusy ? "Completing…" : "Complete sign-in"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: startSignIn, disabled: loginBusy }, "Retry link")))), !needsLogin && !started && /* @__PURE__ */ React.createElement("div", { className: "agent-empty" }, /* @__PURE__ */ React.createElement("strong", null, "What should we tackle?"), /* @__PURE__ */ React.createElement("p", null, "Ask about your tasks, calendar, workouts, or tell me to organize, focus, or start a timer."), /* @__PURE__ */ React.createElement("div", { className: "agent-prompts" }, ["What's on Today?", "Sort my Inbox", "Start a 25m focus timer"].map((p) => /* @__PURE__ */ React.createElement("button", { key: p, type: "button", className: "agent-prompt", onClick: () => session.send(p) }, p)))), !needsLogin && session.messages.map((m) => /* @__PURE__ */ React.createElement("div", { key: m.id, className: "say" + (m.role === "user" ? " me" : " md"), style: { maxWidth: "92%", fontSize: 14, padding: "9px 13px" } }, m.role === "user" ? m.text : m.text ? /* @__PURE__ */ React.createElement(MarkdownMessage, { text: m.text }) : session.busy ? "Thinking…" : "", m.tools && m.tools.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "agent-tools" }, m.tools.map((t, idx) => /* @__PURE__ */ React.createElement("span", { key: t.toolCallId || idx, className: "agent-tool-pill " + normalizeToolStatus(t.status) }, /* @__PURE__ */ React.createElement("span", null, formatToolBadge(t))))))), !needsLogin && session.error && /* @__PURE__ */ React.createElement("div", { className: "callout red", style: { marginTop: 6 } }, session.error), /* @__PURE__ */ React.createElement("div", { ref: footRef })), !needsLogin && /* @__PURE__ */ React.createElement("div", { className: "agent-composer" }, /* @__PURE__ */ React.createElement(
      "textarea",
      {
        ref: inputRef,
        rows: 1,
        value: draft,
        placeholder: "Ask or command Cadence…",
        "aria-label": "Message assistant",
        onChange: (e) => setDraft(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            submit();
          }
        }
      }
    ), session.busy ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: session.stop, className: "gbtn", "aria-label": "Stop", title: "Stop", style: { height: 36, minWidth: 36, padding: 0 } }, /* @__PURE__ */ React.createElement(Ico, { n: "stop", s: 16 })) : /* @__PURE__ */ React.createElement("button", { type: "button", onClick: submit, disabled: !draft.trim(), className: "gbtn pri", "aria-label": "Send", title: "Send", style: { height: 36, minWidth: 36, padding: 0 } }, /* @__PURE__ */ React.createElement(Ico, { n: "send", s: 16 }))));
  }
  function useAgentSession(items, archive, pomo, authUid) {
    const readChat = () => {
      try {
        const m = JSON.parse(localStorage.getItem(Store.key(AGENT_LS)));
        return Array.isArray(m) ? m : [];
      } catch {
        return [];
      }
    };
    const [msgs, setMsgs] = useState(readChat);
    const [step, setStep] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [cost, setCost] = useState(0);
    const [proposal, setProposal] = useState(null);
    const [attached, setAttached] = useState([]);
    const abort = React.useRef(null);
    const keyRef = React.useRef(Store.key(AGENT_LS));
    useEffect(() => {
      const k = Store.key(AGENT_LS);
      if (keyRef.current !== k) {
        keyRef.current = k;
        if (abort.current) abort.current.abort();
        setMsgs(readChat());
        setProposal(null);
        setError("");
        setAttached([]);
      }
    }, [authUid]);
    useEffect(() => {
      const k = Store.key(AGENT_LS);
      if (keyRef.current !== k) return;
      try {
        localStorage.setItem(k, JSON.stringify(msgs.slice(-AGENT_KEEP)));
      } catch {
      }
    }, [msgs]);
    const send = async (q2) => {
      if (abort.current) return;
      const history = [...msgs, { role: "user", content: q2 }];
      setMsgs(history);
      setError("");
      setProposal(null);
      setStep("");
      setBusy(true);
      const ctrl = new AbortController();
      abort.current = ctrl;
      const timerLine = pomo && pomo.phase === "work" ? `They are in a pomodoro on "${pomo.title}" with ${pomoClock(pomo.endsAt - Date.now())} left; keep it short and don't pull them off it.` : "No pomodoro is running.";
      const model = Ai.model();
      const r = await AiTasks.agent(items, archive, history, isoDate(/* @__PURE__ */ new Date()), timerLine, { model, attached, signal: ctrl.signal, onStep: setStep });
      abort.current = null;
      setBusy(false);
      setStep("");
      if (r.usage) setCost((c) => c + agentCost(r.usage, model));
      if (!r.ok) {
        if (r.code !== "cancelled") setError(r.msg);
        return;
      }
      const listed = r.ops.length ? "Proposed:\n" + applyAiOps(items, r.ops, { refs: r.refs, todayISO: isoDate(/* @__PURE__ */ new Date()) }).results.map((x, k) => `${k + 1}. ${x.effect || r.ops[k].op}`).join("\n") : "";
      if (r.text || listed) setMsgs((h) => [...h, { role: "assistant", content: [r.text, listed].filter(Boolean).join("\n\n") }]);
      if (r.ops.length) setProposal({ ops: r.ops, refs: r.refs });
    };
    const note = (text2) => setMsgs((h) => {
      const k = h.map((m) => m.role).lastIndexOf("assistant");
      return k < 0 ? h : h.map((m, j2) => j2 === k ? { ...m, content: m.content + "\n\n" + text2 } : m);
    });
    return {
      msgs,
      step,
      busy,
      error,
      cost,
      proposal,
      attached,
      send,
      setProposal,
      note,
      attach: (files) => setAttached((p) => attachAdd(p, files)),
      detach: () => setAttached([]),
      stop: () => {
        if (abort.current) abort.current.abort();
      },
      clear: () => {
        setMsgs([]);
        setProposal(null);
        setError("");
        setAttached([]);
      }
    };
  }
  function ModelSelect({ compact, value, onChange }) {
    return /* @__PURE__ */ React.createElement(
      "select",
      {
        value,
        onChange: (e) => onChange(e.target.value),
        className: "in in-sm",
        "aria-label": "Claude model",
        title: "Model for the agent and every AI task. Prices are USD per million tokens, in/out.",
        style: { width: "auto", maxWidth: "100%", fontSize: compact ? 12 : 14 }
      },
      AI_MODELS.map((m) => /* @__PURE__ */ React.createElement("option", { key: m.id, value: m.id }, compact ? m.name : `${m.name} · $${m.price.input}/$${m.price.output}`))
    );
  }
  function ChatView({ compact, agent, model, onModel, items, todayISO, onApply, onSaveContext }) {
    const { msgs, step, busy, error, cost, proposal } = agent;
    const [draft, setDraft] = useState("");
    const [ctxText, setCtxText] = useState(null);
    const foot = React.useRef(null);
    const input = React.useRef(null);
    const filePick = React.useRef(null);
    const dirPick = React.useRef(null);
    const started = msgs.length > 0;
    const canAttach = !compact && !window.AndroidWidget;
    const onPaste = (e) => {
      const imgs = Array.from(e.clipboardData.files || []).filter((f) => Object.values(ATTACH_IMAGE).includes(f.type));
      if (!imgs.length || !canAttach) return;
      e.preventDefault();
      agent.attach(imgs.map((f, k) => new File([f], `pasted-${Date.now()}-${k}.${f.type.split("/")[1]}`, { type: f.type })));
    };
    const onPick = (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = "";
      agent.attach(files);
    };
    useEffect(() => {
      if (started && foot.current) foot.current.scrollIntoView({ block: "end" });
    }, [msgs, busy, proposal, error]);
    useEffect(() => {
      const t = input.current;
      if (!t) return;
      t.style.height = "auto";
      t.style.height = Math.min(t.scrollHeight, compact ? 72 : 200) + "px";
    }, [draft]);
    const results = proposal ? applyAiOps(items, proposal.ops, { refs: proposal.refs, todayISO }).results : [];
    const submit = () => {
      const q2 = draft.trim();
      if (!q2 || busy) return;
      setDraft("");
      agent.send(q2);
    };
    return /* @__PURE__ */ React.createElement("div", { className: "chat" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, flexWrap: "wrap", marginBottom: compact ? 4 : 10 } }, /* @__PURE__ */ React.createElement(ModelSelect, { compact, value: model, onChange: onModel }), canAttach && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("input", { ref: filePick, type: "file", multiple: true, onChange: onPick, style: { display: "none" } }), /* @__PURE__ */ React.createElement("input", { ref: dirPick, type: "file", webkitdirectory: "", onChange: onPick, style: { display: "none" } }), /* @__PURE__ */ React.createElement("button", { onClick: () => filePick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read files" }, /* @__PURE__ */ React.createElement(Ico, { n: "clip", s: 16 }), "Files"), /* @__PURE__ */ React.createElement("button", { onClick: () => dirPick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read a folder. Hidden files are left out." }, /* @__PURE__ */ React.createElement(Ico, { n: "reference", s: 16 }), "Folder")), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtxText(ctxText === null ? items.agentContext || "" : null), className: "btn btn-ghost btn-sm", title: "What it knows", "aria-label": "What it knows" }, /* @__PURE__ */ React.createElement(Ico, { n: "person", s: 16 }), !compact && "What it knows"), started && /* @__PURE__ */ React.createElement("button", { onClick: agent.clear, disabled: busy, className: "btn btn-ghost btn-sm" }, "New chat")), ctxText !== null && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 10 } }, /* @__PURE__ */ React.createElement(
      "textarea",
      {
        value: ctxText,
        onChange: (e) => setCtxText(e.target.value),
        rows: compact ? 3 : 5,
        className: "in",
        style: { resize: "vertical" },
        placeholder: "Who you are, what matters now, how you want it to help. Follows you to all your devices.",
        "aria-label": "What the agent knows about you"
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 6 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => {
      onSaveContext(ctxText);
      setCtxText(null);
    }, className: "btn btn-pri btn-sm" }, "Save"), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtxText(null), className: "btn btn-ghost btn-sm" }, "Cancel"))), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", marginBottom: compact ? 5 : 12, display: "flex", flexDirection: "column", justifyContent: started ? "flex-start" : "flex-end" } }, !started && /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", fontSize: compact ? 15 : 24, fontWeight: 700, letterSpacing: "-.3px" } }, "What should we look at?"), msgs.map((m, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "say" + (m.role === "user" ? " me" : ""), style: compact ? { fontSize: 13, padding: "6px 11px", marginBottom: 5 } : void 0 }, m.content)), busy && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { marginBottom: 8 } }, step ? `reading: ${step}…` : "thinking…"), error && /* @__PURE__ */ React.createElement("div", { className: "callout red" }, error), proposal && /* @__PURE__ */ React.createElement(
      AiOpsReview,
      {
        ops: proposal.ops,
        results,
        applyLabel: "Approve",
        onApply: (chosen) => {
          const res = onApply(proposal.ops.filter((_2, i) => chosen.indexOf(i) >= 0), proposal.refs);
          const done = (res && res.results || []).filter((r) => r.ok).length;
          agent.note(`[Approved and applied ${done} of ${proposal.ops.length}: ${chosen.map((i) => i + 1).join(", ")}]`);
          agent.setProposal(null);
        },
        onCancel: () => {
          agent.note("[Discarded, nothing changed]");
          agent.setProposal(null);
        }
      }
    ), /* @__PURE__ */ React.createElement("div", { ref: foot })), agent.attached.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0, marginBottom: 6, fontSize: 13 } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, agent.attached.length, " file", agent.attached.length === 1 ? "" : "s", ", ", attachSize(agent.attached.reduce((n, e) => n + e.size, 0)), ". The names and whatever it reads go to Anthropic."), /* @__PURE__ */ React.createElement("button", { onClick: agent.detach, disabled: busy, className: "btn btn-ghost btn-sm" }, "Remove")), /* @__PURE__ */ React.createElement("div", { className: "agent-box glass" }, /* @__PURE__ */ React.createElement(
      "textarea",
      {
        ref: input,
        autoFocus: !window.matchMedia("(pointer:coarse)").matches,
        rows: 1,
        value: draft,
        placeholder: canAttach ? "Ask, or tell it what to do… (paste a screenshot to show it)" : "Ask, or tell it what to do…",
        "aria-label": "Message to the agent",
        onChange: (e) => setDraft(e.target.value),
        onPaste,
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            submit();
          }
        }
      }
    ), busy ? /* @__PURE__ */ React.createElement("button", { onClick: agent.stop, className: "gbtn", "aria-label": "Stop", style: { height: 38, minWidth: 38, padding: 0 } }, /* @__PURE__ */ React.createElement(Ico, { n: "stop" })) : /* @__PURE__ */ React.createElement("button", { onClick: submit, disabled: !draft.trim(), className: "gbtn pri", "aria-label": "Send", style: { height: 38, minWidth: 38, padding: 0 } }, /* @__PURE__ */ React.createElement(Ico, { n: "send" }))), !started && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { flex: 1, minHeight: 0, overflow: "hidden", paddingTop: 14, textAlign: "center", lineHeight: 1.7 } }, !compact && /* @__PURE__ */ React.createElement(React.Fragment, null, "It reads your whole system and proposes changes. Nothing changes until you approve.", /* @__PURE__ */ React.createElement("br", null), "Try: “what should I do in the next hour?” · “turn my inbox into next actions” · “which projects haven't moved?”")), cost > 0 && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { fontSize: 13, marginTop: compact ? 2 : 6, textAlign: "right" } }, "≈ $", cost.toFixed(3), " this session"));
  }
  function PromoteModal({ item, onConfirm, onClose }) {
    const [outcome, setOutcome] = useState("");
    const can = outcome.trim();
    const confirm = () => {
      if (can) onConfirm(can);
    };
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Make into a project", onClose, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: confirm, disabled: !can }, "Create") }, /* @__PURE__ */ React.createElement("h2", null, "What does “done” look like?"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        className: "in whole",
        value: outcome,
        onChange: (e) => setOutcome(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(),
        placeholder: "e.g. Bathroom leak fully fixed",
        "aria-label": "Project outcome"
      }
    ))), /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "“", item.title, "” stays on as its first next action."));
  }
  function EditModal({ item, list, ctxs, projects, onConfirm, onClose }) {
    const [title, setTitle] = useState(item.title);
    const [projectId, setProjectId] = useState(item.projectId || "");
    const [context, setContext] = useState(item.context || "@anywhere");
    const [dueDate, setDueDate] = useState(item.dueDate || "");
    const [dueTime, setDueTime] = useState(item.dueTime || "");
    const [duration, setDuration] = useState(item.duration ? String(item.duration) : "");
    const [startDate, setStartDate] = useState(item.startDate || "");
    const [recurrence, setRecurrence] = useState(item.recurrence || "");
    const [waitingFor, setWaitingFor] = useState(item.waitingFor || "");
    const [energy, setEnergy] = useState(item.energy || "");
    const [time, setTime] = useState(item.time || "");
    const [note, setNote] = useState(item.note || "");
    const recTrim = recurrence.trim();
    const recParsed = recTrim ? parseRecurrence(recTrim) : null;
    const recInvalid = !!(recTrim && !recParsed);
    const can = title.trim() && !datesClash(startDate, dueDate) && !recInvalid;
    const showCtx = list === "next";
    const showWait = list === "waiting";
    const showProj = list === "next" || list === "waiting";
    const showDue = ["next", "projects", "waiting", "someday"].includes(list);
    const resolvePid = () => {
      if (projectId === "") return "";
      const hit = (projects || []).find((p) => String(p.id) === String(projectId));
      return hit ? hit.id : item.projectId;
    };
    const confirm = () => {
      if (can) onConfirm({ title: title.trim(), note: note.trim(), projectId: resolvePid(), context, dueDate, dueTime: dueDate ? dueTime : "", duration: Math.max(0, Math.min(1440, parseInt(duration, 10) || 0)), startDate, recurrence: recParsed ? recParsed.rule : "", waitingFor: waitingFor.trim(), energy, time });
    };
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Edit " + (META[list]?.label || "item"), onClose, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: confirm, disabled: !can }, "Save") }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: !window.matchMedia("(pointer:coarse)").matches,
        className: "in whole",
        style: { fontWeight: 600 },
        "aria-label": list === "projects" ? "Project outcome" : "Title",
        value: title,
        onChange: (e) => setTitle(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm()
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("textarea", { className: "in whole", rows: list === "reference" ? 6 : 3, style: { resize: "vertical", borderRadius: 0 }, placeholder: "Note: details, links, what was agreed", "aria-label": "Note", value: note, onChange: (e) => setNote(e.target.value) }))), showWait && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Field, { name: "Waiting for whom?" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: waitingFor, placeholder: "Person or source", onChange: (e) => setWaitingFor(e.target.value) }))), (showProj || showCtx) && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, showProj && /* @__PURE__ */ React.createElement(Pick, { name: "Project", none: "None", value: projectId, onChange: setProjectId, options: [
      ...(projects || []).map((p) => [p.id, p.title]),
      ...projectId && !(projects || []).some((p) => String(p.id) === String(projectId)) ? [[projectId, "(current link)"]] : []
    ] }), showCtx && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: context, onChange: setContext, options: ctxs }), /* @__PURE__ */ React.createElement(Pick, { name: "Energy", none: "Not set", value: energy, onChange: setEnergy, options: ENERGIES }), /* @__PURE__ */ React.createElement(Pick, { name: "Time needed", none: "Not set", value: time, onChange: setTime, options: TIMES }))), showDue && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(DateFields, { start: startDate, setStart: setStartDate, due: dueDate, setDue: setDueDate, time: dueTime, setTime: setDueTime }), /* @__PURE__ */ React.createElement(Field, { name: "Duration (min)" }, /* @__PURE__ */ React.createElement("input", { type: "number", min: "0", max: "1440", className: "in", "aria-label": "Duration (minutes)", value: duration, placeholder: "e.g. 120", onChange: (e) => setDuration(e.target.value) })), /* @__PURE__ */ React.createElement(Field, { name: "Repeat", hint: recInvalid ? /* @__PURE__ */ React.createElement("span", { role: "alert", className: "late" }, "Unrecognized rule") : recParsed ? recParsed.rule : null }, /* @__PURE__ */ React.createElement("input", { className: "in", "aria-label": "Recurrence", value: recurrence, placeholder: "every weekday, every! 3 days", onChange: (e) => setRecurrence(e.target.value) }), recurrence && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: () => setRecurrence(""), title: "Clear recurrence", "aria-label": "Clear recurrence", style: { minWidth: 32, minHeight: 32 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 })))));
  }
  function QuickAddSheet({ defaultList, ctxs, projects, items, onAdd, onClose }) {
    const [dest, setDest] = useState(LISTS.includes(defaultList) && defaultList !== "done" ? defaultList : "inbox");
    const [title, setTitle] = useState("");
    const [projectId, setProjectId] = useState("");
    const [context, setContext] = useState("@anywhere");
    const [dueDate, setDueDate] = useState("");
    const [dueTime, setDueTime] = useState("");
    const [duration, setDuration] = useState("");
    const [startDate, setStartDate] = useState("");
    const [recurrence, setRecurrence] = useState("");
    const [waitingFor, setWaitingFor] = useState("");
    const [manual, setManual] = useState({ dueDate: false, dueTime: false, recurrence: false, duration: false });
    const [dismissed, setDismissed] = useState(() => /* @__PURE__ */ new Set());
    const parsed = resolveSmartTitle(title, dismissed);
    const effTitle = parsed.matches && parsed.matches.length ? parsed.cleanTitle : title.trim();
    const effDue = manual.dueDate ? dueDate : parsed.dueDate || dueDate;
    const effTime = effDue ? manual.dueTime ? dueTime : parsed.dueTime || dueTime : "";
    const manualDur = Math.max(0, Math.min(1440, parseInt(duration, 10) || 0));
    const effDur = manual.duration ? manualDur : parsed.duration || manualDur;
    const effRecRaw = manual.recurrence ? recurrence : parsed.recurrence || recurrence;
    const effRecP = effRecRaw.trim() ? parseRecurrence(effRecRaw) : null;
    const recInvalid = !!(recurrence.trim() && !parseRecurrence(recurrence.trim()));
    const can = !!effTitle && !datesClash(startDate, effDue) && !recInvalid;
    const submit = () => {
      if (!can) return;
      const linkable = dest === "next" || dest === "waiting";
      const linked = linkable ? linkByPrefix(effTitle, items) : { title: effTitle, projectId: "" };
      const picked = linkable && (projects || []).find((p) => String(p.id) === String(projectId));
      const item = {
        ...mk(linked.title),
        projectId: picked ? picked.id : linked.projectId,
        context: dest === "next" ? context : "@anywhere",
        dueDate: effDue,
        dueTime: effTime,
        duration: effDur,
        time: dest === "next" && effDur > 0 ? durationToTimeBucket(effDur) : "",
        startDate,
        waitingFor: dest === "waiting" ? waitingFor.trim() : "",
        recurrence: effRecP ? effRecP.rule : ""
      };
      onAdd(dest, item);
    };
    const destOptions = ["inbox", "next", "waiting", "projects", "someday", "reference"].map((l) => [l, META[l].label]);
    const showProj = dest === "next" || dest === "waiting";
    const showDates = dest !== "reference";
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Quick add", onClose, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: submit, disabled: !can }, "Add") }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow", style: { alignItems: "stretch" } }, /* @__PURE__ */ React.createElement(
      SmartTitleInput,
      {
        autoFocus: true,
        value: title,
        onChange: setTitle,
        dismissed,
        onDismiss: (k) => setDismissed((s) => {
          const n = new Set(s);
          n.add(k);
          return n;
        }),
        manual,
        onEnter: submit,
        placeholder: "Task title — try “tomorrow 3pm for 2h” or “every weekday”",
        ariaLabel: "Task title"
      }
    )), /* @__PURE__ */ React.createElement(Pick, { name: "List", value: dest, onChange: setDest, options: destOptions }), dest === "waiting" && /* @__PURE__ */ React.createElement(Field, { name: "From whom" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: waitingFor, onChange: (e) => setWaitingFor(e.target.value), placeholder: "Person or source" }))), (showProj || dest === "next" || showDates) && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, showProj && (projects || []).length > 0 && /* @__PURE__ */ React.createElement(Pick, { name: "Project", none: "None", value: projectId, onChange: setProjectId, options: projects.map((p) => [p.id, p.title]) }), dest === "next" && /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: context, onChange: setContext, options: ctxs }), showDates && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      DateFields,
      {
        start: startDate,
        setStart: setStartDate,
        due: dueDate,
        setDue: (v) => {
          setManual((m) => ({ ...m, dueDate: true }));
          setDueDate(v);
          if (!v) setDueTime("");
        },
        time: dueTime,
        setTime: (v) => {
          setManual((m) => ({ ...m, dueTime: true }));
          setDueTime(v);
        }
      }
    ), /* @__PURE__ */ React.createElement(Field, { name: "Duration (min)" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "number",
        min: "0",
        max: "1440",
        className: "in",
        "aria-label": "Duration (minutes)",
        value: duration,
        placeholder: "e.g. 120",
        onChange: (e) => {
          setManual((m) => ({ ...m, duration: true }));
          setDuration(e.target.value);
        }
      }
    )), /* @__PURE__ */ React.createElement(Field, { name: "Repeat", hint: recInvalid ? /* @__PURE__ */ React.createElement("span", { role: "alert", className: "late" }, "Unrecognized rule") : recurrence.trim() && parseRecurrence(recurrence.trim()) ? parseRecurrence(recurrence.trim()).rule : null }, /* @__PURE__ */ React.createElement(
      "input",
      {
        className: "in",
        "aria-label": "Recurrence",
        value: recurrence,
        placeholder: "every weekday, every! 3 days",
        onChange: (e) => {
          setManual((m) => ({ ...m, recurrence: true }));
          setRecurrence(e.target.value);
        }
      }
    ), recurrence && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: () => {
      setManual((m) => ({ ...m, recurrence: true }));
      setRecurrence("");
    }, title: "Clear recurrence", "aria-label": "Clear recurrence", style: { minWidth: 32, minHeight: 32 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 }))))));
  }
  function ShortcutsSheet({ onClose }) {
    const rows = [
      [["q"], "Quick add task"],
      [["["], "Toggle sidebar"],
      [["]"], "Toggle AI capsule"],
      [["/"], "Focus search"],
      [["?"], "Show or hide keyboard shortcuts"],
      [["Ctrl", "Z"], "Undo last change"],
      [["Esc"], "Close open sheet"]
    ];
    const navRows = [
      [["g", "t"], "Go to Today"],
      [["g", "i"], "Go to Inbox"],
      [["g", "n"], "Go to Next"],
      [["g", "c"], "Go to Calendar"],
      [["g", "p"], "Go to Projects"],
      [["g", "w"], "Go to Waiting"],
      [["g", "s"], "Go to Someday"],
      [["g", "d"], "Go to Done"]
    ];
    const renderRow = ([keys, desc], idx) => /* @__PURE__ */ React.createElement("div", { className: "frow", key: idx }, /* @__PURE__ */ React.createElement("span", null, desc), /* @__PURE__ */ React.createElement("span", { className: "kbd-group" }, keys.map((k, j2) => /* @__PURE__ */ React.createElement(React.Fragment, { key: j2 }, j2 > 0 && /* @__PURE__ */ React.createElement("span", { className: "meta" }, keys[0] === "Ctrl" ? "+" : "then"), /* @__PURE__ */ React.createElement("kbd", { className: "kbd" }, k)))));
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Keyboard shortcuts", onClose }, /* @__PURE__ */ React.createElement("h2", null, "Actions"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, rows.map(renderRow)), /* @__PURE__ */ React.createElement("h2", null, "Navigation"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, navRows.map(renderRow)));
  }
  function InboxFocus({ item, total, rest, onProcess, onSkip, onPick, onEdit, onSort }) {
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "22px 18px 18px", marginBottom: 26 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("span", { className: "meta" }, total, " to sort · captured ", fmtDate(item.created)), onEdit && /* @__PURE__ */ React.createElement("button", { onClick: onEdit, title: "Fix the wording", "aria-label": "Edit this item", className: "ibtn" }, /* @__PURE__ */ React.createElement(Ico, { n: "edit", s: 18 }))), /* @__PURE__ */ React.createElement("div", { className: "quote", style: { textAlign: "left", fontSize: 22, padding: "10px 0 24px" } }, item.title), /* @__PURE__ */ React.createElement("button", { onClick: onProcess, className: "btn btn-pri wide" }, "Sort this"), onSkip && /* @__PURE__ */ React.createElement("button", { onClick: onSkip, className: "btn btn-ghost wide", style: { marginTop: 8 }, title: "It stays in the Inbox; the next one comes up" }, "Not now, show the next one")), onSort && /* @__PURE__ */ React.createElement("div", { className: "panel", style: { marginBottom: 26 } }, /* @__PURE__ */ React.createElement(Choice, { icon: "spark", title: "Sort them all with the Agent", sub: "It proposes, you approve", onClick: onSort })), rest && rest.length > 0 && /* @__PURE__ */ React.createElement(Fold, { title: "Also in the Inbox", count: rest.length, start: rest.length < 8 }, rest.slice().reverse().map((i) => /* @__PURE__ */ React.createElement("button", { key: i.id, className: "row choice", onClick: () => onPick(i), title: "Bring this one up" }, /* @__PURE__ */ React.createElement("span", { className: "row-main item-title" }, i.title)))));
  }
  function ProcessModal({ item, ctxs, projects, ai, onMove, onMoveAsProject, onTrash, onClose }) {
    const [title, setTitle] = useState(item.title);
    const kept = title.trim() || item.title;
    const [naProj, setNaProj] = useState("");
    const [naEnergy, setNaEnergy] = useState("");
    const [naTime, setNaTime] = useState("");
    const [due, setDue] = useState("");
    const [from, setFrom] = useState("");
    const [phase, setPhase] = useState("main");
    const [firstType, setFirstType] = useState("next");
    const [naTitle, setNaTitle] = useState("");
    const [naCtx, setNaCtx] = useState("@anywhere");
    const [naDue, setNaDue] = useState("");
    const [naDueTime, setNaDueTime] = useState("");
    const [naStart, setNaStart] = useState("");
    const [waitTxt, setWaitTxt] = useState("");
    const [secsLeft, setSecsLeft] = useState(120);
    useEffect(() => {
      if (phase !== "doit") return;
      setSecsLeft(120);
      const id = setInterval(() => setSecsLeft((s) => Math.max(0, s - 1)), 1e3);
      return () => clearInterval(id);
    }, [phase]);
    const back = () => setPhase("main");
    const open = (to, first) => {
      setNaTitle(first);
      setNaCtx("@anywhere");
      setNaDue("");
      setNaDueTime("");
      setNaStart("");
      setPhase(to);
    };
    const dates = /* @__PURE__ */ React.createElement(DateFields, { start: naStart, setStart: setNaStart, due: naDue, setDue: setNaDue, time: naDueTime, setTime: setNaDueTime });
    if (phase === "doit") {
      const over = secsLeft === 0;
      return /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "Do it now", onClose: back, onBack: back }, /* @__PURE__ */ React.createElement("div", { className: "quote", style: { paddingBottom: 6 } }, item.title), /* @__PURE__ */ React.createElement("div", { role: "timer", style: { textAlign: "center", fontSize: 64, fontWeight: 700, letterSpacing: "-2px", color: over ? "var(--red)" : secsLeft <= 30 ? "var(--now)" : "var(--ink)", fontVariantNumeric: "tabular-nums" } }, Math.floor(secsLeft / 60), ":", String(secsLeft % 60).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "meta", style: { textAlign: "center", marginBottom: 20 } }, over ? "Time's up. Did you finish?" : "Two minutes, then back to the Inbox"), /* @__PURE__ */ React.createElement("button", { onClick: () => onMove("done", { doneAt: ts() }), className: "btn btn-pri wide", style: { marginBottom: 8 } }, "Done"), /* @__PURE__ */ React.createElement("button", { onClick: back, className: "btn btn-ghost wide" }, "It takes longer. Defer it instead"));
    }
    if (phase === "next") {
      const can = naTitle.trim() && !datesClash(naStart, naDue);
      const proj = (projects || []).find((p) => String(p.id) === naProj);
      const confirm = () => {
        if (can) onMove("next", { title: naTitle.trim(), projectId: proj ? proj.id : "", context: naCtx, energy: naEnergy, time: naTime, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart });
      };
      return /* @__PURE__ */ React.createElement(Sheet, { title: "Define the next action", onClose, onBack: back }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
        "input",
        {
          autoFocus: true,
          className: "in whole",
          value: naTitle,
          onChange: (e) => setNaTitle(e.target.value),
          onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm(),
          placeholder: "What is the very next physical action?",
          "aria-label": "Next action"
        }
      ))), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, (projects || []).length > 0 && /* @__PURE__ */ React.createElement(Pick, { name: "Project", none: "None", value: naProj, onChange: setNaProj, options: projects.map((p) => [p.id, p.title]) }), /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }), /* @__PURE__ */ React.createElement(Pick, { name: "Energy needed", none: "Not set", value: naEnergy, onChange: setNaEnergy, options: ENERGIES }), /* @__PURE__ */ React.createElement(Pick, { name: "Time needed", none: "Not set", value: naTime, onChange: setNaTime, options: TIMES })), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, dates), /* @__PURE__ */ React.createElement("button", { onClick: confirm, disabled: !can, className: "btn btn-pri wide" }, "Add to Next Actions"));
    }
    if (phase === "project") {
      const canConfirm = firstType === "next" ? naTitle.trim() && !datesClash(naStart, naDue) : waitTxt.trim();
      const confirm = () => {
        if (!canConfirm) return;
        const first = firstType === "next" ? { type: "next", title: naTitle.trim(), context: naCtx, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart } : { type: "waiting", waitingFor: waitTxt.trim() };
        onMoveAsProject({ title: kept, dueDate: due }, first);
      };
      return /* @__PURE__ */ React.createElement(Sheet, { title: "New project", onClose, onBack: back }, /* @__PURE__ */ React.createElement("h2", null, "What does done look like?"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("input", { className: "in whole", value: title, onChange: (e) => setTitle(e.target.value), "aria-label": "Outcome" }))), /* @__PURE__ */ React.createElement("h2", null, "What moves it first?"), /* @__PURE__ */ React.createElement("div", { className: "seg", style: { marginBottom: 12 } }, [["next", "Next action"], ["waiting", "Waiting for"]].map(([v, t]) => /* @__PURE__ */ React.createElement("button", { key: v, className: firstType === v ? "on" : "", "aria-pressed": firstType === v, onClick: () => setFirstType(v) }, t))), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, firstType === "next" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
        "input",
        {
          autoFocus: true,
          className: "in whole",
          value: naTitle,
          onChange: (e) => setNaTitle(e.target.value),
          onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(),
          placeholder: "What is the very next physical action?",
          "aria-label": "First next action"
        }
      )), /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }), dates) : /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
        "input",
        {
          autoFocus: true,
          className: "in whole",
          value: waitTxt,
          onChange: (e) => setWaitTxt(e.target.value),
          onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(),
          placeholder: "Waiting for whom or what?",
          "aria-label": "Waiting for whom or what?"
        }
      ))), /* @__PURE__ */ React.createElement("button", { onClick: confirm, disabled: !canConfirm, className: "btn btn-pri wide" }, "Create project"));
    }
    if (phase === "waiting") return /* @__PURE__ */ React.createElement(Sheet, { title: "Waiting for", onClose, onBack: back }, /* @__PURE__ */ React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } }, kept), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Field, { name: "From whom" }, /* @__PURE__ */ React.createElement("input", { autoFocus: true, className: "in", value: from, onChange: (e) => setFrom(e.target.value), placeholder: "Person or source" })), /* @__PURE__ */ React.createElement(Field, { name: "Follow up by" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "date", value: due, onChange: (e) => setDue(e.target.value) }))), /* @__PURE__ */ React.createElement("button", { onClick: () => onMove("waiting", { title: kept, waitingFor: from.trim(), dueDate: due }), className: "btn btn-pri wide" }, "Add to Waiting"));
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Clarify this item", onClose }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("input", { className: "in whole", style: { fontWeight: 600 }, value: title, onChange: (e) => setTitle(e.target.value), "aria-label": "Wording", title: "Reword it here if the capture was rough" }))), ai && (ai.active ? /* @__PURE__ */ React.createElement(
      AiOpsReview,
      {
        ops: ai.ops,
        results: ai.results,
        notes: ai.notes,
        busy: ai.busy,
        error: ai.error,
        applyLabel: "Apply",
        onApply: ai.onApply,
        onRetry: ai.onRun,
        onCancel: ai.onClose
      }
    ) : /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(
      Choice,
      {
        icon: "spark",
        title: "Ask Claude to clarify this",
        onClick: ai.onRun,
        disabled: !ai.online,
        sub: ai.online ? "Suggests where it belongs. You approve before anything changes." : "Offline. Claude needs a connection."
      }
    ))), /* @__PURE__ */ React.createElement("h2", null, "It needs doing"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Choice, { icon: "bolt", tone: "ok", title: "Do it now", sub: "Under two minutes, with a timer", onClick: () => setPhase("doit") }), /* @__PURE__ */ React.createElement(Choice, { icon: "next", title: "Next Action", sub: "One step, and you do it", onClick: () => open("next", kept) }), /* @__PURE__ */ React.createElement(Choice, { icon: "projects", title: "Project", sub: "It takes more than one step", onClick: () => open("project", "") }), /* @__PURE__ */ React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting For", sub: "Someone else does it", onClick: () => setPhase("waiting") })), /* @__PURE__ */ React.createElement("h2", null, "Nothing to do"), /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement(Choice, { icon: "someday", tone: "off", title: "Someday/Maybe", sub: "Revisit when the time is right", onClick: () => onMove("someday", { title: kept }) }), /* @__PURE__ */ React.createElement(Choice, { icon: "reference", tone: "off", title: "Reference", sub: "Keep it to look up later", onClick: () => onMove("reference", { title: kept }) }), /* @__PURE__ */ React.createElement(Choice, { icon: "trash", tone: "red", title: "Trash", sub: "Not needed", onClick: onTrash })));
  }
  function PomoSettings({ config, onChange }) {
    const [draft, setDraft] = useState({});
    const fields = [["work", "Pomodoro", "minutes"], ["short", "Short break", "minutes"], ["long", "Long break", "minutes"], ["every", "Long break after", "sessions"]];
    const save = (k) => {
      if (draft[k] == null) return;
      if (draft[k] !== "") onChange(pomoSettings({ ...config, [k]: draft[k] }));
      setDraft((d) => ({ ...d, [k]: null }));
    };
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel" }, fields.map(([k, label, unit]) => /* @__PURE__ */ React.createElement(Field, { key: k, name: label }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "number",
        min: POMO_LIMITS[k][0],
        max: POMO_LIMITS[k][1],
        className: "in",
        style: { flex: "0 0 56px" },
        "aria-label": label + ", " + unit,
        value: draft[k] != null ? draft[k] : config[k],
        onChange: (e) => setDraft({ ...draft, [k]: e.target.value }),
        onBlur: () => save(k),
        onKeyDown: (e) => {
          if (e.key === "Enter") e.target.blur();
        }
      }
    ), /* @__PURE__ */ React.createElement("span", { className: "meta", style: { flex: "0 0 62px" } }, unit))), /* @__PURE__ */ React.createElement(Field, { name: "No long break in office hours", hint: "Mon–Fri 8:00–11:30, 13:00–17:00" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: !!config.atWork, onChange: (e) => onChange(pomoSettings({ ...config, atWork: e.target.checked })) }))), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Syncs to your other devices. A session already running keeps its length."));
  }
  var SOLID_LS = "gtd_solid_v1";
  var applySolid = () => document.documentElement.classList.toggle("solid", localStorage.getItem(SOLID_LS) === "1");
  try {
    applySolid();
  } catch {
  }
  function LookSettings() {
    const [solid, setSolid] = useState(() => document.documentElement.classList.contains("solid"));
    const set = (on2) => {
      try {
        on2 ? localStorage.setItem(SOLID_LS, "1") : localStorage.removeItem(SOLID_LS);
      } catch {
      }
      applySolid();
      setSolid(on2);
    };
    return /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Field, { name: "Reduce transparency", hint: "Solid bars on this device: easier to read, and smoother on a slow phone" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: solid, onChange: (e) => set(e.target.checked) })));
  }
  function AccountSettings({ account }) {
    const prof = account.session && account.session.profile || {};
    const email = account.session && account.session.user && account.session.user.email || "";
    const [displayName, setDisplayName] = useState(prof.displayName || "");
    const [bio, setBio] = useState(prof.bio || "");
    const [busy, setBusy] = useState(false);
    const [msg, setMsg] = useState("");
    const [err, setErr] = useState("");
    useEffect(() => {
      setDisplayName(prof.displayName || "");
      setBio(prof.bio || "");
    }, [prof.displayName, prof.bio]);
    const save = async () => {
      const dn2 = displayName.trim();
      if (!dn2) {
        setErr("Display name is required.");
        return;
      }
      setBusy(true);
      setErr("");
      setMsg("");
      try {
        await Feed.upsertProfile({ displayName: dn2, bio: bio.trim() });
        setMsg("Profile saved.");
      } catch (e) {
        setErr(e && e.message || "Could not save profile.");
      } finally {
        setBusy(false);
      }
    };
    const syncText = account.syncing ? "Syncing…" : account.failed ? "Sync failed" : account.lastSynced ? `Last synced ${relTime(account.lastSynced)}` : "Connected";
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Account"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, email, /* @__PURE__ */ React.createElement("small", null, prof.handle ? `@${prof.handle}` : "No handle set")), /* @__PURE__ */ React.createElement("button", { onClick: account.onSignOut, className: "btn btn-red btn-sm" }, "Sign out")), /* @__PURE__ */ React.createElement(Field, { name: "Display name" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: displayName, onChange: (e) => setDisplayName(e.target.value), placeholder: "Your name", "aria-label": "Display name" })), /* @__PURE__ */ React.createElement(Field, { name: "Bio" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: bio, onChange: (e) => setBio(e.target.value), placeholder: "Optional short bio", "aria-label": "Bio" })), /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, err ? /* @__PURE__ */ React.createElement("span", { className: "late", role: "alert" }, err) : msg ? /* @__PURE__ */ React.createElement("small", { role: "status" }, msg) : /* @__PURE__ */ React.createElement("small", null, "Shown on your training profile and feed posts")), /* @__PURE__ */ React.createElement("button", { onClick: save, disabled: busy || !displayName.trim(), className: "btn btn-pri btn-sm" }, busy ? "Saving…" : "Save"))), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Account cloud sync", /* @__PURE__ */ React.createElement("small", { className: account.failed ? "late" : void 0 }, syncText)), /* @__PURE__ */ React.createElement("button", { onClick: account.onSyncNow, disabled: account.syncing, className: "btn btn-ghost btn-sm" }, account.syncing ? "Syncing…" : "Sync now"))));
  }
  function DataModal({ account, counts, archiveCount, pomoConfig, onPomoConfig, contexts, onAddContext, onDelContext, onExport, onImport, cloud, gAuth, gdrive, google, view, ai, onClose }) {
    const total = LISTS.reduce((n, l) => n + (counts[l] || 0), 0);
    const [newCtx, setNewCtx] = useState("");
    const fireAddCtx = () => {
      if (newCtx.trim()) {
        onAddContext(newCtx);
        setNewCtx("");
      }
    };
    const [key, setKey] = useState(""), [keyWarn, setKeyWarn] = useState("");
    const a4 = ai || {};
    const saveKey = () => {
      const v = key.trim();
      if (!v) return;
      setKeyWarn(v.startsWith("sk-ant-") ? "" : "That doesn't look like an Anthropic key, saving it anyway.");
      a4.onSave && a4.onSave(v);
      setKey("");
    };
    const c = cloud || {};
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Settings", onClose }, account && /* @__PURE__ */ React.createElement(AccountSettings, { account }), /* @__PURE__ */ React.createElement("h2", null, "Cloud sync"), !c.configured ? /* @__PURE__ */ React.createElement("div", { className: "callout" }, "Not set up yet. Register a free Azure app, paste its ", /* @__PURE__ */ React.createElement("strong", null, "client ID"), " into ", /* @__PURE__ */ React.createElement("code", null, "MS_CLIENT_ID"), " in ", /* @__PURE__ */ React.createElement("code", null, "adapters.js"), ", then reload. See the README → “Cloud sync (OneDrive)”.") : !c.account ? /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Choice, { icon: "cloud", title: "Connect OneDrive", sub: "Sign in with your Microsoft account. Syncs every device, no server.", onClick: c.onConnect })) : /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "OneDrive", /* @__PURE__ */ React.createElement("small", { style: { wordBreak: "break-all" } }, c.account.username || "Connected")), /* @__PURE__ */ React.createElement("button", { onClick: c.onSyncNow, disabled: c.syncing, className: "btn btn-ghost btn-sm" }, c.syncing ? "Syncing…" : "Sync now")), /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, c.syncing ? /* @__PURE__ */ React.createElement("small", null, "Syncing…") : c.failed ? /* @__PURE__ */ React.createElement("small", { className: "late" }, "The last sync failed", c.lastSynced ? `, last good one ${relTime(c.lastSynced)}` : "", ". If Sync now fails too, sign in again.") : /* @__PURE__ */ React.createElement("small", null, c.lastSynced ? `Last synced ${relTime(c.lastSynced)}` : "Not synced yet")), c.failed && !c.syncing && /* @__PURE__ */ React.createElement("button", { onClick: c.onConnect, className: "btn btn-pri btn-sm" }, "Sign in again"), /* @__PURE__ */ React.createElement("button", { onClick: c.onDisconnect, className: "btn btn-red btn-sm" }, "Disconnect"))), /* @__PURE__ */ React.createElement(GoogleSettings, { google, gAuth, gdrive, view }), /* @__PURE__ */ React.createElement("h2", null, "Look"), /* @__PURE__ */ React.createElement(LookSettings, null), /* @__PURE__ */ React.createElement("h2", null, "Pomodoro"), /* @__PURE__ */ React.createElement(PomoSettings, { config: pomoConfig, onChange: onPomoConfig }), /* @__PURE__ */ React.createElement("h2", null, "Contexts"), /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "14px 16px" } }, /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginBottom: 12 } }, (contexts || []).map((c2) => /* @__PURE__ */ React.createElement("span", { key: c2, className: "chip", style: { display: "inline-flex", alignItems: "center", gap: 4, cursor: "default", paddingRight: c2 === "@anywhere" ? void 0 : 4 } }, c2, c2 !== "@anywhere" && /* @__PURE__ */ React.createElement("button", { onClick: () => onDelContext(c2), title: `Remove ${c2}`, "aria-label": `Remove ${c2}`, className: "ibtn", style: { minWidth: 32, minHeight: 32 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 15 }))))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        className: "in",
        style: { flex: 1, minWidth: 0, background: "var(--fill)" },
        value: newCtx,
        placeholder: "@new-context",
        "aria-label": "New context",
        onChange: (e) => setNewCtx(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && fireAddCtx()
      }
    ), /* @__PURE__ */ React.createElement("button", { onClick: fireAddCtx, className: "btn btn-ghost" }, "Add"))), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Contexts live in your data and sync everywhere. Removing one doesn't touch existing items."), /* @__PURE__ */ React.createElement("h2", null, "Claude"), !a4.hasKey ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "14px 16px" } }, /* @__PURE__ */ React.createElement("div", { className: "meta", style: { marginBottom: 10 } }, "An Anthropic API key turns on Clarify, project breakdowns, the weekly review coach and the Agent. Without one the app works as it does now."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        className: "in",
        style: { flex: 1, minWidth: 0, background: "var(--fill)" },
        type: "password",
        value: key,
        "aria-label": "Anthropic API key",
        autoComplete: "off",
        spellCheck: false,
        placeholder: "sk-ant-…",
        onChange: (e) => setKey(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && saveKey()
      }
    ), /* @__PURE__ */ React.createElement("button", { onClick: saveKey, className: "btn btn-ghost" }, "Save"))), keyWarn && /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { color: "var(--now)" } }, keyWarn), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Get one at console.anthropic.com. Each device needs its own: the key is never synced.")) : /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Key saved", /* @__PURE__ */ React.createElement("small", { style: { wordBreak: "break-all" } }, a4.masked)), /* @__PURE__ */ React.createElement("button", { onClick: a4.onTest, disabled: a4.test === "…", className: "btn btn-ghost btn-sm" }, a4.test === "…" ? "Testing…" : "Test key"), /* @__PURE__ */ React.createElement("button", { onClick: a4.onClear, className: "btn btn-red btn-sm" }, "Remove")), /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Model", !a4.online && /* @__PURE__ */ React.createElement("small", null, "offline")), /* @__PURE__ */ React.createElement(ModelSelect, { value: a4.model, onChange: a4.onModel })), a4.test && a4.test !== "…" && /* @__PURE__ */ React.createElement("div", { className: "frow", role: "status" }, /* @__PURE__ */ React.createElement("span", { style: { color: a4.test.ok ? "var(--ok)" : "var(--red)" } }, a4.test.ok ? "The key works." : a4.test.msg))), /* @__PURE__ */ React.createElement("div", { className: "callout" }, "The key is stored unencrypted in this device's browser storage. It is never synced to OneDrive and never written into a backup file, but any script running on this page could read it. Use a key with a ", /* @__PURE__ */ React.createElement("strong", null, "spend limit"), " set in the Anthropic Console, and revoke it if you lose the device."), /* @__PURE__ */ React.createElement("h2", null, "Backup"), window.AndroidWidget ? /* @__PURE__ */ React.createElement("div", { className: "note-line form", style: { paddingTop: 0 } }, "Backup files can't be saved or opened inside the Android app. Use the desktop app or a browser; OneDrive already holds this phone's data.") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement(Choice, { icon: "down2", title: "Save backup file", sub: "Downloads gtd-backup-….json (uses the share sheet on phones)", onClick: onExport }), /* @__PURE__ */ React.createElement(Choice, { icon: "plus", tone: "ok", title: "Import and merge", sub: "Adds the file's items to this device. Nothing is duplicated.", onClick: () => onImport("merge") }), /* @__PURE__ */ React.createElement(Choice, { icon: "review", tone: "red", title: "Import and replace", sub: "Discards what's here and loads the file exactly", onClick: () => onImport("replace") })), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, total, " item", total !== 1 ? "s" : "", " on this device", archiveCount ? `, and ${archiveCount} archived` : "", ".")), /* @__PURE__ */ React.createElement(ApkLink, null), /* @__PURE__ */ React.createElement(UpdateCheck, null));
  }
  function ApkLink() {
    const [there, setThere] = useState(false);
    useEffect(() => {
      if (window.AndroidWidget || !/Android/i.test(navigator.userAgent)) return;
      fetch("cadence.apk", { method: "HEAD", cache: "no-store" }).then((r) => setThere(r.ok)).catch(() => {
      });
    }, []);
    if (!there) return null;
    return /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement("a", { className: "btn btn-ghost wide", href: "cadence.apk", download: true, style: { textDecoration: "none" } }, "Download the Android app"), /* @__PURE__ */ React.createElement("div", { className: "note-line" }, "Adds the home-screen widget and alarms that ring with the screen off. Android will ask you to allow installs from this browser. The app starts empty: connect the same OneDrive there to bring your data over."));
  }
  function UpdateCheck() {
    const [msg, setMsg] = useState("");
    const check = async () => {
      setMsg("Checking…");
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        await reg.update();
        setMsg(reg.installing || reg.waiting ? "A new version is downloading. The refresh prompt follows." : "This is the latest version.");
      } catch {
        setMsg("Couldn't check. Are you offline?");
      }
    };
    return /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Cadence ", APP_VERSION, /* @__PURE__ */ React.createElement("small", { role: "status" }, msg)), /* @__PURE__ */ React.createElement("button", { onClick: check, disabled: msg === "Checking…", className: "btn btn-ghost btn-sm" }, "Check for updates")));
  }
  function EmptyState({ list, ctx }) {
    const [title, sub] = {
      inbox: ["Inbox zero", "Everything's captured and sorted."],
      next: ["No next actions", "Sort your Inbox to find some."],
      projects: ["No projects yet", "Add outcomes that need more than one step."],
      waiting: ["Nothing waiting", "Track what you've handed to others."],
      someday: ["Nothing for someday", "Capture ideas to come back to."],
      reference: ["No reference material", "Keep things here that need no action."],
      done: ["Nothing completed yet", "Mark items done and they appear here."]
    }[list];
    return /* @__PURE__ */ React.createElement("div", { className: "empty" }, /* @__PURE__ */ React.createElement(Ico, { n: list, s: 44 }), /* @__PURE__ */ React.createElement("b", null, title), list === "next" && ctx !== "all" ? `No actions in ${ctx}.` : sub);
  }
  var AUTH_ERRORS = {
    invalid_email: "Please enter a valid email address.",
    invalid_password: "Password must be 6–128 characters.",
    email_taken: "An account with this email already exists.",
    invalid_credentials: "Incorrect email or password.",
    signup_disabled: "Sign-up is disabled. Only invited Google accounts can sign in.",
    invalid_google_token: "Google sign-in could not be verified. Please try again.",
    invalid_handle: "Handle must be 3–24 lowercase letters, numbers, or underscores.",
    handle_taken: "That @handle is already taken.",
    invalid_display_name: "Please enter a display name."
  };
  var authErrMsg = (e) => {
    const code = e && e.data && e.data.error;
    if (code && AUTH_ERRORS[code]) return AUTH_ERRORS[code];
    return e && e.message || "Something went wrong. Please try again.";
  };
  function AuthGate() {
    const [busy, setBusy] = useState(() => !!(GOOGLE_BACK.ok && GAuth.live()));
    const [error, setError] = useState(() => GOOGLE_BACK.err || "");
    useEffect(() => {
      if (!GOOGLE_BACK.ok || !GAuth.live()) return;
      let off = false;
      setBusy(true);
      setError("");
      Auth.loginWithGoogle(GAuth.token()).catch((err) => {
        if (!off) {
          setError(authErrMsg(err));
          setBusy(false);
        }
      });
      return () => {
        off = true;
      };
    }, []);
    const signInGoogle = async () => {
      setBusy(true);
      setError("");
      try {
        await GAuth.signIn("auth");
        if (GAuth.live()) {
          await Auth.loginWithGoogle(GAuth.token());
        }
      } catch (err) {
        setError(authErrMsg(err));
        setBusy(false);
      }
    };
    return /* @__PURE__ */ React.createElement("div", { className: "auth-page" }, /* @__PURE__ */ React.createElement("div", { className: "auth-card", role: "region", "aria-label": "Sign in to Cadence" }, /* @__PURE__ */ React.createElement("div", { className: "auth-brand" }, /* @__PURE__ */ React.createElement("h1", null, "Cadence"), /* @__PURE__ */ React.createElement("p", null, "Sign in with your Google account to access your workspace and training feed.")), error && /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert", style: { marginBottom: 0 } }, error), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri wide", disabled: busy, onClick: signInGoogle }, busy ? "Signing in with Google…" : "Continue with Google")));
  }
  function ProfileOnboarding({ session, onSignOut }) {
    const [displayName, setDisplayName] = useState(session && session.profile && session.profile.displayName || "");
    const [handle, setHandle] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const cleaned = handle.trim().toLowerCase().replace(/^@/, "");
    const validHandle = /^[a-z0-9_]{3,24}$/.test(cleaned);
    const submit = async (e) => {
      e.preventDefault();
      if (!displayName.trim()) {
        setError("Please enter a display name.");
        return;
      }
      if (!validHandle) {
        setError(AUTH_ERRORS.invalid_handle);
        return;
      }
      setBusy(true);
      setError("");
      try {
        await Feed.upsertProfile({ handle: cleaned, displayName: displayName.trim() });
      } catch (err) {
        setError(authErrMsg(err));
      } finally {
        setBusy(false);
      }
    };
    return /* @__PURE__ */ React.createElement("div", { className: "auth-page" }, /* @__PURE__ */ React.createElement("form", { className: "auth-card", onSubmit: submit, "aria-label": "Set up your athlete profile" }, /* @__PURE__ */ React.createElement("div", { className: "auth-brand" }, /* @__PURE__ */ React.createElement("h1", null, "Set up your profile"), /* @__PURE__ */ React.createElement("p", null, "Choose your display name and unique @handle for the training feed.")), /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement(Field, { name: "Display name" }, /* @__PURE__ */ React.createElement("input", { className: "in", autoFocus: true, required: true, value: displayName, onChange: (e) => setDisplayName(e.target.value), placeholder: "Alex Rivera", "aria-label": "Display name" })), /* @__PURE__ */ React.createElement(Field, { name: "@handle", hint: "3–24 lowercase letters, numbers, or _" }, /* @__PURE__ */ React.createElement("input", { className: "in", required: true, value: handle, onChange: (e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")), placeholder: "alex_lifts", "aria-label": "Handle" }))), error && /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert", style: { marginBottom: 0 } }, error), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn btn-pri wide", disabled: busy || !displayName.trim() || !validHandle }, busy ? "Saving…" : "Continue"), /* @__PURE__ */ React.createElement("div", { className: "auth-foot" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", onClick: onSignOut }, "Sign out"))));
  }
  var initialsOf = (name) => {
    const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
    return (parts.length >= 2 ? parts[0][0] + parts[1][0] : (parts[0] || "?").slice(0, 2)).toUpperCase();
  };
  var fmtVol = (v) => Math.round(v).toLocaleString("en-US");
  function ShareWorkoutSheet({ item, priorLog, onSaveLocal, onClose }) {
    const visKey = Store.key("gtd_feed_vis");
    const [visibility, setVisibility] = useState(() => {
      try {
        const v = localStorage.getItem(visKey);
        return ["public", "followers", "private"].includes(v) ? v : "followers";
      } catch {
        return "followers";
      }
    });
    const [caption, setCaption] = useState("");
    const [busy, setBusy] = useState(false);
    const [savedLocal, setSavedLocal] = useState(false);
    const [error, setError] = useState("");
    const stats = React.useMemo(() => workoutStats(item.workout), [item]);
    const prs = React.useMemo(() => workoutPRs(item.workout, priorLog), [item, priorLog]);
    const title = item.title.replace(/^🏋️\s*/, "");
    const pickVis = (v) => {
      setVisibility(v);
      try {
        localStorage.setItem(visKey, v);
      } catch {
      }
    };
    const closeSafely = () => {
      if (!savedLocal) onSaveLocal(item);
      onClose();
    };
    const confirm = async () => {
      setBusy(true);
      setError("");
      if (!savedLocal) {
        onSaveLocal(item);
        setSavedLocal(true);
      }
      if (visibility === "private") {
        setBusy(false);
        onClose();
        return;
      }
      try {
        await Feed.publishWorkout({
          clientItemId: String(item.id),
          title: item.title,
          caption: caption.trim(),
          visibility,
          doneAt: item.doneAt,
          durationMin: stats.totalMinutes,
          totalVolume: stats.totalVolume,
          totalSets: stats.totalSets,
          prCount: prs.length,
          workout: item.workout,
          prs
        });
        setBusy(false);
        onClose();
      } catch (err) {
        setBusy(false);
        setError(err && err.message ? `Saved to your private log, but couldn't publish: ${err.message}` : "Saved to your private log, but couldn't publish while offline.");
      }
    };
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Share workout", onClose: closeSafely }, /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "14px 16px", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { className: "feed-title", style: { marginBottom: 10 } }, /* @__PURE__ */ React.createElement(Ico, { n: WORKOUT_KINDS[workoutKind(item)][0], s: 20 }), title), /* @__PURE__ */ React.createElement("div", { className: "feed-stats" }, stats.totalMinutes > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Duration"), /* @__PURE__ */ React.createElement("b", null, stats.totalMinutes, " min")), stats.totalVolume > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Volume"), /* @__PURE__ */ React.createElement("b", null, fmtVol(stats.totalVolume), " ", WORKOUT_UNIT)), stats.totalKm > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Distance"), /* @__PURE__ */ React.createElement("b", null, stats.totalKm, " km")), stats.totalSets > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Sets"), /* @__PURE__ */ React.createElement("b", null, stats.totalSets)), prs.length > 0 && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, /* @__PURE__ */ React.createElement(Ico, { n: "trophy", s: 13 }), " ", prs.length, " PR", prs.length === 1 ? "" : "s")), prs.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 } }, prs.map((p, k) => /* @__PURE__ */ React.createElement(Tag, { key: k, tone: "now" }, "PR · ", p.exercise, " (", p.type === "weight" ? `${p.value} ${WORKOUT_UNIT}` : p.type === "e1rm" ? `e1RM ${p.value} ${WORKOUT_UNIT}` : `${p.value} reps`, ")")))), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "textarea",
      {
        className: "in whole",
        rows: 2,
        style: { resize: "vertical" },
        value: caption,
        onChange: (e) => setCaption(e.target.value),
        placeholder: "How did it feel?",
        "aria-label": "Workout caption"
      }
    ))), /* @__PURE__ */ React.createElement("h2", null, "Visibility"), /* @__PURE__ */ React.createElement("div", { className: "vis-pills", role: "group", "aria-label": "Post visibility", style: { marginBottom: 16 } }, [["public", "Public"], ["followers", "Followers"], ["private", "Private"]].map(([v, label]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: v, className: visibility === v ? "on" : "", "aria-pressed": visibility === v, onClick: () => pickVis(v) }, label))), error && /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert" }, error), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri wide", disabled: busy, onClick: confirm }, busy ? "Sharing…" : visibility === "private" ? "Save privately" : "Save & Share"));
  }
  var bestSetText = (sets) => {
    if (!Array.isArray(sets) || !sets.length) return "";
    if (sets[0] && sets[0].min != null) return sets.map(workoutSetText).join(", ");
    let best = sets[0], score = -1;
    for (const s of sets) {
      const w2 = workoutNum(s.w), r = workoutNum(s.r);
      const cur = w2 > 0 ? w2 * 1e3 + r : r;
      if (cur > score) {
        score = cur;
        best = s;
      }
    }
    return best ? `${sets.length}× · best ${workoutSetText(best)}` : "";
  };
  function FeedPostCard({ post, currentUserId, onOpenProfile, onSavePlan, onUpdated, onDeleted }) {
    const [expanded, setExpanded] = useState(false);
    const [kudoed, setKudoed] = useState(!!post.kudoedByMe);
    const [kudosCount, setKudosCount] = useState(Number(post.kudosCount || 0));
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState(null);
    const [commentsCount, setCommentsCount] = useState(Number(post.commentsCount || 0));
    const [cmtDraft, setCmtDraft] = useState("");
    const [cmtBusy, setCmtBusy] = useState(false);
    const [saved, setSaved] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    useEffect(() => {
      setKudoed(!!post.kudoedByMe);
      setKudosCount(Number(post.kudosCount || 0));
      setCommentsCount(Number(post.commentsCount || 0));
    }, [post.id, post.kudoedByMe, post.kudosCount, post.commentsCount]);
    const isMine = currentUserId && post.userId === currentUserId;
    const author = post.author || {};
    const title = String(post.title || "Workout").replace(/^🏋️\s*/, "");
    const stats = workoutStats(post.workout, post.durationMin);
    const duration = Number(post.durationMin || 0) || stats.totalMinutes;
    const volume = Number(post.totalVolume || 0) || stats.totalVolume;
    const totalSets = Number(post.totalSets || 0) || stats.totalSets;
    const prs = Array.isArray(post.prs) ? post.prs : [];
    const prCount = Number(post.prCount || 0) || prs.length;
    const prSet = new Set(prs.map((p) => String(p && p.exercise || "").trim().toLowerCase()));
    const exercises = post.workout && Array.isArray(post.workout.ex) ? post.workout.ex : [];
    const kindIcon = WORKOUT_KINDS[workoutKind({ workout: post.workout })][0];
    const when = relTime(new Date(post.doneAt || post.createdAt).getTime());
    const toggleKudo = async () => {
      const prevK = kudoed, prevC = kudosCount;
      setKudoed(!prevK);
      setKudosCount(Math.max(0, prevC + (prevK ? -1 : 1)));
      try {
        const res = await Feed.toggleKudo(post.id);
        if (res) {
          setKudoed(!!res.kudoed);
          setKudosCount(Number(res.kudosCount || 0));
        }
      } catch {
        setKudoed(prevK);
        setKudosCount(prevC);
      }
    };
    const toggleComments = async () => {
      const next = !showComments;
      setShowComments(next);
      if (next && comments === null) {
        try {
          const res = await Feed.listComments(post.id);
          setComments(res && res.comments || []);
        } catch {
          setComments([]);
        }
      }
    };
    const submitComment = async (e) => {
      e.preventDefault();
      const body = cmtDraft.trim();
      if (!body || cmtBusy) return;
      setCmtBusy(true);
      try {
        const res = await Feed.addComment(post.id, body);
        if (res && res.comment) {
          setComments((list) => [...list || [], res.comment]);
          setCommentsCount((n) => n + 1);
        }
        setCmtDraft("");
      } catch {
      } finally {
        setCmtBusy(false);
      }
    };
    const removeComment = async (id) => {
      try {
        await Feed.deleteComment(id);
        setComments((list) => (list || []).filter((c) => c.id !== id));
        setCommentsCount((n) => Math.max(0, n - 1));
      } catch {
      }
    };
    const switchVis = async (nextVis) => {
      setMenuOpen(false);
      try {
        const res = await Feed.updateVisibility(post.id, nextVis);
        if (onUpdated && res && res.post) onUpdated(res.post);
      } catch {
      }
    };
    const deletePost = async () => {
      setMenuOpen(false);
      try {
        await Feed.deletePost(post.id);
        if (onDeleted) onDeleted(post.id);
      } catch {
      }
    };
    const savePlan = () => {
      if (onSavePlan) onSavePlan(post);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    };
    return /* @__PURE__ */ React.createElement("article", { className: "panel feed-card" }, /* @__PURE__ */ React.createElement("div", { className: "feed-head" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-who", onClick: () => author.handle && onOpenProfile && onOpenProfile(author.handle), disabled: !author.handle }, /* @__PURE__ */ React.createElement("span", { className: "avatar", "aria-hidden": "true" }, initialsOf(author.displayName || author.handle)), /* @__PURE__ */ React.createElement("span", { className: "feed-who-t" }, /* @__PURE__ */ React.createElement("b", null, author.displayName || "Athlete"), /* @__PURE__ */ React.createElement("small", null, author.handle ? `@${author.handle}` : "", author.handle && when ? " · " : "", when))), /* @__PURE__ */ React.createElement(Tag, null, post.visibility === "public" ? "Public" : post.visibility === "private" ? "Private" : "Followers"), isMine && /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", "aria-label": "Post options", "aria-expanded": menuOpen, onClick: () => setMenuOpen((o) => !o) }, /* @__PURE__ */ React.createElement(Ico, { n: "more" })), menuOpen && /* @__PURE__ */ React.createElement("div", { className: "menu glass", style: { position: "absolute", right: 0, top: 44, zIndex: 50 } }, post.visibility !== "public" && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => switchVis("public") }, /* @__PURE__ */ React.createElement(Ico, { n: "globe", s: 18 }), "Make Public"), post.visibility !== "followers" && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => switchVis("followers") }, /* @__PURE__ */ React.createElement(Ico, { n: "feed", s: 18 }), "Make Followers-only"), post.visibility !== "private" && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => switchVis("private") }, /* @__PURE__ */ React.createElement(Ico, { n: "lock", s: 18 }), "Make Private"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "late", onClick: deletePost }, /* @__PURE__ */ React.createElement(Ico, { n: "trash", s: 18 }), "Delete post")))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "feed-title" }, /* @__PURE__ */ React.createElement(Ico, { n: kindIcon, s: 18 }), title), post.caption && /* @__PURE__ */ React.createElement("div", { className: "feed-cap", style: { marginTop: 4 } }, post.caption)), /* @__PURE__ */ React.createElement("div", { className: "feed-stats" }, duration > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Duration"), /* @__PURE__ */ React.createElement("b", null, duration, " min")), volume > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Volume"), /* @__PURE__ */ React.createElement("b", null, fmtVol(volume), " ", WORKOUT_UNIT)), stats.totalKm > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Distance"), /* @__PURE__ */ React.createElement("b", null, stats.totalKm, " km")), totalSets > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Sets"), /* @__PURE__ */ React.createElement("b", null, totalSets)), prCount > 0 && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, /* @__PURE__ */ React.createElement(Ico, { n: "trophy", s: 13 }), " ", prCount, " PR", prCount === 1 ? "" : "s")), /* @__PURE__ */ React.createElement("div", { className: "feed-ex" }, !expanded ? /* @__PURE__ */ React.createElement(React.Fragment, null, exercises.slice(0, 3).map((e, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "feed-ex-row" }, /* @__PURE__ */ React.createElement("span", { className: "feed-ex-name" }, /* @__PURE__ */ React.createElement("span", null, e.n), prSet.has(e.n.trim().toLowerCase()) && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, "PR")), /* @__PURE__ */ React.createElement("span", { className: "feed-ex-sets" }, bestSetText(e.sets)))), (exercises.length > 3 || exercises.some((e) => e.sets.length > 1)) && /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", style: { alignSelf: "flex-start", minHeight: 32, fontSize: 14 }, onClick: () => setExpanded(true) }, exercises.length > 3 ? `Show all ${exercises.length} exercises` : "Show all sets")) : /* @__PURE__ */ React.createElement(React.Fragment, null, exercises.map((e, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "feed-ex-all" }, /* @__PURE__ */ React.createElement("div", { className: "feed-ex-name" }, /* @__PURE__ */ React.createElement("span", null, e.n), prSet.has(e.n.trim().toLowerCase()) && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, "PR")), /* @__PURE__ */ React.createElement("div", { className: "meta" }, e.sets.map(workoutSetText).join(", ")))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", style: { alignSelf: "flex-start", minHeight: 32, fontSize: 14 }, onClick: () => setExpanded(false) }, "Show less"))), /* @__PURE__ */ React.createElement("div", { className: "feed-acts" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-act" + (kudoed ? " on" : ""), "aria-pressed": kudoed, onClick: toggleKudo }, /* @__PURE__ */ React.createElement(Ico, { n: "heart", s: 16, fill: kudoed }), /* @__PURE__ */ React.createElement("span", null, "Kudos", kudosCount > 0 ? ` ${kudosCount}` : "")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-act", "aria-expanded": showComments, onClick: toggleComments }, /* @__PURE__ */ React.createElement(Ico, { n: "comment", s: 16 }), /* @__PURE__ */ React.createElement("span", null, "Comments", commentsCount > 0 ? ` ${commentsCount}` : "")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-act push" + (saved ? " saved" : ""), onClick: savePlan }, /* @__PURE__ */ React.createElement(Ico, { n: saved ? "check" : "bookmark", s: 16 }), /* @__PURE__ */ React.createElement("span", null, saved ? "Saved!" : "Save as Plan"))), showComments && /* @__PURE__ */ React.createElement("div", { className: "feed-comments" }, comments === null ? /* @__PURE__ */ React.createElement("div", { className: "meta" }, "Loading comments…") : comments.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "meta" }, "No comments yet.") : comments.map((c) => /* @__PURE__ */ React.createElement("div", { key: c.id, className: "feed-cmt" }, /* @__PURE__ */ React.createElement("div", { className: "feed-cmt-body" }, /* @__PURE__ */ React.createElement("b", null, c.author && c.author.displayName || "Athlete"), /* @__PURE__ */ React.createElement("span", null, c.body), /* @__PURE__ */ React.createElement("span", { className: "meta", style: { display: "inline", marginLeft: 6, fontSize: 12 } }, relTime(new Date(c.createdAt).getTime()))), (c.userId === currentUserId || isMine) && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", style: { minWidth: 32, minHeight: 32 }, "aria-label": "Delete comment", onClick: () => removeComment(c.id) }, /* @__PURE__ */ React.createElement(Ico, { n: "trash", s: 15 })))), /* @__PURE__ */ React.createElement("form", { className: "feed-cmt-form", onSubmit: submitComment }, /* @__PURE__ */ React.createElement("input", { className: "in in-sm", value: cmtDraft, onChange: (e) => setCmtDraft(e.target.value), placeholder: "Write a comment…", "aria-label": "Write a comment" }), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn btn-pri btn-sm", disabled: cmtBusy || !cmtDraft.trim() }, "Post"))));
  }
  function AthleteSearchSheet({ currentUserId, onOpenProfile, onClose }) {
    const [q2, setQ] = useState("");
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState("");
    useEffect(() => {
      let active = true;
      const t = setTimeout(async () => {
        setLoading(true);
        try {
          const res = await Feed.searchProfiles(q2);
          if (active) setProfiles(res && res.profiles || []);
        } catch {
          if (active) setProfiles([]);
        } finally {
          if (active) setLoading(false);
        }
      }, q2 ? 180 : 0);
      return () => {
        active = false;
        clearTimeout(t);
      };
    }, [q2]);
    const toggleFollow = async (p) => {
      setBusyId(p.userId);
      try {
        if (p.isFollowing) await Feed.unfollow(p.userId);
        else await Feed.follow(p.userId);
        setProfiles((list) => list.map((x) => x.userId === p.userId ? { ...x, isFollowing: !p.isFollowing } : x));
        Feed._emit();
      } catch {
      } finally {
        setBusyId("");
      }
    };
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Find athletes", onClose }, /* @__PURE__ */ React.createElement("input", { type: "search", autoFocus: true, className: "in find", value: q2, onChange: (e) => setQ(e.target.value), placeholder: "Search by name or @handle…", "aria-label": "Search athletes" }), loading ? /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "12px 4px" } }, "Searching…") : profiles.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "12px 4px" } }, "No athletes found.") : /* @__PURE__ */ React.createElement("div", { className: "panel" }, profiles.map((p) => /* @__PURE__ */ React.createElement("div", { key: p.userId, className: "row", style: { alignItems: "center", padding: "8px 14px" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-who", onClick: () => p.handle && onOpenProfile(p.handle), disabled: !p.handle }, /* @__PURE__ */ React.createElement("span", { className: "avatar", "aria-hidden": "true" }, initialsOf(p.displayName || p.handle)), /* @__PURE__ */ React.createElement("span", { className: "feed-who-t" }, /* @__PURE__ */ React.createElement("b", null, p.displayName), /* @__PURE__ */ React.createElement("small", null, p.handle ? `@${p.handle} · ` : "", p.workoutCount, " workout", p.workoutCount === 1 ? "" : "s"))), p.userId !== currentUserId && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-sm " + (p.isFollowing ? "btn-ghost" : "btn-pri"), disabled: busyId === p.userId, onClick: () => toggleFollow(p) }, p.isFollowing ? "Following" : "Follow")))));
  }
  function AthleteProfileSheet({ handle, currentUserId, onSavePlan, onOpenProfile, onClose }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busyFollow, setBusyFollow] = useState(false);
    const load = useCallback(async () => {
      setLoading(true);
      setError("");
      try {
        const res = await Feed.getProfile(handle);
        setData(res);
      } catch (e) {
        setError(e && e.message || "Could not load profile.");
      } finally {
        setLoading(false);
      }
    }, [handle]);
    useEffect(() => {
      load();
    }, [load]);
    const toggleFollow = async () => {
      if (!data || !data.profile) return;
      setBusyFollow(true);
      try {
        if (data.isFollowing) await Feed.unfollow(data.profile.userId);
        else await Feed.follow(data.profile.userId);
        setData((d) => d ? {
          ...d,
          isFollowing: !d.isFollowing,
          stats: { ...d.stats, followers: Math.max(0, (d.stats.followers || 0) + (d.isFollowing ? -1 : 1)) }
        } : d);
        Feed._emit();
      } catch {
      } finally {
        setBusyFollow(false);
      }
    };
    const prof = data && data.profile;
    const stats = data && data.stats || { workouts: 0, totalVolume: 0, followers: 0, following: 0 };
    const posts = data ? feedClean(data.posts) : [];
    return /* @__PURE__ */ React.createElement(Sheet, { title: prof ? prof.displayName : `@${handle}`, onClose }, loading ? /* @__PURE__ */ React.createElement("div", { className: "meta" }, "Loading profile…") : error ? /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert" }, error) : prof && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "prof-head" }, /* @__PURE__ */ React.createElement("span", { className: "avatar lg", "aria-hidden": "true" }, initialsOf(prof.displayName || prof.handle)), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 18, fontWeight: 700 } }, prof.displayName), prof.handle && /* @__PURE__ */ React.createElement("div", { className: "meta" }, "@", prof.handle), prof.bio && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, marginTop: 4 } }, prof.bio)), prof.userId !== currentUserId && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-sm " + (data.isFollowing ? "btn-ghost" : "btn-pri"), disabled: busyFollow, onClick: toggleFollow }, data.isFollowing ? "Following" : "Follow")), /* @__PURE__ */ React.createElement("div", { className: "prof-stats" }, /* @__PURE__ */ React.createElement("div", { className: "prof-stat" }, /* @__PURE__ */ React.createElement("b", null, stats.workouts), /* @__PURE__ */ React.createElement("small", null, "Workouts")), /* @__PURE__ */ React.createElement("div", { className: "prof-stat" }, /* @__PURE__ */ React.createElement("b", null, fmtVol(stats.totalVolume)), /* @__PURE__ */ React.createElement("small", null, WORKOUT_UNIT)), /* @__PURE__ */ React.createElement("div", { className: "prof-stat" }, /* @__PURE__ */ React.createElement("b", null, stats.followers), /* @__PURE__ */ React.createElement("small", null, "Followers")), /* @__PURE__ */ React.createElement("div", { className: "prof-stat" }, /* @__PURE__ */ React.createElement("b", null, stats.following), /* @__PURE__ */ React.createElement("small", null, "Following"))), /* @__PURE__ */ React.createElement("h2", null, "Recent workouts"), posts.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "0 16px" } }, "No visible workouts yet.") : /* @__PURE__ */ React.createElement("div", { className: "feed-list" }, posts.map((p) => /* @__PURE__ */ React.createElement(
      FeedPostCard,
      {
        key: p.id,
        post: p,
        currentUserId,
        onOpenProfile,
        onSavePlan,
        onUpdated: (up) => setData((d) => d ? { ...d, posts: d.posts.map((x) => x.id === up.id ? up : x) } : d),
        onDeleted: (id) => setData((d) => d ? { ...d, posts: d.posts.filter((x) => x.id !== id) } : d)
      }
    )))));
  }
  function FeedView({ currentUserId, onSavePlan }) {
    const [tab, setTab] = useState("following");
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const [profileHandle, setProfileHandle] = useState("");
    const load = useCallback(async () => {
      setLoading(true);
      setError("");
      try {
        const res = await Feed.listFeed({ tab });
        setPosts(feedClean(res && res.posts));
      } catch (e) {
        setError(e && e.message || "Could not load training feed.");
      } finally {
        setLoading(false);
      }
    }, [tab]);
    useEffect(() => {
      load();
    }, [load]);
    useEffect(() => {
      const onFeed = () => load();
      window.addEventListener("gtd:feed", onFeed);
      return () => window.removeEventListener("gtd:feed", onFeed);
    }, [load]);
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "feed-bar" }, /* @__PURE__ */ React.createElement(Seg, { label: "Feed tab", value: tab, onChange: setTab, options: [["following", "Following"], ["discover", "Discover"]] }), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: () => setSearchOpen(true) }, /* @__PURE__ */ React.createElement(Ico, { n: "search", s: 16 }), "Find athletes")), error && /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert" }, error), loading && posts.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "empty" }, /* @__PURE__ */ React.createElement(Ico, { n: "feed", s: 44 }), /* @__PURE__ */ React.createElement("b", null, "Loading feed…")) : posts.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "empty" }, /* @__PURE__ */ React.createElement(Ico, { n: "feed", s: 44 }), /* @__PURE__ */ React.createElement("b", null, tab === "following" ? "Your training feed is quiet" : "No public workouts yet"), /* @__PURE__ */ React.createElement("div", null, tab === "following" ? "Finish a workout or follow other athletes to see their sessions here." : "Public workouts from athletes will appear here."), tab === "following" && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "center", gap: 8, marginTop: 16 } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri btn-sm", onClick: () => setSearchOpen(true) }, "Find athletes"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: () => setTab("discover") }, "Browse Discover"))) : /* @__PURE__ */ React.createElement("div", { className: "feed-list" }, posts.map((p) => /* @__PURE__ */ React.createElement(
      FeedPostCard,
      {
        key: p.id,
        post: p,
        currentUserId,
        onOpenProfile: (h) => setProfileHandle(h),
        onSavePlan,
        onUpdated: (up) => setPosts((list) => list.map((x) => x.id === up.id ? up : x)),
        onDeleted: (id) => setPosts((list) => list.filter((x) => x.id !== id))
      }
    ))), searchOpen && /* @__PURE__ */ React.createElement(
      AthleteSearchSheet,
      {
        currentUserId,
        onOpenProfile: (h) => {
          setSearchOpen(false);
          setProfileHandle(h);
        },
        onClose: () => setSearchOpen(false)
      }
    ), profileHandle && /* @__PURE__ */ React.createElement(
      AthleteProfileSheet,
      {
        handle: profileHandle,
        currentUserId,
        onSavePlan,
        onOpenProfile: (h) => setProfileHandle(h),
        onClose: () => setProfileHandle("")
      }
    ));
  }
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
})();
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
