/* מפגשי הליווי של תוכנית ההכשרה (חן, 1.12.26): תמיד 12 מפגשים קדימה.
   הכלל: יום שני הראשון בחודש ב-20:00. אם זה חג או ערב חג: שני שאחריו. אם גם הוא חג (כולל חול המועד): שני שלפני הראשון.
   בשימוש גם בדף (index.html) וגם בסוכן החודשי שבונה את קובץ היומן (training-links-agent/update.mjs). */
(function (g) {
  /* מתוך היומן המשותף "מפגשי ליווי - תוכנית ההכשרה" (חן, 29.12.26). לא לערוך כאן: משנים ביומן, וסוכן training-meetings-agent מעדכן */
  /*CAL-START*/var CAL = [{"s":"20270104T180000Z","e":"20270104T193000Z","u":"hua41temc73c1gg00dl3j7ievg@google.com","m":"20261229T093456Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20270201T180000Z","e":"20270201T193000Z","u":"ijs1k9daat9lbdslm4s6plnofg@google.com","m":"20261229T093542Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20270301T180000Z","e":"20270301T193000Z","u":"rm3st56k4qtv7afe79rbslikfk@google.com","m":"20261229T093543Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20270405T170000Z","e":"20270405T183000Z","u":"581nvpfbgam21fvalthl6jk710@google.com","m":"20261229T093544Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20270503T170000Z","e":"20270503T183000Z","u":"0v33kuo5rar3o6dbn640f6c4o8@google.com","m":"20261229T093545Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20270607T170000Z","e":"20270607T183000Z","u":"tmu5ll0vb55j2m8rm3stvd33rc@google.com","m":"20261229T093545Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20270705T170000Z","e":"20270705T183000Z","u":"k8g91pqhk9tuq360b5vier1l20@google.com","m":"20261229T093546Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20270802T170000Z","e":"20270802T183000Z","u":"1oi2045bl6fmvogm9nvuj2a0b8@google.com","m":"20261229T093547Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20270906T170000Z","e":"20270906T183000Z","u":"5l6qpj5r104kngcf66r3k7agr0@google.com","m":"20261229T093547Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20271004T170000Z","e":"20271004T183000Z","u":"aq0rp937ritqdtm5d4k2bgcpn8@google.com","m":"20261229T093548Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20271101T180000Z","e":"20271101T193000Z","u":"a9l615agspted0r6nt11da596k@google.com","m":"20261229T093549Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""},{"s":"20271206T180000Z","e":"20271206T193000Z","u":"h8bga6ro83n5ne6b566fp2bqjk@google.com","m":"20261229T074119Z","t":"מפגש ליווי מקצועי-עסקי עם חן קלימיאן","z":"https://us02web.zoom.us/j/85712455892","d":""}];/*CAL-END*/
  var DEF_TITLE = 'מפגש ליווי מקצועי-עסקי עם חן קלימיאן', DEF_ZOOM = 'https://us02web.zoom.us/j/85712455892';
  var COUNT = 12;
  var CANCELLED = ['2026-12']; /* חודשים שבהם אין מפגש. דצמבר 2026 בוטל (חן, 1.12.26) */
  var heb = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  function hebParts(d) {
    var o = {};
    heb.formatToParts(d).forEach(function (p) { if (p.type === 'day') o.day = +p.value; if (p.type === 'month') o.month = p.value; });
    return o;
  }
  /* חג, ערב חג או חול המועד */
  function isHoliday(d) {
    var h = hebParts(d), m = h.month, n = h.day;
    if (m === 'Elul') return n === 29;                       /* ערב ראש השנה */
    if (m === 'Tishri') return n <= 2 || n === 9 || n === 10 || (n >= 14 && n <= 22); /* ראש השנה, כיפור וערבו, סוכות כולל ערב וחול המועד */
    if (m === 'Adar' || m === 'Adar II') return n === 13 || n === 14; /* פורים וערבו */
    if (m === 'Nisan') return n >= 14 && n <= 21;             /* פסח כולל ערב וחול המועד */
    if (m === 'Iyar') return n === 4 || n === 5;              /* יום העצמאות וערבו */
    if (m === 'Sivan') return n === 5 || n === 6;             /* שבועות וערבו */
    return false;
  }
  function addDays(d, k) { var x = new Date(d.getTime()); x.setUTCDate(x.getUTCDate() + k); return x; }
  function meetingOf(year, month) {
    var first = new Date(Date.UTC(year, month, 1, 12));
    while (first.getUTCDay() !== 1) first = addDays(first, 1);
    var tries = [0, 7, -7, 14, 21];
    for (var i = 0; i < tries.length; i++) { var c = addDays(first, tries[i]); if (!isHoliday(c)) return c; }
    return first;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var off = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', hour: 'numeric', hourCycle: 'h23' });
  var ilf = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jerusalem', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function utc(z) { return new Date(Date.UTC(+z.slice(0, 4), +z.slice(4, 6) - 1, +z.slice(6, 8), +z.slice(9, 11), +z.slice(11, 13))); }
  function il(z) { var o = {}; ilf.formatToParts(utc(z)).forEach(function (p) { o[p.type] = p.value; }); return { ymd: o.year + o.month + o.day, hm: o.hour + ':' + o.minute }; }
  function make(d, x) {
    var ymd = d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate());
    return { date: d, label: pad(d.getUTCDate()) + '.' + pad(d.getUTCMonth() + 1) + '.' + String(d.getUTCFullYear()).slice(2), ymd: ymd,
      hm: x ? il(x.s).hm : '20:00', day: 'יום ' + ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'][d.getUTCDay()],
      title: x ? x.t : DEF_TITLE, custom: !!x && x.t !== DEF_TITLE, zoom: (x && x.z) || DEF_ZOOM, note: (x && x.d) || '', cal: x || null };
  }
  /* 12 המפגשים הקרובים, החל מתאריך נתון (ברירת מחדל: היום). מפגש של היום עדיין מוצג.
     קודם מה שביומן המשותף, ואחרי המפגש האחרון שביומן ממשיכים לפי הכלל. */
  g.tkSessions = function (now) {
    now = now || new Date();
    var today = '' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate());
    var out = [], y = now.getFullYear(), m = now.getMonth(), last = '';
    CAL.forEach(function (x) {
      var k = il(x.s).ymd; if (k.slice(0, 6) > last) last = k.slice(0, 6);
      if (k >= today && out.length < COUNT) out.push(make(new Date(Date.UTC(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6), 12)), x));
    });
    for (var i = 0; out.length < COUNT && i < 40; i++) {
      var yy = y + Math.floor((m + i) / 12), mm = (m + i) % 12;
      if ('' + yy + pad(mm + 1) <= last || CANCELLED.indexOf(yy + '-' + pad(mm + 1)) >= 0) continue;
      var s = make(meetingOf(yy, mm));
      if (s.ymd >= today) out.push(s);
    }
    return out;
  };
  /* קובץ היומן שאליו נרשמות המשתתפות. המזהה של כל מפגש קבוע, ולכן שינוי תאריך מזיז אותו ולא יוצר כפילות */
  function esc(t) { return String(t).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1'); }
  g.tkSessionsIcs = function (now) {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//talkwithkids.co.il//training sessions//HE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'X-WR-CALNAME:מפגשי ליווי - תוכנית ההכשרה', 'X-WR-TIMEZONE:Asia/Jerusalem', 'REFRESH-INTERVAL;VALUE=DURATION:PT1H', 'X-PUBLISHED-TTL:PT1H'];
    g.tkSessions(now).forEach(function (s) {
      var h = 20 - ((+off.format(s.date)) - 12);
      var st = s.cal ? s.cal.s : s.ymd + 'T' + pad(h) + '0000Z', en = s.cal ? s.cal.e : s.ymd + 'T' + pad(h + 1) + '3000Z';
      lines.push('BEGIN:VEVENT', 'UID:' + (s.cal ? s.cal.u : 'tk-mentoring-' + s.ymd + '@talkwithkids.co.il'), 'DTSTAMP:' + (s.cal ? s.cal.m : s.ymd + 'T000000Z'),
        'DTSTART:' + st, 'DTEND:' + en, 'SUMMARY:' + esc(s.title),
        'DESCRIPTION:' + esc('מפגש הליווי החודשי לתוכנית ההכשרה. קישור לזום: ' + s.zoom + (s.note ? '\n' + s.note : '')),
        'LOCATION:' + esc(s.zoom), 'URL:' + s.zoom, 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n') + '\r\n';
  };
})(typeof window !== 'undefined' ? window : globalThis);
