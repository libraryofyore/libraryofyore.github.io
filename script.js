// Reading demo: turning the page on the left moves the library card on the right.
{
  // Text: Arthur Conan Doyle, 1902, out of copyright.
  const chapters = [
    { n: 11, title: "The Man on the Tor", text: "The extract from my private diary which forms the last chapter has brought my narrative up to the eighteenth of October, a time when these strange events began to move swiftly towards their terrible conclusion." },
    { n: 12, title: "Death on the Moor", text: "For a moment or two I sat breathless, hardly able to believe my ears… That cold, incisive, ironical voice could belong to but one man in all the world." },
    { n: 13, title: "Fixing the Nets", text: "“We’re at close grips at last,” said Holmes as we walked together across the moor. “What a nerve the fellow has! How he pulled himself together in the face of what must have been a paralyzing shock…”" },
    { n: 14, title: "The Hound of the Baskervilles", text: "The great ordeal was in front of us; at last we were about to make our final effort, and yet Holmes had said nothing, and I could only surmise what his course of action would be." },
    { n: 15, title: "A Retrospection", text: "It was the end of November, and Holmes and I sat, upon a raw and foggy night, on either side of a blazing fire in our sitting-room in Baker Street." }
  ];
  const total = 15;
  const $ = (id) => document.getElementById(id);
  const card = document.querySelector(".card");
  const firstDrop = $("ribbon").offsetHeight;
  let at = 0;

  $("next").addEventListener("click", () => {
    at = (at + 1) % chapters.length;
    const ch = chapters[at];
    const left = total - ch.n;
    $("slug").textContent = "chapter-" + ch.n;
    $("ch-title").textContent = ch.title;
    $("ch-text").textContent = ch.text;
    $("next").textContent = left ? "Next chapter" : "Read it again";
    $("ribbon").style.height = firstDrop + at * 9 + "px";
    $("count").textContent = `Ch ${ch.n} / ${total}`;
    $("bar").style.width = (ch.n / total) * 100 + "%";
    $("note").textContent = left ? `${left} chapter${left > 1 ? "s" : ""} behind` : "Up to date";
    card.classList.toggle("done", left === 0);
  });
}

// The download links in index.html already follow the newest release.
// This fills in the current version number, and corrects a link if a release file was renamed.
// GitHub limits these lookups per visitor; when one fails, the links still work.
{
  const kinds = {
    app: /^LibraryOfYore\.exe$/i,
    setup: /setup.*\.exe$/i,
    extension: /extension.*\.zip$/i
  };
  fetch("https://api.github.com/repos/NurAbir/Library-of-Yore/releases/latest")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((release) => {
      const version = (release.tag_name || "").replace(/^v\.?/i, "");
      if (/^\d+(\.\d+)+$/.test(version)) {
        document.querySelectorAll("[data-version]").forEach((el) => { el.textContent = version; });
      }
      document.querySelectorAll("[data-asset]").forEach((el) => {
        const file = (release.assets || []).find((a) => kinds[el.dataset.asset].test(a.name));
        if (file) el.href = file.browser_download_url;
      });
    })
    .catch(() => {});
}
