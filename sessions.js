/* מפגשי הליווי של תוכנית ההכשרה (חן, 1.12.26): תמיד 12 מפגשים קדימה.
   הכלל: יום שני הראשון בחודש ב-20:00. אם זה חג או ערב חג: שני שאחריו. אם גם הוא חג (כולל חול המועד): שני שלפני הראשון.
   בשימוש גם בדף (index.html) וגם בסוכן החודשי שבונה את קובץ היומן (training-links-agent/update.mjs). */
(function (g) {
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
  /* 12 המפגשים הקרובים, החל מתאריך נתון (ברירת מחדל: היום). מפגש של היום עדיין מוצג. */
  g.tkSessions = function (now) {
    now = now || new Date();
    var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12);
    var out = [], y = now.getFullYear(), m = now.getMonth();
    for (var i = 0; out.length < COUNT && i < 40; i++) {
      var yy = y + Math.floor((m + i) / 12), mm = (m + i) % 12;
      if (CANCELLED.indexOf(yy + '-' + pad(mm + 1)) >= 0) continue;
      var d = meetingOf(yy, mm);
      if (d.getTime() >= today) out.push({ date: d, label: pad(d.getUTCDate()) + '.' + pad(d.getUTCMonth() + 1) + '.' + String(d.getUTCFullYear()).slice(2), ymd: d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) });
    }
    return out;
  };
  /* שעת ההתחלה ב-UTC (20:00 בישראל, כולל שעון קיץ) */
  g.tkSessionsIcs = function (now) {
    var url = 'https://us02web.zoom.us/j/85712455892';
    var off = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', hour: 'numeric', hourCycle: 'h23' });
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//talkwithkids.co.il//training sessions//HE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    g.tkSessions(now).forEach(function (s) {
      var offset = (+off.format(s.date)) - 12, start = 20 - offset;
      lines.push('BEGIN:VEVENT', 'UID:tk-mentoring-' + s.ymd + '@talkwithkids.co.il', 'DTSTAMP:' + s.ymd + 'T000000Z',
        'DTSTART:' + s.ymd + 'T' + pad(start) + '0000Z', 'DTEND:' + s.ymd + 'T' + pad(start + 1) + '3000Z',
        'SUMMARY:מפגש ליווי מקצועי-עסקי עם חן קלימיאן', 'DESCRIPTION:מפגש הליווי החודשי לתוכנית ההכשרה. קישור לזום: ' + url,
        'LOCATION:Zoom', 'URL:' + url, 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n') + '\r\n';
  };
})(typeof window !== 'undefined' ? window : globalThis);
