window.TRIP = {
  title: "טיול אחרי צבא 2026–2027",
  flights: [
    { id: "ET405", date: "2026-12-28", from: "TLV", to: "EZE", dep: "2026-12-28T00:45:00+02:00", arr: "2026-12-28T19:55:00-03:00", airportBy: "2026-12-27T21:45:00+02:00", intl: true, code: "QKFITY", airline: "Ethiopian", note: "עצירות באדיס אבבה ובסאו פאולו. להוסיף KSML (ארוחה כשרה)." },
    { id: "JA3203", date: "2027-01-03", from: "AEP", to: "USH", dep: "2027-01-03T16:35:00-03:00", arr: "2027-01-03T20:17:00-03:00", airportBy: "2027-01-03T14:35:00-03:00", intl: false, code: "KEK4PX", airline: "JetSMART", note: "לבחור מושב חלון. אין ארוחה כשרה." },
    { id: "AR1897", date: "2027-01-07", from: "USH", to: "FTE", dep: "2027-01-07T15:20:00-03:00", arr: "2027-01-07T16:40:00-03:00", airportBy: "2027-01-07T13:20:00-03:00", intl: false, code: "APAEZH", airline: "Aerolíneas", note: "המשך: אוטובוס Chaltén Travel לאל צ'לטן ב-18:20." },
    { id: "AR1695", date: "2027-01-22", from: "FTE", to: "BRC", dep: "2027-01-22T09:20:00-03:00", arr: null, airportBy: "2027-01-22T07:20:00-03:00", intl: false, code: "LGDWOE", airline: "Aerolíneas", note: "צ'ק-אין אונליין נפתח ב-20.1." },
    { id: "AR1689", date: "2027-01-31", from: "BRC", to: "AEP", dep: "2027-01-31T22:20:00-03:00", arr: "2027-02-01T00:25:00-03:00", airportBy: "2027-01-31T20:20:00-03:00", intl: false, code: "YKWLOQ", airline: "Aerolíneas", note: "לילה ב-Aeroparque. המשך AR1772 ב-1.2 בשעה 05:25 לאיגואסו." },
    { id: "AR1772", date: "2027-02-01", from: "AEP", to: "IGR", dep: "2027-02-01T05:25:00-03:00", arr: "2027-02-01T07:20:00-03:00", airportBy: "2027-02-01T03:25:00-03:00", intl: false, code: "YKWLOQ", airline: "Aerolíneas", note: "" },
    { id: "AW61QQ", date: "2027-02-04", from: "IGU", to: "FLN", dep: null, arr: null, airportBy: null, intl: false, code: "AW61QQ", airline: "Azul", note: "שעה לא נרשמה. בדוק ב-PDF." },
    { id: "JYDXTJ", date: "2027-02-11", from: "FLN", to: "GIG", dep: null, arr: null, airportBy: null, intl: false, code: "JYDXTJ", airline: "LATAM", note: "שעה לא נרשמה. בדוק ב-PDF." },
    { id: "27LMPS", date: "2027-02-21", from: "GIG", to: "YYZ", dep: null, arr: null, airportBy: null, intl: true, code: "27LMPS", airline: "Air Canada", note: "המשך לסן פרנסיסקו 22.2. נדרש eTA לקנדה." },
    { id: "LILLFI", date: "2027-02-28", from: "SFO", to: "JFK", dep: "2027-02-28T06:10:00-08:00", arr: null, airportBy: null, intl: false, code: "LILLFI", airline: "JetBlue", note: "" },
    { id: "DL856", date: "2027-03-03", from: "LGA", to: "DFW", dep: null, arr: null, airportBy: null, intl: false, code: "GHCCGW", airline: "Delta", note: "שעה לא נרשמה. בדוק ב-PDF." },
    { id: "DL551", date: "2027-03-05", from: "DFW", to: "LGA", dep: null, arr: null, airportBy: null, intl: false, code: "GHCCGW", airline: "Delta", note: "שעה לא נרשמה. בדוק ב-PDF." },
    { id: "IZ992", date: "2027-03-07", from: "JFK", to: "TLV", dep: "2027-03-07T18:55:00-05:00", arr: "2027-03-08T12:25:00+02:00", airportBy: null, intl: true, code: "14054974", airline: "Arkia", note: "מושב 56K. חזרה הביתה." }
  ],
  // מיקומי שדות תעופה (לצורך מפה ומרחק)
  airports: {
    TLV: [32.0114, 34.8867], EZE: [-34.8222, -58.5358], AEP: [-34.5592, -58.4156], USH: [-54.8433, -68.2958],
    FTE: [-50.2801, -72.0531], BRC: [-41.9621, -71.5328], IGR: [-25.6000, -54.4850], IGU: [-25.6000, -54.4850],
    FLN: [-27.6703, -48.5525], GIG: [-22.8099, -43.2505], YYZ: [43.6777, -79.6248], SFO: [37.6213, -122.3790],
    JFK: [40.6413, -73.7781], LGA: [40.7769, -73.8740], DFW: [32.8998, -97.0403]
  },
  // אתרי לינה (עיר בלבד, לא מיקום מדויק)
  lodging: [
    { city: "בואנוס איירס", dates: "28.12–1.1", name: "Hostel Estoril", at: [-34.6037, -58.3816] },
    { city: "בואנוס איירס", dates: "1.1–3.1", name: "Iaacob House", at: [-34.6037, -58.3816] },
    { city: "אושואיה", dates: "3.1–7.1", name: "Yaghan Hostel", at: [-54.8019, -68.3030] },
    { city: "אל צ'לטן", dates: "7.1–13.1", name: "Don Galle", at: [-49.3316, -72.8862] },
    { city: "פוארטו נטאלס", dates: "13.1–17.1", name: "Last Hope", at: [-51.7308, -72.4978] },
    { city: "אל קלפטה", dates: "21.1–22.1", name: "Calafate Hostel", at: [-50.3402, -72.2648] },
    { city: "ברילוצ'ה", dates: "22.1–31.1", name: "Refugio Aku", at: [-41.1335, -71.3103] },
    { city: "איגואסו", dates: "1.2", name: "Lost & Found", at: [-25.6953, -54.4367] },
    { city: "פלוריאנופוליס", dates: "4.2–11.2", name: "וילה (חסר אישור)", at: [-27.5954, -48.5480] },
    { city: "ריו דה ז'נרו", dates: "11.2–21.2", name: "Che Lagarto Copacabana", at: [-22.9068, -43.1729] },
    { city: "סן פרנסיסקו", dates: "22.2–28.2", name: "HI San Francisco Downtown", at: [37.7749, -122.4194] },
    { city: "ניו יורק", dates: "28.2–3.3 ו-5.3–7.3", name: "לא סופק", at: [40.7128, -74.0060] },
    { city: "דאלאס", dates: "3.3–5.3", name: "לא סופק", at: [32.7767, -96.7970] }
  ],
  // יומן. פריטים שנוספו ידנית נשמרים בנפרד במכשיר.
  days: [
    { date: "2026-12-28", text: "טיסה לבואנוס איירס (ET405)" },
    { date: "2027-01-03", text: "טיסה לאושואיה (JA3203)" },
    { date: "2027-01-07", text: "טיסה לאל קלפטה ואוטובוס לאל צ'לטן" },
    { date: "2027-01-13", text: "אוטובוסים: אל צ'לטן ← קלפטה ← פוארטו נטאלס" },
    { date: "2027-01-17", text: "טרק W, פאיינה גרנדה" },
    { date: "2027-01-22", text: "טיסה מאל קלפטה לברילוצ'ה" },
    { date: "2027-01-31", text: "טיסה מברילוצ'ה לבואנוס איירס, המשך לאיגואסו" },
    { date: "2027-02-04", text: "פלוריאנופוליס (וילה)" },
    { date: "2027-02-11", text: "טיסה לריו" },
    { date: "2027-02-21", text: "טיסה לסן פרנסיסקו דרך טורונטו" },
    { date: "2027-02-28", text: "טיסה מסן פרנסיסקו לניו יורק" },
    { date: "2027-03-03", text: "טיסה לדאלאס" },
    { date: "2027-03-07", text: "טיסה חזרה לתל אביב (IZ992)" }
  ],
  // נקודות מפה לציון (מסלולים/אתרים)
  places: [
    { name: "פארק טורס דל פיינה", at: [-50.94, -73.06] },
    { name: "פיצ'רוי (לאגונה דה לוס טרס)", at: [-49.27, -73.05] },
    { name: "פריטו מורנו (קרחון)", at: [-50.4967, -73.1372] }
  ],
  // רשימת ציוד. flagged = סומן כסכנה (לא מוכן)
  gear: [
    "נעליי טרק: נכנסו לרגל ונבדקו לפני הטיול",
    "בדיקת סוליות ושרוכים",
    "שקית פלסטיק לנעליים רטובות",
    "גרביים טרק (2 זוגות לפחות)",
    "אוכל כשר סגור (לא בטיסה)",
    "כיריים ומחבת",
    "תיק גב טרק",
    "מעיל גשם",
    "מטען נייד וכבל",
    "תעודות ואישורים (מודפס + בטלפון)"
  ]
};
