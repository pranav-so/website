// Coloured squares down the edge of the menu panel (and across the top on
// phones): a fresh random pattern every time a page opens. Each square is
// one of the colours below; change the list to change the palette.
// A colour listed more than once comes up more often: the near-blacks at
// the end of the list are what give the strip its dark squares.
// If scripts are off, the fixed pattern in mosaic-tall.png / mosaic-wide.png
// shows instead (see style.css).
(() => {
  const colours = ["#de243d", "#ef5245", "#b51d1d", "#571616", "#e7943a",
                   "#dbc055", "#c09374", "#5cc840", "#88d064", "#afd873",
                   "#45b12e", "#378426", "#2b591b", "#246337", "#30b19e",
                   "#5ac1a9", "#2942d6", "#4666de", "#192849", "#6432d8",
                   "#843bd8", "#783f9e", "#a91d83", "#d82d98", "#e94aae",
                   "#0a0a0a", "#0a0a0a", "#151515", "#101a14", "#120f1e",
                   "#1a1010"];
  const draw = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const x = c.getContext("2d");
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) {
      x.fillStyle = colours[Math.floor(Math.random() * colours.length)];
      x.fillRect(i, j, 1, 1);   // one pixel = one square on screen
    }
    return c.toDataURL();
  };
  const root = document.documentElement.style;
  root.setProperty("--squares-tall", `url(${draw(3, 120)})`);   // 3 wide, 120 tall
  root.setProperty("--squares-wide", `url(${draw(160, 2)})`);   // phones: 2 rows
})();
