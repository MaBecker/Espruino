// fillPoly used to draw a line between shapes if one edge was exactly 1/16th of a pixel high
var g = Graphics.createArrayBuffer(24,8,8);
g.dump = _=>{
  var s = "";
  var b = new Uint8Array(g.buffer);
  var n = 0;
  for (var y=0;y<g.getHeight();y++) {
    s+="\n";
    for (var x=0;x<g.getWidth();x++)
      s+=b[n++]?"#":".";
  }
  return s;
}

g.fillPoly([2,1, 5,1, 5,7, 2,7, 2,4.0625, 2,4, 2,1, 18,1, 21,1, 21,7, 18,7, 18,1]);
var d = g.dump();
result = d==`
........................
..###.............###...
..###.............###...
..###.............###...
..###.............###...
..###.............###...
..###.............###...
........................`;
if (!result) print(d);
