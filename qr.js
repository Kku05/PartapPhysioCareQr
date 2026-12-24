(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PartapQR = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Error Correction Level M specs for QR Versions 1..6 (up to 106 UTF-8 bytes)
  var VERSIONS_M = [
    null,
    { size: 21, dataCW: 16, blocks: 1, ecPerBlock: 10 },
    { size: 25, dataCW: 28, blocks: 1, ecPerBlock: 16 },
    { size: 29, dataCW: 44, blocks: 1, ecPerBlock: 26 },
    { size: 33, dataCW: 64, blocks: 2, ecPerBlock: 18 },
    { size: 37, dataCW: 86, blocks: 2, ecPerBlock: 24 },
    { size: 41, dataCW: 108, blocks: 4, ecPerBlock: 16 }
  ];

  var GF_EXP = new Array(512);
  var GF_LOG = new Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGenerator(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecLen) {
    var gen = rsGenerator(ecLen);
    var res = data.slice();
    for (var z = 0; z < ecLen; z++) res.push(0);
    for (var i = 0; i < data.length; i++) {
      var coef = res[i];
      if (coef !== 0) {
        for (var j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    var utf8 = unescape(encodeURIComponent(str));
    var out = [];
    for (var i = 0; i < utf8.length; i++) out.push(utf8.charCodeAt(i));
    return out;
  }

  function pushBits(bits, value, count) {
    for (var i = count - 1; i >= 0; i--) {
      bits.push((value >> i) & 1);
    }
  }

  function encodeDataBits(bytes, spec) {
    var bits = [];
    pushBits(bits, 0x4, 4); // Byte mode
    pushBits(bits, bytes.length, 8);
    for (var i = 0; i < bytes.length; i++) {
      pushBits(bits, bytes[i], 8);
    }
    var maxBits = spec.dataCW * 8;
    var termLen = Math.min(4, maxBits - bits.length);
    for (var t = 0; t < termLen; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    var pad = [0xec, 0x11];
    var padIdx = 0;
    while (bits.length < maxBits) {
      pushBits(bits, pad[padIdx % 2], 8);
      padIdx++;
    }

    var codewords = [];
    for (var b = 0; b < bits.length; b += 8) {
      var val = 0;
      for (var k = 0; k < 8; k++) val = (val << 1) | bits[b + k];
      codewords.push(val);
    }
    return codewords;
  }

  function interleaveCodewords(dataCW, spec) {
    var blockSize = spec.dataCW / spec.blocks;
    var dataBlocks = [];
    var ecBlocks = [];
    for (var b = 0; b < spec.blocks; b++) {
      var slice = dataCW.slice(b * blockSize, (b + 1) * blockSize);
      dataBlocks.push(slice);
      ecBlocks.push(rsCompute(slice, spec.ecPerBlock));
    }
    var outBits = [];
    for (var i = 0; i < blockSize; i++) {
      for (var db = 0; db < spec.blocks; db++) pushBits(outBits, dataBlocks[db][i], 8);
    }
    for (var e = 0; e < spec.ecPerBlock; e++) {
      for (var eb = 0; eb < spec.blocks; eb++) pushBits(outBits, ecBlocks[eb][e], 8);
    }
    return outBits;
  }

  function makeGrid(size) {
    var grid = [];
    var fixed = [];
    for (var r = 0; r < size; r++) {
      grid.push(new Array(size).fill(0));
      fixed.push(new Array(size).fill(false));
    }
    return { grid: grid, fixed: fixed };
  }

  function setFixed(state, r, c, val) {
    if (r < 0 || c < 0 || r >= state.grid.length || c >= state.grid.length) return;
    state.grid[r][c] = val ? 1 : 0;
    state.fixed[r][c] = true;
  }

  function drawFinder(state, top, left) {
    for (var r = -1; r <= 7; r++) {
      for (var c = -1; c <= 7; c++) {
        var inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        var dark = inBox && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setFixed(state, top + r, left + c, dark ? 1 : 0);
      }
    }
  }

  function drawAlignment(state, centerR, centerC) {
    for (var r = -2; r <= 2; r++) {
      for (var c = -2; c <= 2; c++) {
        var dark = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
        setFixed(state, centerR + r, centerC + c, dark ? 1 : 0);
      }
    }
  }

  function setupBaseMatrix(version, spec) {
    var size = spec.size;
    var state = makeGrid(size);

    drawFinder(state, 0, 0);
    drawFinder(state, 0, size - 7);
    drawFinder(state, size - 7, 0);

    if (version >= 2) {
      drawAlignment(state, size - 7, size - 7);
    }

    for (var i = 8; i < size - 8; i++) {
      setFixed(state, 6, i, i % 2 === 0 ? 1 : 0);
      setFixed(state, i, 6, i % 2 === 0 ? 1 : 0);
    }

    // Dark module + reserve format info cells
    setFixed(state, size - 8, 8, 1);
    for (var f = 0; f < 9; f++) {
      if (f !== 6) {
        state.fixed[8][f] = true;
        state.fixed[f][8] = true;
      }
    }
    for (var k = 0; k < 8; k++) {
      state.fixed[8][size - 1 - k] = true;
      if (k < 7) state.fixed[size - 1 - k][8] = true;
    }
    return state;
  }

  function placeData(state, bits) {
    var size = state.grid.length;
    var bitIdx = 0;
    var up = true;
    for (var col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (var step = 0; step < size; step++) {
        var r = up ? size - 1 - step : step;
        for (var dx = 0; dx < 2; dx++) {
          var c = col - dx;
          if (!state.fixed[r][c]) {
            state.grid[r][c] = bitIdx < bits.length ? bits[bitIdx++] : 0;
          }
        }
      }
      up = !up;
    }
  }

  function maskBit(maskId, r, c) {
    switch (maskId) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function computeFormatBits(maskId) {
    // EC Level M = 00
    var data = maskId;
    var rem = data << 10;
    for (var i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) rem ^= (0x537 << (i - 10));
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function applyMaskAndFormat(base, maskId) {
    var size = base.grid.length;
    var m = base.grid.map(function (row) { return row.slice(); });
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        if (!base.fixed[r][c] && maskBit(maskId, r, c)) {
          m[r][c] ^= 1;
        }
      }
    }
    var fmt = computeFormatBits(maskId);
    for (var i = 0; i < 15; i++) {
      var bit = (fmt >> i) & 1;
      // Copy 1
      if (i < 6) m[i][8] = bit;
      else if (i < 8) m[i + 1][8] = bit;
      else if (i === 8) m[8][7] = bit;
      else m[8][14 - i] = bit;

      // Copy 2
      if (i < 8) m[8][size - 1 - i] = bit;
      else m[size - 15 + i][8] = bit;
    }
    return m;
  }

  function penaltyScore(m) {
    var n = m.length;
    var score = 0;
    for (var r = 0; r < n; r++) {
      var rowRun = 1;
      var colRun = 1;
      for (var c = 1; c < n; c++) {
        rowRun = m[r][c] === m[r][c - 1] ? rowRun + 1 : 1;
        if (rowRun === 5) score += 3;
        else if (rowRun > 5) score += 1;

        colRun = m[c][r] === m[c - 1][r] ? colRun + 1 : 1;
        if (colRun === 5) score += 3;
        else if (colRun > 5) score += 1;
      }
    }
    for (var r2 = 0; r2 < n - 1; r2++) {
      for (var c2 = 0; c2 < n - 1; c2++) {
        var v = m[r2][c2];
        if (v === m[r2][c2 + 1] && v === m[r2 + 1][c2] && v === m[r2 + 1][c2 + 1]) score += 3;
      }
    }
    return score;
  }

  function encodeMatrix(text) {
    var bytes = toUtf8Bytes(String(text || ''));
    if (!bytes.length) throw new Error('QR text cannot be empty');

    var version = 0;
    for (var v = 1; v < VERSIONS_M.length; v++) {
      var maxBytes = Math.floor((VERSIONS_M[v].dataCW * 8 - 12) / 8);
      if (bytes.length <= maxBytes) {
        version = v;
        break;
      }
    }
    if (!version) throw new Error('URL too long (max 106 characters)');

    var spec = VERSIONS_M[version];
    var dataCW = encodeDataBits(bytes, spec);
    var stream = interleaveCodewords(dataCW, spec);
    var base = setupBaseMatrix(version, spec);
    placeData(base, stream);

    var bestMatrix = null;
    var bestScore = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      var candidate = applyMaskAndFormat(base, mask);
      var s = penaltyScore(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestMatrix = candidate;
      }
    }
    return bestMatrix;
  }

  function renderSVG(text, quietZone) {
    var q = typeof quietZone === 'number' ? quietZone : 4;
    var matrix = encodeMatrix(text);
    var size = matrix.length;
    var total = size + q * 2;
    var paths = [];
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        if (matrix[r][c]) {
          paths.push('M' + (c + q) + ',' + (r + q) + 'h1v1h-1z');
        }
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" shape-rendering="crispEdges">'
      + '<rect width="100%" height="100%" fill="#ffffff"/>'
      + '<path d="' + paths.join('') + '" fill="#111827"/>'
      + '</svg>';
  }

  return {
    encodeMatrix: encodeMatrix,
    renderSVG: renderSVG
  };
}));
