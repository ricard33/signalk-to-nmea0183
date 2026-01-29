/**
    $IIXDR,U,12.50,V,I,4.5,A,L,81.2,%,BATTERY#0*42
*/

const nmea = require('../nmea.js')
module.exports = function (app) {
  return {
    title: 'XDR (BATTERY STATUS) - Battery Status',
    keys: ['electrical.batteries.main.current', 'electrical.batteries.main.voltage', 'electrical.batteries.main.capacity.stateOfCharge'],
    f: function (current, voltage, stateOfCharge) {
      return nmea.toSentence([
        '$IIXDR',
        'U',
        voltage.toFixed(1),
        'V',
        'I',
        current.toFixed(1),
        'A',
        'L',
        (stateOfCharge*100.0).toFixed(1),
        '%',
        'BATTERY#MAIN',
      ])
    }
  }
}
