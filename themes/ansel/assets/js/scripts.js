var bypass_hide = false;

/* Auto-hide elements on scroll-down, show them on scroll-up */
document.addEventListener("DOMContentLoaded", function () {
  el_autohide = document.querySelector('.autohide');

  if (el_autohide) {
    var last_scroll_top = 0;
    window.addEventListener('scroll', function (event) {
      if (bypass_hide) { return; }

      let scroll_top = window.scrollY;
      if (scroll_top < last_scroll_top) {
        document.body.parentNode.classList.remove('move-up');
        el_autohide.classList.remove('scrolled-down');
        el_autohide.classList.add('scrolled-up');
      }
      else {
        document.body.parentNode.classList.add('move-up');
        el_autohide.classList.remove('scrolled-up');
        el_autohide.classList.add('scrolled-down');
      }
      last_scroll_top = scroll_top;
    }, { passive: true });
  }
});

/* Manually force showing */
function force_show() {
  bypass_hide = !(bypass_hide);

  if (bypass_hide) {
    el_autohide = document.querySelector('.autohide');
    sidebars = document.querySelectorAll('.sidebar');

    el_autohide.classList.remove('scrolled-down');
    el_autohide.classList.add('scrolled-up');
    sidebars.forEach((element) => element.classList.remove('move-up'));
    document.body.parentNode.classList.remove('move-up');
  }
}

// Move footnotes to the side margin if screen is wide enough
const SIDENOTE_OBSTACLES = 'h2, img, figure, blockquote.floating-quote, div.annotation, div.footnotes, div.highlight, .full-width, .mermaid, div.meta';

function create_sidenotes(content_body, footnotes) {
  // Duplicate each footnote next to the paragraph that refers to it
  const notes = [];
  const container_right = content_body.getBoundingClientRect().right;

  for (const footnote of footnotes) {
    const backref = footnote.querySelector('a.footnote-backref');
    if (!backref) continue;

    // Can't use querySelector("#fn:1") because #fn:1 has an invalid :
    // so we need to pass fn:1 to getElementById instead.
    const backref_id = backref.getAttribute("href").replace(/^\#/, '');
    const ref = document.getElementById(backref_id);
    if (!ref) continue;

    const paragraph = ref.closest('p, li, dd, td, blockquote') || ref.parentNode;
    const max_width = container_right - paragraph.getBoundingClientRect().right;

    // Insert the sidenote only if we have enough space
    if (max_width <= 149) continue;

    const elem = document.createElement("span");
    const number = backref_id.replace(/^fnref:/, '');
    elem.innerHTML = "<span class='sidenote-number'>" + number + ".</span>" + footnote.innerHTML;
    elem.id = footnote.id.replace(/^f/, "s"); // rename fn to sn to keep ids unique
    elem.classList.add("sidenote");
    elem.style.width = max_width + "px";
    elem.style.left = paragraph.offsetWidth + "px";
    paragraph.style.position = "relative";
    paragraph.append(elem);

    notes.push({ elem: elem, ref: ref, paragraph: paragraph });
  }

  return notes;
}

function fit_sidenotes(notes, y_min, y_max, gap) {
  // Give each note the closest position to its reference that overlaps neither the other notes
  // nor the bounds. Notes need to be sorted. Return false if there is not enough space.
  let limit = y_min;
  for (const note of notes) {
    note.top = Math.max(note.ref_top, limit);
    limit = note.top + note.height + gap;
  }

  limit = y_max;
  for (const note of notes.slice().reverse()) {
    note.top = Math.min(note.top, limit - note.height);
    limit = note.top - gap;
  }

  return notes.length == 0 || notes[0].top >= y_min;
}

function position_sidenotes()
{
  document.querySelectorAll('span.sidenote').forEach((element) => element.remove());

  const content_body = document.querySelector('#content-body');
  if (!content_body) return;

  // Get only the main page footnotes in case we have footnotes also in slides or figures
  const footnotes_div = document.querySelector('#content-body section > div.footnotes') || document.querySelector('#content-body > div.footnotes');
  if (!footnotes_div) return;

  const notes = create_sidenotes(content_body, footnotes_div.querySelectorAll('li'));
  if (notes.length == 0) return;

  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const gap = rem;
  const max_shift = 10 * rem; // about 6 lines of text

  for (const note of notes) {
    const box = note.elem.getBoundingClientRect();
    note.left = box.left;
    note.height = box.height;
    note.ref_top = note.ref.getBoundingClientRect().top;
    note.paragraph_top = note.paragraph.getBoundingClientRect().top;
  }
  notes.sort((a, b) => a.ref_top - b.ref_top);

  // Only the elements that reach into the margin are obstacles
  const margin_left = Math.min(...notes.map((note) => note.left));
  const obstacles = Array.from(content_body.querySelectorAll(SIDENOTE_OBSTACLES))
    .filter((element) => !element.closest('.sidenote'))
    .map((element) => element.getBoundingClientRect())
    .filter((box) => box.height > 0 && box.right > margin_left);

  // Group the notes by the free space between two obstacles where their reference is
  const container = content_body.getBoundingClientRect();
  const spaces = new Map();
  for (const note of notes) {
    let y_min = container.top;
    let y_max = container.bottom;
    for (const box of obstacles) {
      if (box.top > note.ref_top) y_max = Math.min(y_max, box.top - gap);
      else y_min = Math.max(y_min, box.bottom + gap);
    }

    const key = y_min + ":" + y_max;
    if (!spaces.has(key)) spaces.set(key, { y_min: y_min, y_max: y_max, notes: [] });
    spaces.get(key).notes.push(note);
  }

  for (const space of spaces.values()) {
    let remaining = space.notes;

    while (remaining.length > 0) {
      let excluded = null;

      if (!fit_sidenotes(remaining, space.y_min, space.y_max, gap))
        // Too many notes for this space: give up on the tallest
        excluded = remaining.reduce((a, b) => (b.height > a.height) ? b : a);
      else {
        // A note is of no use far from its reference: give up on the most displaced
        const shift = (note) => Math.abs(note.top - note.ref_top);
        const farthest = remaining.reduce((a, b) => (shift(b) > shift(a)) ? b : a);
        if (shift(farthest) > max_shift) excluded = farthest;
      }

      if (!excluded) break;

      // The reader still has this note at the bottom of the page
      excluded.elem.style.display = "none";
      remaining = remaining.filter((note) => note !== excluded);
    }

    for (const note of remaining)
      note.elem.style.top = (note.top - note.paragraph_top) + "px";
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const content_body = document.querySelector('#content-body');
  if (!content_body) return;

  // Fonts, images, diagrams and charts move the text when they load, and so does resizing the window.
  // Sidenotes have an absolute position, so they don't change the size of the content.
  let pending = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(position_sidenotes);
  }).observe(content_body);
});

/* Progress bar for posts */
const numSteps = 20.0;

function buildThresholdList() {
  let thresholds = [0];

  for (let i = 1.0; i <= numSteps; i++) {
    let ratio = i / numSteps;
    thresholds.push(ratio);
  }

  return thresholds;
}

function handleIntersect(entries, observer) {
  console.log("fired");
  entries.forEach((entry) => {
    console.log(entry);
    console.log(entry.intersectionRatio);
  });
}

function set_progress_bar()
{
  let boxElement = document.getElementById("content-body");
  const rect = boxElement.getBoundingClientRect();
  var pos = Math.max(Math.min(-rect.y + window.innerHeight, rect.height), 0.) / rect.height;
  document.getElementById("post-progress-fg").style.width = pos * 100. + "%";
}

window.addEventListener(
  "DOMContentLoaded",
  function () {
    let boxElement = document.getElementById("content-body");

    if (boxElement) {
      // Create progress bar markup
      let progress_bar = document.createElement("div");
      progress_bar.innerHTML = `<div id="post-progress-fg"></div>`;
      progress_bar.id = "post-progress-bg";
      document.body.appendChild(progress_bar);

      set_progress_bar();
      window.addEventListener("scroll", set_progress_bar, true);

      /* Tracks only for thresholds = 0 or 1. Debug...
      let observer = new IntersectionObserver(handleIntersect, { threshold: buildThresholdList(), root: null, rootMargin: "0px" });
      observer.observe(boxElement);
      console.log(observer);
      */
    }

  },
  false,
);
