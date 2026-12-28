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

function create_sidenotes(content_body, footnotes_div) {
  // Duplicate each footnote next to the paragraph that refers to it
  const notes = [];
  const container_right = content_body.getBoundingClientRect().right;

  // Lists and boxes are not as wide as the paragraphs: start all the notes from the edge of the paragraphs,
  // to keep them aligned with each other. Only what is clearly wider, like a full-width table, moves its notes.
  const text = footnotes_div.parentNode.querySelector(':scope > p');
  const text_right = text ? text.getBoundingClientRect().right : 0;

  for (const footnote of footnotes_div.querySelectorAll('li')) {
    const backref = footnote.querySelector('a.footnote-backref');
    if (!backref) continue;

    // Can't use querySelector("#fn:1") because #fn:1 has an invalid :
    // so we need to pass fn:1 to getElementById instead.
    const backref_id = backref.getAttribute("href").replace(/^\#/, '');
    const ref = document.getElementById(backref_id);
    if (!ref) continue;

    const paragraph = ref.closest('p, li, dd, td, blockquote') || ref.parentNode;
    const box = paragraph.getBoundingClientRect();
    const left = (box.right > text_right + 16) ? box.right : text_right;
    const max_width = container_right - left;

    // Insert the sidenote only if we have enough space
    if (max_width <= 149) continue;

    const elem = document.createElement("span");
    const number = backref_id.replace(/^fnref:/, '');
    elem.innerHTML = "<span class='sidenote-number'>" + number + ".</span>" + footnote.innerHTML;
    elem.id = footnote.id.replace(/^f/, "s"); // rename fn to sn to keep ids unique
    elem.classList.add("sidenote");
    elem.style.width = max_width + "px";
    elem.style.left = (left - box.left) + "px";
    paragraph.style.position = "relative";
    paragraph.append(elem);

    notes.push({ elem: elem, ref: ref, paragraph: paragraph });
  }

  return notes;
}

function fit_sidenotes(notes, y_min, y_max, gap, max_shift) {
  // Give each note the closest position to its reference that overlaps neither the other notes
  // nor the bounds. A note that would end up too low moves those above it up. Notes need to be sorted.
  // Return false if there is not enough space to keep them all within max_shift of their reference.
  let limit = y_min;
  for (const note of notes) {
    note.top = Math.max(note.ref_top, limit);
    limit = note.top + note.height + gap;
  }

  limit = y_max;
  for (const note of notes.slice().reverse()) {
    note.top = Math.min(note.top, limit - note.height, note.ref_top + max_shift);
    limit = note.top - gap;
  }

  return notes.every((note) => note.top >= Math.max(y_min, note.ref_top - max_shift));
}

function position_sidenotes()
{
  document.querySelectorAll('span.sidenote, div.sidenote-space').forEach((element) => element.remove());

  const content_body = document.querySelector('#content-body');
  if (!content_body) return;

  // Get only the main page footnotes in case we have footnotes also in slides or figures
  const footnotes_div = document.querySelector('#content-body section > div.footnotes') || document.querySelector('#content-body > div.footnotes');
  if (!footnotes_div) return;

  const notes = create_sidenotes(content_body, footnotes_div);
  if (notes.length == 0) return;

  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const gap = rem;
  const max_shift = 13 * rem; // about 8 lines of text : a note is of no use far from its reference
  const max_push = 13 * rem; // largest blank that the notes can leave at the end of a chapter

  for (const note of notes) {
    const box = note.elem.getBoundingClientRect();
    note.left = box.left;
    note.height = box.height;
    note.ref_top = note.ref.getBoundingClientRect().top;
    note.paragraph_top = note.paragraph.getBoundingClientRect().top;
  }
  notes.sort((a, b) => a.ref_top - b.ref_top);

  // Only the elements that reach the text of the notes are obstacles. Without the padding of the notes,
  // everything barely wider than the text would be an obstacle.
  const padding = parseFloat(getComputedStyle(notes[0].elem).paddingLeft);
  const margin_left = Math.min(...notes.map((note) => note.left)) + padding;
  const obstacles = Array.from(content_body.querySelectorAll(SIDENOTE_OBSTACLES))
    .filter((element) => !element.closest('.sidenote'))
    .map((element) => ({ element: element, box: element.getBoundingClientRect() }))
    .filter(({ box }) => box.height > 0 && box.right > margin_left);

  // Group the notes by the free space between two obstacles where their reference is
  const container = content_body.getBoundingClientRect();
  const spaces = new Map();
  for (const note of notes) {
    let y_min = container.top;
    let y_max = container.bottom;
    let next = null;
    for (const { element, box } of obstacles) {
      if (box.top <= note.ref_top) y_min = Math.max(y_min, box.bottom + gap);
      else if (box.top - gap < y_max) {
        y_max = box.top - gap;
        next = element;
      }
    }

    const key = y_min + ":" + y_max;
    if (!spaces.has(key)) spaces.set(key, { y_min: y_min, y_max: y_max, next: next, notes: [] });
    spaces.get(key).notes.push(note);
  }

  for (const space of spaces.values()) {
    // The title of the next chapter can go down to leave the last notes at the height of their reference
    const chapter = (space.next && space.next.matches('h2')) ? space.next : null;
    const y_max = space.y_max + (chapter ? max_push : 0);

    // Start with the shortest notes, to show as many as possible, and give up on those that don't fit with them.
    // The reader still has these at the bottom of the page.
    let shown = [];

    for (const note of space.notes.slice().sort((a, b) => a.height - b.height)) {
      const candidates = space.notes.filter((other) => other === note || shown.includes(other));

      if (fit_sidenotes(candidates, space.y_min, y_max, gap, max_shift)) shown = candidates;
      else note.elem.style.display = "none";
    }

    fit_sidenotes(shown, space.y_min, y_max, gap, max_shift);
    for (const note of shown)
      note.elem.style.top = (note.top - note.paragraph_top) + "px";

    const push = Math.max(...shown.map((note) => note.top + note.height)) - space.y_max;
    if (chapter && push > 0) {
      // Links to a chapter lead to its section: add the space before it, to keep the title at the top of the screen
      const elem = document.createElement("div");
      elem.classList.add("sidenote-space");
      elem.style.height = push + "px";
      (chapter.closest('section') || chapter).before(elem);
    }
  }
}

// Draw a Plotly chart, and draw it again when its box changes size: window resized, phone turned.
// min_width keeps the chart that wide on small screens, where the reader scrolls it sideways.
function draw_chart(chart, json, min_width = 0) {
  const box = chart.parentNode;
  const full_height = json.layout.height || 450; // 450 is the default of Plotly
  const dragmode = json.layout.dragmode || 'zoom';
  const touch_screen = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  const fit = () => {
    const width = Math.max(box.clientWidth, min_width);

    // style.css limits the height of the box on phones held sideways. Shrink the whole chart to fit in,
    // but not below 70 %, or its text gets too small to read: beyond that, make it flatter.
    const max_height = Math.min(parseFloat(getComputedStyle(box).maxHeight) || full_height, full_height);
    const scale = Math.max(max_height / full_height, 0.7);

    return {
      scale: scale,
      layout: {
        'width': Math.floor(width / scale),
        'height': Math.floor(Math.min(max_height / scale, full_height)),
        'font.size': parseFloat(getComputedStyle(box).fontSize) * 0.85,
        // Leave the touch gestures to the scrolling of the page, or of the chart when it is wider than its box
        'dragmode': (touch_screen || width > box.clientWidth) ? false : dragmode,
      },
    };
  };

  const set_size = (size) => {
    chart.style.width = size.layout.width + 'px';
    chart.style.height = size.layout.height + 'px';
    chart.style.transform = (size.scale < 1) ? 'scale(' + size.scale + ')' : '';
    chart.style.transformOrigin = '0 0';
    // The page still counts the chart at its full size: give the box the size we see
    box.style.height = (size.scale < 1) ? Math.ceil(size.layout.height * size.scale) + 'px' : '';
  };

  let size = fit();
  set_size(size);
  json.layout.width = size.layout.width;
  json.layout.height = size.layout.height;
  json.layout.font = { size: size.layout['font.size'] };
  json.layout.dragmode = size.layout.dragmode;
  Plotly.newPlot(chart, json.data, json.layout, { showLink: false });

  const observer = new ResizeObserver(() => {
    const new_size = fit();
    if (box.clientWidth == 0 || JSON.stringify(new_size) == JSON.stringify(size)) return;

    size = new_size;
    set_size(size);
    // Send only what changes: with the whole layout, Plotly keeps the width of the first drawing
    Plotly.relayout(chart, size.layout);
  });
  observer.observe(box);
  observer.observe(box.parentNode);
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
