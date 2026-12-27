/* The sample book. Every cloth is a Heddle file. kind is used by the filter. */
export const kinds = ['Checks', 'Stripes', 'Diagonals', 'One color']
export const examples = [
  { id: 'houndstooth', name: 'Houndstooth', kind: 'Checks', text: 'Fours of two colors on a twill.', code: 'use twill\nwarp white*4 black*4\nweft white*4 black*4' },
  { id: 'glen', name: 'Glen check', kind: 'Checks', text: 'Twos and fours take turns, so soft squares appear between houndstooth.', code: 'use twill\nwarp (black*4 white*4)*3 (black*2 white*2)*6\nweft (black*4 white*4)*3 (black*2 white*2)*6' },
  { id: 'herringbone', name: 'Herringbone', kind: 'Diagonals', text: 'A twill that turns back every twelve threads.', code: 'thread (1 2 3 4)*3 (2 1 4 3)*3\ntie 1+2 2+3 3+4 4+1\ntread 1..4\nwarp walnut\nweft white' },
  { id: 'gingham', name: 'Gingham', kind: 'Checks', text: 'Plain weave. Where the colors cross, they mix to a half tone.', code: 'use plain\nwarp madder*8 white*8\nweft madder*8 white*8' },
  { id: 'diamonds', name: 'Diamonds', kind: 'Diagonals', text: 'Turn both ways and the lines close.', code: 'thread 1..4 1..4 3..1 4..2\ntread 1..4 1..4 3..1 4..2\ntie 1+2 2+3 3+4 4+1\nwarp white\nweft indigo' },
  { id: 'tartan', name: 'House tartan', kind: 'Checks', text: 'In the colors of this page. Change the theme and it is dyed again.', code: 'use twill\nwarp main*12 metal*2 main*4 white*2 main*4 metal*2 deep*6\nweft main*12 metal*2 main*4 white*2 main*4 metal*2 deep*6' },
  { id: 'logcabin', name: 'Log cabin', kind: 'Stripes', text: 'Only two colors, one after the other. The stripes are an illusion.', code: 'use plain\nwarp (black weld)*8 (weld black)*8\nweft (black weld)*8 (weld black)*8' },
  { id: 'denim', name: 'Denim', kind: 'Diagonals', text: 'Blue lies on top three times out of four. The white hides on the back.', code: 'thread 1 2 3 4\ntie 1+2+3 2+3+4 3+4+1 4+1+2\ntread 1 2 3 4\nwarp indigo\nweft white' },
  { id: 'deckchair', name: 'Deck chair', kind: 'Stripes', text: 'All of the color is in the warp, so the weaver never changes the shuttle.', code: 'use basket\nwarp moss*12 white*8 weld*4 white*8\nweft white' },
  { id: 'satin', name: 'Satin', kind: 'One color', text: 'Floats of four, and as few crossings as five shafts allow.', code: 'use satin\nwarp main\nweft deep' },
  { id: 'windowpane', name: 'Windowpane', kind: 'Checks', text: 'Two bright threads in every sixteen.', code: 'use twill\nwarp indigo*14 weld*2\nweft indigo*14 weld*2' },
  { id: 'canvas', name: 'Canvas', kind: 'One color', text: 'The oldest weave there is, and still the strongest.', code: 'yarn linen #d9ccb4\nuse plain\nwarp linen\nweft linen' },
]
