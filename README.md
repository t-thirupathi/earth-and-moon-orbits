# Earth and Moon orbits

An interactive 3D page that shows how Earth orbits the Sun and the Moon orbits Earth, with real dates, seasons, the constellations, Moon phases and every solar and lunar eclipse from 2020 to 2040.

**Open it:** https://t-thirupathi.github.io/earth-and-moon-orbits/

Drag the picture in any direction to turn it. Pinch to zoom, or hold Ctrl and scroll with a mouse.

Add `#orbits-2031`, `#solar-eclipse-2031` or `#lunar-eclipse-2028` to the address to link to one view and year.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The page and its drawing code |
| `eclipses.js` | Eclipse geometry and wording |
| `years.js` | Eclipses, new and full moons, equinoxes and solstices for 2020 to 2040 |
| `constellations.js` | Star figures of the 13 constellations along Earth's orbit plane |
| `textures.js` | Earth and Moon surface maps |
| `three.min.js` | three.js r128 |

There is no build step. To run it on your own computer, open `index.html` in a browser.

## Credits

- Earth map: NASA Blue Marble
- Moon map: NASA Lunar Reconnaissance Orbiter
- Constellation stars and lines: [d3-celestial](https://github.com/ofrohn/d3-celestial), BSD 3-Clause licence, text in `constellations.js`
- 3D drawing: [three.js](https://threejs.org), MIT licence
- Eclipse and Moon positions: worked out with [Astronomy Engine](https://github.com/cosinekitty/astronomy), MIT licence
