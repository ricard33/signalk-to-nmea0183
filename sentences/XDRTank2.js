/**
    $IIXDR,125.2,L,45,%,TANK#FUEL*42
*/

const nmea = require('../nmea.js')
module.exports = function (app) {
  return {
    title: 'XDR (WATER TANK) - Fresh water tank level (Starboard)',
    keys: ['tanks.freshWater.starboard.remaining', 'tanks.freshWater.starboard.currentLevel'],
    f: function (remaining, level) {
      return nmea.toSentence([
        '$IIXDR',
        (remaining*1000).toFixed(0),
        'L',
        (level*100.0).toFixed(1),
        '%',
        'TANK#WATER#STARBOARD',
      ])
    }
  }
}
