// Sample workspace. The company, roles and every figure here are invented.
(function () {
  document.documentElement.classList.add("js");
  var GOAL = 90, $ = function (id) { return document.getElementById(id); };
  var icon = function (k) { return '<svg class="i" aria-hidden="true"><use href="#i-' + k + '"/></svg>'; };
  var teams = { voice: "Voice", chat: "Chat and email", back: "Back office" };
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Mon", "Tue", "Wed", "Thu"];
  // [contacts, answered in time]: five days last week, then four days this week
  var data = {
    voice: [[212, 180], [205, 181], [198, 176], [220, 187], [190, 167], [208, 188], [214, 195], [201, 185], [96, 89]],
    chat: [[340, 279], [322, 277], [335, 291], [351, 298], [310, 273], [330, 285], [345, 300], [338, 302], [150, 139]],
    back: [[84, 78], [80, 75], [88, 81], [79, 74], [76, 72], [82, 77], [85, 80], [81, 77], [38, 36]]
  };
  var tasks = [
    { t: "Finish refund training for six new agents", team: "chat", o: "Chat lead", due: "Wed", s: "late" },
    { t: "Update the billing call script", team: "voice", o: "Voice lead", due: "Tue", s: "late" },
    { t: "Send the monthly report to Client A", team: "back", o: "Back office lead", due: "Fri", s: "ok" },
    { t: "Start the evening shift for Client B", team: "voice", o: "Voice lead", due: "Mon", s: "wait", d: "evening" },
    { t: "Check old cases moved to the new help desk", team: "back", o: "IT lead", due: "Fri", s: "ok" },
    { t: "Review last week's lowest-scored chats", team: "chat", o: "Chat lead", due: "Fri", s: "ok" }
  ];
  var esc = [
    { t: "Client B's customers waited too long on Monday evening", team: "voice", o: "Voice lead", age: "Open since Tuesday", next: "Client told on Tuesday. Follow-up call today at 2 p.m." },
    { t: "Two refund emails were sent twice", team: "chat", o: "Chat lead", age: "Open since Wednesday", next: "Template fixed. Confirm with Client C by Friday." }
  ];
  var decisions = [
    { id: "evening", t: "Add two evening agents for Client B?", team: "voice", by: "Today", rec: "Yes. Most late answers come between 6 and 9 p.m." },
    { id: "pause", t: "Pause new chat work until training is done?", team: "chat", by: "Friday", rec: "Yes, for one week. Chat is the only team below goal this week." }
  ];
  var log = [
    { t: "Send the weekly report on Mondays", a: "Approved", why: "Leads can act on it the same day", w: "Week 4" },
    { t: "Move to a new help desk", a: "Approved", why: "One place for voice, chat and email", w: "Week 1" }
  ];
  var projects = [
    { n: "New help desk", o: "IT lead", from: 1, to: 8, p: 60, s: "ok" },
    { n: "Chat agent training", o: "Chat lead", from: 3, to: 6, p: 40, s: "late" },
    { n: "Evening cover for Client B", o: "Voice lead", from: 5, to: 7, p: 10, s: "wait", d: "evening" },
    { n: "SOP library update", o: "Back office lead", from: 2, to: 6, p: 75, s: "ok" }
  ];
  var risks = [
    { n: 1, t: "Client B leaves over evening waits", l: 2, i: 3, o: "Voice lead", a: "Add evening cover" },
    { n: 2, t: "Old cases are lost in the system move", l: 1, i: 3, o: "IT lead", a: "Test copy checked first" },
    { n: 3, t: "Training runs late again", l: 3, i: 2, o: "Chat lead", a: "Extra session on Friday" }
  ];
  var docs = [
    { f: "Policies", t: "Data protection policy", v: "2.1", o: "HR lead", ap: "CEO", s: "ok", r: "June", tr: ["2.1 approved by the CEO, week 2", "2.1 reviewed by operations, week 1", "1.0 archived"] },
    { f: "Policies", t: "Remote work policy", v: "1.3", o: "HR lead", ap: "CEO", s: "ok", r: "August", tr: ["1.3 approved by the CEO, week 3", "1.2 archived"] },
    { f: "SOPs", t: "Refund request SOP", v: "3.0", o: "Back office lead", ap: "Operations", s: "ok", r: "May", tr: ["3.0 approved by operations, week 4", "2.4 archived"] },
    { f: "SOPs", t: "Billing call script", use: "3.2", v: "4.0", o: "Voice lead", ap: "Operations", s: "wait", r: "Set at approval", tr: ["4.0 draft in review, week 5", "3.2 approved by operations, still in use"] },
    { f: "SOPs", t: "Escalation SOP", v: "2.0", o: "Operations", ap: "CEO", s: "ok", r: "July", tr: ["2.0 approved by the CEO, week 3", "1.1 archived"] },
    { f: "Client files", t: "Client A monthly report", use: "None yet", v: "1.0", o: "Back office lead", ap: "Operations", s: "wait", r: "Monthly", tr: ["1.0 draft in review, week 5"] },
    { f: "Client files", t: "Client B service levels", v: "1.2", o: "Voice lead", ap: "CEO", s: "ok", r: "April", tr: ["1.2 approved by the CEO, week 1", "1.1 archived"] },
    { f: "People", t: "New agent checklist", v: "2.2", o: "HR lead", ap: "Operations", s: "ok", r: "May", tr: ["2.2 approved by operations, week 3", "2.1 archived"] }
  ];
  var stages = [
    { n: "Requirements", s: "done", o: "IT lead", d: "Asked each team what must work on day one. 20 requirements agreed, each with a named owner.", out: "Signed requirements list" },
    { n: "People", s: "done", o: "Operations", d: "Listed who decides, who is asked and who is told. All three clients got the dates in writing.", out: "Contact list and update plan" },
    { n: "Setup", s: "done", o: "IT lead", d: "Queues, templates and access levels set up in a test copy first.", out: "Working test copy" },
    { n: "Testing", s: "doing", o: "Team leads", d: "18 of 20 checks passed. Two are open: old case search and the evening alert.", out: "Test sheet with results" },
    { n: "Training", s: "doing", o: "Chat lead", d: "Two short sessions for each agent, then a practice day. 12 of 30 agents have done the first session.", out: "Attendance and quiz results" },
    { n: "Handover", s: "next", o: "Operations", d: "Guide, access register and support contact go to the team before go-live.", out: "Handover guide" },
    { n: "After go-live", s: "next", o: "IT lead", d: "Access is checked every month, change requests are logged, and settings are reviewed each quarter.", out: "Monthly admin checklist" }
  ];
  var st = { team: "all", tasks: "all", folder: "All", doc: 2, stage: 3, q: "" };

  var inTeam = function (x) { return st.team === "all" || x.team === st.team; };
  var pc = function (a, b) { return Math.round(a / b * 100); };
  var many = function (n, w) { return n + " " + w + (n === 1 ? "" : "s"); };
  function series(team) { return DAYS.map(function (_, i) { var c = 0, ok = 0; Object.keys(data).forEach(function (k) { if (team === "all" || k === team) { c += data[k][i][0]; ok += data[k][i][1]; } }); return [c, ok]; }); }
  function week(team, now) { var s = series(team), r = now ? s.slice(5) : s.slice(0, 5), c = 0, ok = 0; r.forEach(function (d) { c += d[0]; ok += d[1]; }); return { c: c, p: pc(ok, c) }; }
  function chip(s, text) { return '<span class="st ' + s + '">' + (text || { ok: "On track", late: "Late", wait: "Waiting" }[s]) + "</span>"; }
  function seg(id, items, key, after) {
    var box = $(id); box.innerHTML = "";
    items.forEach(function (it) { var b = document.createElement("button"); b.type = "button"; b.textContent = it[1]; b.setAttribute("aria-pressed", st[key] === it[0]); b.onclick = function () { st[key] = it[0]; after(); box.querySelector("[aria-pressed=true]").focus({ preventScroll: true }); }; box.appendChild(b); });
  }
  function meter(name, p, right, goal) { return '<li><div class="top2"><span>' + name + "</span>" + right + '</div><div class="track" aria-hidden="true"><i style="width:' + p + '%"></i>' + (goal ? '<u style="left:' + goal + '%"></u>' : "") + "</div></li>"; }

  function trend() {
    var s = series(st.team), W = Math.max(290, Math.min(640, $("trend").clientWidth || 560)), H = 210, L = 38, R = 14, T = 22, B = 44, lo = 75, hi = 100;
    var x = function (i) { return L + i * (W - L - R) / 8; }, y = function (p) { return T + (hi - p) * (H - T - B) / (hi - lo); };
    var pts = s.map(function (d, i) { return [x(i), y(d[1] / d[0] * 100)]; });
    var path = function (a) { return "M" + a.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L"); };
    var v = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Share of contacts answered in time each day for the last nine working days. The figures are in the table below.">';
    [80, 100].forEach(function (g) { v += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="#E4DAD0"/><text x="' + (L - 8) + '" y="' + (y(g) + 4) + '" text-anchor="end">' + g + "%</text>"; });
    v += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(GOAL) + '" y2="' + y(GOAL) + '" stroke="#A84F24" stroke-width="2" stroke-dasharray="5 4"/><text x="' + L + '" y="' + (y(GOAL) - 7) + '" style="fill:#8A3D1A;font-weight:600">Goal 90%</text>';
    v += '<path d="' + path(pts) + '" fill="none" stroke="#11131D" stroke-width="2.5" stroke-linejoin="round"/>';
    pts.forEach(function (p, i) { v += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#11131D" stroke="#fff" stroke-width="2"/><text x="' + p[0] + '" y="' + (H - B + 20) + '" text-anchor="middle">' + DAYS[i] + "</text>"; });
    v += '<text x="' + x(2) + '" y="' + (H - 6) + '" text-anchor="middle">Last week</text><text x="' + x(6.5) + '" y="' + (H - 6) + '" text-anchor="middle">This week</text><line x1="' + x(4.5) + '" x2="' + x(4.5) + '" y1="' + T + '" y2="' + (H - 6) + '" stroke="#CFB8A7"/>';
    v += '<text class="val" x="' + pts[8][0] + '" y="' + (pts[8][1] - 11) + '" text-anchor="end">' + pc(s[8][1], s[8][0]) + '%</text><line id="cross" y1="' + T + '" y2="' + (H - B) + '" stroke="#11131D" stroke-opacity="0"/></svg><div class="tip"></div>';
    var box = $("trend"); box.innerHTML = v;
    var svg = box.querySelector("svg"), tip = box.querySelector(".tip"), cross = svg.querySelector("#cross");
    svg.onpointermove = svg.onpointerdown = function (e) {
      var r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(8, Math.round(((e.clientX - r.left) / r.width * W - L) / ((W - L - R) / 8))));
      tip.innerHTML = "<b>" + pc(s[i][1], s[i][0]) + "%</b> on " + DAYS[i] + (i < 5 ? " last week" : "") + "<br>" + s[i][1] + " of " + s[i][0] + " in time";
      tip.style.left = Math.max(80, Math.min(r.width - 80, pts[i][0] / W * r.width)) + "px"; tip.style.top = pts[i][1] / H * r.height + "px"; tip.style.visibility = "visible";
      cross.setAttribute("x1", pts[i][0]); cross.setAttribute("x2", pts[i][0]); cross.setAttribute("stroke-opacity", ".35");
    };
    svg.onpointerleave = function () { tip.style.visibility = "hidden"; cross.setAttribute("stroke-opacity", "0"); };
    $("trendtable").innerHTML = '<div class="scroll"><table><thead><tr><th scope="col">Day</th><th scope="col">Contacts</th><th scope="col">In time</th><th scope="col">Share</th></tr></thead><tbody>' + s.map(function (d, i) { return "<tr><td>" + DAYS[i] + (i < 5 ? ", last week" : "") + "</td><td>" + d[0] + "</td><td>" + d[1] + "</td><td>" + pc(d[1], d[0]) + "%</td></tr>"; }).join("") + "</tbody></table></div>";
  }

  function draw() {
    seg("teams", [["all", "All teams"], ["voice", "Voice"], ["chat", "Chat and email"], ["back", "Back office"]], "team", draw);
    seg("taskfilter", [["all", "All"], ["late", "Late"], ["wait", "Waiting"]], "tasks", draw);
    var n = week(st.team, true), l = week(st.team, false), mine = tasks.filter(inTeam), late = mine.filter(function (x) { return x.s === "late"; }).length, e = esc.filter(inTeam), d = decisions.filter(inTeam), diff = n.p - l.p;
    $("t-pct").textContent = n.p + "%"; $("t-late").textContent = late; $("t-esc").textContent = e.length; $("t-dec").textContent = d.length;
    $("trendnote").textContent = (diff === 0 ? "Level with last week" : many(Math.abs(diff), "point") + (diff > 0 ? " better" : " worse") + " than last week") + (n.p >= GOAL ? ", and the goal is met." : ", but still below the goal.");
    trend();
    $("meters").innerHTML = Object.keys(teams).filter(function (k) { return st.team === "all" || k === st.team; }).map(function (k) { var w = week(k, true); return meter(teams[k] + ' <span class="meta">' + w.c.toLocaleString("en-US") + " contacts</span>", w.p, "<span><b>" + w.p + "%</b> " + chip(w.p >= GOAL ? "ok" : "late", w.p >= GOAL ? "Met" : "Below") + "</span>", GOAL); }).join("");
    $("gantt").innerHTML = projects.map(function (p) { return '<div class="g"><div class="who"><strong>' + p.n + "</strong>" + chip(p.s, p.s === "wait" ? p.why || "Waiting for a decision" : "") + "<span>" + p.o + ", weeks " + p.from + " to " + p.to + ", " + p.p + '% done</span></div><div class="lane" aria-hidden="true"><div class="plan" style="left:' + (p.from - 1) * 12.5 + "%;width:" + (p.to - p.from + 1) * 12.5 + '%"><i style="width:' + p.p + '%"></i></div><div class="now" style="left:58%"></div></div></div>'; }).join("");
    var shown = mine.filter(function (x) { return st.tasks === "all" || x.s === st.tasks; });
    $("tasks").innerHTML = shown.length ? shown.map(function (x) { return '<li><div class="main"><strong>' + x.t + '</strong><span class="meta">' + x.o + ", due " + x.due + "</span></div>" + chip(x.s, x.s === "wait" ? x.why || "Waiting for a decision" : "") + "</li>"; }).join("") : '<li class="empty">No tasks here. Choose All to see the rest.</li>';
    $("escalations").innerHTML = e.length ? e.map(function (x) { return '<li><div class="main"><strong>' + x.t + '</strong><span class="meta">' + x.o + ". " + x.age + ".<br>Next: " + x.next + "</span></div></li>"; }).join("") : '<li class="empty">No open escalations for this team.</li>';
    reports();
  }
  var evening = "wait";
  function reports() {
    $("clientmsg").textContent = '"On Monday evening your customers waited longer than we promised. ' + (evening === "yes" ? "We're adding two evening agents, and I'll send you the new waiting times next Friday." : "I'll confirm our evening plan on Friday.") + '"';
    $("nextshift").textContent = { wait: "Start the evening shift, if it's approved.", yes: "Start the evening shift for Client B.", more: "Send the CEO more detail on evening cover." }[evening];
    $("dcount").textContent = decisions.length;
    $("decisions").innerHTML = decisions.length ? "" : '<li class="empty">Nothing is waiting for you. See the decision log.</li>';
    decisions.forEach(function (x) {
      var li = document.createElement("li");
      li.innerHTML = '<div class="main"><strong>' + x.t + '</strong><span class="meta">Needed by: ' + x.by + "<br>Recommendation: " + x.rec + '</span></div><div class="acts"><button type="button" class="yes" aria-label="Approve: ' + x.t + '">Approve</button><button type="button" aria-label="Ask for more detail: ' + x.t + '">Ask for more</button></div>';
      var b = li.querySelectorAll("button"); b[0].onclick = function () { answer(x, true); }; b[1].onclick = function () { answer(x, false); };
      $("decisions").appendChild(li);
    });
    $("log").innerHTML = log.map(function (x) { return '<li><div class="main"><strong>' + x.t + '</strong><span class="meta">' + x.why + ". " + x.w + ".</span></div>" + chip(x.a === "Approved" ? "ok" : "wait", x.a) + "</li>"; }).join("");
    var n = week("all", true), l = week("all", false), late = tasks.filter(function (x) { return x.s === "late"; }).length;
    $("summary").textContent = "We answered " + n.p + "% of " + n.c.toLocaleString("en-US") + " contacts in time, up from " + l.p + "% last week. " + many(late, "task") + (late === 1 ? " is" : " are") + " late, " + many(esc.length, "escalation") + " open and " + (decisions.length ? many(decisions.length, "decision") : "no decisions") + (decisions.length === 1 ? " needs" : " need") + " your answer.";
  }
  function answer(x, yes) {
    decisions.splice(decisions.indexOf(x), 1);
    if (x.id === "evening") evening = yes ? "yes" : "more";
    log.unshift({ t: x.t.replace("?", ""), a: yes ? "Approved" : "More detail asked", why: yes ? x.rec.replace(/^Yes[.,]\s*/, "").replace(/\.$/, "").replace(/^for/, "For") : "Back to the owner for more detail", w: "Today" });
    tasks.concat(projects).forEach(function (k) { if (k.d === x.id) { if (yes) k.s = "ok"; else k.why = "Waiting for more detail"; } });
    draw(); $("h-re").focus({ preventScroll: true });
  }
  function riskView() {
    var lv = ["", "Low", "Medium", "High"], h = '<div class="h"></div>' + [1, 2, 3].map(function (i) { return '<div class="h">' + lv[i] + " impact</div>"; }).join("");
    [3, 2, 1].forEach(function (l) { h += '<div class="r">' + (l === 3 ? "Likely" : l === 2 ? "Possible" : "Unlikely") + "</div>"; [1, 2, 3].forEach(function (i) { var sc = l * i; h += '<div class="' + (sc >= 6 ? "h3" : sc >= 3 ? "h2" : "h1") + '">' + risks.filter(function (r) { return r.l === l && r.i === i; }).map(function (r) { return '<span class="pin">' + r.n + "</span>"; }).join("") + "</div>"; }); });
    $("matrix").innerHTML = h;
    $("risks").innerHTML = risks.map(function (r) { return '<li><span class="pin" aria-hidden="true">' + r.n + '</span><div class="main"><strong>' + r.t + '</strong><span class="meta">' + (r.l === 3 ? "Likely" : r.l === 2 ? "Possible" : "Unlikely") + ", " + lv[r.i].toLowerCase() + " impact. " + r.o + ": " + r.a.charAt(0).toLowerCase() + r.a.slice(1) + ".</span></div></li>"; }).join("");
  }
  function docView() {
    seg("folders", ["All", "Policies", "SOPs", "Client files", "People"].map(function (f) { return [f, f]; }), "folder", docView);
    var list = docs.map(function (d, i) { return [d, i]; }).filter(function (a) { var d = a[0]; return (st.folder === "All" || d.f === st.folder) && (d.t + " " + d.f + " " + d.o).toLowerCase().indexOf(st.q) >= 0; });
    if (list.length && !list.some(function (a) { return a[1] === st.doc; })) st.doc = list[0][1];
    $("files").innerHTML = list.length ? "" : '<li class="empty">No document matches. Try another word or folder.</li>';
    list.forEach(function (a) { var d = a[0], li = document.createElement("li"), b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", a[1] === st.doc); b.innerHTML = icon("report") + "<span>" + d.t + '<br><span class="meta">' + d.f + ". " + (d.use ? "In use: " + d.use.toLowerCase() + ". In review: " + d.v : "In use: " + d.v) + "</span></span>" + chip(d.s, d.s === "ok" ? "Current" : "In review"); b.onclick = function () { st.doc = a[1]; docView(); $("files").querySelector("[aria-pressed=true]").focus({ preventScroll: true }); }; li.appendChild(b); $("files").appendChild(li); });
    var d = docs[st.doc];
    $("detail").innerHTML = list.length ? "<h3>" + d.t + "</h3><dl><dt>Use this version</dt><dd>" + (d.use || d.v) + "</dd>" + (d.use ? "<dt>In review</dt><dd>" + d.v + "</dd>" : "") + "<dt>Owner</dt><dd>" + d.o + "</dd><dt>Approver</dt><dd>" + d.ap + "</dd><dt>Next review</dt><dd>" + d.r + '</dd></dl><h4>History</h4><ul class="trail">' + d.tr.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" : "";
  }
  function stageView() {
    var box = $("stages"); box.innerHTML = "";
    stages.forEach(function (s, i) { var b = document.createElement("button"); b.type = "button"; b.className = s.s; b.setAttribute("aria-pressed", i === st.stage); b.innerHTML = s.n + "<small>" + { done: "Done", doing: "Now", next: "Next" }[s.s] + "</small>"; b.onclick = function () { st.stage = i; stageView(); box.children[i].focus({ preventScroll: true }); }; box.appendChild(b); });
    var s = stages[st.stage]; $("stage").innerHTML = "<p>" + s.d + '</p><p class="sub">Owner: ' + s.o + ". Result: " + s.out.charAt(0).toLowerCase() + s.out.slice(1) + ".</p>";
  }
  $("quality").innerHTML = [["Voice", 23, 25], ["Chat and email", 21, 25], ["Back office", 24, 25]].map(function (q) { return meter(q[0], pc(q[1], q[2]), "<b>" + q[1] + " of " + q[2] + "</b>"); }).join("");
  $("ready").innerHTML = [["Requirements working", 18, 20], ["First training session done", 12, 30], ["Old cases checked", 1400, 2000], ["Guides written", 3, 4]].map(function (q) { return meter(q[0], pc(q[1], q[2]), "<b>" + q[1].toLocaleString("en-US") + " of " + q[2].toLocaleString("en-US") + "</b>"); }).join("");
  $("docsearch").oninput = function () { st.q = this.value.trim().toLowerCase(); docView(); };

  var views = [].slice.call(document.querySelectorAll(".view")), links = [].slice.call(document.querySelectorAll(".side a"));
  function show(id, focus) {
    if (!views.some(function (v) { return v.id === id; })) id = "operations";
    views.forEach(function (v) { v.hidden = v.id !== id; });
    if (id === "operations") trend();
    links.forEach(function (a) { if (a.hash === "#" + id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    if (focus) { var h = $(id).querySelector("h2"); h.focus({ preventScroll: true }); if (window.innerWidth < 960) $(id).scrollIntoView({ block: "start" }); }
  }
  links.forEach(function (a) { a.onclick = function (e) { e.preventDefault(); history.replaceState(null, "", a.hash); show(a.hash.slice(1), true); }; });
  document.querySelectorAll(".toq").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); $("questions").scrollIntoView({ block: "start" }); $("questions").querySelector("[aria-current]").focus({ preventScroll: true }); }; });
  window.addEventListener("hashchange", function () { if (views.some(function (v) { return "#" + v.id === location.hash; })) show(location.hash.slice(1), true); });
  draw(); riskView(); docView(); stageView(); show(location.hash.slice(1)); trend();
  var wait; window.addEventListener("resize", function () { clearTimeout(wait); wait = setTimeout(trend, 150); });
})();
