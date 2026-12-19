"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export default function AirmailInteractions() {
  useEffect(attachInteractions, []);
  return null;
}

function attachInteractions() {
  const controller = new AbortController();
  const { signal } = controller;
  const listen = (target, type, listener, options) =>
    target.addEventListener(type, listener, { ...options, signal });

  const $ = (q) => document.querySelector(q),
    all = (q) => [...document.querySelectorAll(q)],
    wrap = $(".scroll"),
    desk = $(".desk"),
    intro = $(".intro"),
    stage = $(".stage"),
    mail = $(".mail"),
    back = $(".backmail"),
    pocket = $(".front"),
    flapHolder = $(".flapholder"),
    envelopeParts = [back, pocket, flapHolder],
    scrollHint = $(".scrollhint"),
    flap = $(".flap"),
    letter = $(".letter"),
    letterWindow = $(".letter-window"),
    work = $(".work"),
    career = $(".career"),
    pieces = all(".piece"),
    entries = all(".entry"),
    right = career.querySelector(".second"),
    touch = matchMedia("(pointer: coarse)"),
    compactTouch = matchMedia("(pointer: coarse) and (max-width: 545px)"),
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (x) => Math.min(1, Math.max(0, x)),
    ease = (x) => {
      x = clamp(x);
      return x * x * (3 - 2 * x);
    },
    u = (x, a, b) => ease((x - a) / (b - a));
  let frame = 0;
  let belowFoldReady = true;
  let lastOpening = -1;
  let swiping = false;
  let scrollEnded = false;
  let lastSample = 0;

  // Finger scrolling can arrive in large, uneven steps. Interpolate only the
  // envelope pose between samples, never the browser's scroll position.
  function swipePose(target, now) {
    const delta = target - lastOpening;
    if (Math.abs(delta) < 0.0005) return target;
    // Limit the step even after a stall. Give the pocket more time to slide
    // back over the letter when a flick carries the page all the way up.
    const elapsed = Math.max(0, Math.min(now - lastSample, 1000 / 60));
    const step = delta * (1 - Math.exp(-elapsed / 38));
    const limit = elapsed / (delta < 0 ? 800 : 500);
    queue();
    return lastOpening + Math.max(-limit, Math.min(limit, step));
  }

  function render(now = performance.now()) {
    frame = 0;
    if (reduced.matches) {
      lastOpening = -1;
      belowFoldReady = false;
      letter.classList.add("signed");
      [
        mail,
        letter,
        letterWindow,
        ...envelopeParts,
        flap,
        ...entries,
        right,
        scrollHint,
        career,
        ...pieces,
      ].forEach((el) => el.removeAttribute("style"));
      letter.inert = mail.inert = false;
      return;
    }
    const top = window.scrollY,
      H = stage.offsetHeight,
      height = intro.offsetHeight,
      p = clamp(top / (height - H || 1)),
      phone = desk.offsetWidth < 546;
    const pose = swiping && lastOpening >= 0 && top < height ? swipePose(p, now) : p;
    // Momentum can start several screens below the envelope, where p stays 1.
    if (pose === p && (scrollEnded || p === 0)) swiping = false;
    lastSample = now;

    // Measure the whole spread before writing any transforms. An expanded
    // project or role can move the following rows while the page is scrolling.
    const updateSpread = !compactTouch.matches && (p === 1 || !belowFoldReady);
    const workTop = updateSpread ? work.offsetTop : 0;
    const careerTop = updateSpread ? career.offsetTop : 0;
    const rowOffsets = updateSpread
      ? entries.map(row => row.offsetTop + (row.offsetParent === right ? right.offsetTop : 0))
      : [];
    if (pose !== lastOpening) {
      renderOpening(pose, phone);
      lastOpening = pose;
    }
    belowFoldReady = p < 1;
    if (updateSpread) renderSpread(phone, H, workTop - top, careerTop - top, rowOffsets);
  }

  function renderOpening(p, phone) {
    // Leave a thin paper edge if a slow swipe stops exactly halfway through the turn.
    const edgeAngle = 89.35;
    const spin = u(p, 0, 0.28),
      fold = u(p, 0.25, 0.53),
      out = u(p, 0.4, 0.91),
      travel = 15 * fold + (phone ? 210 : 116) * u(p, 0.53, 0.96);
    // Read the pocket geometry before writing transforms, so clipping doesn't force a style flush.
    const seam =
      p >= 0.4 && p < 0.77 ? pocket.offsetTop + pocket.offsetHeight * (1 + travel / 100) - 2 : null;
    letter.classList.toggle("signed", p > 0.79);
    mail.style.transform =
      "rotate(" +
      -4 * (1 - spin) +
      "deg) rotateY(" +
      -Math.min(edgeAngle, 180 * spin) +
      "deg) scale(" +
      (1 - 0.07 * Math.sin(spin * Math.PI)) +
      ")";
    mail.style.opacity = spin >= 0.5 ? 0 : 1;
    if (mail.inert !== (spin >= 0.5)) mail.inert = spin >= 0.5;
    scrollHint.style.opacity = 1 - u(p, 0, 0.11);
    letterWindow.style.clipPath =
      seam === null ? "none" : "inset(-25% -10% calc(100% - " + seam + "px) -10%)";
    for (const el of envelopeParts) {
      el.style.opacity = spin < 0.5 ? 0 : 1 - u(p, 0.74, 0.96);
      el.style.transform =
        "translateY(" +
        travel +
        "%) rotateY(" +
        Math.min(edgeAngle, 180 * (1 - spin)) +
        "deg) scale(" +
        (1 - 0.07 * Math.sin(spin * Math.PI)) +
        ")";
    }
    flap.style.transform = "rotateX(" + -178 * fold + "deg)";
    flapHolder.style.zIndex = fold < 0.5 ? 4 : 1;
    letter.style.opacity = u(p, 0.4, 0.49);
    if (letter.inert !== (p < 0.48)) letter.inert = p < 0.48;
    // Keep the letter inside the short pocket until its bottom corners clear the opening.
    const scale = phone ? 0.8 + 0.09 * out + 0.11 * u(p, 0.75, 0.96) : 0.8 + 0.2 * out;
    letter.style.transform =
      "translateY(" +
      ((phone ? 26 : 12) * (1 - out) - 8 * Math.sin(out * Math.PI)) +
      "%) rotate(" +
      1.6 * out +
      "deg) scale(" +
      scale +
      ")";
  }

  function renderSpread(phone, H, workY, careerY, rowOffsets) {
    const fan = u(1 - workY / H, 0.03, 0.75);
    pieces.forEach((el, i) => {
      el.style.transform =
        "translate(" +
        (phone ? (i % 2 ? -1 : 1) * 13 * (1 - fan) : (1 - i) * 68 * (1 - fan)) +
        "%," +
        (1 - fan) * (15 + i * 8) +
        "%) rotate(" +
        (1 - i) * 7 * (1 - fan) +
        "deg)";
    });
    const view = careerY / H,
      open = u(1 - view, 0.02, 0.69);
    career.style.transform =
      "perspective(1100px) rotateX(" +
      (1 - open) * 14 +
      "deg) rotate(" +
      (-1 + 5 * (1 - open)) +
      "deg) scale(" +
      (0.92 + open * 0.08) +
      ")";
    career.style.setProperty("--ribbon", u(1 - view, 0.14, 0.53));
    career.style.setProperty("--pen", u(1 - view, 0.12, 0.5));
    right.style.transform = phone ? "none" : "perspective(1000px) rotateY(" + -62 * (1 - open) + "deg)";
    for (const [i, row] of entries.entries()) {
      const dist = careerY + rowOffsets[i];
      const v = u(1 - dist / H, -0.03, 0.21 + (i % 2) * 0.06);
      row.style.opacity = 0.18 + 0.82 * v;
      row.style.transform =
        "translateY(" + (1 - v) * 19 + "px) rotate(" + (i % 2 ? -1 : 1) * (1 - v) * 1.6 + "deg)";
    }
  }
  function queue() {
    if (!signal.aborted && !frame) frame = requestAnimationFrame(render);
  }
  listen(window, "scroll", queue, { passive: true });
  listen(document, "touchmove", () => {
    if (navigationFrame) stopOpening();
    swiping = touch.matches && !reduced.matches;
    scrollEnded = false;
  }, { passive: true });
  listen(window, "scrollend", () => {
    scrollEnded = true;
    if (swiping) queue();
  });
  let lastWidth = window.innerWidth;
  listen(window, "resize", () => {
    // Safari resizes its viewport as the address bar slides out of the way.
    if (!touch.matches || lastWidth !== window.innerWidth) lastOpening = -1;
    lastWidth = window.innerWidth;
    belowFoldReady = false;
    queue();
  });
  const resize = new ResizeObserver(queue);
  resize.observe(wrap);
  let glide = null;
  let navigationFrame = 0;
  let touchNavigation = null;
  function setupGlide() {
    stopOpening();
    glide?.destroy();
    glide = null;
    // Lenis installs a non-passive touchmove handler even with syncTouch
    // disabled. Leave touch scrolling and momentum entirely to the browser.
    if (reduced.matches || touch.matches) return;
    const mainView = archive.hidden;
    const viewport = mainView ? window : binder;
    glide = new Lenis({
      wrapper: viewport,
      content: mainView ? document.documentElement : $(".sheets"),
      eventsTarget: viewport,
      naiveDimensions: true,
      autoRaf: true,
      lerp: 0.055,
      stopInertiaOnNavigate: true,
      smoothWheel: true,
      syncTouch: false,
    });
    if (mainView) glide.on("scroll", queue);
  }
  function stopOpening() {
    cancelAnimationFrame(navigationFrame);
    navigationFrame = 0;
    glide?.reset();
  }
  function go(y, options = {}) {
    swiping = false;
    stopOpening();
    if (glide && archive.hidden) {
      glide.resize();
      glide.scrollTo(y, options);
      return;
    }
    if (reduced.matches || !options.duration) {
      window.scrollTo({ top: y, behavior: "instant" });
      return;
    }
    // Only scripted navigation needs a frame loop on touch screens.
    touchNavigation = options.userData;
    const from = window.scrollY;
    let previous = performance.now();
    let elapsed = 0;
    const step = (now) => {
      // Soften occasional stalls during the close, but keep the return
      // within 1.5x its duration even on a consistently slow device.
      const dt = Math.max(0, now - previous);
      elapsed += y === 0 ? Math.max(dt / 1.5, Math.min(dt, 50)) : dt;
      previous = now;
      const t = clamp(elapsed / (options.duration * 1000));
      window.scrollTo({ top: from + (y - from) * options.easing(t), behavior: "instant" });
      navigationFrame = t < 1 ? requestAnimationFrame(step) : 0;
    };
    navigationFrame = requestAnimationFrame(step);
  }
  function openLetter() {
    if (reduced.matches) {
      go(pos(letter) - 15);
      return;
    }
    go(intro.offsetHeight - stage.offsetHeight, {
      userData: { envelope: true },
      duration: 2.15,
      easing: (t) =>
        t < 0.31
          ? 0.28 * ease(t / 0.31)
          : t < 0.57
            ? 0.28 + 0.25 * ease((t - 0.31) / 0.26)
            : 0.53 + 0.47 * ease((t - 0.57) / 0.43),
    });
  }
  function stopOnKey(e) {
    if (["Escape", "PageDown", "PageUp", "Home", "End", "ArrowUp", "ArrowDown", " "].includes(e.key))
      stopOpening();
  }
  listen(document, "keydown", stopOnKey);
  // The front button becomes inert halfway through the flip. A second tap
  // then lands on the stage or the emerging letter, not the original button.
  function turningEnvelope() {
    return glide
      ? glide.isScrolling && glide.userData.envelope
      : navigationFrame && touchNavigation?.envelope;
  }
  function interruptOnPress(event) {
    if (intro.contains(event.target) && turningEnvelope()) return;
    stopOpening();
  }
  for (const ev of ["touchstart", "pointerdown"])
    listen(document, ev, interruptOnPress, { passive: true });
  listen(intro, "click", (event) => {
    if (!turningEnvelope()) return;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });
  listen(reduced, "change", setupGlide);
  listen(touch, "change", setupGlide);
  listen(window, "pagehide", () => {
    stopOpening();
    glide?.destroy();
    glide = null;
  });
  listen(window, "pageshow", (event) => {
    if (event.persisted && !glide) setupGlide();
  });
  function pos(el) {
    return el.getBoundingClientRect().top + window.scrollY - $("nav").offsetHeight;
  }
  mail.onclick = (e) => {
    if (e.target.closest(".stamp")) {
      ink(e.clientX, e.clientY);
      return;
    }
    openLetter();
  };
  $(".sign button").onclick = () => go(pos(work) - 12, glideTime(0.85));
  $("nav button").onclick = $(".again").onclick = () => {
    if (window.scrollY === 0) return;
    const travel = intro.offsetHeight - stage.offsetHeight;
    if (window.scrollY <= travel) {
      go(0, { userData: { envelope: true }, duration: 1.35, easing: ease });
      return;
    }
    // Reserve time for the close regardless of how far the footer is from the letter.
    const introFraction = travel / window.scrollY;
    go(0, {
      userData: { envelope: true },
      duration: 2.45,
      easing: (t) => t < 0.45
        ? (1 - introFraction) * ease(t / 0.45)
        : 1 - introFraction * ease((1 - t) / 0.55),
    });
  };
  let count = 0;
  function ink(x, y) {
    const tag = document.createElement("span"),
      b = wrap.getBoundingClientRect(),
      kind = count++ % 3;
    tag.className = "inkmark";
    tag.setAttribute("aria-hidden", "true");
    tag.style.cssText =
      "left:" + (x - b.left) + "px;top:" + (y - b.top) + "px;--tilt:" + (Math.random() * 50 - 25) + "deg";
    const arts = [
      '<path d="M50 74C36 62 20 53 24 38Q30 20 50 36Q68 19 76 38C81 51 62 65 50 74Z" fill="currentColor"/>',
      '<path d="M50 18L56 42 78 33 61 51 77 69 55 60 50 82 44 60 22 69 38 50 22 32 44 41Z" fill="currentColor"/>',
      '<g fill="none" stroke="currentColor" stroke-width="4"><path d="M23 54L76 29 60 74 44 58 34 67 34 56Z M34 56L76 29 44 58"/></g>',
    ];
    tag.innerHTML =
      '<svg viewBox="0 0 100 100"><g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="45" stroke-width="3"/><circle cx="50" cy="50" r="39" stroke-width="2" stroke-dasharray="3 2"/></g>' +
      arts[kind] +
      "</svg>";
    wrap.append(tag);
    if (all(".inkmark").length > 10) $(".inkmark").remove();
    setTimeout(() => {
      if (!tag.isConnected) return;
      if (reduced.matches) tag.remove();
      else
        tag.animate([{ opacity: 0.76 }, { opacity: 0 }], { duration: 750, fill: "forwards" }).onfinish =
          () => tag.remove();
    }, 3000);
  }
  listen(wrap, "click", (e) => {
    if (e.target.closest("a,button,#inside,.entry,.sign,.address") || getSelection().toString()) return;
    ink(e.clientX, e.clientY);
  });
  const glideTime = (duration) => ({ duration, easing: (t) => 1 - Math.pow(1 - t, 3) });
  // Keep the three large archive previews out of the initial envelope load.
  const previewLayout = matchMedia("(hover: hover) and (min-width: 546px)");
  const previews = new IntersectionObserver(([entry]) => {
    if (signal.aborted || !previewLayout.matches || !entry.isIntersecting || $(".allwork .peek")) return;
    previews.disconnect();
    const peek = document.createElement("span");
    peek.className = "peek";
    peek.setAttribute("aria-hidden", "true");
    for (const th of all(".projectRow .thumb").slice(3)) {
      const im = th.querySelector("img").cloneNode();
      im.loading = "eager";
      im.alt = "";
      peek.append(im);
    }
    $(".allwork").append(peek);
  });
  // The preview fan is hidden on narrow layouts and on devices without hover.
  function syncPreviews() {
    if (previewLayout.matches && !$(".allwork .peek")) previews.observe(work);
    else previews.disconnect();
  }
  listen(previewLayout, "change", syncPreviews);
  syncPreviews();
  const sheets = $(".sheets");
  const easeOut = "cubic-bezier(.19,.78,.24,1)";
  function settle(el, frames, ms, delay = 0) {
    if (reduced.matches) return;
    return el.animate(frames, { duration: ms, delay, easing: easeOut, fill: "backwards" });
  }
  // On phones, let each item settle once independently of touch event timing.
  // Keep the notebook stationary and the text readable on the way back up.
  const pending = new Map();
  const entrances = new Set();
  const reveals = new IntersectionObserver((changes) => {
    if (signal.aborted || !compactTouch.matches || reduced.matches) return;
    for (const { target, isIntersecting, boundingClientRect } of changes) {
      // A restored scroll position or a fast jump can skip an item entirely.
      if ((!isIntersecting && boundingClientRect.bottom > 0) || !pending.has(target)) continue;
      reveals.unobserve(target);
      const from = pending.get(target);
      pending.delete(target);
      target.removeAttribute("style");
      if (boundingClientRect.top <= 0) continue;
      const animation = settle(target, [from, { opacity: 1, transform: "none" }], 420);
      entrances.add(animation);
      animation.onfinish = () => entrances.delete(animation);
    }
  }, { rootMargin: "0px 0px 24px" });
  function stopReveals() {
    reveals.disconnect();
    for (const el of pending.keys()) el.removeAttribute("style");
    pending.clear();
    for (const animation of entrances) animation.cancel();
    entrances.clear();
  }
  function syncReveals(event) {
    stopReveals();
    if (event) {
      belowFoldReady = false;
      queue();
    }
    if (!compactTouch.matches || reduced.matches) return;
    for (const el of [career, right, ...pieces, ...entries]) el.removeAttribute("style");
    pieces.forEach((el, index) => {
      const side = index % 2 ? -1 : 1;
      pending.set(el, { transform: `translate(${side * 16}px, 12px) rotate(${side * 2}deg)` });
    });
    for (const el of [career.querySelector("h2"), ...entries]) {
      pending.set(el, { opacity: 0.55, transform: "translateY(12px)" });
    }
    for (const [el, from] of pending) {
      Object.assign(el.style, from);
      reveals.observe(el);
    }
  }
  listen(compactTouch, "change", syncReveals);
  listen(reduced, "change", syncReveals);
  syncReveals();
  function changePhoto(button, update) {
    if (reduced.matches) {
      update();
      return;
    }
    const previous = button.querySelector("img"),
      frozen = previous.cloneNode();
    frozen.setAttribute("aria-hidden", "true");
    frozen.style.cssText = "position:absolute;left:17%;top:0;pointer-events:none;z-index:1";
    update();
    button.append(frozen);
    const leave = settle(
      frozen,
      [
        { transform: "none", opacity: 1 },
        { transform: "translateX(-18%) rotate(-6deg)", opacity: 0 },
      ],
      310,
    );
    leave.onfinish = () => frozen.remove();
    settle(
      button.querySelector("img"),
      [
        { opacity: 0.1, transform: "translateX(16%) rotate(4deg)" },
        { opacity: 1, transform: "none" },
      ],
      410,
    );
  }
  let closingCard = null;
  function shutCard(previous) {
    if (previous < 0) return;
    const target = buttons[previous];
    target.focus({ preventScroll: true });
    const place =
      desk.offsetWidth < 546
        ? Math.max(
            work.offsetTop - 10,
            pos(target.closest(".piece")) -
              (window.innerHeight - target.closest(".piece").offsetHeight) / 2,
          )
        : work.offsetTop - 12;
    const finish = () => {
      inside.hidden = true;
      inside.inert = false;
      closingCard = null;
      glide?.resize();
      queue();
    };
    if (reduced.matches) {
      finish();
      go(place);
      return;
    }
    inside.inert = true;
    const height = inside.offsetHeight,
      margin = getComputedStyle(inside).marginTop;
    closingCard = inside.animate(
      [
        { opacity: 1, transform: "none", marginBottom: "0px" },
        {
          opacity: 0,
          transform: "translateY(-8px) scale(.92) rotate(-1.4deg)",
          marginBottom: "calc(-" + height + "px - " + margin + ")",
        },
      ],
      { duration: 480, easing: "cubic-bezier(.46,0,.22,1)" },
    );
    closingCard.onfinish = finish;
    go(place, glideTime(0.6));
  }
  function unfoldCard(i) {
    inside.hidden = false;
    inside.inert = false;
    inside.style.setProperty("--from", desk.offsetWidth < 546 ? "50%" : 14 + 36 * i + "%");
    $(".shut").focus({ preventScroll: true });
    const goal =
      inside.offsetTop + work.offsetTop - Math.max(10, (window.innerHeight - inside.offsetHeight) / 2);
    go(goal, glideTime(0.68));
    settle(
      inside,
      [
        {
          opacity: 0,
          transform: "perspective(1000px) rotateX(-22deg) scale(.86) rotate(" + (i - 1) * 4 + "deg)",
        },
        { opacity: 1, transform: "none" },
      ],
      640,
    );
    settle(
      $(".large"),
      [
        { opacity: 0, transform: "translateY(-12px) rotate(-4deg)" },
        { opacity: 1, transform: "none" },
      ],
      525,
      100,
    );
    settle(
      $(".storytext"),
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      465,
      160,
    );
    queue();
  }

  const postData = [
    [
      "Rescuebot",
      "Rescuers can send Rescuebot into a room before going in themselves. It maps the space and highlights people on a live video feed.",
      "Python, C++, Raspberry Pi 5, YOLO11",
      "robolook",
    ],
    [
      "Mimir",
      "Write a math problem on Mimir’s whiteboard and ask for help out loud. It reads your work and draws the next step beside it.",
      "Next.js, FastAPI, LiveKit, Gemini",
      "mimir-the-ai-blackboard",
    ],
    [
      "Fleurish",
      "Take a photo to find out what a plant is, then share it with friends. You can see their photos in your feed and save your favorites.",
      "React Native, Supabase, PostGIS, Deno",
      "patch-1gnzch",
    ],
  ];
  const buttons = all(".print"),
    inside = $("#inside"),
    pics = all(".print .art img");
  let active = -1;
  function display(i) {
    closingCard?.cancel();
    closingCard = null;
    for (const el of [inside, $(".large"), $(".storytext")])
      el.getAnimations().forEach((a) => a.cancel());
    const previous = active;
    active = i === active ? -1 : i;
    buttons.forEach((b, n) => b.setAttribute("aria-expanded", active === n));
    if (active < 0) {
      shutCard(previous);
      return;
    }
    const [title, text, tools, id] = postData[i];
    $(".storytext h3").textContent = title;
    $(".storytext p").textContent = text;
    $(".storytext small").textContent = tools;
    $(".storytext a").href = "https://devpost.com/software/" + id;
    const large = $(".large");
    large.replaceChildren();
    if (i < 2) {
      const im = pics[i].cloneNode();
      im.alt = title;
      large.append(im);
    } else {
      const button = document.createElement("button");
      large.append(button);
      let slide = 0;
      function update() {
        const im = pics[slide + 2].cloneNode();
        im.alt = ["Discovery feed", "Leaderboard"][slide];
        button.replaceChildren(im, "Next screen (" + (slide + 1) + "/2)");
      }
      button.onclick = () => {
        slide = (slide + 1) % 2;
        changePhoto(button, update);
      };
      update();
    }
    unfoldCard(i);
  }
  buttons.forEach((el, i) => (el.onclick = () => display(i)));
  $(".shut").onclick = () => display(-1);
  listen(document, "keydown", (e) => {
    if (e.key === "Escape" && active >= 0 && $(".archive").hidden) display(-1);
  });
  const notes = [
    "It checks 300+ company job boards every minute. Scans take under 3 seconds.",
    "Six developers launched the site in one semester. Active membership grew 35%.",
    "Signing up with Discord, Google, or email takes 20% less time.",
    "Students can follow radiation trails up close or see the whole lab from above.",
  ];
  all(".entry").forEach((e, i) => {
    const h = e.querySelector("h3"),
      b = e.querySelector(".roleDetail"),
      more = document.createElement("p"),
      stat = e.querySelector(".stat strong");
    stat.insertAdjacentHTML(
      "beforeend",
      '<svg aria-hidden="true" viewBox="0 0 110 42" preserveAspectRatio="none"><path pathLength="1" d="M88 4C62 -1 7 0 4 20C1 39 63 42 90 35C116 28 114 9 80 6C65 4 44 6 27 9"/></svg>',
    );
    h.id = "org" + i;
    b.id = "detail" + i;
    b.setAttribute("aria-labelledby", h.id + " " + b.id);
    b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-controls", "role" + i);
    more.id = "role" + i;
    more.textContent = notes[i];
    more.className = "extra";
    more.hidden = true;
    e.append(more);
    let motion;
    b.onclick = () => {
      const opening = b.getAttribute("aria-expanded") !== "true";
      const mid =
        motion?.playState === "running"
          ? {
              height: more.offsetHeight + "px",
              opacity: getComputedStyle(more).opacity,
              marginTop: getComputedStyle(more).marginTop,
              transform: getComputedStyle(more).transform,
            }
          : null;
      motion?.cancel();
      b.setAttribute("aria-expanded", opening);
      e.classList.toggle("revealed", opening);
      more.hidden = false;
      if (reduced.matches) {
        more.hidden = !opening;
        queue();
        return;
      }
      const frames = [
        { height: "0px", marginTop: "0px", opacity: 0, transform: "translateY(-6px)" },
        {
          height: more.scrollHeight + "px",
          marginTop: getComputedStyle(more).marginTop,
          opacity: 1,
          transform: "none",
        },
      ];
      if (!opening) frames.reverse();
      if (mid) frames[0] = mid;
      motion = more.animate(frames, {
        duration: opening ? 360 : 260,
        easing: "cubic-bezier(.2,.75,.24,1)",
      });
      motion.onfinish = () => {
        more.hidden = !opening;
        queue();
      };
      queue();
    };
  });
  const archive = $(".archive"),
    binder = $(".binder"),
    returns = all(".return");
  let source = null,
    fx;
  function showIndex(btn) {
    stopOpening();
    fx?.cancel();
    source = btn;
    const group = btn.dataset.book;
    $("#bookname").textContent = group === "projects" ? "All projects" : "All experience";
    all("[data-index]").forEach((el) => (el.hidden = el.dataset.index !== group));
    sheets.getAnimations().forEach((a) => a.cancel());
    archive.hidden = false;
    wrap.inert = true;
    binder.scrollTop = 0;
    setupGlide();
    returns[0].focus({ preventScroll: true });
    if (!reduced.matches) {
      fx = archive.animate(
        [
          { opacity: 0.08, transform: "perspective(1500px) rotateY(-32deg) translateX(8%)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 560, easing: "cubic-bezier(.2,.8,.23,1)" },
      );
      sheets.animate(
        [
          { transform: "translateY(28px) rotate(1deg)", opacity: 0.5 },
          { opacity: 1, transform: "none" },
        ],
        { duration: 480, delay: 100, fill: "backwards", easing: "ease-out" },
      );
    }
  }
  function closeIndex() {
    if (archive.hidden) return;
    fx?.cancel();
    const finish = () => {
      if (signal.aborted) return;
      archive.hidden = true;
      wrap.inert = false;
      setupGlide();
      source?.focus({ preventScroll: true });
      queue();
    };
    if (reduced.matches) {
      finish();
      return;
    }
    fx = archive.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "perspective(1400px) rotateY(-25deg) translateX(8%)" },
      ],
      { duration: 335, easing: "ease-in" },
    );
    fx.onfinish = finish;
  }
  // Keep real links for search engines, new tabs and visitors without JavaScript.
  all("[data-book]").forEach((link) => {
    listen(link, "click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      showIndex(link);
    });
  });
  returns.forEach((b) => (b.onclick = closeIndex));
  listen(document, "keydown", (e) => {
    if (archive.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeIndex();
    }
    if (e.key === "Tab") {
      const first = returns[0],
        last = returns[1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  setupGlide();
  render();

  return () => {
    controller.abort();
    stopOpening();
    cancelAnimationFrame(frame);
    resize.disconnect();
    previews.disconnect();
    stopReveals();
    glide?.destroy();
    fx?.cancel();
    closingCard?.cancel();
    all(".entry .extra, .stat strong svg, .peek, .inkmark").forEach((node) => node.remove());
    all("nav button, .mail, .sign button, .again, .print, .shut, .roleDetail, .return").forEach((node) => {
      node.onclick = null;
    });
  };
}
