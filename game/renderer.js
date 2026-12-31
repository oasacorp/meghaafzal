/* canvas renderer */
(function (W) {
  "use strict";

  // canvas logical size
  W.DIMS = { W: 420, H: 520, G: 448 };

  // finale couple image
  const sprites = { Couple: new Image() };
  sprites.Couple.src = "game/assets/couple.png";
  W.SPRITES = sprites;

  function setupHiDPI(canvas) {
    const parent = canvas.parentElement;
    const rect = parent ? parent.getBoundingClientRect() : { width: 420, height: 520 };
    const cssW = Math.max(240, rect.width || 420);
    const cssH = Math.max(180, rect.height || 520);
    const aspect = cssH / cssW;
    let logicalW = 420;
    let logicalH = Math.round(logicalW * aspect);
    if (logicalH < 360) {
      logicalH = 360;
      logicalW = Math.min(620, Math.round(logicalH / aspect));
    } else if (logicalH > 620) {
      logicalH = 620;
    }

    W.DIMS.W = logicalW;
    W.DIMS.H = logicalH;
    W.DIMS.G = logicalH - 60;

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(targetW / logicalW, 0, 0, targetH / logicalH, 0, 0);
    return ctx;
  }

  function px(ctx, x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function outlinedRect(ctx, x, y, w, h, r, fill, stroke) {
    ctx.fillStyle = fill;
    roundRect(ctx, x, y, w, h, r);
    ctx.fill();
    ctx.strokeStyle = stroke || "#2a1610";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  
  function drawMarioHead(ctx, x, y, who, expr, t, outfit) {
    const skin = "#f6ba8a";
    const hair = "#2a150b";
    ctx.save();
    ctx.translate(x, y);

    // veil / dupatta matching current function dress code
    if (who === "Megha") {
      const wave = Math.sin(t * 0.32) * 5;
      const veilColor = (outfit && outfit.veil) || "rgba(255, 246, 248, 0.94)";
      const veilEdge = (outfit && outfit.veilEdge) || "#d9a9b4";
      ctx.fillStyle = veilColor;
      ctx.strokeStyle = veilEdge;
      ctx.lineWidth = outfit && outfit.style === "kasavu" ? 2.4 : 1.8;
      ctx.beginPath();
      ctx.moveTo(-4, -15);
      ctx.quadraticCurveTo(-22, -6 + wave * 0.4, -30, 18 + wave);
      ctx.lineTo(-14, 22 + wave * 0.6);
      ctx.quadraticCurveTo(-12, 4, -2, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // braid
      ctx.fillStyle = hair;
      ctx.beginPath();
      ctx.ellipse(-12, 8 + wave * 0.3, 5, 11, 0.3, 0, Math.PI * 2);
      ctx.fill();

      // jasmine flowers (mullappoo) for Kasavu Night or marigold for Mayoon
      if (outfit && outfit.style === "kasavu") {
        ctx.fillStyle = "#fff";
        for (let i = 0; i < 4; i++) {
          ctx.beginPath(); ctx.arc(-11 - i * 1.5, -5 + i * 3.2, 2.7, 0, Math.PI * 2); ctx.fill();
        }
      } else if (outfit && outfit.style === "mayoon") {
        ctx.fillStyle = "#f97316";
        ctx.beginPath(); ctx.arc(-12, -3, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(-11, 3, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // head
    ctx.fillStyle = skin;
    ctx.strokeStyle = "#2a1610";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 15.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // nose
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(15, 2, 4.2, -Math.PI * 0.55, Math.PI * 0.55);
    ctx.fill();
    ctx.stroke();

    // Rosy cheek
    ctx.fillStyle = "rgba(244, 114, 140, 0.42)";
    ctx.beginPath();
    ctx.ellipse(8, 5, 3.6, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hair cap
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.arc(-1, -4, 15.2, Math.PI * 0.92, Math.PI * 2.08);
    ctx.quadraticCurveTo(8, -10, -14, -4);
    ctx.closePath();
    ctx.fill();

    if (who === "Afzal") {
      // hair & beard
      ctx.beginPath();
      ctx.ellipse(3, -14, 11, 5.5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      // beard
      ctx.beginPath();
      ctx.arc(2, 3, 13.5, 0.08, Math.PI * 0.72);
      ctx.quadraticCurveTo(6, 10, 12, 5);
      ctx.closePath();
      ctx.fill();
    } else {
      // jewelry
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.moveTo(11, -11); ctx.lineTo(14, -7); ctx.lineTo(11, -3); ctx.lineTo(8, -7); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(-4, 7, 2.2, 0, Math.PI * 2); ctx.fill();
    }

    // eyes
    if (expr === "hurt" || expr === "bonk") {
      // hurt eyes
      ctx.strokeStyle = "#2a1610";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(4, -5); ctx.lineTo(10, -2); ctx.lineTo(4, 1);
      ctx.stroke();
    } else if (expr === "duck") {
      // duck eyes
      ctx.strokeStyle = "#2a1610";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(4, -3); ctx.lineTo(11, -2);
      ctx.stroke();
      ctx.fillStyle = "#2a1610";
      ctx.fillRect(6, -1, 3.5, 2.5);
    } else {
      // eye
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.ellipse(7.5, -2, 3.8, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1c1008";
      ctx.beginPath(); ctx.ellipse(8.6, -2, 2.1, 3.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(9.2, -3.5, 1.1, 0, Math.PI * 2); ctx.fill();
    }

    // mouth
    ctx.strokeStyle = "#7a2222";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    if (expr === "jump" || expr === "happy") {
      ctx.fillStyle = "#a32836";
      ctx.arc(8, 6, 3.6, 0, Math.PI);
      ctx.fill();
      ctx.stroke();
    } else if (expr === "hurt" || expr === "bonk") {
      ctx.arc(8, 8.5, 3, Math.PI, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.arc(8, 5.5, 3.2, 0.15, Math.PI * 0.85);
      ctx.stroke();
    }

    // dizzy stars
    if (expr === "bonk" || expr === "hurt") {
      for (let i = 0; i < 3; i++) {
        const a = t * 0.25 + i * (Math.PI * 2 / 3);
        const sx = Math.cos(a) * 18;
        const sy = -22 + Math.sin(a) * 5;
        ctx.fillStyle = i % 2 ? "#facc15" : "#fb923c";
        ctx.font = "12px serif";
        ctx.textAlign = "center";
        ctx.fillText("★", sx, sy);
      }
    }

    ctx.restore();
  }

  function drawLimb(ctx, x1, y1, x2, y2, width, color, shoeColor) {
    ctx.lineCap = "round";
    ctx.strokeStyle = "#2a1610";
    ctx.lineWidth = width + 3.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

    if (shoeColor) {
      ctx.fillStyle = shoeColor;
      ctx.strokeStyle = "#2a1610";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(x2 + 3, y2 + 2, 7.5, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // function-specific dress code renderer (Kasavu saree/mundu, Mayoon, Emerald, Nikkah, Reception)
  function drawOutfitBody(ctx, who, outfit, yTop, h, flare) {
    const style = outfit.style || "kasavu";
    const main = who === "Megha" ? outfit.m : outfit.a;
    const trim = outfit.trim;
    const accent = outfit.accent || trim;
    const yBot = yTop + h;
    const fl = flare || 0;

    if (who === "Megha") {
      // flared saree / lehenga / gown silhouette
      ctx.fillStyle = main;
      ctx.strokeStyle = "#2a1610";
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-11, yTop);
      ctx.lineTo(11, yTop);
      ctx.lineTo(19 + fl, yBot);
      ctx.lineTo(-19 - fl, yBot);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (style === "kasavu") {
        // Kerala Kasavu saree: gold-bordered diagonal pallu drape + wide double kasavu hem
        px(ctx, -10, yTop + 1, 20, 7, "#b45309"); // contrasting gold blouse top
        ctx.strokeStyle = "#d9a93c";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-9, yTop + 2);
        ctx.lineTo(13, yTop + h * 0.62);
        ctx.stroke();
        ctx.strokeStyle = "#fbf3df";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-9, yTop + 2);
        ctx.lineTo(13, yTop + h * 0.62);
        ctx.stroke();
        px(ctx, -17 - fl * 0.8, yBot - 7, 34 + fl * 1.6, 5.5, "#d9a93c");
        px(ctx, -16 - fl * 0.8, yBot - 10, 32 + fl * 1.6, 1.8, "#a87b24");
      } else if (style === "mayoon") {
        // colorful Mayoon lehenga: marigold + turquoise + orange + dark pink bands
        px(ctx, -17 - fl * 0.8, yBot - 5.5, 34 + fl * 1.6, 4.5, "#c2185b");
        px(ctx, -16 - fl * 0.7, yBot - 10, 32 + fl * 1.4, 4, "#1ca9a0");
        px(ctx, -14 - fl * 0.5, yBot - 14, 28 + fl, 3.5, "#e86a17");
        // diagonal dark-pink dupatta sash
        ctx.strokeStyle = "#c2185b"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(-9, yTop + 2); ctx.lineTo(11, yTop + h * 0.55); ctx.stroke();
      } else if (style === "emerald") {
        // Sangeeth & Mehendi: deep emerald with gold zari border & diagonal gold shimmer
        px(ctx, -10, yTop + 1, 20, 4, trim);
        px(ctx, -17 - fl * 0.8, yBot - 6, 34 + fl * 1.6, 5, trim);
        ctx.strokeStyle = trim; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-8, yTop + 4); ctx.lineTo(12, yTop + h * 0.58); ctx.stroke();
      } else if (style === "nikkah") {
        // Blush bridal gown with gold lace hem & pearl waist belt
        px(ctx, -10, yTop + 1, 20, 3.5, "#fff");
        px(ctx, -13, yTop + h * 0.36, 26, 3, "#c9a44f");
        px(ctx, -17 - fl * 0.8, yBot - 6, 34 + fl * 1.6, 4.5, "#e8d5a8");
      } else {
        // Reception: royal navy gown with silver/ice-blue belt & hem
        px(ctx, -10, yTop + 1, 20, 3.5, "#bcd6f2");
        px(ctx, -13, yTop + h * 0.38, 26, 3, "#93c5fd");
        px(ctx, -17 - fl * 0.8, yBot - 5.5, 34 + fl * 1.6, 4.5, "#6fb3e0");
      }
    } else {
      if (style === "kasavu") {
        // Kerala Kasavu Mundu + crisp cream shirt!
        const waistY = yTop + Math.round(h * 0.46);
        // cream shirt top
        outlinedRect(ctx, -12, yTop, 24, waistY - yTop + 3, 5, "#fffdf6");
        px(ctx, -2, yTop + 2, 3.5, waistY - yTop - 1, "#e7d8b7");
        // traditional wrapped Kasavu Mundu (dhoti) with bold gold border!
        outlinedRect(ctx, -13, waistY, 26, yBot - waistY + 6, 3, "#fbf3df");
        px(ctx, -12, yBot - 1, 24, 5.5, "#d9a93c"); // thick gold kasavu mundu border
        px(ctx, -12, yBot - 4, 24, 1.8, "#a87b24");
        // mundu center fold line
        ctx.strokeStyle = "#d9c29c"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(2, waistY + 2); ctx.lineTo(2, yBot + 5); ctx.stroke();
      } else if (style === "mayoon") {
        // Marigold kurta with vibrant turquoise Nehru vest & orange trim
        outlinedRect(ctx, -12, yTop, 24, h, 6, main);
        outlinedRect(ctx, -10, yTop + 2, 20, Math.round(h * 0.62), 3, accent);
        px(ctx, -1, yTop + 3, 2.5, Math.round(h * 0.56), "#f5c527");
        px(ctx, 3, yTop + 7, 5, 2.5, "#e86a17"); // pocket square
      } else if (style === "emerald") {
        // Emerald green Sangeeth / Mehendi kurta with gold mandarin collar & buttons
        outlinedRect(ctx, -12, yTop, 24, h, 6, main);
        px(ctx, -11, yTop + 1, 22, 4, trim);
        px(ctx, -2, yTop + 5, 4, Math.round(h * 0.62), trim);
        px(ctx, -11, yBot - 4, 22, 3, trim);
      } else if (style === "nikkah" || style === "reception") {
        // Formal suit (cream/gold suit for Nikkah; navy suit for Reception)
        outlinedRect(ctx, -12, yTop, 24, h, 5, main);
        // crisp white dress shirt V-neck
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(-6, yTop + 1); ctx.lineTo(6, yTop + 1); ctx.lineTo(0, yTop + 14);
        ctx.closePath(); ctx.fill();
        // tie & pocket square
        ctx.fillStyle = style === "nikkah" ? "#5e101c" : "#6fb3e0";
        ctx.beginPath();
        ctx.moveTo(-2, yTop + 3); ctx.lineTo(2, yTop + 3); ctx.lineTo(2.5, yTop + 16); ctx.lineTo(0, yTop + 19); ctx.lineTo(-2.5, yTop + 16);
        ctx.closePath(); ctx.fill();
        px(ctx, 4, yTop + 9, 5, 2.5, style === "nikkah" ? "#5e101c" : "#bcd6f2");
        px(ctx, -11, yBot - 3, 22, 2.5, trim);
      } else {
        outlinedRect(ctx, -12, yTop, 24, h, 6, main);
        px(ctx, -11, yTop + 1, 22, 4, trim);
      }
    }
  }

  // character helper
  function drawMiniChar(ctx, x, y, who, scale, sitting, walkPhase, flip, theme) {
    scale = scale || 1;
    const outfit = (W.OUTFITS && W.OUTFITS[theme]) || W.OUTFITS.kasavu;
    const legC = who === "Megha" ? outfit.m : (outfit.aBottom || outfit.a);
    const skin = "#f6ba8a";
    const shoe = who === "Megha" ? "#c98b5b" : "#6b3719";

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -scale : scale, scale);

    if (sitting) {
      drawOutfitBody(ctx, who, outfit, -32, 24, 0);
      drawLimb(ctx, 4, -22, 18, -18, 6, skin);
      drawMarioHead(ctx, 0, -46, who, "happy", walkPhase || 0, outfit);
    } else {
      const sw = walkPhase ? Math.sin(walkPhase) * 10 : 0;
      drawLimb(ctx, -2, -40, -10 - sw * 0.7, -26, 6, skin);
      drawLimb(ctx, -4, -18, -6 - sw, -4, 7, legC, shoe);
      drawLimb(ctx, 4, -18, 6 + sw, -4, 7, legC, shoe);

      drawOutfitBody(ctx, who, outfit, -46, 32, 0);

      drawLimb(ctx, 4, -38, 13 + sw * 0.7, -26, 6, skin);
      drawMarioHead(ctx, 0, -61, who, "happy", walkPhase || 0, outfit);
    }
    ctx.restore();
  }

  function drawVehicle(ctx, kind, t, hasShield, isNight, ollieTilt, isJumping) {
    ctx.save();
    if (ollieTilt) ctx.rotate(ollieTilt);

    // headlight
    if (isNight && (kind === "Bus" || kind === "Auto" || kind === "Taxi")) {
      const grad = ctx.createLinearGradient(36, -18, 175, 4);
      grad.addColorStop(0, "rgba(254, 249, 195, 0.44)");
      grad.addColorStop(1, "rgba(254, 249, 195, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(42, -24); ctx.lineTo(175, -52); ctx.lineTo(175, 16); ctx.lineTo(42, -6);
      ctx.closePath();
      ctx.fill();
    }

    if (kind === "Cycle") {
      // bike wheels
      [-23, 25].forEach(function (wx) {
        ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(wx, -13, 13, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6;
        for (let a = 0; a < 4; a++) {
          const ang = t * 0.38 + a * (Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(wx - Math.cos(ang) * 11, -13 - Math.sin(ang) * 11);
          ctx.lineTo(wx + Math.cos(ang) * 11, -13 + Math.sin(ang) * 11);
          ctx.stroke();
        }
      });
      // bike frame
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-23, -13); ctx.lineTo(-7, -33); ctx.lineTo(18, -32); ctx.lineTo(25, -13);
      ctx.moveTo(-7, -33); ctx.lineTo(-1, -13); ctx.lineTo(-23, -13);
      ctx.moveTo(-1, -13); ctx.lineTo(18, -32);
      ctx.stroke();
      // Saddle & handlebars
      ctx.fillStyle = "#1e293b";
      roundRect(ctx, -15, -38, 15, 5, 2); ctx.fill();
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(18, -32); ctx.lineTo(16, -42); ctx.lineTo(24, -42); ctx.stroke();
      // basket
      outlinedRect(ctx, 20, -39, 12, 10, 2, "#d97706");
    } else if (kind === "Skateboard") {
      // Curved skateboard deck
      ctx.fillStyle = "#dc2626";
      ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-34, -14); ctx.quadraticCurveTo(-28, -9, -20, -9);
      ctx.lineTo(20, -9); ctx.quadraticCurveTo(28, -9, 34, -14);
      ctx.lineTo(32, -8); ctx.quadraticCurveTo(26, -4, 20, -4);
      ctx.lineTo(-20, -4); ctx.quadraticCurveTo(-26, -4, -32, -8);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      px(ctx, -18, -9, 36, 3, "#facc15");
      // wheels
      [-18, 18].forEach(function (wx) {
        ctx.fillStyle = "#111827";
        ctx.beginPath(); ctx.arc(wx, -2, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.fillRect(wx + Math.cos(t * 0.55) * 2.5 - 1.5, -2 + Math.sin(t * 0.55) * 2.5 - 1.5, 3, 3);
      });
    } else if (kind === "Bus") {
      // ksrtc bus
      outlinedRect(ctx, -62, -68, 124, 58, 8, "#dc2626");
      px(ctx, -60, -58, 120, 12, "#facc15");
      px(ctx, -60, -22, 120, 5, "#fef08a");
      for (let i = 0; i < 4; i++) {
        outlinedRect(ctx, -52 + i * 27, -45, 21, 19, 3, i === 3 ? "rgba(186,230,253,0.45)" : "#bae6fd");
      }
      ctx.fillStyle = "#fff"; ctx.font = "bold 10px monospace"; ctx.textAlign = "center";
      ctx.fillText("KSRTC EXPRESS", -6, -12);
      drawWheels(ctx, [-38, 38], -8, 11, t);
    } else if (kind === "Auto") {
      // auto rickshaw
      outlinedRect(ctx, -44, -60, 76, 34, 10, "#111827");
      outlinedRect(ctx, -48, -32, 92, 24, 7, "#facc15");
      // cabin cutout
      ctx.fillStyle = "rgba(186, 230, 253, 0.35)";
      roundRect(ctx, -28, -54, 42, 24, 5); ctx.fill();
      outlinedRect(ctx, 16, -52, 15, 20, 4, "#bae6fd");
      px(ctx, 40, -26, 6, 8, "#fef08a");
      ctx.fillStyle = "#111827"; ctx.font = "bold 9px monospace"; ctx.textAlign = "center";
      ctx.fillText("KL-09 AUTO", -6, -16);
      drawWheels(ctx, [-28, 30], -7, 10, t);
    } else if (kind === "Taxi") {
      // taxi
      outlinedRect(ctx, -50, -32, 100, 24, 8, "#facc15");
      outlinedRect(ctx, -32, -55, 62, 26, 10, "#eab308");
      outlinedRect(ctx, -24, -50, 22, 18, 4, "rgba(186,230,253,0.45)");
      outlinedRect(ctx, 2, -50, 22, 18, 4, "rgba(186,230,253,0.5)");
      outlinedRect(ctx, -16, -66, 32, 12, 3, "#111827");
      ctx.fillStyle = "#facc15"; ctx.font = "bold 9px monospace"; ctx.textAlign = "center";
      ctx.fillText("TAXI", 0, -57);
      for (let i = 0; i < 8; i++) px(ctx, -40 + i * 10, -21, 5, 5, i % 2 ? "#111827" : "#fff");
      drawWheels(ctx, [-30, 30], -7, 11, t);
    }

    // shield ring
    if (hasShield > 0) {
      ctx.strokeStyle = hasShield > 1 ? "rgba(56, 189, 248, 0.9)" : "rgba(250, 204, 21, 0.9)";
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.ellipse(0, -34, 65, 42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  }

  function drawWheels(ctx, xs, y, r, t) {
    xs.forEach(function (wx) {
      ctx.fillStyle = "#111827";
      ctx.beginPath(); ctx.arc(wx, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath(); ctx.arc(wx, y, r * 0.45, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
      for (let a = 0; a < 3; a++) {
        const ang = t * 0.45 + a * (Math.PI * 2 / 3);
        ctx.beginPath();
        ctx.moveTo(wx, y);
        ctx.lineTo(wx + Math.cos(ang) * (r - 2), y + Math.sin(ang) * (r - 2));
        ctx.stroke();
      }
    });
  }

  function drawPlayer(ctx, state) {
    const L = W.LEVELS[state.level] || W.LEVELS[0];
    const outfit = W.OUTFITS[L.theme] || W.OUTFITS.kasavu;
    const x = state.pxPos;
    const G = W.DIMS.G;
    const py = state.py;
    const air = py > 2;
    const dk = state.duck && !air;
    const t = state.time;
    const who = state.player;
    const main = who === "Megha" ? outfit.m : outfit.a;
    const trim = outfit.trim;
    const legC = who === "Megha" ? outfit.m : (outfit.aBottom || outfit.a);
    const skin = "#f6ba8a";
    const shoe = who === "Megha" ? "#c98b5b" : "#6b3719";

    const isHit = state.hitTimer > 0;
    const hitType = isHit ? state.hitType : null;

    // Ground shadow
    const shadowScale = Math.max(0.35, 1 - py / 210);
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.ellipse(x, G + 4, (state.boost > 0 ? 44 : 22) * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Speed lines when boosted
    if (state.boost > 0) {
      ctx.strokeStyle = "rgba(255, 243, 180, 0.6)";
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 4; i++) {
        const ly = G - py - 14 - i * 16;
        const len = 22 + ((t * 5 + i * 17) % 30);
        ctx.beginPath();
        ctx.moveTo(x - 42 - i * 7, ly);
        ctx.lineTo(x - 42 - i * 7 - len, ly);
        ctx.stroke();
      }
    }

    ctx.save();

    // hit reaction offset
    let extraX = 0;
    let extraY = 0;
    let extraRot = 0;
    if (hitType === "hole") {
      const p = Math.sin((state.hitTimer / 34) * Math.PI);
      extraY = p * 16; // pothole dip
      extraRot = p * 0.28;
    } else if (hitType === "sign" || hitType === "cow") {
      const p = Math.sin((state.hitTimer / 34) * Math.PI);
      extraX = -p * 12;
      extraRot = -p * 0.22;
    } else if (hitType === "rain") {
      extraX = Math.sin(t * 2.5) * 3.5; // shiver
    }

    ctx.translate(x + extraX, G + 2 - py + extraY);
    if (extraRot) ctx.rotate(extraRot);

    // invuln blink
    if (state.invuln > 0 && !isHit && Math.floor(t / 4) % 2 === 0) {
      ctx.globalAlpha = 0.55;
    }

    // double-jump spin
    if (state.doubleSpin > 0 && air && state.boost === 0) {
      ctx.translate(0, -34);
      ctx.rotate((1 - state.doubleSpin) * Math.PI * 2);
      ctx.translate(0, 34);
    }

    // Ceremony theme glow under feet
    ctx.fillStyle = outfit.glow;
    ctx.beginPath();
    ctx.ellipse(0, -2, state.boost > 0 ? 38 : 20, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // vehicle poses
    if (state.boost > 0 && state.boostName === "Cycle") {
      // cycle rider
      const pedalAng = t * 0.42;
      const p1x = -1 + Math.cos(pedalAng) * 9;
      const p1y = -13 + Math.sin(pedalAng) * 9;
      const p2x = -1 + Math.cos(pedalAng + Math.PI) * 9;
      const p2y = -13 + Math.sin(pedalAng + Math.PI) * 9;

      // Back pedaling leg behind frame
      drawLimb(ctx, -7, -36, p2x, p2y, 6.5, legC, shoe);
      drawVehicle(ctx, "Cycle", t, state.shield, L.night, air ? -0.18 : 0, air);
      // Torso leaned forward on bike
      ctx.save();
      ctx.translate(-7, -37);
      ctx.rotate(0.24);
      drawOutfitBody(ctx, who, outfit, -26, 26, -3);
      ctx.restore();
      // handlebars
      drawLimb(ctx, -7, -36, p1x, p1y, 6.5, legC, shoe);
      drawLimb(ctx, -2, -56, 18, -42, 6, skin);
      drawMarioHead(ctx, 2, -74, who, air ? "jump" : "happy", t, outfit);

    } else if (state.boost > 0 && state.boostName === "Skateboard") {
      // skateboard rider
      const ollie = air ? Math.max(-0.34, Math.min(0.22, state.vy * 0.028)) : Math.sin(t * 0.25) * 0.04;
      const crouch = dk ? 12 : 0;
      ctx.save();
      ctx.rotate(ollie);
      drawVehicle(ctx, "Skateboard", t, state.shield, L.night, 0, air);
      // Bent knees standing on deck
      drawLimb(ctx, -7, -32 + crouch, -14, -12, 7, legC, shoe);
      drawLimb(ctx, 7, -32 + crouch, 13, -12, 7, legC, shoe);
      // Outstretched surfer balance arms
      const bal = Math.sin(t * 0.22) * 5;
      drawLimb(ctx, -8, -50 + crouch, -26, -46 - bal, 6, skin);
      drawOutfitBody(ctx, who, outfit, -57 + crouch, 29, -2);
      drawLimb(ctx, 8, -50 + crouch, 26, -54 + bal, 6, skin);
      drawMarioHead(ctx, 1, -72 + crouch, who, dk ? "duck" : "jump", t, outfit);
      ctx.restore();

    } else if (state.boost > 0 && state.boostName === "Auto") {
      // auto rider
      const bump = Math.abs(Math.sin(t * 0.45)) * 2.5;
      ctx.save();
      ctx.translate(0, -bump);
      drawVehicle(ctx, "Auto", t, state.shield, L.night, 0, air);
      // waving rider
      outlinedRect(ctx, -16, -44, 18, 16, 4, main);
      drawLimb(ctx, -2, -38, 10, -48 + Math.sin(t * 0.35) * 4, 5, skin);
      drawMarioHead(ctx, -7, -54, who, "happy", t, outfit);
      ctx.restore();

    } else if (state.boost > 0 && state.boostName === "Bus") {
      // bus rider
      const bump = Math.abs(Math.sin(t * 0.35)) * 2;
      ctx.save();
      ctx.translate(0, -bump);
      drawVehicle(ctx, "Bus", t, state.shield, L.night, 0, air);
      // window wave
      drawLimb(ctx, 42, -34, 54, -46 + Math.sin(t * 0.45) * 5, 5, skin);
      drawMarioHead(ctx, 39, -46, who, "happy", t, outfit);
      ctx.restore();

    } else if (state.boost > 0 && state.boostName === "Taxi") {
      // taxi driver
      const bump = Math.abs(Math.sin(t * 0.45)) * 2;
      ctx.save();
      ctx.translate(0, -bump);
      // Character inside cabin before taxi frame overlays lower half
      drawMarioHead(ctx, -10, -44, who, "happy", t, outfit);
      drawVehicle(ctx, "Taxi", t, state.shield, L.night, 0, air);
      // Re-draw face clearly through bright front cabin window
      ctx.save();
      ctx.beginPath(); roundRect(ctx, -23, -49, 20, 17, 3); ctx.clip();
      drawMarioHead(ctx, -12, -40, who, "happy", t, outfit);
      ctx.restore();
      ctx.restore();

    } else {
      // on-foot poses
      const sx = state.squashX || 1;
      const sy = state.squashY || 1;
      ctx.scale(sx, sy);

      const expr = isHit
        ? (hitType === "sign" ? "bonk" : "hurt")
        : (air ? "jump" : (dk ? "duck" : "run"));

      if (dk && !isHit) {
        // duck pose
        drawLimb(ctx, -8, -14, -14, -4, 7, legC, shoe);
        drawLimb(ctx, 6, -14, 13, -4, 7, legC, shoe);
        drawOutfitBody(ctx, who, outfit, -35, 22, -2);
        drawLimb(ctx, 8, -24, 18, -18, 6, skin);
        drawMarioHead(ctx, 4, -43, who, "duck", t, outfit);

        // umbrella
        ctx.save();
        ctx.translate(8, -68);
        ctx.strokeStyle = "#5b2d16"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 26); ctx.stroke();
        ctx.fillStyle = "#111827";
        ctx.beginPath(); ctx.arc(0, 2, 26, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 2, 26, Math.PI, 0); ctx.stroke();
        ctx.restore();

      } else if (air && !isHit) {
        // jump pose
        drawLimb(ctx, -5, -24, -16, -8, 7.5, legC, shoe);
        drawLimb(ctx, -8, -46, -21, -34, 6.5, skin);
        drawLimb(ctx, 5, -24, 15, -16, 7.5, legC, shoe);

        drawOutfitBody(ctx, who, outfit, -54, 33, 1);

        // raised arm
        drawLimb(ctx, 8, -48, 17, -76, 6.5, skin);
        ctx.fillStyle = "#fff"; ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(17, -77, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        drawMarioHead(ctx, 1, -68, who, "jump", t, outfit);

      } else {
        // run pose
        const runPhase = t * 0.44;
        const swing = isHit ? Math.sin(t * 1.4) * 14 : Math.sin(runPhase) * 13;
        const bob = isHit ? 0 : Math.abs(Math.cos(runPhase)) * 5.5;

        ctx.translate(0, -bob);

        // Back arm & legs (drawn behind saree/mundu hem so Kasavu mundu drapes over legs naturally!)
        drawLimb(ctx, -4, -46, -6 - swing * 0.9, -30 - Math.abs(swing) * 0.2, 6.5, skin);
        drawLimb(ctx, -4, -22, -4 - swing, -4 - Math.max(0, -swing * 0.35), 7.5, legC, shoe);
        drawLimb(ctx, 4, -22, 4 + swing, -4 - Math.max(0, swing * 0.35), 7.5, legC, shoe);

        const flare = Math.sin(runPhase * 2) * 2.5;
        drawOutfitBody(ctx, who, outfit, -52, 34, flare);

        // front arm
        if (hitType === "sign") {
          drawLimb(ctx, 6, -46, 8, -68, 6.5, skin);
        } else if (hitType === "hole" || hitType === "cow") {
          drawLimb(ctx, 6, -46, 20, -60, 6.5, skin);
        } else {
          drawLimb(ctx, 5, -46, 7 + swing * 0.9, -31 - Math.abs(swing) * 0.2, 6.5, skin);
        }

        drawMarioHead(ctx, 2, -67, who, expr, t, outfit);

        // rain drops
        if (hitType === "rain") {
          ctx.fillStyle = "#38bdf8";
          for (let i = 0; i < 6; i++) {
            const dx = (i - 2.5) * 11 + Math.sin(t + i) * 4;
            const dy = -20 - ((t * 3 + i * 13) % 58);
            ctx.beginPath(); ctx.arc(dx, dy, 2.5, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
    }

    // hit callout
    if (isHit && state.hitTimer > 10) {
      const label = hitType === "sign" ? "BONK! 💥"
        : hitType === "hole" ? "SPLASH! 💦"
        : hitType === "cow" ? "WHOA! 🐄"
        : hitType === "light" ? "SCREECH! 🚦"
        : "SOAKED! 🌧️";
      ctx.save();
      ctx.translate(4, -96);
      ctx.fillStyle = "#fef08a";
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2;
      roundRect(ctx, -40, -13, 80, 22, 11);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#991b1b";
      ctx.font = "bold 11px Jost, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(label, 0, 2);
      ctx.restore();
    }

    ctx.restore();
  }

  
  function drawLandmarkPlate(ctx, cx, y, label) {
    ctx.save();
    ctx.font = "bold 10px Jost, system-ui, sans-serif";
    const w = Math.max(88, ctx.measureText(label).width + 18);
    ctx.fillStyle = "rgba(20, 83, 45, 0.92)";
    roundRect(ctx, cx - w / 2, y - 11, w, 19, 5);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.88)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText(label, cx, y + 2);
    ctx.restore();
  }

  function drawLandmark(ctx, x, name, levelIdx, t) {
    const G = W.DIMS.G - 12;
    const N = (name || "").toUpperCase();

    if (/DAM/.test(N)) {
      ctx.fillStyle = "#4d7c0f";
      ctx.beginPath(); ctx.arc(x + 50, G - 108, 86, Math.PI, 0); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 200, G - 102, 82, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(x, G - 125, 240, 32);
      px(ctx, x, G - 102, 240, 92, "#94a3b8");
      px(ctx, x, G - 102, 240, 10, "#cbd5e1");
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = "rgba(224,242,254,0.9)";
        ctx.beginPath();
        ctx.moveTo(x + 20 + i * 56, G - 90);
        ctx.lineTo(x + 48 + i * 56, G - 90);
        ctx.lineTo(x + 58 + i * 56, G - 8);
        ctx.lineTo(x + 10 + i * 56, G - 8);
        ctx.fill();
      }
      ctx.fillStyle = "#0284c7"; ctx.fillRect(x, G - 16, 240, 22);
      drawLandmarkPlate(ctx, x + 120, G - 134, "MALAMPUZHA DAM");
    } else if (/YAKSHI/.test(N)) {
      ctx.fillStyle = "#0ea5e9"; ctx.fillRect(x, G - 84, 200, 88);
      ctx.fillStyle = "#78716c"; ctx.beginPath(); ctx.arc(x + 100, G + 10, 68, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#d6c7b2"; ctx.beginPath(); ctx.arc(x + 100, G - 128, 22, 0, Math.PI * 2); ctx.fill();
      px(ctx, x + 82, G - 106, 36, 78, "#d6c7b2");
      px(ctx, x + 38, G - 94, 44, 11, "#d6c7b2");
      px(ctx, x + 118, G - 94, 44, 11, "#d6c7b2");
      drawLandmarkPlate(ctx, x + 100, G - 156, "YAKSHI STATUE");
    } else if (/ROPEWAY/.test(N)) {
      [20, 174].forEach(function (o) {
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x + o, G + 10); ctx.lineTo(x + o + 16, G - 175); ctx.lineTo(x + o + 32, G + 10); ctx.stroke();
      });
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x + 36, G - 173); ctx.lineTo(x + 190, G - 144); ctx.stroke();
      [["#dc2626", 74], ["#facc15", 118], ["#2563eb", 158]].forEach(function (c, i) {
        const sway = Math.sin(t * 0.05 + i) * 3;
        const cy = G - 166 + (c[1] - 36) * 0.19;
        px(ctx, x + c[1] + sway, cy, 28, 24, c[0]);
        px(ctx, x + c[1] + 5 + sway, cy + 4, 18, 12, "#bae6fd");
      });
      drawLandmarkPlate(ctx, x + 112, G - 190, "MALAMPUZHA ROPEWAY");
    } else if (/GARDEN/.test(N)) {
      ctx.fillStyle = "#65a30d"; ctx.fillRect(x, G - 52, 210, 62);
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.ellipse(x + 105, G - 6, 84, 24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(x + 105, G - 12, 68, Math.PI, 0); ctx.stroke();
      ctx.font = "18px serif"; ctx.textAlign = "center";
      ctx.fillText("🪷", x + 74, G - 4); ctx.fillText("🪷", x + 136, G + 2);
      drawLandmarkPlate(ctx, x + 105, G - 94, "JAPANESE GARDEN");
    } else if (/FORT/.test(N)) {
      px(ctx, x, G - 104, 210, 114, "#78553a");
      for (let i = 0; i < 7; i++) px(ctx, x + i * 30, G - 124, 18, 22, "#63432b");
      px(ctx, x + 166, G - 150, 44, 160, "#5c3d26");
      ctx.fillStyle = "#292524";
      ctx.beginPath(); ctx.arc(x + 80, G - 14, 28, Math.PI, 0); ctx.fill();
      ctx.fillRect(x + 52, G - 14, 56, 24);
      drawLandmarkPlate(ctx, x + 105, G - 162, "PALAKKAD FORT");
    } else if (/KAVA/.test(N)) {
      ctx.fillStyle = "#365314";
      ctx.beginPath(); ctx.moveTo(x + 82, G + 10); ctx.lineTo(x + 150, G - 170); ctx.lineTo(x + 220, G + 10); ctx.fill();
      ctx.fillStyle = "#4d7c0f";
      ctx.beginPath(); ctx.moveTo(x + 20, G + 10); ctx.lineTo(x + 98, G - 130); ctx.lineTo(x + 176, G + 10); ctx.fill();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.ellipse(x + 62, G - 26, 54, 30, 0, 0, Math.PI * 2); ctx.fill();
      drawLandmarkPlate(ctx, x + 115, G - 180, "KAVA VIEWPOINT");
    } else if (/CHELAKKARA/.test(N)) {
      [0, 108].forEach(function (o, i) {
        px(ctx, x + o, G - 76, 98, 86, i ? "#fef3c7" : "#ffedd5");
        ctx.fillStyle = "#b45309";
        ctx.beginPath(); ctx.moveTo(x + o - 8, G - 74); ctx.lineTo(x + o + 49, G - 116); ctx.lineTo(x + o + 106, G - 74); ctx.fill();
        ctx.font = "16px serif"; ctx.textAlign = "center"; ctx.fillText("🍌🍊", x + o + 49, G - 20);
      });
      drawLandmarkPlate(ctx, x + 104, G - 134, "ചേലക്കര · CHELAKKARA");
    } else if (/ECO GATE/.test(N)) {
      px(ctx, x + 20, G - 144, 20, 154, "#92400e"); px(ctx, x + 176, G - 144, 20, 154, "#92400e");
      px(ctx, x + 6, G - 172, 204, 32, "#78350f");
      drawLandmarkPlate(ctx, x + 108, G - 184, "ANANGANMALA ECO GATE");
    } else if (/SIVA TEMPLE/.test(N)) {
      px(ctx, x + 36, G - 72, 138, 82, "#fff7e6");
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? "#92400e" : "#b45309";
        ctx.beginPath(); ctx.moveTo(x + 26 + i * 16, G - 72 - i * 28); ctx.lineTo(x + 105, G - 110 - i * 28); ctx.lineTo(x + 184 - i * 16, G - 72 - i * 28); ctx.fill();
      }
      drawLandmarkPlate(ctx, x + 105, G - 202, "SIVA TEMPLE");
    } else if (/NALUKETTU/.test(N)) {
      px(ctx, x + 16, G - 70, 180, 80, "#fff7e6");
      ctx.fillStyle = "#991b1b";
      ctx.beginPath(); ctx.moveTo(x - 8, G - 68); ctx.lineTo(x + 106, G - 142); ctx.lineTo(x + 220, G - 68); ctx.fill();
      for (let i = 0; i < 6; i++) px(ctx, x + 28 + i * 28, G - 62, 9, 72, "#7c2d12");
      drawLandmarkPlate(ctx, x + 106, G - 156, "KERALA NALUKETTU");
    } else if (/CHAYA KADA/.test(N)) {
      px(ctx, x + 32, G - 88, 146, 98, "#fef3c7");
      px(ctx, x + 20, G - 114, 170, 26, "#64748b");
      px(ctx, x + 48, G - 58, 54, 44, "#bae6fd");
      ctx.font = "22px serif"; ctx.textAlign = "center"; ctx.fillText("☕🍌", x + 138, G - 52);
      drawLandmarkPlate(ctx, x + 105, G - 126, "CHAYA KADA");
    } else if (/POST OFFICE/.test(N)) {
      px(ctx, x + 24, G - 90, 150, 100, "#ffedd5");
      ctx.fillStyle = "#b45309";
      ctx.beginPath(); ctx.moveTo(x + 12, G - 88); ctx.lineTo(x + 99, G - 138); ctx.lineTo(x + 186, G - 88); ctx.fill();
      px(ctx, x + 182, G - 52, 24, 62, "#dc2626");
      drawLandmarkPlate(ctx, x + 105, G - 150, "INDIA POST");
    } else if (/ANAMALA BRIDGE/.test(N)) {
      px(ctx, x, G - 68, 210, 12, "#94a3b8");
      for (let i = 0; i < 5; i++) px(ctx, x + 14 + i * 44, G - 56, 10, 66, "#64748b");
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(x + 105, G - 140, 82, Math.PI, 0); ctx.stroke();
      drawLandmarkPlate(ctx, x + 105, G - 234, "ANAMALA BRIDGE");
    } else if (/ANANGANMALA/.test(N)) {
      ctx.fillStyle = "#57534e";
      ctx.beginPath(); ctx.moveTo(x, G + 10); ctx.lineTo(x + 50, G - 118); ctx.lineTo(x + 138, G - 172); ctx.lineTo(x + 215, G + 10); ctx.fill();
      drawLandmarkPlate(ctx, x + 115, G - 184, "ANANGANMALA HILLS");
    } else if (/OTTAPALAM STATION/.test(N)) {
      px(ctx, x, G - 88, 210, 98, "#ffedd5");
      ctx.fillStyle = "#b45309";
      ctx.beginPath(); ctx.moveTo(x - 8, G - 86); ctx.lineTo(x + 105, G - 134); ctx.lineTo(x + 218, G - 86); ctx.fill();
      px(ctx, x + 38, G - 166, 134, 28, "#facc15");
      ctx.fillStyle = "#111827"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("ഒറ്റപ്പാലം · OTP", x + 105, G - 147);
    } else if (/BUS STAND/.test(N)) {
      px(ctx, x, G - 132, 210, 20, "#94a3b8");
      for (let i = 0; i < 4; i++) px(ctx, x + 14 + i * 56, G - 112, 9, 122, "#64748b");
      [14, 112].forEach(function (o) {
        px(ctx, x + o, G - 56, 84, 60, "#dc2626"); px(ctx, x + o, G - 56, 84, 14, "#facc15");
      });
      drawLandmarkPlate(ctx, x + 105, G - 146, "OTTAPALAM BUS STAND");
    } else if (/KALYAN SILKS/.test(N)) {
      px(ctx, x + 20, G - 180, 170, 190, "#0ea5e9");
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) px(ctx, x + 32 + c * 50, G - 154 + r * 36, 38, 26, "#e0f2fe");
      px(ctx, x + 10, G - 214, 190, 34, "#5e101c");
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(x + 10, G - 214, 190, 34);
      ctx.fillStyle = "#facc15"; ctx.font = "bold 15px Georgia"; ctx.textAlign = "center";
      ctx.fillText("KALYAN SILKS", x + 105, G - 191);
    } else if (/NSS COLLEGE|BHAGAVATHY|KUNCHAN|VARIKKASSERI|OTTAPALAM JUNCTION/.test(N)) {
      px(ctx, x + 10, G - 92, 190, 102, "#fef3c7");
      ctx.fillStyle = "#991b1b";
      ctx.beginPath(); ctx.moveTo(x - 4, G - 90); ctx.lineTo(x + 105, G - 146); ctx.lineTo(x + 214, G - 90); ctx.fill();
      for (let i = 0; i < 6; i++) px(ctx, x + 22 + i * 30, G - 84, 9, 94, "#92400e");
      drawLandmarkPlate(ctx, x + 105, G - 158, N);
    } else if (/WEDDING ARCH/.test(N)) {
      px(ctx, x + 18, G - 160, 14, 170, "#a87b24"); px(ctx, x + 178, G - 160, 14, 170, "#a87b24");
      px(ctx, x + 4, G - 186, 202, 28, "#5e101c");
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 ? "#facc15" : "#f97316";
        ctx.beginPath(); ctx.arc(x + 24 + i * 23, G - 172 + Math.sin(i) * 5, 7, 0, Math.PI * 2); ctx.fill();
      }
      drawLandmarkPlate(ctx, x + 105, G - 200, "WEDDING ARCH");
    } else if (/BUS STOP/.test(N)) {
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(x + 105, G - 76, 78, Math.PI, 0); ctx.stroke();
      px(ctx, x + 30, G - 76, 10, 86, "#64748b"); px(ctx, x + 170, G - 76, 10, 86, "#64748b");
      drawLandmarkPlate(ctx, x + 105, G - 166, "BUS STOP");
    } else if (/TEMPLE GOPURAM/.test(N)) {
      for (let i = 0; i < 6; i++) {
        px(ctx, x + 30 + i * 12, G - 32 - i * 26, 150 - i * 24, 28, "#451a03");
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(x + 30 + i * 12, G - 32 - i * 26, 150 - i * 24, 28);
      }
      drawLandmarkPlate(ctx, x + 105, G - 204, "TEMPLE GOPURAM");
    } else if (/KOTTAYIL/.test(N)) {
      px(ctx, x + 6, G - 150, 198, 160, "#f8fafc");
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) px(ctx, x + 20 + c * 46, G - 134 + r * 36, 34, 24, "#fde68a");
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(x + 105, G - 14, 44, Math.PI, 0); ctx.stroke();
      drawLandmarkPlate(ctx, x + 105, G - 166, N);
    } else {
      px(ctx, x + 20, G - 110, 170, 120, "#fff7e6");
      ctx.fillStyle = "#b45309";
      ctx.beginPath(); ctx.moveTo(x + 8, G - 108); ctx.lineTo(x + 105, G - 158); ctx.lineTo(x + 202, G - 108); ctx.fill();
      drawLandmarkPlate(ctx, x + 105, G - 170, N);
    }
  }

  function drawBackground(ctx, state) {
    const L = W.LEVELS[state.level] || W.LEVELS[0];
    const CW = W.DIMS.W;
    const CH = W.DIMS.H;
    const G = W.DIMS.G;
    const t = state.time;
    const scroll = state.worldX;
    const prog = Math.min(1, state.dist / L.goal);

    // sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, G);
    skyGrad.addColorStop(0, L.sky[0]);
    skyGrad.addColorStop(0.62, L.sky[1]);
    skyGrad.addColorStop(1, L.sky[2]);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, CW, CH);

    // sun & moon
    if (L.night) {
      for (let i = 0; i < 50; i++) {
        const sx = (i * 89 + 13) % CW;
        const sy = (i * 61 + 17) % Math.max(120, G - 140);
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.04 + i));
        ctx.fillStyle = "rgba(255,250,220," + tw.toFixed(2) + ")";
        ctx.fillRect(sx, sy, i % 4 === 0 ? 3 : 2, i % 4 === 0 ? 3 : 2);
      }
      ctx.fillStyle = "rgba(254, 249, 195, 0.14)";
      ctx.beginPath(); ctx.arc(CW - 64, 62, 36, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fef9c3";
      ctx.beginPath(); ctx.arc(CW - 64, 62, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = L.sky[0];
      ctx.beginPath(); ctx.arc(CW - 54, 55, 17, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "rgba(255, 226, 120, 0.25)";
      ctx.beginPath(); ctx.arc(CW - 62, 62, 38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd94d";
      ctx.beginPath(); ctx.arc(CW - 62, 62, 22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(245, 158, 11, 0.6)"; ctx.lineWidth = 3; ctx.stroke();
    }

    // clouds
    ctx.fillStyle = L.night ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.82)";
    for (let i = 0; i < 6; i++) {
      const cx = (((i * 145 - scroll * 0.12) % 780) + 780) % 780 - 120;
      const cy = 42 + (i % 3) * 44;
      ctx.beginPath();
      ctx.arc(cx, cy, 15, 0, Math.PI * 2);
      ctx.arc(cx + 18, cy - 6, 19, 0, Math.PI * 2);
      ctx.arc(cx + 36, cy, 14, 0, Math.PI * 2);
      ctx.fill();
    }

    // hills
    ctx.fillStyle = L.hillColor[0];
    ctx.beginPath(); ctx.moveTo(0, G);
    for (let x = -40; x <= CW + 60; x += 36) {
      const wx = x + scroll * 0.16;
      const hy = G - 66 - Math.sin(wx * 0.008) * 32 - Math.cos(wx * 0.019) * 14;
      ctx.lineTo(x, hy);
    }
    ctx.lineTo(CW + 60, G); ctx.closePath(); ctx.fill();

    ctx.fillStyle = L.hillColor[1];
    ctx.beginPath(); ctx.moveTo(0, G);
    for (let x = -40; x <= CW + 60; x += 30) {
      const wx = x + scroll * 0.28;
      const hy = G - 34 - Math.sin(wx * 0.013 + 1.2) * 18 - Math.cos(wx * 0.025) * 9;
      ctx.lineTo(x, hy);
    }
    ctx.lineTo(CW + 60, G); ctx.closePath(); ctx.fill();

    // palms
    for (let i = 0; i < 5; i++) {
      const tx = (((i * 150 - scroll * 0.42) % 750) + 750) % 750 - 120;
      const sway = Math.sin(t * 0.03 + i) * 3;
      ctx.strokeStyle = L.night ? "#2d1f14" : "#6d4222"; ctx.lineWidth = 7.5;
      ctx.beginPath(); ctx.moveTo(tx, G - 6); ctx.quadraticCurveTo(tx - 6, G - 62, tx + 4 + sway, G - 108); ctx.stroke();
      ctx.strokeStyle = L.night ? "#0f3d26" : "#1f7a3a"; ctx.lineWidth = 4.2;
      for (let a = -2; a <= 2; a++) {
        ctx.beginPath();
        ctx.moveTo(tx + 4 + sway, G - 108);
        ctx.quadraticCurveTo(tx + 4 + sway + a * 18, G - 130, tx + 4 + sway + a * 32, G - 110 + Math.abs(a) * 5);
        ctx.stroke();
      }
    }

    // paired landmarks and synced Malayalam place signs (spaced apart, zero repeats)
    if (!state.storyBg) {
      if (L.startDam && prog < 0.14) {
        const dx = 180 - state.dist * 3.1;
        drawLandmark(ctx, dx, "MALAMPUZHA DAM", state.level, t);
        const sx = dx - 44;
        if (sx > -110 && sx < CW + 60) {
          px(ctx, sx, G - 26, 5, 30, "#4b5563");
          ctx.fillStyle = "#14532d"; roundRect(ctx, sx - 44, G - 54, 94, 26, 4); ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("മലമ്പുഴ", sx + 3, G - 37);
        }
      }
      const stops = L.stops || [];
      stops.forEach(function (stop) {
        const halfWin = 0.092;
        if (prog > stop.at - halfWin && prog < stop.at + halfWin) {
          const u = (prog - (stop.at - halfWin)) / (halfWin * 2);
          const lx = (CW + 70) - u * (CW + 360);
          drawLandmark(ctx, lx, stop.landmark, state.level, t);
          if (stop.sign) {
            const sx = lx - 48;
            if (sx > -120 && sx < CW + 60) {
              ctx.font = "bold 11px sans-serif";
              const sw = Math.max(88, ctx.measureText(stop.sign).width + 22);
              px(ctx, sx, G - 26, 5, 30, "#4b5563");
              ctx.fillStyle = "#14532d"; roundRect(ctx, sx - sw / 2 + 2, G - 54, sw, 26, 4); ctx.fill();
              ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
              ctx.fillStyle = "#fff"; ctx.textAlign = "center";
              ctx.fillText(stop.sign, sx + 2, G - 37);
            }
          }
        }
      });
    }

    // road
    px(ctx, 0, G - 12, CW, 14, L.night ? "#134e2a" : "#2fa84f");
    px(ctx, 0, G + 2, CW, CH - G - 2, L.night ? "#1e2433" : "#3a3f4b");
    const stripeOff = -(scroll % 54);
    ctx.fillStyle = L.night ? "rgba(250, 204, 21, 0.55)" : "rgba(254, 240, 138, 0.85)";
    for (let x = stripeOff - 54; x < CW + 54; x += 54) ctx.fillRect(Math.round(x), G + 28, 26, 4);

    // kerb
    const kerbOff = -(scroll % 40);
    for (let x = kerbOff - 40; x < CW + 40; x += 40) {
      px(ctx, x, G - 1, 20, 5, "#f8fafc");
      px(ctx, x + 20, G - 1, 20, 5, "#5e101c");
    }

    drawAmbient(ctx, L, t);

    // finish arch
    if (!state.storyBg && prog > 0.86) {
      const fx = CW - ((prog - 0.86) / 0.14) * 350;
      px(ctx, fx, G - 146, 13, 148, "#c9a44f"); px(ctx, fx + 92, G - 146, 13, 148, "#c9a44f");
      ctx.fillStyle = "#5e101c"; roundRect(ctx, fx - 12, G - 174, 130, 30, 6); ctx.fill();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.stroke();
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = i % 2 ? "#facc15" : "#f97316";
        ctx.beginPath(); ctx.arc(fx + 9 + i * 11, G - 140 + Math.sin((i / 8) * Math.PI) * 14, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#fef3c7"; ctx.font = "bold 11px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText(L.venue, fx + 53, G - 154);
    }
  }

  function drawAmbient(ctx, L, t) {
    const CW = W.DIMS.W;
    const G = W.DIMS.G;
    if (L.ambient === "fireflies") {
      for (let i = 0; i < 14; i++) {
        const x = ((i * 73 + Math.sin(t * 0.02 + i) * 36) % CW + CW) % CW;
        const y = 70 + ((i * 41 + Math.cos(t * 0.03 + i) * 24) % Math.max(120, G - 110));
        const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 0.07 + i * 2));
        ctx.fillStyle = "rgba(190, 242, 100, " + a.toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (L.ambient === "petals") {
      const colors = ["#facc15", "#f97316", "#ec4899"];
      for (let i = 0; i < 12; i++) {
        const x = ((CW - ((t * 1.4 + i * 67) % (CW + 40))) + CW) % CW;
        const y = (t * 0.9 + i * 47) % (G - 20);
        ctx.fillStyle = colors[i % 3];
        ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.06 + i); ctx.fillRect(-3, -2, 6, 4); ctx.restore();
      }
    } else if (L.ambient === "sparkles") {
      for (let i = 0; i < 12; i++) {
        const x = (i * 61 + t * 0.3) % CW;
        const y = 50 + ((i * 47) % Math.max(120, G - 90));
        const a = 0.2 + 0.6 * Math.abs(Math.sin(t * 0.06 + i));
        ctx.fillStyle = "rgba(255, 243, 180, " + a.toFixed(2) + ")";
        ctx.fillRect(x, y, 3, 3);
      }
    }
  }

  function drawItems(ctx, state) {
    const t = state.time;
    const G = W.DIMS.G;
    state.items.forEach(function (it) {
      const bob = Math.sin(t * 0.14 + it.x * 0.04) * 5;
      const y = G - it.offsetY + bob;
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.translate(it.x, y);

      if (it.kind === "Patient") {
        ctx.fillStyle = "rgba(254, 242, 242, 0.95)";
        ctx.beginPath(); ctx.arc(0, -8, 22 + Math.sin(t * 0.18) * 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.5; ctx.stroke();
      } else if (it.category === "vehicle") {
        const affordable = state.money >= it.cost;
        ctx.fillStyle = affordable ? "rgba(254, 249, 231, 0.95)" : "rgba(241, 245, 249, 0.9)";
        ctx.beginPath(); ctx.arc(0, -8, 22, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = affordable ? "#d97706" : "#94a3b8"; ctx.lineWidth = 2.5; ctx.stroke();
      } else if (it.skyOnly) {
        ctx.fillStyle = "rgba(255, 241, 242, 0.96)";
        ctx.beginPath(); ctx.arc(0, -8, 19 + Math.sin(t * 0.2) * 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2.4; ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(253, 249, 238, 0.92)";
        ctx.beginPath(); ctx.arc(0, -7, 15, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#c9a44f"; ctx.lineWidth = 2; ctx.stroke();
      }

      ctx.shadowColor = "rgba(0,0,0,0.28)"; ctx.shadowBlur = 4;
      ctx.font = (it.category === "collect" && !it.skyOnly ? "22px" : "27px") + " serif";
      ctx.textAlign = "center";
      ctx.fillText(it.icon, 0, 2);
      ctx.shadowBlur = 0;

      if (it.skyOnly) {
        ctx.fillStyle = "#9f1239";
        roundRect(ctx, -20, 8, 40, 14, 7); ctx.fill();
        ctx.fillStyle = "#fef08a"; ctx.font = "bold 9.5px Jost, sans-serif";
        ctx.fillText("▲×2", 0, 18.5);
      } else if (it.category === "vehicle") {
        const affordable = state.money >= it.cost;
        ctx.fillStyle = affordable ? "#15803d" : "#991b1b";
        roundRect(ctx, -20, 8, 40, 15, 7); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.font = "bold 10px Jost, sans-serif";
        ctx.fillText(it.cost === 0 ? "FREE" : "₹" + it.cost, 0, 19);
      } else if (it.kind === "Patient") {
        ctx.fillStyle = "#991b1b";
        roundRect(ctx, -22, 8, 44, 15, 7); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.font = "bold 10px Jost, sans-serif";
        ctx.fillText("QUIZ", 0, 19);
      }
      ctx.restore();
    });
  }

  
  function drawObstacles(ctx, state) {
    const t = state.time;
    const G = W.DIMS.G;
    const CW = W.DIMS.W;

    state.obs.forEach(function (o) {
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.textAlign = "center";

      if (o.type === "hole") {
        const cx = o.x + o.w / 2;
        const cy = G + 6;
        // pothole
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.ellipse(cx, cy, o.w * 0.5, 13, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#3b2314";
        ctx.beginPath(); ctx.ellipse(cx, cy, o.w * 0.43, 9.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0ea5e9"; // puddle
        ctx.beginPath(); ctx.ellipse(cx, cy + 1, o.w * 0.32, 6, 0, 0, Math.PI * 2); ctx.fill();
        // puddle ripple
        const rip = ((((t * 0.4 + o.x) % 14) + 14) % 14) / 14;
        ctx.strokeStyle = "rgba(255,255,255," + Math.max(0, 0.7 - rip * 0.7).toFixed(2) + ")";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy + 1, Math.max(1, o.w * 0.1 + rip * 14), Math.max(1, 2 + rip * 4), 0, 0, Math.PI * 2);
        ctx.stroke();

        // pothole splash
        if (o.hitTimer > 0) {
          const sp = Math.max(0, Math.min(1, 1 - o.hitTimer / 28));
          ctx.fillStyle = "#78350f";
          for (let i = -3; i <= 3; i++) {
            const sx = cx + i * (8 + sp * 14);
            const sy = cy - Math.sin(sp * Math.PI) * (28 + (3 - Math.abs(i)) * 10);
            ctx.beginPath(); ctx.arc(sx, sy, Math.max(1, 4.5 * (1 - sp * 0.5)), 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = "#38bdf8";
          for (let i = -2; i <= 2; i++) {
            const sx = cx + i * (10 + sp * 18);
            const sy = cy - Math.sin(sp * Math.PI) * (36 + (2 - Math.abs(i)) * 9);
            ctx.beginPath(); ctx.arc(sx, sy, Math.max(1, 3.5 * (1 - sp * 0.4)), 0, Math.PI * 2); ctx.fill();
          }
        }

        // Roadwork barricade cone/sign
        px(ctx, cx + o.w * 0.42, cy - 40, 4, 40, "#5b2d16");
        ctx.save();
        ctx.translate(cx + o.w * 0.44, cy - 50);
        ctx.rotate(Math.PI / 4 + (o.hitTimer > 0 ? Math.sin(o.hitTimer * 0.8) * 0.3 : 0));
        ctx.fillStyle = "#f97316"; ctx.fillRect(-12, -12, 24, 24);
        ctx.strokeStyle = "#111827"; ctx.lineWidth = 2; ctx.strokeRect(-12, -12, 24, 24);
        ctx.restore();
        ctx.font = "13px serif"; ctx.fillText("🚧", cx + o.w * 0.44, cy - 45);

      } else if (o.type === "cow") {
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.beginPath(); ctx.ellipse(o.x + 28, G + 8, 25, 6, 0, 0, Math.PI * 2); ctx.fill();
        const kick = o.hitTimer > 0 ? -Math.sin((o.hitTimer / 28) * Math.PI) * 14 : Math.sin(t * 0.12 + o.x) * 2;
        ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 5;
        ctx.font = "44px serif";
        ctx.fillText("🐄", o.x + 28, G + 6 + kick);
        ctx.shadowBlur = 0;

        if (o.hitTimer > 0) {
          // Comic MOO! speech bubble
          ctx.fillStyle = "#fff"; ctx.strokeStyle = "#2a1610"; ctx.lineWidth = 2;
          roundRect(ctx, o.x + 6, G - 62, 46, 20, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#5e101c"; ctx.font = "bold 10px Jost, sans-serif";
          ctx.fillText("MOO!", o.x + 29, G - 48);
        }

      } else if (o.type === "light") {
        px(ctx, o.x + 24, G - 74, 6, 80, "#475569");
        ctx.fillStyle = "#1e293b"; roundRect(ctx, o.x + 15, G - 80, 24, 46, 5); ctx.fill();
        const flash = o.hitTimer > 0 ? 1 : (0.65 + 0.35 * Math.sin(t * 0.25));
        ctx.fillStyle = "rgba(239, 68, 68, " + (o.hitTimer > 0 ? 0.65 : 0.35 * flash).toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(o.x + 27, G - 68, o.hitTimer > 0 ? 22 : 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(o.x + 27, G - 68, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#451a03"; ctx.beginPath(); ctx.arc(o.x + 27, G - 55, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#052e16"; ctx.beginPath(); ctx.arc(o.x + 27, G - 42, 4.5, 0, Math.PI * 2); ctx.fill();

      } else if (o.type === "sign") {
        // natural roadside tree with low hanging branch (duck under, or double-jump over the crown)
        const pivotX = o.x + 54;
        const gapTop = G - 66;
        const crownTop = G - 156;

        // tree trunk
        px(ctx, pivotX - 2, crownTop + 26, 10, G - crownTop - 22, "#5b3216");
        px(ctx, pivotX, crownTop + 26, 3.5, G - crownTop - 22, "#7c4722");

        // natural rounded leafy treetop (open sky clearly visible above crownTop)
        ctx.fillStyle = "#15803d";
        ctx.beginPath();
        ctx.arc(o.x + 14, crownTop + 42, 22, 0, Math.PI * 2);
        ctx.arc(o.x + 34, crownTop + 28, 26, 0, Math.PI * 2);
        ctx.arc(o.x + 54, crownTop + 42, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#16a34a";
        ctx.beginPath();
        ctx.arc(o.x + 24, crownTop + 34, 18, 0, Math.PI * 2);
        ctx.arc(o.x + 44, crownTop + 36, 18, 0, Math.PI * 2);
        ctx.fill();

        // overhanging low branch that snaps & wobbles when struck
        ctx.save();
        ctx.translate(pivotX, gapTop - 12);
        const gentleSway = Math.sin(t * 0.08 + o.x * 0.05) * 0.04;
        const strikeSnap = o.hitTimer > 0 ? Math.sin(o.hitTimer * 0.9) * (o.hitTimer / 28) * 0.55 - 0.16 : 0;
        ctx.rotate(gentleSway + strikeSnap);

        ctx.strokeStyle = "#4a2511"; ctx.lineWidth = 7.5; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-26, 14, -52, 2); ctx.stroke();

        ctx.fillStyle = "#15803d";
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.ellipse(-44 + i * 13, 12 + (i % 2) * 4, 13, 7.5, 0.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.font = "15px serif";
        ctx.fillText("🌿", -34, 17); ctx.fillText("🍃", -16, 16);
        ctx.restore();

      } else if (o.type === "rain") {
        // floating monsoon cloud at double-jump clearance height with rain falling beneath
        const cloudY = G - 146;

        // animated diagonal raindrops falling from cloud down to road
        ctx.strokeStyle = "rgba(125, 211, 252, 0.92)"; ctx.lineWidth = 2.2;
        for (let i = 0; i < 6; i++) {
          for (let r = 0; r < 2; r++) {
            const rx = o.x + 6 + i * 9;
            const ry = cloudY + 14 + ((t * 5.8 + i * 19 + r * 64) % 124);
            ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 11); ctx.stroke();
          }
        }

        // mini lightning flash on hit
        if (o.hitTimer > 14) {
          ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(o.x + 28, cloudY + 12); ctx.lineTo(o.x + 20, cloudY + 54);
          ctx.lineTo(o.x + 32, cloudY + 58); ctx.lineTo(o.x + 22, G - 24);
          ctx.stroke();
        }

        // soft shaded grey-blue storm cloud (open sky cleanly above it!)
        ctx.fillStyle = "#64748b";
        ctx.beginPath();
        ctx.arc(o.x + 12, cloudY + 4, 17, 0, Math.PI * 2);
        ctx.arc(o.x + 29, cloudY - 4, 21, 0, Math.PI * 2);
        ctx.arc(o.x + 47, cloudY + 4, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#94a3b8";
        ctx.beginPath();
        ctx.arc(o.x + 22, cloudY - 2, 15, 0, Math.PI * 2);
        ctx.arc(o.x + 38, cloudY, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#475569";
        roundRect(ctx, o.x + 2, cloudY + 6, 54, 12, 6);
        ctx.fill();
      }

      // clear duck/jump tags (level 1 hints + subtle duck-only cue on tall canopies)
      if (!o.hit && o.x > state.pxPos + 10 && o.x < CW - 16) {
        const isDuck = o.type === "sign" || o.type === "rain";
        if (state.level === 0 && o.hint) {
          ctx.fillStyle = isDuck ? "rgba(168, 123, 36, 0.95)" : "rgba(94, 16, 28, 0.95)";
          const hy = isDuck ? G - 52 : G - 66;
          roundRect(ctx, o.x + 1, hy, 56, 18, 9); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.font = "bold 9.5px Jost, sans-serif";
          ctx.fillText(isDuck ? "▼ DUCK!" : "▲ JUMP", o.x + 29, hy + 12.5);
        }
      }

      ctx.restore();
    });
  }

  function drawEffects(ctx, state) {
    const CW = W.DIMS.W;
    state.parts.forEach(function (p) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.l / p.maxL);
      ctx.fillStyle = p.c;
      if (p.shape === "leaf") {
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot || 0) + p.l * 0.15);
        ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.2, 0, 0, Math.PI * 2); ctx.fill();
      } else if (p.shape === "circle") {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size || 4, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot || 0);
        ctx.fillRect(-(p.size || 5) / 2, -(p.size || 5) / 2, p.size || 5, p.size || 5);
      }
      ctx.restore();
    });

    state.floats.forEach(function (f) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, f.l / 24);
      ctx.font = "bold 14px Jost, sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "rgba(253, 249, 238, 0.95)";
      ctx.strokeText(f.t, f.x, f.y);
      ctx.fillStyle = f.color || "#5e101c";
      ctx.fillText(f.t, f.x, f.y);
      ctx.restore();
    });

    if (state.banner && state.banner.timer > 0) {
      const b = state.banner;
      const alpha = Math.min(1, b.timer / 18, (b.maxTimer - b.timer + 8) / 10);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.font = "bold 13px Georgia, serif";
      const text = b.icon + " " + b.text;
      const tw = Math.min(CW - 20, Math.max(165, ctx.measureText(text).width + 28));
      const bx = (CW - tw) / 2;
      const by = 14;
      ctx.fillStyle = b.tone === "warn" ? "rgba(153, 27, 27, 0.94)" : "rgba(94, 16, 28, 0.94)";
      roundRect(ctx, bx, by, tw, 32, 16); ctx.fill();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#fef9ee"; ctx.textAlign = "center";
      ctx.fillText(text, CW / 2, by + 20);
      ctx.restore();
    }
  }

  function renderRunFrame(ctx, state) {
    ctx.save();
    if (state.shake > 0) {
      ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
    }
    drawBackground(ctx, state);
    drawItems(ctx, state);
    drawObstacles(ctx, state);
    drawPlayer(ctx, state);
    drawEffects(ctx, state);
    ctx.restore();
  }

  W.Renderer = {
    setupHiDPI: setupHiDPI,
    px: px,
    roundRect: roundRect,
    drawMiniChar: drawMiniChar,
    drawBackground: drawBackground,
    renderRunFrame: renderRunFrame
  };
})(window.WeddingGame = window.WeddingGame || {});
