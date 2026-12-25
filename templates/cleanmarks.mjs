import { installLinks } from './shell.mjs';

export function cleanmarks(config) {
  return `<main id="main" tabindex="-1" class="product-main">
<section class="hero" aria-labelledby="hero-title">
  <div class="hero-copy">
<h1 id="hero-title">Keep the gems.<br>Lose the<br><em>dead ends.<svg viewBox="0 0 400 32" aria-hidden="true"><path d="M5 24 Q165 -7 394 14 Q256 9 190 27"/></svg></em></h1>
<p class="hero-description">Ten years of “I’ll read this later.” Cleanmarks finds broken bookmarks so you don’t have to open a thousand tabs.</p>
<div id="download">
${installLinks(config.apps.cleanmarks.browsers)}
</div>
<details id="instructions"><summary>Free beta · How to install</summary>
<p><b>Firefox</b> — Open the signed XPI in Firefox and click Add.</p>
<p><b>Chrome</b> — Unzip the download. Open <code>chrome://extensions</code>, enable Developer mode, click Load unpacked and choose the unzipped folder.</p>
<p>Back up your bookmarks before cleanup. <a href="https://github.com/nandorocker/cleanmarks/releases">Updates are manual.</a></p></details>
</div>
<figure class="archive" aria-label="Example scan found 288 dead bookmarks.">
<div class="tab">Saved for later</div>
<div class="perch"><svg class="pal" viewBox="0 0 110 105" aria-hidden="true">
<path d="M22 99V17Q22 6 33 6H76Q88 6 88 17V99L55 78Z" fill="#aaa4ff" stroke="currentColor" stroke-width="3"/>
<g fill="currentColor"><ellipse cx="44" cy="36" rx="3" ry="6"/><ellipse cx="65" cy="36" rx="3" ry="6"/></g>
<path d="M46 49Q55 62 64 49" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3"/><path class="arms" d="M22 48Q6 48 4 28M88 48Q104 48 106 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3"/></svg></div>
<div class="paper">
<div class="field" aria-hidden="true">
<canvas width="960" height="680"></canvas>
<div class="callout" hidden><b></b><span></span></div>
<div class="totals"><span><b>288</b> dead bookmarks</span></div>
</div>
<p id="phase">Years of bookmarks…</p>
</div>
</figure>
</section>
<div class="ribbon" aria-hidden="true"><div>✦ Read later　 ✿ Recipes　 ✳ Inspiration　 ✦ Old portfolio　 ✿ Japan trip　 ✳ Useful stuff　 ✦ Read later　 ✿ Recipes　 ✳ Inspiration　 ✦ Old portfolio　 ✿ Japan trip　 ✳ Useful stuff</div></div>
<section id="how-it-works" class="feature-section" aria-labelledby="feature-title">
   <div class="stage"><div class="feature-copy"><div class="intro"><span class="little-bookmark" aria-hidden="true"><img src="./assets/bookmark.svg" alt="" width="32" height="40"></span><h2 id="feature-title">Less clutter.<br>More “glad I saved that.”</h2><p>You saved those pages for a reason. Find out what still works, then decide what stays.</p></div>
  <div class="benefit"><h3>Pick a folder.</h3><p>Check one folder or your whole collection.</p></div>
   <div class="benefit"><h3>Meet the suspects.</h3><p>See which bookmarks no longer work and which pages have moved.</p></div>
  <div class="benefit"><h3>Keep the last word.</h3><p>Only your picks move to Deleted Bookmarks. Permanent deletion is optional.</p></div></div>
   <figure class="app-figure"><div class="screenshot-wrap"><div class="screen"><img src="./assets/screenshot.png" alt="Cleanmarks browser extension showing a bookmark check and grouped results" width="380" height="640" loading="lazy"></div></div><figcaption>Actual Cleanmarks interface with example bookmarks.</figcaption></figure></div>
</section>
<section class="faq" aria-labelledby="faq-title"><h2 id="faq-title">Good questions.</h2><div class="faq-questions">
<details><summary>Will it delete anything automatically?</summary><p>No. You review and select results before cleanup. The default moves selected bookmarks to a Deleted Bookmarks folder; permanent deletion is an option you choose.</p></details>
<details><summary>Where do my bookmarks go during a check?</summary><p>There’s no Cleanmarks account or backend. Checks contact the bookmarked sites directly to see how they respond. Those sites receive network requests, just as they do when you open a bookmark.</p></details>
<details><summary>Does “Likely dead” mean gone for good?</summary><p>Not always. A site might block automated requests, be temporarily unavailable, or need a login. Check anything important yourself before removing it.</p></details>
<details><summary>What do the result labels mean?</summary><p>Likely dead means a page reported it was missing. Needs review means the check wasn’t conclusive. Redirected means the bookmark opened a different page. You decide which bookmarks to keep.</p></details>
</div></section>
<aside class="author-box" aria-label="Meet the developer"><img src="../assets/nando-avatar.png" width="104" height="104" alt="Nando Rossi" loading="lazy"><div><h2>A little app, made by a real person.</h2><p>I’m <a href="https://nan.do">Nando Rossi</a>, the developer behind Cleanmarks. If you get stuck or have an idea, <a href="https://github.com/nandorocker/cleanmarks/issues">open an issue</a>. I’d love to hear how it fits your browsing.</p></div></aside>
</main>`;
}
