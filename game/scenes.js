/* story, interlude, and epilogue scenes */
(function (W) {
  "use strict";

  function gradRect(ctx, x, y, w, h, stops) {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }

  function drawStar(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? r : r * 0.35;
      const sx = x + Math.cos(a) * rad;
      const sy = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawHeart(ctx, x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color || "#e11d48";
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.45, -size * 0.55, -size * 1.15, 0, -size * 0.4);
    ctx.bezierCurveTo(size * 0.55, -size * 1.15, size, -size * 0.45, 0, size * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawMarigoldGarland(ctx, x1, y1, x2, y2, sag, count) {
    const n = count || 11;
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const gx = x1 + (x2 - x1) * u;
      const gy = y1 + (y2 - y1) * u + Math.sin(u * Math.PI) * sag;
      ctx.fillStyle = i % 3 === 0 ? "#16a34a" : (i % 2 === 0 ? "#facc15" : "#f97316");
      ctx.beginPath(); ctx.arc(gx, gy, i % 3 === 0 ? 4 : 6, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawFairyLights(ctx, x1, y1, x2, y2, sag, count, t) {
    ctx.strokeStyle = "rgba(255, 240, 180, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + sag * 1.7, x2, y2);
    ctx.stroke();
    for (let i = 0; i <= count; i++) {
      const u = i / count;
      const lx = x1 + (x2 - x1) * u;
      const ly = y1 + (y2 - y1) * u + Math.sin(u * Math.PI) * sag;
      const glow = 0.55 + 0.45 * Math.sin(t * 0.1 + i * 1.1);
      ctx.fillStyle = "rgba(254, 240, 138, " + (0.28 * glow).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(lx, ly, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = i % 2 ? "#fef08a" : "#facc15";
      ctx.beginPath(); ctx.arc(lx, ly, 3.6, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawPalm(ctx, x, gy, height, flip, t, silhouette) {
    const sway = Math.sin(t * 0.035 + x * 0.03) * 4;
    const dir = flip ? -1 : 1;
    const topX = x + dir * 16 + sway;
    const topY = gy - height;
    ctx.strokeStyle = silhouette ? "#1f1224" : "#6d4222";
    ctx.lineWidth = 8; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.quadraticCurveTo(x + dir * 4, gy - height * 0.55, topX, topY);
    ctx.stroke();

    ctx.strokeStyle = silhouette ? "#1a1020" : "#15803d";
    ctx.lineWidth = 4.5;
    for (let a = -2; a <= 2; a++) {
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(topX + a * 20, topY - 24, topX + a * 36, topY - 4 + Math.abs(a) * 6);
      ctx.stroke();
    }
  }

  function drawSignBoard(ctx, cx, y, text, bg, fg) {
    const { roundRect } = W.Renderer;
    ctx.save();
    ctx.font = "bold 11.5px Jost, sans-serif";
    const w = Math.max(120, ctx.measureText(text).width + 24);
    ctx.fillStyle = bg || "#14532d";
    roundRect(ctx, cx - w / 2, y - 13, w, 25, 6);
    ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = fg || "#fff";
    ctx.textAlign = "center";
    ctx.fillText(text, cx, y + 3.5);
    ctx.restore();
  }

  // doctor coat + stethoscope
  function drawDoctorChar(ctx, x, y, who, scale, sitting, walkPhase, flip, t) {
    W.Renderer.drawMiniChar(ctx, x, y, who, scale, sitting, walkPhase, flip, "kasavu");
    // stethoscope
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -scale : scale, scale);
    const neckY = sitting ? -31 : -45;
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, neckY + 4, 8, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath(); ctx.arc(5, neckY + 13, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
  }

  function drawFadeIn(ctx, t) {
    if (t < 14) {
      ctx.fillStyle = "rgba(44, 6, 13, " + (1 - t / 14).toFixed(2) + ")";
      ctx.fillRect(0, 0, W.DIMS.W, W.DIMS.H);
    }
  }

  
  function drawPrologueScene(ctx, sceneName, t) {
    const CW = W.DIMS.W, CH = W.DIMS.H, G = W.DIMS.G;
    const { px, roundRect, drawMiniChar } = W.Renderer;
    const cx = CW / 2;
    const gy = G + 4;

    if (sceneName === "mes") {
      // mes canteen
      gradRect(ctx, 0, 0, CW, gy, [[0, "#60a5fa"], [0.55, "#bae6fd"], [1, "#fef3c7"]]);
      // Warm morning sunbeams
      ctx.fillStyle = "rgba(254, 240, 138, 0.28)";
      ctx.beginPath(); ctx.arc(CW - 52, 54, 42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(CW - 52, 54, 22, 0, Math.PI * 2); ctx.fill();

      // Campus lawns & swaying palms
      ctx.fillStyle = "#4d7c0f";
      ctx.beginPath(); ctx.arc(80, gy, 140, Math.PI, 0); ctx.arc(CW - 60, gy, 130, Math.PI, 0); ctx.fill();
      drawPalm(ctx, 26, gy - 8, 128, false, t, false);
      drawPalm(ctx, CW - 26, gy - 8, 122, true, t, false);
      px(ctx, 0, gy - 6, CW, CH - gy + 6, "#d6b888");
      px(ctx, 0, gy - 12, CW, 8, "#22c55e");

      // Grand MES Entrance Archway
      px(ctx, 18, gy - 235, 22, 232, "#f3e4c3");
      px(ctx, CW - 40, gy - 235, 22, 232, "#f3e4c3");
      ctx.fillStyle = "#e8d5ae";
      roundRect(ctx, 10, gy - 266, CW - 20, 38, 6); ctx.fill();
      ctx.strokeStyle = "#a87b24"; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = "#5e101c"; ctx.font = "bold 12px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText("MES ACADEMY OF MEDICAL SCIENCES", cx, gy - 243);
      drawSignBoard(ctx, cx, gy - 284, "PERINTHALMANNA · MALAPPURAM", "#14532d");

      // canteen
      px(ctx, cx - 124, gy - 178, 248, 144, "#fff8eb");
      ctx.strokeStyle = "#d9c29c"; ctx.lineWidth = 2; ctx.strokeRect(cx - 124, gy - 178, 248, 144);
      // Clay tiled Kerala roof
      ctx.fillStyle = "#9a3412";
      ctx.beginPath(); ctx.moveTo(cx - 142, gy - 175); ctx.lineTo(cx, gy - 216); ctx.lineTo(cx + 142, gy - 175); ctx.closePath(); ctx.fill();
      // Striped canteen awning
      for (let i = 0; i < 10; i++) {
        px(ctx, cx - 124 + i * 24.8, gy - 176, 25, 20, i % 2 ? "#fff" : "#dc2626");
      }
      ctx.fillStyle = "#5e101c"; ctx.font = "bold 14px monospace";
      ctx.fillText("COLLEGE CANTEEN", cx, gy - 138);
      // Hanging chalkboard menu
      px(ctx, cx - 64, gy - 128, 128, 24, "#1e293b");
      ctx.fillStyle = "#fef08a"; ctx.font = "9.5px monospace";
      ctx.fillText("CHAI ₹10 · PAZHAM PORI", cx, gy - 113);

      // Wooden canteen table & benches
      px(ctx, cx - 96, gy - 46, 192, 12, "#8a5a2b");
      px(ctx, cx - 82, gy - 34, 10, 36, "#6d431f");
      px(ctx, cx + 72, gy - 34, 10, 36, "#6d431f");

      // couple at table
      const chatBob = Math.sin(t * 0.14) * 2.5;
      drawDoctorChar(ctx, cx - 68, gy - 32 + chatBob, "Megha", 1.0, true, t * 0.1, false, t);
      drawDoctorChar(ctx, cx + 68, gy - 32 - chatBob, "Afzal", 1.0, true, t * 0.1, true, t);

      // chai & books
      [-26, 26].forEach(function (dx, idx) {
        const lift = idx === 1 ? Math.max(0, Math.sin(t * 0.08)) * 7 : 0;
        px(ctx, cx + dx - 10, gy - 64 - lift, 20, 17, "#fff");
        ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.6; ctx.strokeRect(cx + dx - 10, gy - 64 - lift, 20, 17);
        px(ctx, cx + dx - 9, gy - 58 - lift, 18, 10, "#b45309");
        // Rising curls of steam
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)"; ctx.lineWidth = 1.8;
        for (let s = -1; s <= 1; s += 2) {
          const w = Math.sin(t * 0.12 + dx + s) * 4;
          ctx.beginPath();
          ctx.moveTo(cx + dx + s * 4, gy - 68 - lift);
          ctx.quadraticCurveTo(cx + dx + s * 4 + w, gy - 80 - lift, cx + dx + s * 4 - w * 0.6, gy - 92 - lift);
          ctx.stroke();
        }
      });
      px(ctx, cx - 56, gy - 54, 34, 8, "#1d4ed8");
      px(ctx, cx + 22, gy - 54, 34, 8, "#991b1b");

      // Rising hearts between them
      for (let i = 0; i < 3; i++) {
        const p = ((t * 0.8 + i * 32) % 96) / 96;
        ctx.globalAlpha = Math.sin(p * Math.PI);
        drawHeart(ctx, cx + Math.sin(t * 0.06 + i * 2) * 14, gy - 74 - p * 68, 9 - p * 3, "#e11d48");
      }
      ctx.globalAlpha = 1;

    } else if (sceneName === "ward") {
      // hospital ward
      gradRect(ctx, 0, 0, CW, gy, [[0, "#e0f2fe"], [0.55, "#f0fdfa"], [1, "#ccfbf1"]]);
      px(ctx, 0, gy - 90, CW, 90, "#99f6e4");
      px(ctx, 0, gy - 92, CW, 5, "#0d9488");
      px(ctx, 0, gy - 4, CW, CH - gy + 4, "#cbd5e1");

      // Hospital banner
      px(ctx, 0, 0, CW, 40, "#1e3a5f");
      ctx.fillStyle = "#fff"; ctx.font = "bold 14px Jost, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🏥  MES HOSPITAL · WARD ROUNDS", cx, 25);

      // Sunlit ward window showing green palms outside
      ctx.fillStyle = "#7dd3fc"; roundRect(ctx, cx - 52, 56, 104, 72, 6); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 56); ctx.lineTo(cx, 128); ctx.moveTo(cx - 52, 92); ctx.lineTo(cx + 52, 92); ctx.stroke();

      // Patient beds + IV poles
      [22, CW - 102].forEach(function (bx) {
        px(ctx, bx, gy - 54, 80, 14, "#fff");
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5; ctx.strokeRect(bx, gy - 54, 80, 14);
        px(ctx, bx + 6, gy - 66, 20, 12, "#f2b183");
        px(ctx, bx + 26, gy - 64, 46, 11, "#60a5fa");
        px(ctx, bx + 6, gy - 40, 6, 40, "#64748b"); px(ctx, bx + 68, gy - 40, 6, 40, "#64748b");
      });

      // ecg monitor
      ctx.fillStyle = "#0f172a"; roundRect(ctx, cx - 58, gy - 208, 116, 56, 8); ctx.fill();
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = (Math.floor(t / 15) % 2) ? "#22c55e" : "#14532d";
      ctx.beginPath(); ctx.arc(cx + 46, gy - 196, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 9px monospace"; ctx.textAlign = "left";
      ctx.fillText("HR 78 ♥", cx - 50, gy - 193);

      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.2; ctx.beginPath();
      const ecgPhase = (t * 2.2) % 100;
      for (let x = 0; x < 100; x += 2.5) {
        const d = Math.abs(((x - ecgPhase + 100) % 100) - 50);
        const spike = d < 2.5 ? -18 : (d < 5.5 ? 7 : (d < 9 ? -4 : 0));
        const yy = gy - 172 + spike;
        if (x === 0) ctx.moveTo(cx - 50 + x, yy); else ctx.lineTo(cx - 50 + x, yy);
      }
      ctx.stroke();

      // ward rounds
      const sway = Math.sin(t * 0.08) * 6;
      drawDoctorChar(ctx, cx - 36 + sway, gy + 2, "Megha", 1.18, false, t * 0.16, false, t);
      drawDoctorChar(ctx, cx + 36 + sway, gy + 2, "Afzal", 1.18, false, t * 0.16, true, t);

      // pulsing heart
      const hScale = 1 + Math.abs(Math.sin(t * 0.12)) * 0.25;
      drawHeart(ctx, cx + sway, gy - 116, 13 * hScale, "#f43f5e");
      ctx.fillStyle = "#5e101c"; ctx.font = "italic bold 20px 'Cormorant Garamond', Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText("“One day at a time...”", cx, Math.max(150, gy - 230));

    } else if (sceneName === "beach") {
      // ponnani beach
      const horizonY = gy - 108;
      gradRect(ctx, 0, 0, CW, horizonY, [
        [0, "#1e1b4b"], [0.35, "#7c2d12"], [0.7, "#f97316"], [1, "#fde68a"]
      ]);

      // Radiant setting sun + glowing halo
      ctx.fillStyle = "rgba(254, 240, 138, 0.24)";
      ctx.beginPath(); ctx.arc(cx, horizonY - 12, 66, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(cx, horizonY - 12, 34, 0, Math.PI * 2); ctx.fill();

      // Shimmering Arabian Sea + golden sun reflection
      gradRect(ctx, 0, horizonY, CW, 56, [[0, "#0369a1"], [1, "#0284c7"]]);
      for (let i = 0; i < 9; i++) {
        const w = 52 - i * 4 + Math.sin(t * 0.12 + i) * 7;
        ctx.fillStyle = "rgba(254, 240, 138, " + (0.65 - i * 0.05).toFixed(2) + ")";
        ctx.fillRect(cx - w / 2, horizonY + 4 + i * 5.5, w, 2.8);
      }
      // Animated rolling white sea foam
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      for (let i = 0; i < 7; i++) {
        const fx = ((i * 68 + t * 0.6) % (CW + 40)) - 20;
        const fy = horizonY + 46 + Math.sin(t * 0.08 + i) * 4;
        ctx.beginPath(); ctx.ellipse(fx, fy, 26, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      }

      // Warm golden beach sand
      gradRect(ctx, 0, horizonY + 50, CW, CH - (horizonY + 50), [[0, "#fde68a"], [1, "#eab308"]]);

      // Swaying silhouette coconut palms
      drawPalm(ctx, 18, gy + 12, 190, false, t, true);
      drawPalm(ctx, CW - 18, gy + 12, 185, true, t, true);

      // Flower petals scattered across the sand
      for (let i = 0; i < 14; i++) {
        ctx.fillStyle = ["#f43f5e", "#facc15", "#ec4899", "#fb923c"][i % 4];
        ctx.beginPath(); ctx.arc(30 + i * 28, gy - 4 + (i % 3) * 10, 4, 0, Math.PI * 2); ctx.fill();
      }

      drawSignBoard(ctx, cx, 32, "🌅  PONNANI BEACH", "#7c2d12");

      // proposal
      drawMiniChar(ctx, cx - 54, gy + 6, "Megha", 1.15, false, t * 0.05, false, "nikkah");
      drawMiniChar(ctx, cx + 56, gy + 22, "Afzal", 1.0, true, t * 0.05, true, "nikkah");

      // ring box
      const boxY = gy - 46 + Math.sin(t * 0.12) * 3;
      px(ctx, cx + 4, boxY, 16, 12, "#5e101c");
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.5; ctx.strokeRect(cx + 4, boxY, 16, 12);
      ctx.font = "22px serif"; ctx.textAlign = "center";
      ctx.fillText("💍", cx + 12, boxY - 2);
      const glint = 6 + Math.abs(Math.sin(t * 0.2)) * 7;
      drawStar(ctx, cx + 12, boxY - 14, glint, "#fef08a");

      // Floating love hearts & sparkles
      for (let i = 0; i < 4; i++) {
        const p = ((t * 0.7 + i * 28) % 112) / 112;
        ctx.globalAlpha = Math.sin(p * Math.PI);
        drawHeart(ctx, cx - 4 + Math.sin(t * 0.05 + i) * 18, gy - 90 - p * 85, 11 - p * 3, "#f43f5e");
      }
      ctx.globalAlpha = 1;

    } else {
      // malampuzha dam
      gradRect(ctx, 0, 0, CW, gy, [[0, "#38bdf8"], [0.6, "#bae6fd"], [1, "#fef3c7"]]);

      // ropeway
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 74); ctx.lineTo(CW, 108); ctx.stroke();
      for (let i = 0; i < 3; i++) {
        const gx = ((t * 0.7 + i * 150) % (CW + 60)) - 30;
        const gy2 = 74 + (gx / CW) * 34;
        px(ctx, gx, gy2, 22, 18, ["#dc2626", "#facc15", "#2563eb"][i]);
        px(ctx, gx + 4, gy2 + 4, 14, 9, "#bae6fd");
      }

      // Western Ghats hills behind dam
      ctx.fillStyle = "#3f6212";
      ctx.beginPath(); ctx.arc(cx - 120, gy - 110, 130, Math.PI, 0); ctx.arc(cx + 120, gy - 102, 125, Math.PI, 0); ctx.fill();

      // Dam reservoir & masonry wall
      px(ctx, 20, gy - 144, CW - 40, 22, "#94a3b8");
      px(ctx, 20, gy - 122, CW - 40, 86, "#64748b");
      // spillways
      for (let i = 0; i < 4; i++) {
        const sx = 54 + i * 94;
        ctx.fillStyle = "#e0f2fe";
        ctx.beginPath(); ctx.moveTo(sx, gy - 112); ctx.lineTo(sx + 30, gy - 112); ctx.lineTo(sx + 40, gy - 32); ctx.lineTo(sx - 10, gy - 32); ctx.fill();
        // Flowing foam streaks
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
        for (let f = 0; f < 3; f++) {
          const fy = gy - 108 + ((t * 3 + f * 26 + i * 11) % 72);
          ctx.beginPath(); ctx.moveTo(sx + 6 + f * 8, fy); ctx.lineTo(sx + 6 + f * 8, fy + 10); ctx.stroke();
        }
      }
      ctx.fillStyle = "#0284c7"; ctx.fillRect(0, gy - 36, CW, 42);
      px(ctx, 0, gy + 4, CW, CH - gy, "#3a3f4b");

      drawSignBoard(ctx, cx, gy - 166, "MALAMPUZHA DAM · PALAKKAD", "#14532d");

      // late reaction
      const jitter = Math.sin(t * 0.65) * 2.5;
      drawMiniChar(ctx, cx - 48, gy + 6, "Megha", 1.1, false, t * 0.35, false, "kasavu");
      drawMiniChar(ctx, cx + 48, gy + 6, "Afzal", 1.1, false, t * 0.35, true, "kasavu");

      // alarm clock
      const cY = gy - 110;
      ctx.strokeStyle = "rgba(220, 38, 38, 0.7)"; ctx.lineWidth = 2.5;
      const ring = ((t * 0.6) % 16);
      ctx.beginPath(); ctx.arc(cx, cY, 22 + ring, 0, Math.PI * 2); ctx.stroke();
      ctx.font = "38px serif"; ctx.textAlign = "center";
      ctx.fillText("⏰", cx + jitter, cY + 13);

      // Comic sweat drops & headline
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath(); ctx.arc(cx - 72, gy - 72 + (t % 18), 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 72, gy - 72 + ((t + 9) % 18), 3.5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#5e101c"; ctx.font = "bold 22px Georgia, serif";
      ctx.fillText("WE’RE LATE FOR THE WEDDING!", cx, Math.max(52, gy - 208));
    }

    drawFadeIn(ctx, t);
  }

  
  function drawInterludeScene(ctx, sceneName, t) {
    const CW = W.DIMS.W, CH = W.DIMS.H, G = W.DIMS.G;
    const { px, roundRect, drawMiniChar } = W.Renderer;
    const cx = CW / 2;
    const gy = G + 4;

    if (sceneName === "kasavu_party") {
      // kasavu night
      gradRect(ctx, 0, 0, CW, gy, [[0, "#090d24"], [0.6, "#1e1b4b"], [1, "#312e81"]]);
      for (let i = 0; i < 48; i++) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.05 + i));
        ctx.fillStyle = "rgba(254, 249, 195, " + a.toFixed(2) + ")";
        ctx.fillRect((i * 83) % CW, (i * 53) % Math.max(120, gy - 140), i % 4 === 0 ? 3 : 2, i % 4 === 0 ? 3 : 2);
      }
      // Glowing crescent moon
      ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(CW - 52, 52, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#090d24"; ctx.beginPath(); ctx.arc(CW - 44, 46, 15, 0, Math.PI * 2); ctx.fill();

      // garlands & lights
      drawFairyLights(ctx, 10, 74, CW - 10, 74, 28, 12, t);
      drawMarigoldGarland(ctx, 16, 108, CW - 16, 108, 20, 14);

      // lamps
      px(ctx, 0, gy - 4, CW, CH - gy + 4, "#3b1d2e");
      [34, CW - 34].forEach(function (lx) {
        px(ctx, lx - 3, gy - 64, 6, 62, "#d97706");
        px(ctx, lx - 12, gy - 6, 24, 6, "#b45309");
        px(ctx, lx - 10, gy - 64, 20, 6, "#f59e0b");
        // Flickering oil lamp flame
        const fl = Math.sin(t * 0.35 + lx) * 2;
        ctx.fillStyle = "rgba(250, 204, 21, 0.3)"; ctx.beginPath(); ctx.arc(lx, gy - 72, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.ellipse(lx + fl * 0.3, gy - 72, 4, 8 + fl * 0.3, 0, 0, Math.PI * 2); ctx.fill();
      });

      // kasavu dancers
      [82, 148, 210, 272, 338].forEach(function (x, i) {
        const b = Math.abs(Math.sin(t * 0.14 + i * 0.8)) * 12;
        drawMiniChar(ctx, x, gy - b, i % 2 ? "Afzal" : "Megha", 0.94, false, t * 0.2 + i, i % 2 === 1, "kasavu");
      });

      // Floating music notes
      ctx.fillStyle = "#fde047"; ctx.font = "22px serif"; ctx.textAlign = "center";
      ["♪", "♫", "✨", "♪"].forEach(function (n, i) {
        const ny = gy - 110 - ((t * 0.9 + i * 24) % 70);
        ctx.fillText(n, 90 + i * 80, ny);
      });

    } else if (sceneName === "ananganmala_sunrise") {
      // ananganmala sunrise
      gradRect(ctx, 0, 0, CW, gy, [[0, "#f97316"], [0.45, "#fde68a"], [1, "#fef9c3"]]);
      // sunbeams
      ctx.save();
      ctx.translate(cx, gy - 150);
      ctx.rotate(t * 0.006);
      ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-14, -260); ctx.lineTo(14, -260); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(cx, gy - 150, 42, 0, Math.PI * 2); ctx.fill();

      // Dramatic granite domes of Ananganmala + misty valley
      ctx.fillStyle = "#78716c"; ctx.beginPath(); ctx.arc(cx, gy + 40, 215, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#a8a29e"; ctx.beginPath(); ctx.arc(cx - 26, gy + 40, 165, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath(); ctx.ellipse(cx + Math.sin(t * 0.02) * 20, gy - 45, 200, 22, 0, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = i % 2 ? "#15803d" : "#16a34a";
        ctx.beginPath(); ctx.arc(20 + i * 50, gy + 8, 34, 0, Math.PI * 2); ctx.fill();
      }

      // Dawn birds gliding across sky
      ctx.strokeStyle = "#57534e"; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const bx = ((t * 0.8 + i * 95) % (CW + 40)) - 20;
        const by = 66 + i * 16 + Math.sin(t * 0.15 + i) * 4;
        ctx.beginPath(); ctx.moveTo(bx - 7, by + 3); ctx.quadraticCurveTo(bx - 3, by - 4, bx, by); ctx.quadraticCurveTo(bx + 3, by - 4, bx + 7, by + 3); ctx.stroke();
      }

      drawSignBoard(ctx, cx, 32, "🌄  ANANGANMALA · KOTHAKURUSSI", "#14532d");

      const hike = Math.min(72, t * 0.45);
      drawMiniChar(ctx, cx - 58 + hike * 0.5, gy - 46, "Megha", 1.0, false, t * 0.28, false, "mayoon");
      drawMiniChar(ctx, cx + 10 + hike * 0.5, gy - 46, "Afzal", 1.0, false, t * 0.28, true, "mayoon");

      // mayoon alert
      const shake = Math.sin(t * 0.6) * 3;
      ctx.fillStyle = "rgba(94, 16, 28, 0.9)"; roundRect(ctx, cx - 108, 72, 216, 34, 17); ctx.fill();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.font = "bold 12px Jost, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("⏰ MAYOON STARTING SOON!", cx + shake, 93);

    } else if (sceneName === "mayoon_splash" || sceneName === "dress_emergency") {
      // mayoon splash
      gradRect(ctx, 0, 0, CW, gy, [[0, "#fef08a"], [0.55, "#fde68a"], [1, "#fed7aa"]]);
      px(ctx, 0, gy - 4, CW, CH - gy + 4, "#d97706");

      // Anamala Homestay courtyard backdrop
      px(ctx, 32, gy - 156, CW - 64, 156, "#fffbeb");
      ctx.fillStyle = "#b45309";
      ctx.beginPath(); ctx.moveTo(16, gy - 154); ctx.lineTo(cx, gy - 210); ctx.lineTo(CW - 16, gy - 154); ctx.closePath(); ctx.fill();
      drawMarigoldGarland(ctx, 36, gy - 150, CW - 36, gy - 150, 22, 14);
      drawSignBoard(ctx, cx, gy - 178, "ANAMALA · MAYOON MORNING", "#9a3412");

      // couple on the sides while toddler and baby splash colour
      const b1 = Math.abs(Math.sin(t * 0.16)) * 7;
      const b2 = Math.abs(Math.sin(t * 0.16 + 1.4)) * 7;
      drawMiniChar(ctx, 64, gy + 2 - b1, "Megha", 0.96, false, t * 0.22, false, "mayoon");
      drawMiniChar(ctx, CW - 64, gy + 2 - b2, "Afzal", 0.96, false, t * 0.22, true, "mayoon");

      // toddler with water gun
      const todX = cx - 48 + Math.sin(t * 0.08) * 26;
      const todHop = Math.abs(Math.sin(t * 0.28)) * 7;
      const todDir = Math.cos(t * 0.08) >= 0 ? 1 : -1;
      ctx.save();
      ctx.translate(todX, gy + 4 - todHop);
      ctx.scale(todDir, 1);
      // turquoise kurta
      ctx.fillStyle = "#1ca9a0"; ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 1.8;
      roundRect(ctx, -10, -32, 20, 20, 5); ctx.fill(); ctx.stroke();
      px(ctx, -9, -15, 18, 3, "#facc15");
      // running legs
      const tSw = Math.sin(t * 0.38) * 6;
      ctx.strokeStyle = "#f6ba8a"; ctx.lineWidth = 4.5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(-4 - tSw, -2); ctx.moveTo(4, -12); ctx.lineTo(4 + tSw, -2); ctx.stroke();
      // toddler head
      ctx.fillStyle = "#f6ba8a"; ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -42, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#2a150b";
      ctx.beginPath(); ctx.arc(-1, -46, 11, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
      ctx.fillStyle = "#facc15"; // haldi smear
      ctx.beginPath(); ctx.arc(5, -39, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1c1008"; ctx.beginPath(); ctx.arc(4.5, -43, 1.8, 0, Math.PI * 2); ctx.fill();
      // water gun and spray
      ctx.fillStyle = "#f97316"; ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 1.5;
      roundRect(ctx, 8, -30, 18, 8, 3); ctx.fill(); ctx.stroke();
      px(ctx, 10, -24, 5, 7, "#ec4899");
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5; ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(26, -27);
      ctx.quadraticCurveTo(56, -54 - Math.sin(t * 0.25) * 10, 86, -24);
      ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();

      // baby sitting on a mat splashing haldi
      const babyX = cx + 48;
      const babyBob = Math.sin(t * 0.2) * 2.5;
      // mat
      ctx.fillStyle = "#ec4899";
      ctx.beginPath(); ctx.ellipse(babyX, gy + 6, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.stroke();
      ctx.save();
      ctx.translate(babyX, gy + 4);
      // yellow onesie
      ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 1.8;
      roundRect(ctx, -10, -20, 20, 18, 8); ctx.fill(); ctx.stroke();
      // feet
      ctx.fillStyle = "#f6ba8a"; ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(-9, -2, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(9, -2, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // waving arms
      const waveA = Math.sin(t * 0.35) * 6;
      ctx.strokeStyle = "#f6ba8a"; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-8, -14); ctx.lineTo(-16, -20 - waveA * 0.5);
      ctx.moveTo(8, -14); ctx.lineTo(16, -20 + waveA * 0.5);
      ctx.stroke();
      // baby head and hair curl
      ctx.fillStyle = "#f6ba8a"; ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -28 + babyBob * 0.4, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#2a150b"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, -39 + babyBob * 0.4, 3.5, Math.PI * 0.4, Math.PI * 1.9); ctx.stroke();
      // eyes, smile, haldi dot
      ctx.fillStyle = "#1c1008";
      ctx.beginPath(); ctx.arc(-3.5, -29 + babyBob * 0.4, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(3.5, -29 + babyBob * 0.4, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.arc(-6, -26 + babyBob * 0.4, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e11d48";
      ctx.beginPath(); ctx.arc(0, -25 + babyBob * 0.4, 3, 0, Math.PI); ctx.fill();
      // haldi bowl and splashes
      ctx.fillStyle = "#b45309";
      ctx.beginPath(); ctx.arc(0, -2, 8, 0, Math.PI); ctx.fill();
      ctx.fillStyle = "#facc15";
      for (let d = -1; d <= 1; d++) {
        const dy = -12 - ((t * 1.4 + (d + 1) * 9) % 24);
        ctx.beginPath(); ctx.arc(d * 9, dy, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // colour streams from couple
      ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(84, gy - 46 - b1); ctx.quadraticCurveTo(132, gy - 82, 168, gy - 36); ctx.stroke();
      ctx.strokeStyle = "#22c55e";
      ctx.beginPath(); ctx.moveTo(CW - 84, gy - 46 - b2); ctx.quadraticCurveTo(CW - 132, gy - 82, CW - 168, gy - 36); ctx.stroke();
      ctx.setLineDash([]);

      // colour splashes
      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = ["#38bdf8", "#facc15", "#ec4899", "#22c55e", "#f97316"][i % 5];
        const sx = 24 + ((i * 71 + t * 2.2) % (CW - 48));
        const sy = 44 + ((i * 47 + t * 1.3) % Math.max(120, gy - 80));
        ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, Math.PI * 2); ctx.fill();
      }

      if (sceneName === "dress_emergency") {
        // ruined dress
        ctx.fillStyle = "rgba(44, 6, 13, 0.72)";
        ctx.fillRect(0, 0, CW, CH);
        ctx.fillStyle = "#fdf9ee"; roundRect(ctx, 34, Math.round(CH * 0.16), CW - 68, 226, 16); ctx.fill();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.5; ctx.stroke();

        const midY = Math.round(CH * 0.16);
        ctx.fillStyle = "#dc2626"; ctx.font = "bold 16px Jost, sans-serif"; ctx.textAlign = "center";
        ctx.fillText("🚨 SANGEETH OUTFIT EMERGENCY! 🚨", cx, midY + 34);
        // splashed gown
        ctx.fillStyle = "#046a4a";
        ctx.beginPath(); ctx.moveTo(cx - 22, midY + 62); ctx.lineTo(cx + 22, midY + 62); ctx.lineTo(cx + 42, midY + 148); ctx.lineTo(cx - 42, midY + 148); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.stroke();
        // haldi stain
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(cx + 4, midY + 110, 18 + Math.sin(t * 0.2) * 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 22, midY + 98, 7, 0, Math.PI * 2); ctx.arc(cx - 14, midY + 124, 6, 0, Math.PI * 2); ctx.fill();

        // Flashing arrow to Kalyan Silks
        ctx.fillStyle = (Math.floor(t / 14) % 2) ? "#5e101c" : "#046a4a";
        roundRect(ctx, cx - 134, midY + 168, 268, 38, 19); ctx.fill();
        ctx.fillStyle = "#fef08a"; ctx.font = "bold 13.5px Jost, sans-serif";
        ctx.fillText("🛍️ DASH TO KALYAN SILKS OTTAPALAM →", cx, midY + 192);
      }

    } else if (sceneName === "sangeeth_songs" || sceneName === "neha_encore") {
      // sangeeth stage
      gradRect(ctx, 0, 0, CW, CH, [[0, "#1e0936"], [0.55, "#3b0764"], [1, "#1e1b4b"]]);

      // spotlights
      [75, cx, CW - 75].forEach(function (sx, i) {
        const sweep = Math.sin(t * 0.045 + i * 2) * 70;
        const g = ctx.createLinearGradient(sx, 0, sx + sweep, gy);
        g.addColorStop(0, ["rgba(244,114,182,0.45)", "rgba(250,204,21,0.48)", "rgba(56,189,248,0.45)"][i]);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(sx - 10, 0); ctx.lineTo(sx + 10, 0); ctx.lineTo(sx + sweep + 65, gy); ctx.lineTo(sx + sweep - 65, gy); ctx.closePath(); ctx.fill();
      });

      // Stage deck & glowing LED edge
      px(ctx, 18, gy - 20, CW - 36, 22, "#78350f");
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = (Math.floor(t / 8) + i) % 2 ? "#facc15" : "#ec4899";
        ctx.beginPath(); ctx.arc(32 + i * 32, gy - 10, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      // Thumping speaker stacks
      const thump = Math.abs(Math.sin(t * 0.35)) * 2.5;
      [22, CW - 54].forEach(function (spX) {
        px(ctx, spX, gy - 88, 32, 68, "#111827");
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 2; ctx.strokeRect(spX, gy - 88, 32, 68);
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.arc(spX + 16, gy - 66, 9 + thump * 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(spX + 16, gy - 38, 10 + thump * 0.6, 0, Math.PI * 2); ctx.fill();
      });

      if (sceneName === "sangeeth_songs") {
        drawSignBoard(ctx, cx, 36, "🎶  SANGEETH NIGHT · ANAMALA  🎶", "#5e101c");
        for (let i = 0; i < 5; i++) {
          const b = Math.abs(Math.sin(t * 0.16 + i * 0.9)) * 16;
          drawMiniChar(ctx, 74 + i * 68, gy - 18 - b, i % 2 ? "Afzal" : "Megha", 0.92, false, t * 0.25 + i, i % 2 === 1, "sangeeth");
        }
      } else {
        drawSignBoard(ctx, cx, 36, "🎤  NEHA TAKES THE STAGE!  🎤", "#a87b24");
        drawMiniChar(ctx, 98, gy - 18, "Afzal", 0.94, false, t * 0.1, false, "sangeeth");
        drawMiniChar(ctx, CW - 98, gy - 18, "Megha", 0.94, false, t * 0.1, true, "sangeeth");

        // neha dancing
        const bounce = Math.abs(Math.sin(t * 0.24)) * 20;
        drawMiniChar(ctx, cx, gy - 18 - bounce, "Megha", 1.15, false, t * 0.45, Math.sin(t * 0.08) < 0, "sangeeth");
        ctx.fillStyle = "#facc15"; roundRect(ctx, cx - 44, gy - 144 - bounce, 88, 24, 12); ctx.fill();
        ctx.fillStyle = "#5e101c"; ctx.font = "bold 13px Georgia, serif"; ctx.textAlign = "center";
        ctx.fillText("★ NEHA ★", cx, gy - 127 - bounce);
        ctx.font = "28px serif";
        ctx.fillText("🎤", cx + 38, gy - 78 - bounce);
        ctx.fillText("🎵", cx - 46, gy - 90 - ((t * 0.8) % 36));
        ctx.fillText("🎶", cx + 52, gy - 110 - (((t + 18) * 0.8) % 36));

        // encore & clock
        ctx.fillStyle = "#ec4899"; roundRect(ctx, 22, 68, 92, 24, 12); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.font = "bold 11px Jost, sans-serif";
        ctx.fillText("ENCORE! 🔥", 68, 84);

        ctx.fillStyle = "#dc2626"; roundRect(ctx, CW - 124, 68, 102, 24, 12); ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.fillText("⏰ 7:30 PM!", CW - 73, 84);
      }

    } else if (sceneName === "mehendi_henna") {
      // mehendi night
      gradRect(ctx, 0, 0, CW, CH, [[0, "#022c22"], [0.6, "#064e3b"], [1, "#065f46"]]);
      drawFairyLights(ctx, 12, 54, CW - 12, 54, 24, 12, t);
      drawMarigoldGarland(ctx, 20, 88, CW - 20, 88, 18, 14);
      drawSignBoard(ctx, cx, 28, "🌿  MEHENDI NIGHT · KOTTAYIL  🌿", "#046a4a");

      // Cushioned royal diwan
      ctx.fillStyle = "#991b1b"; roundRect(ctx, cx - 54, gy - 44, 108, 34, 10); ctx.fill();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.stroke();
      px(ctx, 0, gy - 4, CW, CH - gy + 4, "#14532d");

      drawMiniChar(ctx, cx, gy - 20, "Megha", 1.05, true, t * 0.08, false, "mehendi");
      [88, 144, CW - 88].forEach(function (x, i) {
        drawMiniChar(ctx, x, gy + 2, i === 1 ? "Afzal" : "Megha", 0.92, false, t * 0.14 + i, x > cx, "mehendi");
        // Green henna cone
        ctx.fillStyle = "#22c55e";
        const hx = x < cx ? x + 22 : x - 22;
        ctx.beginPath(); ctx.moveTo(hx - 6, gy - 42); ctx.lineTo(hx + 6, gy - 42); ctx.lineTo(hx, gy - 22); ctx.fill();
      });

      // fireflies
      for (let i = 0; i < 16; i++) {
        const fx = (i * 59 + Math.sin(t * 0.04 + i) * 26) % CW;
        const fy = 110 + ((i * 37) % Math.max(100, gy - 140));
        ctx.fillStyle = "rgba(190, 242, 100, " + (0.3 + 0.7 * Math.abs(Math.sin(t * 0.09 + i))).toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.font = "22px serif"; ctx.textAlign = "center";
      ctx.fillText("🍬", cx - 76, gy - 96); ctx.fillText("🍮", cx + 76, gy - 96);

    } else if (sceneName === "theatre_second_show") {
      // theatre second show
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, CW, CH);

      // projector beam
      const flick = 0.12 + Math.sin(t * 0.6) * 0.03;
      ctx.fillStyle = "rgba(254, 249, 195, " + flick.toFixed(2) + ")";
      ctx.beginPath(); ctx.moveTo(cx, CH); ctx.lineTo(28, 52); ctx.lineTo(CW - 28, 52); ctx.closePath(); ctx.fill();

      // screen & bulbs
      px(ctx, 26, 44, CW - 52, 184, "#111827");
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4; ctx.strokeRect(26, 44, CW - 52, 184);
      for (let i = 0; i < 16; i++) {
        ctx.fillStyle = (Math.floor(t / 6) + i) % 2 ? "#fef08a" : "#f59e0b";
        ctx.beginPath(); ctx.arc(34 + i * ((CW - 68) / 15), 44, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(34 + i * ((CW - 68) / 15), 228, 3.2, 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = "#facc15"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
      ctx.fillText("PRIYADARSHINI THEATRE · 11:30 PM 2ND SHOW", cx, 78);
      ctx.fillStyle = "#fff"; ctx.font = "bold 26px Georgia, serif";
      ctx.fillText("OPERATION TRAL", cx, 134);
      ctx.fillStyle = "#94a3b8"; ctx.font = "italic 12px Georgia, serif";
      ctx.fillText("Now Showing · Cousins’ Midnight Plan", cx, 160);
      ctx.font = "30px serif"; ctx.fillText("🎬   🍿   🥤", cx, 204);

      // Cousins & couple watching in theatre seats
      px(ctx, 18, gy - 26, CW - 36, 30, "#7f1d1d");
      [82, 168, 252, 338].forEach(function (x, i) {
        drawMiniChar(ctx, x, gy + 4, i % 2 ? "Afzal" : "Megha", 0.88, true, t * 0.08, i % 2 === 1, "mehendi");
      });

      // sleepy alert
      const zzY = gy - 78 - ((t * 0.6) % 28);
      ctx.fillStyle = "#93c5fd"; ctx.font = "bold 16px Jost, sans-serif";
      ctx.fillText("Zzz...", cx - 50, zzY);
      ctx.fillStyle = "#fef08a"; ctx.font = "bold 15px Jost, sans-serif";
      ctx.fillText("⏰ WAKE UP — IT’S NIKKAH DAY!", cx, Math.min(gy - 102, 266));
    }

    drawFadeIn(ctx, t);
  }

  
  function drawVenueStage(ctx, levelIdx, t) {
    const CW = W.DIMS.W, CH = W.DIMS.H;
    const { px, drawMiniChar } = W.Renderer;
    const L = W.LEVELS[levelIdx] || W.LEVELS[0];
    const cx = CW / 2;
    const stageY = Math.round(CH * 0.62);

    gradRect(ctx, 0, 0, CW, CH, [[0, "#2b0d1b"], [0.6, "#4a1326"], [1, "#260812"]]);
    // Velvet curtains
    px(ctx, 0, 0, 36, CH, "#7f1d2d"); px(ctx, CW - 36, 0, 36, CH, "#7f1d2d");
    px(ctx, 36, 0, CW - 72, 54, "#5e101c");
    ctx.strokeStyle = "#c9a44f"; ctx.lineWidth = 2; ctx.strokeRect(36, 0, CW - 72, 54);
    ctx.fillStyle = "#ffd94d"; ctx.font = "bold 16px Georgia, serif"; ctx.textAlign = "center";
    ctx.fillText(L.venue, cx, 34);

    // Floral golden stage arch
    ctx.strokeStyle = "#c9a44f"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, stageY, 128, Math.PI, 0); ctx.stroke();
    for (let i = 0; i < 13; i++) {
      const a = Math.PI + (i * Math.PI) / 12;
      ctx.fillStyle = (Math.floor(t / 10) + i) % 2 ? "#ffd94d" : "#f97316";
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 128, stageY + Math.sin(a) * 128, 5.5, 0, Math.PI * 2); ctx.fill();
    }
    px(ctx, 56, stageY, CW - 112, 16, "#8b5a2b");
    px(ctx, 42, stageY + 16, CW - 84, 14, "#6b4423");

    drawMiniChar(ctx, cx - 34, stageY, "Megha", 1.08, false, t * 0.08, false, L.theme);
    drawMiniChar(ctx, cx + 34, stageY, "Afzal", 1.08, false, t * 0.08, true, L.theme);
    drawHeart(ctx, cx, stageY - 94 + Math.sin(t * 0.1) * 5, 13, "#f43f5e");

    // audience
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 9; i++) {
        const x = 44 + i * 41 + (row % 2) * 16;
        const y = stageY + 64 + row * 28;
        ctx.fillStyle = ["#1f2937", "#374151", "#4b2e39"][row];
        ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
        px(ctx, x - 13, y + 10, 26, 22, ctx.fillStyle);
        if ((i + row) % 3 === 0) {
          const ch = Math.sin(t * 0.22 + i) * 4;
          px(ctx, x - 18, y - 14 + ch, 5, 18, ctx.fillStyle);
          px(ctx, x + 13, y - 14 + ch, 5, 18, ctx.fillStyle);
        }
      }
    }

    for (let i = 0; i < 52; i++) {
      ctx.fillStyle = ["#ffd94d", "#f472b6", "#34d399", "#60a5fa"][i % 4];
      const cxp = 42 + ((i * 73 + Math.sin(t * 0.05 + i) * 14) % (CW - 84));
      const cyp = 62 + ((i * 47 + t * 1.5) % Math.max(140, stageY - 50));
      ctx.fillRect(cxp, cyp, 6, 3.5);
    }
  }

  
  const EPILOGUE_SEGMENTS = [
    { end: 180,  caption: "✍️ <b>The Nikkah Ceremony</b> at Kottayil Convention Centre — vows witnessed by family &amp; loved ones." },
    { end: 320,  caption: "📜 Signed and sealed in the <b>Nikkah Register</b> — Afzal &amp; Sudheer." },
    { end: 440,  caption: "✨ Presenting the <b>Mehr</b> gold chain — a timeless promise." },
    { end: 560,  caption: "💍 Exchanging rings amidst cheers, rose petals &amp; blessings!" },
    { end: 700,  caption: "🚗 Driving home in the decorated wedding car through the Palakkad night!" },
    { end: 880,  caption: "🌙 Talking under the stars until the Kerala sunrise..." },
    { end: 1020, caption: "🚆 Next stop: <b>Trivandrum Reception!</b> Catching the express from <b>Olavakkode Junction</b>!" },
    { end: 1140, caption: "🤝 Hand in hand, boarding the Palakkad → Trivandrum Express." },
    { end: 2160, caption: "🌴 Watching all of Kerala glide past the train window — from Palakkad to Kovalam!" },
    { end: 2340, caption: "🎉 Arrived at <b>Trivandrum Central</b> for the Grand Reception at Al Saj Convention Centre!" },
    { end: 99999, caption: "💗 <b>Happily Ever After.</b> See you at the celebrations: 21–26 January 2027!" }
  ];

  function getEpilogueCaption(t) {
    for (let i = 0; i < EPILOGUE_SEGMENTS.length; i++) {
      if (t < EPILOGUE_SEGMENTS[i].end) return EPILOGUE_SEGMENTS[i].caption;
    }
    return EPILOGUE_SEGMENTS[EPILOGUE_SEGMENTS.length - 1].caption;
  }

  function drawEpilogue(ctx, t) {
    const CW = W.DIMS.W, CH = W.DIMS.H, G = W.DIMS.G;
    const { px, roundRect, drawMiniChar } = W.Renderer;
    const cx = CW / 2;
    const gy = G + 4;
    const places = W.TRAIN_PLACES;

    if (t < 180) {
      // nikkah signing
      gradRect(ctx, 0, 0, CW, CH, [[0, "#fdf9ee"], [1, "#f7e8ca"]]);
      drawMarigoldGarland(ctx, 16, 42, CW - 16, 42, 22, 14);
      drawSignBoard(ctx, cx, 22, "KOTTAYIL CONVENTION CENTRE · NIKKAH", "#5e101c");
      [62, 130, CW - 130, CW - 62].forEach(function (x, i) { drawMiniChar(ctx, x, gy - 46, i % 2 ? "Afzal" : "Megha", 0.86, false, 0, i % 2 === 1, "nikkah"); });
      ctx.fillStyle = "#8b5a2b";
      ctx.beginPath(); ctx.moveTo(32, gy + 16); ctx.lineTo(96, gy - 76); ctx.lineTo(CW - 96, gy - 76); ctx.lineTo(CW - 32, gy + 16); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.moveTo(114, gy + 2); ctx.lineTo(146, gy - 58); ctx.lineTo(CW - 146, gy - 58); ctx.lineTo(CW - 114, gy + 2); ctx.fill();
      ctx.strokeStyle = "#c9a44f"; ctx.lineWidth = 2; ctx.stroke();
      drawMiniChar(ctx, cx - 50, gy + 18, "Afzal", 0.98, false, 0, false, "nikkah");
      drawMiniChar(ctx, cx + 50, gy + 18, "Megha", 0.98, false, 0, true, "nikkah");
      ctx.font = "26px serif"; ctx.textAlign = "center";
      ctx.fillText("✒️", cx - 18 + Math.sin(t * 0.25) * 4, gy - 38);
      ctx.fillText("✒️", cx + 18 + Math.cos(t * 0.25) * 4, gy - 38);

    } else if (t < 320) {
      // nikkah register
      gradRect(ctx, 0, 0, CW, CH, [[0, "#fdf9ee"], [1, "#efe0be"]]);
      const boxY = Math.round((CH - 284) / 2);
      ctx.fillStyle = "#fffdf7"; ctx.fillRect(28, boxY, CW - 56, 284);
      ctx.strokeStyle = "#c9a44f"; ctx.lineWidth = 4; ctx.strokeRect(28, boxY, CW - 56, 284);
      ctx.strokeStyle = "rgba(94, 16, 28, 0.35)"; ctx.lineWidth = 1.5; ctx.strokeRect(36, boxY + 8, CW - 72, 268);
      ctx.fillStyle = "#5e101c"; ctx.font = "bold 22px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText("Nikkah Register", cx, boxY + 52);
      ctx.fillStyle = "#a87b24"; ctx.font = "italic 12px Georgia, serif";
      ctx.fillText("23 January 2027 · Kottayil, Palakkad", cx, boxY + 72);
      ctx.strokeStyle = "#d6c7b2"; ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.moveTo(58, boxY + 114 + i * 40); ctx.lineTo(CW - 58, boxY + 114 + i * 40); ctx.stroke();
      }
      // signatures
      const p1 = Math.min(1, (t - 185) / 50);
      const p2 = Math.max(0, Math.min(1, (t - 235) / 50));
      ctx.save();
      ctx.beginPath(); ctx.rect(58, boxY + 115, (CW - 116) * p1, 60); ctx.clip();
      ctx.fillStyle = "#1e293b"; ctx.font = "italic 36px 'Great Vibes', Georgia, cursive";
      ctx.fillText("Afzal", cx - 54, boxY + 150);
      ctx.restore();
      ctx.save();
      ctx.beginPath(); ctx.rect(58, boxY + 185, (CW - 116) * p2, 60); ctx.clip();
      ctx.fillStyle = "#1e293b"; ctx.font = "italic 36px 'Great Vibes', Georgia, cursive";
      ctx.fillText("Sudheer", cx + 48, boxY + 230);
      ctx.restore();

    } else if (t < 440) {
      // mehr
      gradRect(ctx, 0, 0, CW, CH, [[0, "#fffbeb"], [1, "#fde68a"]]);
      ctx.fillStyle = "rgba(250, 204, 21, 0.22)"; ctx.beginPath(); ctx.arc(cx, gy - 68, 125, 0, Math.PI * 2); ctx.fill();
      drawMiniChar(ctx, cx - 52, gy + 10, "Megha", 1.18, false, 0, false, "nikkah");
      drawMiniChar(ctx, cx + 52, gy + 10, "Afzal", 1.18, false, 0, true, "nikkah");
      // Shimmering gold chain
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 4.5; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.arc(cx - 52, gy - 54, 18, 0.15, Math.PI - 0.15); ctx.stroke(); ctx.setLineDash([]);
      for (let i = 0; i < 6; i++) {
        drawStar(ctx, cx - 52 + Math.cos(t * 0.08 + i) * 38, gy - 72 + Math.sin(t * 0.08 + i * 2) * 28, 7, "#facc15");
      }

    } else if (t < 560) {
      // ring exchange
      gradRect(ctx, 0, 0, CW, CH, [[0, "#fff1f2"], [1, "#fde68a"]]);
      drawMiniChar(ctx, cx - 44, gy + 10, "Megha", 1.18, false, 0, false, "nikkah");
      drawMiniChar(ctx, cx + 46, gy + 26, "Afzal", 1.0, true, t * 0.05, true, "nikkah");
      const rY = gy - 56 + Math.sin(t * 0.16) * 4;
      drawStar(ctx, cx, rY - 8, 14 + Math.sin(t * 0.25) * 4, "#fef08a");
      ctx.font = "36px serif"; ctx.textAlign = "center"; ctx.fillText("💍", cx, rY + 8);
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = i % 2 ? "#f43f5e" : "#fb7185";
        ctx.beginPath(); ctx.ellipse((i * 53 + t * 0.7) % CW, (i * 41 + t * 1.4) % CH, 5, 3, t * 0.05 + i, 0, Math.PI * 2); ctx.fill();
      }

    } else if (t < 700) {
      // wedding car
      gradRect(ctx, 0, 0, CW, gy, [[0, "#090d24"], [1, "#1e1b4b"]]);
      for (let i = 0; i < 40; i++) { ctx.fillStyle = "#fff"; ctx.fillRect((i * 89) % CW, (i * 47) % Math.max(120, gy - 140), 2, 2); }
      px(ctx, 0, gy - 2, CW, CH - gy + 2, "#1e2433");
      px(ctx, CW - 110, gy - 134, 96, 134, "#fff7e6");
      ctx.fillStyle = "#8a3324";
      ctx.beginPath(); ctx.moveTo(CW - 120, gy - 132); ctx.lineTo(CW - 62, gy - 178); ctx.lineTo(CW - 4, gy - 132); ctx.fill();

      const carX = 16 + Math.min(148, (t - 560) * 1.4);
      // Glowing car headlights
      const hl = ctx.createLinearGradient(carX + 132, gy - 20, carX + 230, gy - 8);
      hl.addColorStop(0, "rgba(254, 249, 195, 0.5)"); hl.addColorStop(1, "rgba(254, 249, 195, 0)");
      ctx.fillStyle = hl;
      ctx.beginPath(); ctx.moveTo(carX + 132, gy - 28); ctx.lineTo(carX + 230, gy - 44); ctx.lineTo(carX + 230, gy + 8); ctx.lineTo(carX + 132, gy - 12); ctx.closePath(); ctx.fill();

      px(ctx, carX, gy - 42, 136, 40, "#dc2626");
      px(ctx, carX + 24, gy - 72, 82, 34, "#991b1b");
      px(ctx, carX + 32, gy - 64, 28, 22, "#bae6fd"); px(ctx, carX + 68, gy - 64, 28, 22, "#bae6fd");
      // hood garland
      drawMarigoldGarland(ctx, carX + 94, gy - 42, carX + 134, gy - 32, 6, 5);
      ctx.fillStyle = "#111827";
      ctx.beginPath(); ctx.arc(carX + 30, gy + 2, 13, 0, Math.PI * 2); ctx.arc(carX + 106, gy + 2, 13, 0, Math.PI * 2); ctx.fill();
      drawHeart(ctx, carX + 66, gy - 92 - ((t * 0.6) % 24), 10, "#f43f5e");

    } else if (t < 880) {
      // night to morning
      const dawn = Math.max(0, Math.min(1, (t - 760) / 100));
      gradRect(ctx, 0, 0, CW, CH, dawn < 0.4 ? [[0, "#0f172a"], [1, "#312e81"]] : [[0, "#38bdf8"], [0.6, "#fde68a"], [1, "#fef3c7"]]);
      px(ctx, 48, gy - 30, CW - 96, 28, "#7a1630");
      drawMiniChar(ctx, cx - 54, gy + 4, "Megha", 0.94, false, 0, false, "nikkah");
      drawMiniChar(ctx, cx + 54, gy + 4, "Afzal", 0.94, false, 0, true, "nikkah");
      ctx.font = "36px serif"; ctx.textAlign = "center";
      ctx.fillText(dawn < 0.4 ? "🌙" : "☀️", CW - 54, 72);
      ctx.font = "24px serif";
      ctx.fillText("💬", Math.floor(t / 32) % 2 ? cx + 56 : cx - 56, gy - 98 + Math.sin(t * 0.14) * 4);

    } else if (t < 1020) {
      // olavakkode station
      gradRect(ctx, 0, 0, CW, gy, [[0, "#7dd3fc"], [1, "#fef3c7"]]);
      px(ctx, 18, gy - 172, CW - 36, 174, "#fff7e6");
      px(ctx, 18, gy - 172, CW - 36, 36, "#facc15");
      ctx.strokeStyle = "#111827"; ctx.lineWidth = 2; ctx.strokeRect(18, gy - 172, CW - 36, 36);
      ctx.fillStyle = "#111827"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("ഒലവക്കോട് · OLAVAKKODE JN", cx, gy - 149);
      px(ctx, 184, gy - 104, 240, 80, "#1d4ed8"); px(ctx, 184, gy - 104, 240, 15, "#facc15");
      ctx.fillStyle = "#bae6fd"; for (let i = 0; i < 3; i++) ctx.fillRect(200 + i * 64, gy - 78, 44, 34);
      const runX = 44 + Math.min(104, (t - 880) * 0.9);
      drawMiniChar(ctx, runX, gy + 6, "Megha", 0.94, false, t * 0.35, false, "reception");
      drawMiniChar(ctx, runX + 50, gy + 6, "Afzal", 0.94, false, t * 0.35, true, "reception");
      ctx.font = "24px serif"; ctx.fillText("🧳", runX + 24, gy - 26);

    } else if (t < 1140) {
      // boarding train
      gradRect(ctx, 0, 0, CW, CH, [[0, "#bae6fd"], [1, "#dbeafe"]]);
      px(ctx, 40, gy - 176, CW - 80, 192, "#1d4ed8"); px(ctx, 40, gy - 176, CW - 80, 24, "#facc15");
      px(ctx, cx - 48, gy - 138, 96, 154, "#0f2f6e");
      const step = Math.min(1, (t - 1020) / 100);
      drawMiniChar(ctx, cx - 68 + step * 44, gy + 8 - step * 36, "Megha", 0.98, false, 0, false, "reception");
      drawMiniChar(ctx, cx + 68 - step * 44, gy + 8 - step * 36, "Afzal", 0.98, false, 0, true, "reception");
      drawHeart(ctx, cx, gy - 92 - step * 34, 11, "#f43f5e");

    } else if (t < 2160) {
      // train window journey
      const bob = Math.sin(t * 0.45) * 1.5;
      gradRect(ctx, 0, 0, CW, CH, [[0, "#5c3317"], [1, "#3b1d0c"]]);
      const winY = Math.round(CH * 0.12) + bob;
      const winH = Math.min(206, Math.round(CH * 0.45));
      px(ctx, 34, winY, CW - 68, winH, "#7dd3fc");

      const bi = Math.min(places.length - 1, Math.floor((t - 1140) / 60));
      const board = places[bi];

      ctx.save();
      ctx.beginPath(); ctx.rect(34, winY, CW - 68, winH); ctx.clip();
      // sky tint
      if (bi >= 12) {
        gradRect(ctx, 34, winY, CW - 68, winH, [[0, "#f97316"], [0.6, "#fde68a"], [1, "#fed7aa"]]);
      } else {
        gradRect(ctx, 34, winY, CW - 68, winH, [[0, "#38bdf8"], [1, "#e0f2fe"]]);
      }

      // Scrolling coconut grove
      for (let i = 0; i < 6; i++) {
        const tx = CW + 40 - ((t * 5.5 + i * 94) % (CW + 120));
        px(ctx, tx, winY + winH - 54, 8, 54, "#7a4a21");
        ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(tx + 4, winY + winH - 60, 26, 0, Math.PI * 2); ctx.fill();
      }

      // station landmarks
      if (bi === 2 || bi === 5) {
        // Bharathapuzha / Periyar Bridge
        ctx.fillStyle = bi === 2 ? "#e7c98a" : "#0284c7"; ctx.fillRect(34, winY + winH - 46, CW - 68, 46);
        px(ctx, 34, winY + winH - 60, CW - 68, 12, "#374151");
      } else if (bi === 7) {
        // kochi metro
        px(ctx, 34, winY + 94, CW - 68, 16, "#cbd5e1");
        const mx = ((t * 4) % (CW + 160)) - 140;
        px(ctx, mx, winY + 68, 130, 26, "#0284c7"); px(ctx, mx, winY + 68, 130, 8, "#fff");
      } else if (bi === 9) {
        // houseboat
        ctx.fillStyle = "#0284c7"; ctx.fillRect(34, winY + winH - 54, CW - 68, 54);
        const hx = cx - 40 + Math.sin(t * 0.05) * 24;
        ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.arc(hx + 34, winY + winH - 36, 36, 0, Math.PI); ctx.fill();
        ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.arc(hx + 34, winY + winH - 38, 28, Math.PI, 0); ctx.fill();
      } else if (bi === 11) {
        // varkala tunnel
        px(ctx, 34, winY, CW - 68, winH, "#991b1b");
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(cx, winY + winH, 92, Math.PI, 0); ctx.fill();
      } else if (bi === 4 || bi === 13) {
        // gopuram
        for (let i = 0; i < 6; i++) {
          px(ctx, cx - 64 + i * 10, winY + winH - 22 - i * 18, 128 - i * 20, 20, bi === 13 ? "#d4a017" : "#92400e");
        }
      } else if (bi === 16) {
        // kovalam lighthouse
        ctx.fillStyle = "#0c4a6e"; ctx.fillRect(34, winY + winH - 44, CW - 68, 44);
        for (let i = 0; i < 6; i++) px(ctx, cx - 18, winY + 26 + i * 20, 36, 20, i % 2 ? "#fff" : "#dc2626");
        ctx.fillStyle = "rgba(254, 240, 138, 0.55)";
        ctx.beginPath(); ctx.moveTo(cx + 18, winY + 36); ctx.lineTo(CW - 34, winY + 60 + Math.sin(t * 0.15) * 24); ctx.lineTo(CW - 34, winY + 120); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Wooden window frame & maroon curtains
      ctx.strokeStyle = "#451a03"; ctx.lineWidth = 8; ctx.strokeRect(34, winY, CW - 68, winH);
      px(ctx, 34, winY, 18, winH, "#7f1d2d"); px(ctx, CW - 52, winY, 18, winH, "#7f1d2d");

      // Indian Railways Yellow/Green Station Board
      drawSignBoard(ctx, cx, winY + 26, board, "#14532d");

      // couple in train
      const seatY = Math.min(gy + 8, winY + winH + 84);
      drawMiniChar(ctx, cx - 50, seatY, "Megha", 1.08, false, 0, false, "reception");
      drawMiniChar(ctx, cx + 50, seatY, "Afzal", 1.08, false, 0, true, "reception");
      drawHeart(ctx, cx, seatY - 92 + Math.sin(t * 0.12) * 5, 12, "#f43f5e");

    } else if (t < 2340) {
      // trivandrum arrival
      gradRect(ctx, 0, 0, CW, gy, [[0, "#f59e0b"], [0.6, "#fde68a"], [1, "#fef3c7"]]);
      px(ctx, 18, gy - 172, CW - 36, 174, "#fff7e6");
      px(ctx, 18, gy - 172, CW - 36, 36, "#facc15");
      ctx.strokeStyle = "#111827"; ctx.lineWidth = 2; ctx.strokeRect(18, gy - 172, CW - 36, 36);
      ctx.fillStyle = "#111827"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("തിരുവനന്തപുരം · TRIVANDRUM CENTRAL", cx, gy - 149);
      px(ctx, 14, gy - 104, 194, 80, "#1d4ed8"); px(ctx, 14, gy - 104, 194, 15, "#facc15");
      ctx.fillStyle = "#bae6fd"; for (let i = 0; i < 3; i++) ctx.fillRect(26 + i * 58, gy - 78, 42, 34);
      const wx = 228 + Math.min(96, (t - 2160) * 0.7);
      drawMiniChar(ctx, wx, gy + 6, "Megha", 0.96, false, t * 0.25, false, "reception");
      drawMiniChar(ctx, wx + 48, gy + 6, "Afzal", 0.96, false, t * 0.25, true, "reception");
      ctx.font = "30px serif"; ctx.fillText("🎉", wx + 24, gy - 90);

    } else {
      // finale card
      const bg = ctx.createRadialGradient(cx, CH / 2, 20, cx, CH / 2, Math.max(CW, CH) * 0.75);
      bg.addColorStop(0, "#fdf9ee"); bg.addColorStop(0.75, "#f7e8cc"); bg.addColorStop(1, "#e7cfa0");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, CW, CH);
      ctx.strokeStyle = "#c9a44f"; ctx.lineWidth = 4; ctx.strokeRect(10, 10, CW - 20, CH - 20);
      ctx.strokeStyle = "rgba(94,16,28,0.35)"; ctx.lineWidth = 1.5; ctx.strokeRect(18, 18, CW - 36, CH - 36);

      // Gentle falling gold & maroon confetti behind portrait & title
      for (let i = 0; i < 45; i++) {
        ctx.fillStyle = ["#c9a44f", "#e25563", "#046a4a", "#f59e0b"][i % 4];
        const pxp = 24 + ((i * 67 + Math.sin(t * 0.04 + i) * 14) % (CW - 48));
        const pyp = 24 + ((i * 43 + t * 0.9) % (CH - 48));
        ctx.fillRect(pxp, pyp, 5, 3);
      }

      const couple = W.SPRITES.Couple;
      const availH = Math.max(160, CH - 135);
      if (couple && couple.complete && couple.naturalWidth > 0) {
        const ch = Math.min(285, availH);
        const cw = ch * (couple.naturalWidth / couple.naturalHeight);
        ctx.drawImage(couple, cx - cw / 2, Math.round((CH - ch) / 2) + 8, cw, ch);
      } else {
        drawMiniChar(ctx, cx - 34, CH * 0.65, "Megha", 1.25, false, 0, false, "nikkah");
        drawMiniChar(ctx, cx + 34, CH * 0.65, "Afzal", 1.25, false, 0, true, "nikkah");
      }

      ctx.fillStyle = "#5e101c"; ctx.font = "bold 19px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText("Dr. Megha Aisha & Dr. Mohammed Afzal A", cx, 48);
      ctx.fillStyle = "#a87b24"; ctx.font = "italic 14px Georgia, serif";
      ctx.fillText("21 – 26 January 2027 · Palakkad & Trivandrum", cx, CH - 30);
    }
  }

  W.Scenes = {
    drawPrologueScene: drawPrologueScene,
    drawInterludeScene: drawInterludeScene,
    drawVenueStage: drawVenueStage,
    drawEpilogue: drawEpilogue,
    getEpilogueCaption: getEpilogueCaption,
    EPILOGUE_END_T: 2350
  };
})(window.WeddingGame = window.WeddingGame || {});
