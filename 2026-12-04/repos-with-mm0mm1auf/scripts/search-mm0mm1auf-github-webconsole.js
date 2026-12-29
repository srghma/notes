window.__ghStop = false;
window.__ghSearchCache = window.__ghSearchCache || {};
window.__ghResult = null;

window.__ghGetPayload = function (data) {
  if (!data) return {};
  if (data.payload && data.payload.blackbirdSearchRoute) {
    return data.payload.blackbirdSearchRoute;
  }
  return data.payload || data;
};

window.__ghBuildResult = function () {
  var pages = window.__ghSearchCache;
  var repoMap = {};
  Object.keys(pages).sort().forEach(function (key) {
    var entry = pages[key];
    var payload = window.__ghGetPayload(entry && entry.data);
    var results = payload.results || [];
    results.forEach(function (item) {
      var repo = item.repo_nwo || (item.repository && item.repository.full_name) || "";
      if (!repo) return;
      if (!repoMap[repo]) {
        repoMap[repo] = { exts: {}, files: {}, count: 0 };
      }
      repoMap[repo].exts[entry.ext] = true;
      if (item.path && !repoMap[repo].files[item.path]) {
        repoMap[repo].files[item.path] = true;
        repoMap[repo].count += 1;
      }
    });
  });

  var repos = Object.keys(repoMap).sort(function (a, b) {
    return a.toLowerCase().localeCompare(b.toLowerCase());
  }).map(function (repo) {
    return {
      repo: repo,
      exts: Object.keys(repoMap[repo].exts).sort(),
      matched_files: repoMap[repo].count,
      sample_paths: Object.keys(repoMap[repo].files).sort().slice(0, 10)
    };
  });

  window.__ghResult = {
    fetched_at: new Date().toISOString(),
    cached_pages: Object.keys(pages).length,
    unique_repos: repos.length,
    repos: repos,
    pages: pages
  };
  console.log("Built window.__ghResult:", window.__ghResult.cached_pages, "pages,", window.__ghResult.unique_repos, "unique repos");
  return window.__ghResult;
};

window.__ghRun = async function (opts) {
  opts = opts || {};
  var exts = opts.exts || ["mm0", "mm1", "auf"];
  var maxPages = opts.maxPages || 100;
  var delayMs = opts.delayMs || 3000;
  var prefix = "gh_mm_search_v1:";

  function sleep(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  function parsePayload(text, contentType) {
    if ((contentType && contentType.indexOf("application/json") !== -1) || text.trim().startsWith("{")) {
      return JSON.parse(text);
    }
    var m = text.match(/<script[^>]*data-target="react-app\.embeddedData"[^>]*>([\s\S]*?)<\/script>/);
    if (!m) throw new Error("No JSON or embeddedData found (maybe login/captcha page)");
    var ta = document.createElement("textarea");
    ta.innerHTML = m[1];
    return JSON.parse(ta.value);
  }

  function readLocal(key) {
    try {
      var raw = localStorage.getItem(prefix + key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function writeLocal(key, obj) {
    try {
      localStorage.setItem(prefix + key, JSON.stringify(obj));
    } catch (_) {
      // localStorage quota full; in-memory window.__ghSearchCache still holds everything
    }
  }

  for (var i = 0; i < exts.length; i++) {
    var ext = exts[i];
    var query = "path:**/*." + ext;
    console.log("=== Searching", query, "===");

    for (var p = 1; p <= maxPages; p++) {
      if (window.__ghStop) {
        console.warn("Stopped by window.__ghStop at", ext, "page", p);
        window.__ghBuildResult();
        return;
      }

      var key = ext + "_p" + String(p).padStart(3, "0");
      var cached = window.__ghSearchCache[key] || readLocal(key);
      if (cached) {
        window.__ghSearchCache[key] = cached;
        var cp = window.__ghGetPayload(cached.data);
        var clen = (cp && cp.results && cp.results.length) || 0;
        console.log("[cache]", key, "results:", clen, "total:", cp && cp.result_count, "page_count:", cp && cp.page_count);
        if (!clen) break;
        if (cp && cp.page_count && p >= cp.page_count) break;
        continue;
      }

      var url = "https://github.com/search?q=" + encodeURIComponent(query) + "&type=code&p=" + p;
      var resp = await fetch(url, {
        credentials: "same-origin",
        headers: {
          "Accept": "application/json",
          "X-Requested-With": "XMLHttpRequest"
        }
      });

      if (resp.status === 401 || resp.status === 403 || resp.status === 429) {
        console.error("Rate/auth stop:", resp.status, "at", key, "— cached progress is safe.");
        window.__ghBuildResult();
        return;
      }
      if (!resp.ok) {
        console.error("HTTP error:", resp.status, "at", key);
        break;
      }

      var text = await resp.text();
      var data;
      try {
        data = parsePayload(text, resp.headers.get("content-type") || "");
      } catch (err) {
        console.error("Parse error at", key, err);
        break;
      }

      var entry = { ext: ext, page: p, query: query, fetched_at: new Date().toISOString(), data: data };
      window.__ghSearchCache[key] = entry;
      writeLocal(key, entry);

      var payload = window.__ghGetPayload(data);
      var results = payload.results || [];
      console.log("[fetch]", key, "results:", results.length, "total:", payload.result_count, "page_count:", payload.page_count);

      if (!results.length) break;
      if (payload.page_count && p >= payload.page_count) break;

      var jitter = Math.floor(Math.random() * 1000);
      await sleep(delayMs + jitter);
    }
  }

  window.__ghBuildResult();
  console.log("DONE! Run synchronously to download or copy(JSON.stringify(window.__ghResult))");
};

window.__ghRun({ exts: ["mm0", "mm1", "auf"], maxPages: 100, delayMs: 3000 });


/////////==============
// then or
window.__ghBuildResult();
copy(JSON.stringify(window.__ghResult));
// or
window.__ghBuildResult();
var blob = new Blob([JSON.stringify(window.__ghResult, null, 2)], { type: "application/json" });
var a = document.createElement("a");
a.href = URL.createObjectURL(blob);
a.download = "github-mm0-mm1-auf-web-search.json";
a.click();
URL.revokeObjectURL(a.href);

///then
// cd /home/srghma/projects/mm0-repos-analysis
// mkdir web-search-results
// mv ~/Downloads/github-mm0-mm1-auf-web-search.json web-search-results/
// let data = (open web-search-results/github-mm0-mm1-auf-web-search.json)
// let prev = (open --raw mm0-repos-list.txt | lines | where {|l| ($l | str trim) != "" })
// let web_repos = ($data.repos | get repo)
// let new_repos = ($web_repos | where {|r| not ($r in $prev) })
//
// let report = ([
//   $"cached_pages: ($data.cached_pages)"
//   $"unique_repos: ($data.unique_repos)"
//   $"prev_repos: ($prev | length)"
//   $"new_repos_count: ($new_repos | length)"
//   "=== new repos ==="
//   ($new_repos | str join "\n")
// ] | str join "\n")
//
// print $report
// $report | copyq add -; copyq select 0
