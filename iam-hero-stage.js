/* IAM hero stage: schematic-to-orb funnel (IAM-BRAND-DEVELOPER-GUIDE sections 3 to 6).
   A monochrome schematic plate shows the physical multi-vendor site. Telemetry arcs rise
   from asset hotspots into the Orchestration Orb (iam-orb.js, forked from the zgres memory
   orb), where every record sits in its asset-class sector and moves inward from Detect to
   Triage & Dispatch to Verify. All records are illustrative sample data.

   Usage:  IamHeroStage.mount(rootEl)  then  IamHeroStage.render(product)
   product = { id, name, base, accent, paper, clouds: [{hex}, {hex}, {hex}] }
   Needs iam-orb.js loaded first. */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SVGNS = "http://www.w3.org/2000/svg";
  const TOUR_MS = 6500;
  const STAGE_NAMES = ["Detect", "Triage", "Dispatch", "Verify"];
  const STATUS = [
    ["crit", "Fault detected"],
    ["warn", "SLA risk"],
    ["warn", "Dispatched"],
    ["ok", "Verified"],
  ];

  /* Guide 4.2 sector mappings and 5.x hotspot coordinate maps (percent of the 1344x756 plate).
     records: per sector, two Detect, two Triage & Dispatch, two Verify (locked) sample records. */
  const STAGES = {
    fathom: {
      plate: "assets/schematics/iam-fathom-port-terminal.png",
      alt: "Monochrome schematic of a container port terminal: ship-to-shore cranes over a berthed vessel, RTG crane yard, intermodal rail spur, and the truck gate.",
      title: "From quay crane fault to audit-ready proof.",
      sectors: [
        { id: "quay", label: "Quay Cranes" },
        { id: "rtg", label: "RTG Yard" },
        { id: "rail", label: "Intermodal Rail" },
        { id: "security", label: "Security (33 CFR 105)" },
        { id: "spend", label: "Spend Ledger" },
      ],
      pins: [
        { id: "fathom-quay", x: 31, y: 36, sector: "quay", stage: 1, asset: "STS-04", reading: "Spreader twistlock fault (PLC/OCR)",
          gloss: "A ship-to-shore crane's container lock reported a fault. IAM logs it the moment the crane's controller or camera system flags it." },
        { id: "fathom-rtg", x: 53, y: 52, sector: "rtg", stage: 2, asset: "RTG-12", reading: "Quote $6,707 flagged vs $320 historical fix",
          gloss: "A repair quote came in at about twenty times what this fix has cost before. IAM flags it before anyone approves the spend." },
        { id: "fathom-rail", x: 78, y: 76, sector: "rail", stage: 3, asset: "Spur B", reading: "SMS dispatch sent around vessel window",
          gloss: "The repair crew gets a text with a work window that avoids the next vessel call, so the fix does not stall the berth." },
        { id: "fathom-gate", x: 89, y: 83, sector: "security", stage: 4, asset: "Gate 2 Reader", reading: "After-photo + MARSEC L1 attested",
          gloss: "The gate reader repair closes with an after-photo and a security-level sign-off, ready for a Coast Guard audit." },
      ],
      records: {
        quay: ["STS-02 hoist brake temperature high", "STS-06 boom limit switch tripped", "STS-01 trolley rope inspection opened", "STS-03 spare spreader swapped in", "STS-05 hoist brake pads replaced, photo logged", "STS-01 rope inspection signed off"],
        rtg: ["RTG-07 tyre pressure low", "RTG-15 gantry travel motor alarm", "RTG-03 genset quote benchmarked", "RTG-09 PO held for second quote", "RTG-07 tyre replaced, after-photo logged", "RTG-11 hydraulic hose repair verified"],
        rail: ["Spur A switch heater offline", "RMG-2 trolley wheel wear flagged", "Railcar 44 brake test scheduled", "Spur B track crew dispatched", "Spur A heater restored, signed off", "RMG-2 wheel set replaced, verified"],
        security: ["Camera 14 feed dropped", "Fence line sensor tamper alert", "Perimeter walk route assigned", "Gate 1 reader vendor dispatched", "Fence line walk attested, MARSEC 1", "Camera 14 restored, audit record sealed"],
        spend: ["Invoice 5531 above benchmark", "Uncategorized spend flagged", "PO 2219 approved under benchmark", "WO 881 cost routed for approval", "WO 874 cost posted to ledger", "Q4 budget vs actual reconciled"],
      },
    },
    ev: {
      plate: "assets/schematics/iam-ev-charging-depot.png",
      alt: "Monochrome schematic of an EV charging depot: solar canopy over DC fast chargers, fenced battery storage, a service van bay, and a transformer substation pad.",
      title: "From connector fault to verified NEVI uptime.",
      sectors: [
        { id: "dcfc", label: "DCFC Dispensers" },
        { id: "solar", label: "Solar Canopy" },
        { id: "bess", label: "BESS Storage" },
        { id: "grid", label: "Grid / Transformer" },
        { id: "nevi", label: "NEVI Compliance" },
      ],
      pins: [
        { id: "ev-dcfc", x: 34, y: 52, sector: "dcfc", stage: 1, asset: "Bay 03", reading: "OCPP 2.0.1 ConnectorLockFailure",
          gloss: "A fast charger's connector lock failed. The charger reported it in the open OCPP language, so IAM reads it whatever the brand." },
        { id: "ev-bess", x: 55, y: 24, sector: "bess", stage: 2, asset: "Pack B", reading: "NEVI 97% uptime SLA buffer: 4.2 hrs",
          gloss: "The site has 4.2 hours of slack before it falls below the 97% uptime floor that NEVI funding requires." },
        { id: "ev-service", x: 65, y: 42, sector: "grid", stage: 3, asset: "Service Van #7", reading: "Auto-routed w/ breaker kit",
          gloss: "The nearest service van is routed automatically, carrying the breaker kit this fault calls for." },
        { id: "ev-xfmr", x: 80, y: 51, sector: "nevi", stage: 4, asset: "Substation Pad", reading: "Session restored, 98.6% verified",
          gloss: "Charging sessions are restored and uptime is verified at 98.6%, logged as compliance evidence." },
      ],
      records: {
        dcfc: ["Bay 07 cable cooling fault", "Bay 11 payment terminal offline", "Bay 02 OEM ticket opened", "Bay 05 firmware rollback queued", "Bay 07 cable replaced, test session passed", "Bay 11 terminal swap verified"],
        solar: ["Canopy string 3 output low", "Inverter B ground fault", "Panel wash scheduled", "Inverter B RMA routed to vendor", "String 3 restored, yield verified", "Canopy inspection photo logged"],
        bess: ["Pack A cell temperature spread high", "Pack C state-of-health drift", "Pack A thermal derate planned", "Pack C capacity test booked", "Pack A cooling fan replaced, verified", "Quarterly storage check signed off"],
        grid: ["Transformer oil temperature rising", "Utility demand peak warning", "Breaker kit staged on Van #3", "Utility outage ticket linked", "Transformer load test passed", "Breaker reset logged with photo"],
        nevi: ["Site uptime trending to 96.9%", "Reporting gap: Bay 09 sessions", "Uptime buffer recalculated", "State report draft prepared", "Monthly uptime report filed", "Bay 09 sessions reconciled"],
      },
    },
    home: {
      plate: "assets/schematics/iam-home-microgrid.png",
      alt: "Monochrome schematic of a two-storey home microgrid: rooftop solar arrays, a garage EV charger, wall-mounted home batteries, a smart meter, and a heat pump condenser.",
      title: "From a dimming array to a lender-ready health record.",
      sectors: [
        { id: "solar", label: "Rooftop Solar" },
        { id: "evse", label: "Garage EVSE" },
        { id: "batt", label: "Home Battery" },
        { id: "hvac", label: "Heat Pump HVAC" },
        { id: "meter", label: "Smart Meter" },
      ],
      pins: [
        { id: "home-solar", x: 57, y: 24, sector: "solar", stage: 1, asset: "Array 1", reading: "String inverter efficiency drop (-14%)",
          gloss: "One rooftop array is producing 14% less than expected, a sign the string inverter needs attention." },
        { id: "home-evse", x: 25, y: 63, sector: "evse", stage: 2, asset: "Wallbox", reading: "Off-peak tariff window shifted to 01:00",
          gloss: "The garage charger's schedule moves to the 01:00 off-peak window to keep the bill down while the system is serviced." },
        { id: "home-batt", x: 59, y: 72, sector: "batt", stage: 3, asset: "Dual Pack", reading: "92% SoC · Firmware sync scheduled",
          gloss: "The home battery sits at 92% charge; a firmware update is booked for a time it will not interrupt backup power." },
        { id: "home-hvac", x: 75, y: 70, sector: "hvac", stage: 4, asset: "Condenser", reading: "Filter & coil check logged w/ photo",
          gloss: "The heat pump's filter and coil check is logged with a photo, so the warranty and the lender both see proof of upkeep." },
      ],
      records: {
        solar: ["Array 2 shading loss detected", "Optimizer 14 offline", "Panel cleaning suggested", "Installer warranty claim drafted", "Optimizer 14 replaced, verified", "Annual production report sealed"],
        evse: ["Charger handshake retry loop", "Circuit load near limit", "Charging moved to off-peak", "Load-sharing rule applied", "Charger firmware updated, verified", "Monthly charging cost logged"],
        batt: ["Backup reserve below target", "Cell balancing drift", "Reserve raised before storm", "Installer remote check booked", "Balancing complete, verified", "Warranty health record sealed"],
        hvac: ["Condenser coil delta-T high", "Refrigerant pressure low", "Filter reminder sent", "HVAC technician visit booked", "Refrigerant recharge verified", "Seasonal tune-up logged with photo"],
        meter: ["Import spike at 18:00", "Meter data gap 02:00 to 03:00", "Tariff plan comparison run", "Utility data request sent", "Net-metering credit verified", "Monthly energy statement sealed"],
      },
    },
  };

  /* ---------- color helpers ---------- */
  const hexToRgb = (hex) => {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mix = (a, b, t) => {
    const x = hexToRgb(a);
    const y = hexToRgb(b);
    return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
  };
  const rgba = (hex, a) => `rgba(${hexToRgb(hex).join(",")},${a})`;

  /** Five sector colors sampled from the product's cloud stops and accent (guide 2.1). */
  function sectorPalette(p) {
    const c = p.clouds.map((x) => x.hex);
    return [c[0], c[1], c[2], mix(p.accent, "#FFFFFF", 0.3), mix(c[0], c[2], 0.5)];
  }

  /* ---------- state ---------- */
  let root = null;
  let els = {};
  let orb = null;
  let product = null;
  let stage = null;
  let theme = "dark";
  let activePin = null;
  let tourTimer = null;
  let touring = false;
  let aura = null;

  /* ---------- gas-cloud aura (guide section 6) ---------- */
  function mountAura(canvas) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = 1;
    let blobs = [];
    let focus = { x: 0.5, y: 0.22 }; // stage fractions; the orb centre by default
    let pull = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };
    let running = false;
    let visible = true;

    function build() {
      const pal = product.clouds.map((c) => c.hex);
      // Densest behind the orb so the color reads as emitted by the intelligence layer.
      const spec = [
        [0, 0, 0.3, 0.55, 23],
        [-0.16, 0.05, 0.24, 0.5, 29],
        [0.17, 0.04, 0.24, 0.48, 26],
        [0.0, -0.06, 0.18, 0.45, 33],
        [-0.3, 0.42, 0.26, 0.36, 31],
        [0.3, 0.5, 0.26, 0.35, 35],
      ];
      blobs = spec.map(([dx, dy, r, a, period], i) => ({
        dx,
        dy,
        r,
        a,
        period,
        col: pal[i % pal.length],
        ph: i * 1.7,
      }));
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw(performance.now());
    }

    function draw(now) {
      if (!w || !h || !blobs.length) return;
      const t = reduce ? 0 : now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      pull.x += (target.x - pull.x) * (reduce ? 1 : 0.025);
      pull.y += (target.y - pull.y) * (reduce ? 1 : 0.025);
      const light = theme === "light";
      const ox = focus.x * w;
      const oy = focus.y * h;
      for (const b of blobs) {
        const k = (Math.PI * 2) / b.period;
        const x = ox + b.dx * w + Math.sin(t * k + b.ph) * w * 0.04 + pull.x * (b.dy > 0.3 ? 0.35 : 0.6);
        const y = oy + b.dy * h + Math.cos(t * k * 0.8 + b.ph) * h * 0.03 + pull.y * (b.dy > 0.3 ? 0.35 : 0.6);
        const rad = b.r * Math.max(w, h) * (1 + 0.06 * Math.sin(t * k * 1.3 + b.ph));
        const a = b.a * (light ? 0.8 : 1);
        const g = ctx.createRadialGradient(x, y, rad * 0.04, x, y, rad);
        g.addColorStop(0, rgba(b.col, a));
        g.addColorStop(0.45, rgba(b.col, a * 0.42));
        g.addColorStop(1, rgba(b.col, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(now) {
      if (!visible || document.hidden) {
        running = false;
        return;
      }
      draw(now);
      requestAnimationFrame(loop);
    }
    function start() {
      if (reduce) return draw(0); // reduced motion: frame 1 only
      if (running) return;
      running = true;
      requestAnimationFrame(loop);
    }

    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) start();
    }).observe(canvas);
    document.addEventListener("visibilitychange", start);

    return {
      setProduct() {
        build();
        resize();
        start();
      },
      setFocus(fx, fy) {
        focus = { x: fx, y: fy };
      },
      /** Drift toward a point (stage px), or back home with null. */
      migrate(pt) {
        if (!pt) target = { x: 0, y: 0 };
        else target = { x: (pt.x - focus.x * w) * 0.35, y: (pt.y - focus.y * h) * 0.35 };
        if (reduce) draw(0);
      },
      redraw() {
        draw(reduce ? 0 : performance.now());
      },
    };
  }

  /* ---------- DOM ---------- */
  function el(tag, cls, attrs) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  }
  function svg(tag, attrs) {
    const n = document.createElementNS(SVGNS, tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  }

  function mount(rootEl) {
    root = rootEl;
    const stageEl = el("div", "hero-stage", { "data-theme": theme, role: "group", "aria-label": "Hero stage: schematic-to-orb telemetry funnel" });
    const auraCanvas = el("canvas", "stage-aura", { "aria-hidden": "true" });
    const chip = el("div", "stage-chip", { "aria-hidden": "true" });
    const orbZone = el("div", "stage-orb-zone");
    const orbCanvas = el("canvas", "stage-orb", {
      role: "img",
      "aria-label": "Orchestration Orb: telemetry records by asset class, moving inward from Detect to Verify",
    });
    orbZone.append(orbCanvas);
    const plateWrap = el("div", "stage-plate-wrap");
    const plate = el("img", "schematic-plate", { decoding: "async", width: "1344", height: "756" });
    const pins = el("div", "stage-pins");
    plateWrap.append(plate, pins);
    const arcs = svg("svg", { class: "stage-arcs", "aria-hidden": "true" });
    stageEl.append(auraCanvas, orbZone, plateWrap, arcs, chip);

    const dock = el("div", "stage-dock");
    const tabs = el("div", "dock-tabs", { role: "group", "aria-label": "Asset hotspots" });
    const card = el("div", "dock-card", { "aria-live": "polite" });
    dock.append(tabs, card);

    const tip = el("div", "orb-tip hidden");
    document.body.append(tip);

    root.replaceChildren(stageEl, dock);
    els = { stageEl, auraCanvas, chip, orbCanvas, plate, pins, arcs, tabs, card };

    aura = mountAura(auraCanvas);
    orb = new window.MemoryOrb(orbCanvas, {
      tip,
      onSelect: (id) => {
        stopTour();
        const pin = stage && stage.pins.find((p) => p.id === id);
        if (pin) activate(pin, true);
        else showRecord(id);
      },
    });

    new ResizeObserver(() => requestAnimationFrame(layoutArcs)).observe(stageEl);
    plate.addEventListener("load", () => requestAnimationFrame(layoutArcs));
    // Any direct interaction stops the guided tour.
    for (const n of [stageEl, dock]) {
      n.addEventListener("pointerdown", stopTour);
      n.addEventListener("keydown", stopTour);
    }
  }

  /* ---------- render a product ---------- */
  function orderSectors(st) {
    // Pinned sectors clockwise from upper right, by pin x descending, so arcs reach the
    // orb from below and outside instead of crossing it; unpinned sectors take the top left.
    const pinned = [...st.pins].sort((a, b) => b.x - a.x).map((p) => p.sector);
    const rest = st.sectors.map((s) => s.id).filter((id) => !pinned.includes(id));
    return [...pinned, ...rest].map((id) => st.sectors.find((s) => s.id === id));
  }

  function buildData(st, palette) {
    const nodes = [];
    const edges = [];
    const now = Date.now();
    st.sectors.forEach((s) => {
      const titles = st.records[s.id] || [];
      const ids = titles.map((title, i) => {
        const id = `${s.id}-${i}`;
        const tier = i < 2 ? "perimeter" : i < 4 ? "active" : "core";
        nodes.push({
          id,
          title,
          sector: s.id,
          tags: [s.label],
          ring_tier: tier,
          mutability: tier === "core" ? "immutable" : "mutable",
          touch_count: 1 + ((i * 7 + s.id.length * 3) % 9),
          mention_count: tier === "core" ? 3 : 0,
          last_touched_at: tier === "perimeter" ? new Date(now - (i + 1) * 3600e3).toISOString() : null,
        });
        return id;
      });
      // Lifecycle lineage inside a sector: detect -> triage/dispatch -> verify.
      if (ids.length >= 6) {
        edges.push({ source_node_id: ids[0], target_node_id: ids[2], hebbian_weight: 0.5 });
        edges.push({ source_node_id: ids[2], target_node_id: ids[4], hebbian_weight: 0.7 });
        edges.push({ source_node_id: ids[1], target_node_id: ids[3], hebbian_weight: 0.4 });
        edges.push({ source_node_id: ids[3], target_node_id: ids[5], hebbian_weight: 0.6 });
      }
    });
    // Cross-vendor links: every sector's verified work feeds the compliance / ledger sector.
    const hub = st.sectors[st.sectors.length - 1].id;
    st.sectors.slice(0, -1).forEach((s) => {
      edges.push({ source_node_id: `${s.id}-4`, target_node_id: `${hub}-5`, hebbian_weight: 0.3 });
    });
    return { nodes, edges, palette };
  }

  function render(p) {
    product = p;
    stage = STAGES[p.id] || null;
    stopTour();
    activePin = null;
    if (!root || !stage) return;

    const palette = sectorPalette(p);
    const ordered = orderSectors(stage);
    const colorOf = new Map(stage.sectors.map((s, i) => [s.id, palette[i]]));
    stage.colorOf = colorOf;
    const sectors = ordered.map((s) => ({ id: s.id, label: s.label, full: s.label, color: colorOf.get(s.id) }));

    root.style.setProperty("--stage-base", p.base);
    els.plate.src = stage.plate;
    els.plate.alt = stage.alt;
    els.chip.replaceChildren(
      ...[`${p.name} · hero stage`, "Illustrative telemetry"].map((t) => {
        const s = document.createElement("span");
        s.textContent = t;
        return s;
      }),
    );

    // Pins (z 4) and dock tabs share one activate().
    els.pins.replaceChildren();
    els.tabs.replaceChildren();
    for (const pin of stage.pins) {
      const color = colorOf.get(pin.sector);
      const sectorLabel = stage.sectors.find((s) => s.id === pin.sector).label;
      const b = el("button", `stage-pin${pin.x > 70 ? " flip" : ""}`, {
        type: "button",
        "aria-pressed": "false",
        "aria-label": `${pin.asset}, ${sectorLabel}: ${STAGE_NAMES[pin.stage - 1]}`,
        "data-pin": pin.id,
      });
      b.style.left = `${pin.x}%`;
      b.style.top = `${pin.y}%`;
      b.style.setProperty("--pin-color", color);
      b.textContent = String(pin.stage);
      const lab = el("span", "pin-label");
      lab.textContent = `${pin.asset} · ${sectorLabel}`;
      b.append(lab);
      b.addEventListener("click", () => {
        stopTour();
        activate(pin, true);
      });
      els.pins.append(b);

      const t = el("button", "dock-tab", { type: "button", "aria-pressed": "false", "data-pin": pin.id });
      t.style.setProperty("--pin-color", color);
      const dot = el("span", "dot");
      const txt = document.createElement("span");
      txt.textContent = `${pin.stage}. ${STAGE_NAMES[pin.stage - 1]} · ${pin.asset}`;
      t.append(dot, txt);
      t.addEventListener("click", () => {
        stopTour();
        activate(pin, true);
      });
      els.tabs.append(t);
    }

    orb.fixedSectors = sectors;
    applyOrbTheme();
    orb.setHighlight(null);
    orb.select(null);
    const data = buildData(stage);
    orb.setData(data.nodes, data.edges);
    aura.setProduct();

    requestAnimationFrame(() => {
      layoutArcs();
      activate(stage.pins[0], false);
      if (!reduce) startTour();
    });
  }

  function applyOrbTheme() {
    if (!orb || !product) return;
    const b = product.base;
    const light = theme === "light";
    orb.setTheme({
      sphere: [rgba(mix(b, "#FFFFFF", 0.3), light ? 0.82 : 0.7), rgba(b, light ? 0.78 : 0.6), rgba(mix(b, "#000000", 0.4), light ? 0.55 : 0.25)],
      label: light ? "#222222" : "#E8EEF7",
      guide: hexToRgb(product.clouds[0].hex).join(","),
      panel: rgba(b, 0.92),
      font: "'Plus Jakarta Sans', -apple-system, 'Segoe UI', sans-serif",
    });
  }

  function setTheme(next) {
    theme = next === "light" ? "light" : "dark";
    if (!els.stageEl) return;
    els.stageEl.dataset.theme = theme;
    applyOrbTheme();
    layoutArcs();
    aura.redraw();
  }

  /* ---------- arcs (guide 4.3) ---------- */
  function pinCenter(pinId) {
    const b = els.pins.querySelector(`[data-pin="${pinId}"]`);
    if (!b) return null;
    const sr = els.stageEl.getBoundingClientRect();
    const r = b.getBoundingClientRect();
    return { x: r.left + r.width / 2 - sr.left, y: r.top + r.height / 2 - sr.top };
  }

  function arcPath(pin) {
    const P = pinCenter(pin.id);
    const rp = orb.rimPoint(pin.sector, 1.04);
    if (!P || !rp) return null;
    const sr = els.stageEl.getBoundingClientRect();
    const cr = els.orbCanvas.getBoundingClientRect();
    const T = { x: cr.left - sr.left + rp.x, y: cr.top - sr.top + rp.y };
    const dx = Math.cos(rp.a);
    const dy = Math.sin(rp.a);
    const rise = Math.max(60, (P.y - T.y) * 0.5);
    const c1 = { x: P.x, y: P.y - rise };
    const c2 = { x: T.x + dx * rp.R * 0.7, y: T.y + dy * rp.R * 0.7 };
    return { d: `M${P.x.toFixed(1)},${P.y.toFixed(1)} C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${T.x.toFixed(1)},${T.y.toFixed(1)}`, P, T };
  }

  function layoutArcs() {
    if (!stage || !orb || !orb.geo) return;
    const sr = els.stageEl.getBoundingClientRect();
    els.arcs.setAttribute("viewBox", `0 0 ${sr.width} ${sr.height}`);
    els.arcs.replaceChildren();
    const light = theme === "light";
    // Idle: 2 to 3 subtle dashed arcs from the active-equipment hotspots.
    const idle = svg("g");
    stage.pins.slice(0, 3).forEach((pin) => {
      if (activePin && pin.id === activePin.id) return;
      const a = arcPath(pin);
      if (!a) return;
      idle.append(svg("path", { d: a.d, class: "arc-idle", stroke: light ? "rgba(17,17,17,0.55)" : stage.colorOf.get(pin.sector) }));
    });
    els.arcs.append(idle);
    if (activePin) drawActive(activePin, false);
  }

  function drawActive(pin, animate) {
    const a = arcPath(pin);
    if (!a) return;
    const color = theme === "light" ? product.accent : stage.colorOf.get(pin.sector);
    const g = svg("g", { "data-active": pin.id });
    const glow = svg("path", { d: a.d, class: "arc-glow", stroke: color, pathLength: "100" });
    const flow = svg("path", { d: a.d, class: "arc-flow", stroke: theme === "light" ? product.accent : "#FFFFFF" });
    const end = svg("circle", { cx: a.T.x, cy: a.T.y, r: 4.5, fill: color, class: "arc-end" });
    g.append(glow, flow, end);
    els.arcs.append(g);
    const finish = () => [glow, flow, end].forEach((n) => n.classList.add("drawn"));
    if (animate && !reduce) requestAnimationFrame(() => requestAnimationFrame(finish));
    else finish();
  }

  /* ---------- activation ---------- */
  function activate(pin, fromUser) {
    if (!pin || !stage) return;
    activePin = pin;
    for (const b of els.pins.querySelectorAll(".stage-pin")) b.setAttribute("aria-pressed", String(b.dataset.pin === pin.id));
    for (const b of els.tabs.querySelectorAll(".dock-tab")) b.setAttribute("aria-pressed", String(b.dataset.pin === pin.id));
    const old = els.arcs.querySelector("[data-active]");
    if (old) old.remove();
    layoutArcs();
    const fresh = els.arcs.querySelector("[data-active]");
    if (fresh) fresh.remove();
    drawActive(pin, true);
    orb.setHighlight(pin.sector);
    orb.ingest({
      id: pin.id,
      title: `${pin.asset} · ${pin.reading}`,
      sector: pin.sector,
      tags: [pin.sector],
      ring_tier: "core",
      mutability: "immutable",
      touch_count: 8,
      mention_count: 4,
    });
    const P = pinCenter(pin.id);
    aura.migrate(P);
    renderDock(pin);
    if (fromUser) {
      const tab = els.tabs.querySelector(`[data-pin="${pin.id}"]`);
      if (tab && tab.scrollIntoView) tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  function dockFrame(color, sectorLabel, ringText) {
    const meta = el("div", "dock-meta");
    const sw = el("span", "swatch");
    sw.style.background = color;
    const sl = document.createElement("span");
    sl.textContent = sectorLabel;
    const rl = document.createElement("span");
    rl.textContent = `· ${ringText}`;
    meta.append(sw, sl, rl);
    return meta;
  }

  function stepsFor(stageNum, status) {
    const right = el("div");
    const st = el("span", `dock-status ${status[0]}`);
    st.textContent = status[1];
    const steps = el("div", "dock-steps");
    STAGE_NAMES.forEach((name, i) => {
      const n = i + 1;
      const row = el("div", `dock-step${n < stageNum ? " done" : n === stageNum ? " now" : ""}`);
      const b = document.createElement("b");
      b.textContent = String(n);
      const t = document.createElement("span");
      t.textContent = `${name}${n === 4 ? " · locked proof" : ""}`;
      row.append(b, t);
      steps.append(row);
    });
    right.append(st, steps);
    return right;
  }

  function renderDock(pin) {
    const s = stage.sectors.find((x) => x.id === pin.sector);
    const left = el("div");
    left.append(dockFrame(stage.colorOf.get(pin.sector), s.label, `Stage ${pin.stage}: ${STAGE_NAMES[pin.stage - 1]}`));
    const asset = el("div", "dock-asset");
    asset.textContent = pin.asset;
    const reading = el("div", "dock-reading");
    reading.textContent = pin.reading;
    const gloss = el("p", "gloss-bar");
    gloss.textContent = pin.gloss;
    left.append(asset, reading, gloss);
    els.card.replaceChildren(left, stepsFor(pin.stage, STATUS[pin.stage - 1]));
  }

  /** A plain orb record (not a hotspot): same dock, stage inferred from its ring. */
  function showRecord(id) {
    const p = orb.byId.get(id);
    if (!p) return;
    orb.select(id);
    const n = p.n;
    const s = stage.sectors.find((x) => x.id === n.sector);
    const stageNum = n.ring_tier === "core" ? 4 : n.ring_tier === "active" ? (Number(id.split("-").pop()) % 2 ? 3 : 2) : 1;
    orb.setHighlight(n.sector);
    for (const b of els.pins.querySelectorAll(".stage-pin")) b.setAttribute("aria-pressed", "false");
    for (const b of els.tabs.querySelectorAll(".dock-tab")) b.setAttribute("aria-pressed", "false");
    activePin = null;
    layoutArcs();
    aura.migrate(null);
    const left = el("div");
    left.append(dockFrame(stage.colorOf.get(n.sector), s ? s.label : "", `Orb record · ${STAGE_NAMES[stageNum - 1]}`));
    const asset = el("div", "dock-asset");
    asset.textContent = n.title;
    const gloss = el("p", "gloss-bar");
    gloss.textContent =
      stageNum === 4
        ? "A verified record in the core ring: the work is closed and its proof is locked, so it can be cited in an audit or a lender review."
        : stageNum === 1
          ? "A raw reading on the exterior ring: detected but not yet checked against history, cost, or a work order."
          : "A record in the connective ring: IAM is benchmarking it, gating the spend, or routing a technician.";
    left.append(asset, gloss);
    els.card.replaceChildren(left, stepsFor(stageNum, STATUS[stageNum - 1]));
  }

  /* ---------- guided tour ---------- */
  function startTour() {
    if (reduce || !stage) return;
    touring = true;
    clearInterval(tourTimer);
    tourTimer = setInterval(() => {
      if (!touring || !stage) return;
      const i = activePin ? stage.pins.findIndex((p) => p.id === activePin.id) : -1;
      activate(stage.pins[(i + 1) % stage.pins.length], false);
    }, TOUR_MS);
    dispatchTour();
  }
  function stopTour() {
    if (!touring) return;
    touring = false;
    clearInterval(tourTimer);
    dispatchTour();
  }
  function dispatchTour() {
    if (root) root.dispatchEvent(new CustomEvent("stagetour", { detail: { touring } }));
  }

  window.IamHeroStage = {
    STAGES,
    mount,
    render,
    setTheme,
    startTour,
    stopTour,
    isTouring: () => touring,
    hasStage: (id) => !!STAGES[id],
  };
})();
