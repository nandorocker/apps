export function privacy() {
  return `<main id="main" tabindex="-1" class="apps-main prose">
<h1>Cleanmarks privacy policy</h1>
<p class="apps-intro">Cleanmarks does not collect your data. Your bookmarks and scan results stay in your browser.</p>
<p class="prose-meta">Last updated 21 December 2026</p>

<h2>The short version</h2>
<ul>
<li>No account, no server of mine, no analytics, no ads, no tracking.</li>
<li>Nothing about you or your bookmarks is sent to me or to any third party.</li>
<li>The only network traffic is your own browser contacting the websites you bookmarked, to see whether they still work.</li>
</ul>

<h2>What Cleanmarks accesses</h2>
<p>With your permission, Cleanmarks reads your bookmarks (titles, addresses and folders) and can move or remove the ones you select. It uses the browser’s bookmarks permission for this. It reads them only to check them and show you the results.</p>

<h2>What leaves your device</h2>
<p>To tell whether a bookmark is still alive, Cleanmarks asks each bookmarked website for the page, using a lightweight request (HEAD, or GET if the site does not support HEAD). Your browser sends this request, without cookies or login credentials, and Cleanmarks does not download the page body. It limits how fast it contacts each site.</p>
<p>That website can see a request from your connection, as it would from any visit. These requests go only to the websites you bookmarked. Cleanmarks never sends your bookmark list, scan results or settings to me or to anyone else, and the responses are used only to label each link as fine, redirected, needing review or likely dead.</p>

<h2>What is stored</h2>
<p>Cleanmarks keeps your settings and a cache of recent scan results in the browser’s local extension storage (<code>storage.local</code>). The cache lasts up to 7 days so repeat scans are faster. It stays on your device, is not synced by the extension, and is removed when you uninstall Cleanmarks.</p>

<h2>Removing bookmarks</h2>
<p>When you clear bookmarks, Cleanmarks moves them to a folder called Deleted Bookmarks. They are removed permanently only when you choose permanent deletion. Back up your bookmarks before a big cleanup.</p>

<h2>Remote code and third parties</h2>
<p>Cleanmarks runs only the code in its package. It loads no remote scripts and shares data with no third parties. The source code is open at <a href="https://github.com/nandorocker/cleanmarks">github.com/nandorocker/cleanmarks</a> under the MIT license, so you can check these statements.</p>

<h2>This website</h2>
<p>This site is static and hosted on GitHub Pages, which may keep ordinary server logs. It loads fonts from Google Fonts, which can receive your IP address and browser details. This website sets no cookies and has no analytics. The extension itself never contacts it.</p>

<h2>Changes and contact</h2>
<p>If this policy changes, I will update the date above. Questions or concerns? <a href="https://github.com/nandorocker/cleanmarks/issues">Open an issue on GitHub</a>.</p>
<p>Cleanmarks is made by <a href="https://nan.do">Nando Rossi</a>.</p>
</main>`;
}
