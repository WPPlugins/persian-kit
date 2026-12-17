/*!
 * Includes intl-datepicker 0.6.0 (https://github.com/eramhq/intl-datepicker)
 * Copyright (c) 2026 Navid Kashani. MIT License; see public/licenses/intl-datepicker.txt.
 *
 * Includes @internationalized/date (https://github.com/adobe/react-spectrum)
 * Copyright 2019 Adobe. Apache License 2.0; see public/licenses/internationalized-date.txt.
 */
(function() {
  "use strict";
  function $09ec6a572d60460f$export$842a2cf37af977e1(amount, numerator) {
    return amount - numerator * Math.floor(amount / numerator);
  }
  const $93635573935797de$var$EPOCH = 1721426;
  function $93635573935797de$export$f297eb839006d339(era, year, month, day) {
    year = $93635573935797de$export$c36e0ecb2d4fa69d(era, year);
    let y1 = year - 1;
    let monthOffset = -2;
    if (month <= 2) monthOffset = 0;
    else if ($93635573935797de$export$553d7fa8e3805fc0(year)) monthOffset = -1;
    return $93635573935797de$var$EPOCH - 1 + 365 * y1 + Math.floor(y1 / 4) - Math.floor(y1 / 100) + Math.floor(y1 / 400) + Math.floor((367 * month - 362) / 12 + monthOffset + day);
  }
  function $93635573935797de$export$553d7fa8e3805fc0(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  }
  function $93635573935797de$export$c36e0ecb2d4fa69d(era, year) {
    return era === "BC" ? 1 - year : year;
  }
  function $93635573935797de$export$4475b7e617eb123c(year) {
    let era = "AD";
    if (year <= 0) {
      era = "BC";
      year = 1 - year;
    }
    return [
      era,
      year
    ];
  }
  const $93635573935797de$var$daysInMonth = {
    standard: [
      31,
      28,
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31
    ],
    leapyear: [
      31,
      29,
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31
    ]
  };
  class $93635573935797de$export$80ee6245ec4f29ec {
    fromJulianDay(jd) {
      let jd0 = jd;
      let depoch = jd0 - $93635573935797de$var$EPOCH;
      let quadricent = Math.floor(depoch / 146097);
      let dqc = $09ec6a572d60460f$export$842a2cf37af977e1(depoch, 146097);
      let cent = Math.floor(dqc / 36524);
      let dcent = $09ec6a572d60460f$export$842a2cf37af977e1(dqc, 36524);
      let quad = Math.floor(dcent / 1461);
      let dquad = $09ec6a572d60460f$export$842a2cf37af977e1(dcent, 1461);
      let yindex = Math.floor(dquad / 365);
      let extendedYear = quadricent * 400 + cent * 100 + quad * 4 + yindex + (cent !== 4 && yindex !== 4 ? 1 : 0);
      let [era, year] = $93635573935797de$export$4475b7e617eb123c(extendedYear);
      let yearDay = jd0 - $93635573935797de$export$f297eb839006d339(era, year, 1, 1);
      let leapAdj = 2;
      if (jd0 < $93635573935797de$export$f297eb839006d339(era, year, 3, 1)) leapAdj = 0;
      else if ($93635573935797de$export$553d7fa8e3805fc0(year)) leapAdj = 1;
      let month = Math.floor(((yearDay + leapAdj) * 12 + 373) / 367);
      let day = jd0 - $93635573935797de$export$f297eb839006d339(era, year, month, 1) + 1;
      return new $2aaf608024c21ca1$export$99faa760c7908e4f(era, year, month, day);
    }
    toJulianDay(date) {
      return $93635573935797de$export$f297eb839006d339(date.era, date.year, date.month, date.day);
    }
    getDaysInMonth(date) {
      return $93635573935797de$var$daysInMonth[$93635573935797de$export$553d7fa8e3805fc0(date.year) ? "leapyear" : "standard"][date.month - 1];
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getMonthsInYear(date) {
      return 12;
    }
    getDaysInYear(date) {
      return $93635573935797de$export$553d7fa8e3805fc0(date.year) ? 366 : 365;
    }
    getMaximumMonthsInYear() {
      return 12;
    }
    getMaximumDaysInMonth() {
      return 31;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getYearsInEra(date) {
      return 9999;
    }
    getEras() {
      return [
        "BC",
        "AD"
      ];
    }
    isInverseEra(date) {
      return date.era === "BC";
    }
    balanceDate(date) {
      if (date.year <= 0) {
        date.era = date.era === "BC" ? "AD" : "BC";
        date.year = 1 - date.year;
      }
    }
    constructor() {
      this.identifier = "gregory";
    }
  }
  const $d2ca8165c9aa885a$export$7a5acbd77d414bd9 = {
    "001": 1,
    AD: 1,
    AE: 6,
    AF: 6,
    AI: 1,
    AL: 1,
    AM: 1,
    AN: 1,
    AR: 1,
    AT: 1,
    AU: 1,
    AX: 1,
    AZ: 1,
    BA: 1,
    BE: 1,
    BG: 1,
    BH: 6,
    BM: 1,
    BN: 1,
    BY: 1,
    CH: 1,
    CL: 1,
    CM: 1,
    CN: 1,
    CR: 1,
    CY: 1,
    CZ: 1,
    DE: 1,
    DJ: 6,
    DK: 1,
    DZ: 6,
    EC: 1,
    EE: 1,
    EG: 6,
    ES: 1,
    FI: 1,
    FJ: 1,
    FO: 1,
    FR: 1,
    GB: 1,
    GE: 1,
    GF: 1,
    GP: 1,
    GR: 1,
    HR: 1,
    HU: 1,
    IE: 1,
    IQ: 6,
    IR: 6,
    IS: 1,
    IT: 1,
    JO: 6,
    KG: 1,
    KW: 6,
    KZ: 1,
    LB: 1,
    LI: 1,
    LK: 1,
    LT: 1,
    LU: 1,
    LV: 1,
    LY: 6,
    MC: 1,
    MD: 1,
    ME: 1,
    MK: 1,
    MN: 1,
    MQ: 1,
    MV: 5,
    MY: 1,
    NL: 1,
    NO: 1,
    NZ: 1,
    OM: 6,
    PL: 1,
    QA: 6,
    RE: 1,
    RO: 1,
    RS: 1,
    RU: 1,
    SD: 6,
    SE: 1,
    SI: 1,
    SK: 1,
    SM: 1,
    SY: 6,
    TJ: 1,
    TM: 1,
    TR: 1,
    UA: 1,
    UY: 1,
    UZ: 1,
    VA: 1,
    VN: 1,
    XK: 1
  };
  function $ad063034c8620db8$export$ea39ec197993aef0(a2, b) {
    b = $d07e34cce18680fd$export$b4a036af3fc0b032(b, a2.calendar);
    return a2.era === b.era && a2.year === b.year && a2.month === b.month && a2.day === b.day;
  }
  function $ad063034c8620db8$export$a18c89cbd24170ff(a2, b) {
    b = $d07e34cce18680fd$export$b4a036af3fc0b032(b, a2.calendar);
    a2 = $ad063034c8620db8$export$a5a3b454ada2268e(a2);
    b = $ad063034c8620db8$export$a5a3b454ada2268e(b);
    return a2.era === b.era && a2.year === b.year && a2.month === b.month;
  }
  function $ad063034c8620db8$export$dbc69fd56b53d5e(a2, b) {
    return a2.isEqual?.(b) ?? b.isEqual?.(a2) ?? a2.identifier === b.identifier;
  }
  const $ad063034c8620db8$var$DAY_MAP = {
    sun: 0,
    mon: 1,
    tue: 2,
    wed: 3,
    thu: 4,
    fri: 5,
    sat: 6
  };
  function $ad063034c8620db8$export$2061056d06d7cdf7(date, locale, firstDayOfWeek) {
    let julian = date.calendar.toJulianDay(date);
    let weekStart = firstDayOfWeek ? $ad063034c8620db8$var$DAY_MAP[firstDayOfWeek] : $ad063034c8620db8$var$getWeekStart(locale);
    let dayOfWeek = Math.ceil(julian + 1 - weekStart) % 7;
    if (dayOfWeek < 0) dayOfWeek += 7;
    return dayOfWeek;
  }
  function $ad063034c8620db8$export$461939dd4422153(timeZone) {
    return $d07e34cce18680fd$export$1b96692a1ba042ac(Date.now(), timeZone);
  }
  function $ad063034c8620db8$export$d0bdf45af03a6ea3(timeZone) {
    return $d07e34cce18680fd$export$93522d1a439f3617($ad063034c8620db8$export$461939dd4422153(timeZone));
  }
  function $ad063034c8620db8$export$68781ddf31c0090f(a2, b) {
    return a2.calendar.toJulianDay(a2) - b.calendar.toJulianDay(b);
  }
  function $ad063034c8620db8$export$c19a80a9721b80f6(a2, b) {
    return $ad063034c8620db8$var$timeToMs(a2) - $ad063034c8620db8$var$timeToMs(b);
  }
  function $ad063034c8620db8$var$timeToMs(a2) {
    return a2.hour * 36e5 + a2.minute * 6e4 + a2.second * 1e3 + a2.millisecond;
  }
  let $ad063034c8620db8$var$localTimeZone = null;
  let $ad063034c8620db8$var$localTimeZoneOverride = false;
  function $ad063034c8620db8$export$aa8b41735afcabd2() {
    if ($ad063034c8620db8$var$localTimeZone == null) $ad063034c8620db8$var$localTimeZone = new Intl.DateTimeFormat().resolvedOptions().timeZone;
    return $ad063034c8620db8$var$localTimeZone;
  }
  function $ad063034c8620db8$export$6ab69b273755230b() {
    return $ad063034c8620db8$var$localTimeZoneOverride;
  }
  function $ad063034c8620db8$export$a5a3b454ada2268e(date) {
    return date.subtract({
      days: date.day - 1
    });
  }
  function $ad063034c8620db8$export$a2258d9c4118825c(date) {
    return date.add({
      days: date.calendar.getDaysInMonth(date) - date.day
    });
  }
  function $ad063034c8620db8$export$f91e89d3d0406102(date) {
    return $ad063034c8620db8$export$a5a3b454ada2268e(date.subtract({
      months: date.month - 1
    }));
  }
  function $ad063034c8620db8$export$8b7aa55c66d5569e(date) {
    return $ad063034c8620db8$export$a2258d9c4118825c(date.add({
      months: date.calendar.getMonthsInYear(date) - date.month
    }));
  }
  function $ad063034c8620db8$export$42c81a444fbfb5d4(date, locale, firstDayOfWeek) {
    let dayOfWeek = $ad063034c8620db8$export$2061056d06d7cdf7(date, locale, firstDayOfWeek);
    return date.subtract({
      days: dayOfWeek
    });
  }
  function $ad063034c8620db8$export$ef8b6d9133084f4e(date, locale, firstDayOfWeek) {
    return $ad063034c8620db8$export$42c81a444fbfb5d4(date, locale, firstDayOfWeek).add({
      days: 6
    });
  }
  const $ad063034c8620db8$var$cachedRegions = /* @__PURE__ */ new Map();
  const $ad063034c8620db8$var$cachedWeekInfo = /* @__PURE__ */ new Map();
  function $ad063034c8620db8$var$getRegion(locale) {
    if (Intl.Locale) {
      let region = $ad063034c8620db8$var$cachedRegions.get(locale);
      if (!region) {
        region = new Intl.Locale(locale).maximize().region;
        if (region) $ad063034c8620db8$var$cachedRegions.set(locale, region);
      }
      return region;
    }
    let part = locale.split("-")[1];
    return part === "u" ? void 0 : part;
  }
  function $ad063034c8620db8$var$getWeekStart(locale) {
    let weekInfo = $ad063034c8620db8$var$cachedWeekInfo.get(locale);
    if (!weekInfo) {
      if (Intl.Locale) {
        let localeInst = new Intl.Locale(locale);
        if ("getWeekInfo" in localeInst) {
          weekInfo = localeInst.getWeekInfo();
          if (weekInfo) {
            $ad063034c8620db8$var$cachedWeekInfo.set(locale, weekInfo);
            return weekInfo.firstDay;
          }
        }
      }
      let region = $ad063034c8620db8$var$getRegion(locale);
      if (locale.includes("-fw-")) {
        let day = locale.split("-fw-")[1].split("-")[0];
        if (day === "mon") weekInfo = {
          firstDay: 1
        };
        else if (day === "tue") weekInfo = {
          firstDay: 2
        };
        else if (day === "wed") weekInfo = {
          firstDay: 3
        };
        else if (day === "thu") weekInfo = {
          firstDay: 4
        };
        else if (day === "fri") weekInfo = {
          firstDay: 5
        };
        else if (day === "sat") weekInfo = {
          firstDay: 6
        };
        else weekInfo = {
          firstDay: 0
        };
      } else if (locale.includes("-ca-iso8601")) weekInfo = {
        firstDay: 1
      };
      else weekInfo = {
        firstDay: region ? $d2ca8165c9aa885a$export$7a5acbd77d414bd9[region] || 0 : 0
      };
      $ad063034c8620db8$var$cachedWeekInfo.set(locale, weekInfo);
    }
    return weekInfo.firstDay;
  }
  function $ad063034c8620db8$export$ccc1b2479e7dd654(date, locale, firstDayOfWeek) {
    let days = date.calendar.getDaysInMonth(date);
    return Math.ceil(($ad063034c8620db8$export$2061056d06d7cdf7($ad063034c8620db8$export$a5a3b454ada2268e(date), locale, firstDayOfWeek) + days) / 7);
  }
  function $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) {
    date = $d07e34cce18680fd$export$b4a036af3fc0b032(date, new $93635573935797de$export$80ee6245ec4f29ec());
    let year = $93635573935797de$export$c36e0ecb2d4fa69d(date.era, date.year);
    return $d07e34cce18680fd$var$epochFromParts(year, date.month, date.day, date.hour, date.minute, date.second, date.millisecond);
  }
  function $d07e34cce18680fd$var$epochFromParts(year, month, day, hour, minute, second, millisecond) {
    let date = /* @__PURE__ */ new Date();
    date.setUTCHours(hour, minute, second, millisecond);
    date.setUTCFullYear(year, month - 1, day);
    return date.getTime();
  }
  function $d07e34cce18680fd$export$59c99f3515d3493f(ms, timeZone) {
    if (timeZone === "UTC") return 0;
    if (ms > 0 && timeZone === $ad063034c8620db8$export$aa8b41735afcabd2() && !$ad063034c8620db8$export$6ab69b273755230b()) return new Date(ms).getTimezoneOffset() * -6e4;
    let { year, month, day, hour, minute, second } = $d07e34cce18680fd$var$getTimeZoneParts(ms, timeZone);
    let utc = $d07e34cce18680fd$var$epochFromParts(year, month, day, hour, minute, second, 0);
    return utc - Math.floor(ms / 1e3) * 1e3;
  }
  const $d07e34cce18680fd$var$formattersByTimeZone = /* @__PURE__ */ new Map();
  function $d07e34cce18680fd$var$getTimeZoneParts(ms, timeZone) {
    let formatter = $d07e34cce18680fd$var$formattersByTimeZone.get(timeZone);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour12: false,
        era: "short",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric"
      });
      $d07e34cce18680fd$var$formattersByTimeZone.set(timeZone, formatter);
    }
    let parts = formatter.formatToParts(new Date(ms));
    let namedParts = {};
    for (let part of parts) if (part.type !== "literal") namedParts[part.type] = part.value;
    return {
      // Firefox returns B instead of BC... https://bugzilla.mozilla.org/show_bug.cgi?id=1752253
      year: namedParts.era === "BC" || namedParts.era === "B" ? -namedParts.year + 1 : +namedParts.year,
      month: +namedParts.month,
      day: +namedParts.day,
      hour: namedParts.hour === "24" ? 0 : +namedParts.hour,
      minute: +namedParts.minute,
      second: +namedParts.second
    };
  }
  const $d07e34cce18680fd$var$DAYMILLIS = 864e5;
  function $d07e34cce18680fd$var$getValidWallTimes(date, timeZone, earlier, later) {
    let found = earlier === later ? [
      earlier
    ] : [
      earlier,
      later
    ];
    return found.filter((absolute) => $d07e34cce18680fd$var$isValidWallTime(date, timeZone, absolute));
  }
  function $d07e34cce18680fd$var$isValidWallTime(date, timeZone, absolute) {
    let parts = $d07e34cce18680fd$var$getTimeZoneParts(absolute, timeZone);
    return date.year === parts.year && date.month === parts.month && date.day === parts.day && date.hour === parts.hour && date.minute === parts.minute && date.second === parts.second;
  }
  function $d07e34cce18680fd$export$5107c82f94518f5c(date, timeZone, disambiguation = "compatible") {
    let dateTime = $d07e34cce18680fd$export$b21e0b124e224484(date);
    if (timeZone === "UTC") return $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime);
    if (timeZone === $ad063034c8620db8$export$aa8b41735afcabd2() && disambiguation === "compatible" && !$ad063034c8620db8$export$6ab69b273755230b()) {
      dateTime = $d07e34cce18680fd$export$b4a036af3fc0b032(dateTime, new $93635573935797de$export$80ee6245ec4f29ec());
      let date2 = /* @__PURE__ */ new Date();
      let year = $93635573935797de$export$c36e0ecb2d4fa69d(dateTime.era, dateTime.year);
      date2.setFullYear(year, dateTime.month - 1, dateTime.day);
      date2.setHours(dateTime.hour, dateTime.minute, dateTime.second, dateTime.millisecond);
      return date2.getTime();
    }
    let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime);
    let offsetBefore = $d07e34cce18680fd$export$59c99f3515d3493f(ms - $d07e34cce18680fd$var$DAYMILLIS, timeZone);
    let offsetAfter = $d07e34cce18680fd$export$59c99f3515d3493f(ms + $d07e34cce18680fd$var$DAYMILLIS, timeZone);
    let valid = $d07e34cce18680fd$var$getValidWallTimes(dateTime, timeZone, ms - offsetBefore, ms - offsetAfter);
    if (valid.length === 1) return valid[0];
    if (valid.length > 1) switch (disambiguation) {
      // 'compatible' means 'earlier' for "fall back" transitions
      case "compatible":
      case "earlier":
        return valid[0];
      case "later":
        return valid[valid.length - 1];
      case "reject":
        throw new RangeError("Multiple possible absolute times found");
    }
    switch (disambiguation) {
      case "earlier":
        return Math.min(ms - offsetBefore, ms - offsetAfter);
      // 'compatible' means 'later' for "spring forward" transitions
      case "compatible":
      case "later":
        return Math.max(ms - offsetBefore, ms - offsetAfter);
      case "reject":
        throw new RangeError("No such absolute time found");
    }
  }
  function $d07e34cce18680fd$export$e67a095c620b86fe(dateTime, timeZone, disambiguation = "compatible") {
    return new Date($d07e34cce18680fd$export$5107c82f94518f5c(dateTime, timeZone, disambiguation));
  }
  function $d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone) {
    let offset = $d07e34cce18680fd$export$59c99f3515d3493f(ms, timeZone);
    let date = new Date(ms + offset);
    let year = date.getUTCFullYear();
    let month = date.getUTCMonth() + 1;
    let day = date.getUTCDate();
    let hour = date.getUTCHours();
    let minute = date.getUTCMinutes();
    let second = date.getUTCSeconds();
    let millisecond = date.getUTCMilliseconds();
    return new $2aaf608024c21ca1$export$d3b7288e7994edea(year < 1 ? "BC" : "AD", year < 1 ? -year + 1 : year, month, day, timeZone, offset, hour, minute, second, millisecond);
  }
  function $d07e34cce18680fd$export$93522d1a439f3617(dateTime) {
    return new $2aaf608024c21ca1$export$99faa760c7908e4f(dateTime.calendar, dateTime.era, dateTime.year, dateTime.month, dateTime.day);
  }
  function $d07e34cce18680fd$export$b21e0b124e224484(date, time) {
    let hour = 0, minute = 0, second = 0, millisecond = 0;
    if ("timeZone" in date) ({ hour, minute, second, millisecond } = date);
    else if ("hour" in date && !time) return date;
    if (time) ({ hour, minute, second, millisecond } = time);
    return new $2aaf608024c21ca1$export$ca871e8dbb80966f(date.calendar, date.era, date.year, date.month, date.day, hour, minute, second, millisecond);
  }
  function $d07e34cce18680fd$export$b4a036af3fc0b032(date, calendar) {
    if ($ad063034c8620db8$export$dbc69fd56b53d5e(date.calendar, calendar)) return date;
    let calendarDate = calendar.fromJulianDay(date.calendar.toJulianDay(date));
    let copy = date.copy();
    copy.calendar = calendar;
    copy.era = calendarDate.era;
    copy.year = calendarDate.year;
    copy.month = calendarDate.month;
    copy.day = calendarDate.day;
    $435a2ceaa8778ed8$export$c4e2ecac49351ef2(copy);
    return copy;
  }
  function $d07e34cce18680fd$export$84c95a83c799e074(date, timeZone, disambiguation) {
    if (date instanceof $2aaf608024c21ca1$export$d3b7288e7994edea) {
      if (date.timeZone === timeZone) return date;
      return $d07e34cce18680fd$export$538b00033cc11c75(date, timeZone);
    }
    let ms = $d07e34cce18680fd$export$5107c82f94518f5c(date, timeZone, disambiguation);
    return $d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone);
  }
  function $d07e34cce18680fd$export$83aac07b4c37b25(date) {
    let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) - date.offset;
    return new Date(ms);
  }
  function $d07e34cce18680fd$export$538b00033cc11c75(date, timeZone) {
    let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(date) - date.offset;
    return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, timeZone), date.calendar);
  }
  const $435a2ceaa8778ed8$var$ONE_HOUR = 36e5;
  function $435a2ceaa8778ed8$export$e16d8520af44a096(date, duration) {
    let mutableDate = date.copy();
    let days = "hour" in mutableDate ? $435a2ceaa8778ed8$var$addTimeFields(mutableDate, duration) : 0;
    $435a2ceaa8778ed8$var$addYears(mutableDate, duration.years || 0);
    if (mutableDate.calendar.balanceYearMonth) mutableDate.calendar.balanceYearMonth(mutableDate, date);
    mutableDate.month += duration.months || 0;
    $435a2ceaa8778ed8$var$balanceYearMonth(mutableDate);
    $435a2ceaa8778ed8$var$constrainMonthDay(mutableDate);
    mutableDate.day += (duration.weeks || 0) * 7;
    mutableDate.day += duration.days || 0;
    mutableDate.day += days;
    $435a2ceaa8778ed8$var$balanceDay(mutableDate);
    if (mutableDate.calendar.balanceDate) mutableDate.calendar.balanceDate(mutableDate);
    if (mutableDate.year < 1) {
      mutableDate.year = 1;
      mutableDate.month = 1;
      mutableDate.day = 1;
    }
    let maxYear = mutableDate.calendar.getYearsInEra(mutableDate);
    if (mutableDate.year > maxYear) {
      let isInverseEra = mutableDate.calendar.isInverseEra?.(mutableDate);
      mutableDate.year = maxYear;
      mutableDate.month = isInverseEra ? 1 : mutableDate.calendar.getMonthsInYear(mutableDate);
      mutableDate.day = isInverseEra ? 1 : mutableDate.calendar.getDaysInMonth(mutableDate);
    }
    if (mutableDate.month < 1) {
      mutableDate.month = 1;
      mutableDate.day = 1;
    }
    let maxMonth = mutableDate.calendar.getMonthsInYear(mutableDate);
    if (mutableDate.month > maxMonth) {
      mutableDate.month = maxMonth;
      mutableDate.day = mutableDate.calendar.getDaysInMonth(mutableDate);
    }
    mutableDate.day = Math.max(1, Math.min(mutableDate.calendar.getDaysInMonth(mutableDate), mutableDate.day));
    return mutableDate;
  }
  function $435a2ceaa8778ed8$var$addYears(date, years) {
    if (date.calendar.isInverseEra?.(date)) years = -years;
    date.year += years;
  }
  function $435a2ceaa8778ed8$var$balanceYearMonth(date) {
    while (date.month < 1) {
      $435a2ceaa8778ed8$var$addYears(date, -1);
      date.month += date.calendar.getMonthsInYear(date);
    }
    let monthsInYear = 0;
    while (date.month > (monthsInYear = date.calendar.getMonthsInYear(date))) {
      date.month -= monthsInYear;
      $435a2ceaa8778ed8$var$addYears(date, 1);
    }
  }
  function $435a2ceaa8778ed8$var$balanceDay(date) {
    while (date.day < 1) {
      date.month--;
      $435a2ceaa8778ed8$var$balanceYearMonth(date);
      date.day += date.calendar.getDaysInMonth(date);
    }
    while (date.day > date.calendar.getDaysInMonth(date)) {
      date.day -= date.calendar.getDaysInMonth(date);
      date.month++;
      $435a2ceaa8778ed8$var$balanceYearMonth(date);
    }
  }
  function $435a2ceaa8778ed8$var$constrainMonthDay(date) {
    date.month = Math.max(1, Math.min(date.calendar.getMonthsInYear(date), date.month));
    date.day = Math.max(1, Math.min(date.calendar.getDaysInMonth(date), date.day));
  }
  function $435a2ceaa8778ed8$export$c4e2ecac49351ef2(date) {
    if (date.calendar.constrainDate) date.calendar.constrainDate(date);
    date.year = Math.max(1, Math.min(date.calendar.getYearsInEra(date), date.year));
    $435a2ceaa8778ed8$var$constrainMonthDay(date);
  }
  function $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration) {
    let inverseDuration = {};
    for (let key in duration) if (typeof duration[key] === "number") inverseDuration[key] = -duration[key];
    return inverseDuration;
  }
  function $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3(date, duration) {
    return $435a2ceaa8778ed8$export$e16d8520af44a096(date, $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration));
  }
  function $435a2ceaa8778ed8$export$adaa4cf7ef1b65be(date, fields) {
    let mutableDate = date.copy();
    if (fields.era != null) mutableDate.era = fields.era;
    if (fields.year != null) mutableDate.year = fields.year;
    if (fields.month != null) mutableDate.month = fields.month;
    if (fields.day != null) mutableDate.day = fields.day;
    $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutableDate);
    return mutableDate;
  }
  function $435a2ceaa8778ed8$export$e5d5e1c1822b6e56(value, fields) {
    let mutableValue = value.copy();
    if (fields.hour != null) mutableValue.hour = fields.hour;
    if (fields.minute != null) mutableValue.minute = fields.minute;
    if (fields.second != null) mutableValue.second = fields.second;
    if (fields.millisecond != null) mutableValue.millisecond = fields.millisecond;
    $435a2ceaa8778ed8$export$7555de1e070510cb(mutableValue);
    return mutableValue;
  }
  function $435a2ceaa8778ed8$var$balanceTime(time) {
    time.second += Math.floor(time.millisecond / 1e3);
    time.millisecond = $435a2ceaa8778ed8$var$nonNegativeMod(time.millisecond, 1e3);
    time.minute += Math.floor(time.second / 60);
    time.second = $435a2ceaa8778ed8$var$nonNegativeMod(time.second, 60);
    time.hour += Math.floor(time.minute / 60);
    time.minute = $435a2ceaa8778ed8$var$nonNegativeMod(time.minute, 60);
    let days = Math.floor(time.hour / 24);
    time.hour = $435a2ceaa8778ed8$var$nonNegativeMod(time.hour, 24);
    return days;
  }
  function $435a2ceaa8778ed8$export$7555de1e070510cb(time) {
    time.millisecond = Math.max(0, Math.min(time.millisecond, 999));
    time.second = Math.max(0, Math.min(time.second, 59));
    time.minute = Math.max(0, Math.min(time.minute, 59));
    time.hour = Math.max(0, Math.min(time.hour, 23));
  }
  function $435a2ceaa8778ed8$var$nonNegativeMod(a2, b) {
    let result = a2 % b;
    if (result < 0) result += b;
    return result;
  }
  function $435a2ceaa8778ed8$var$addTimeFields(time, duration) {
    time.hour += duration.hours || 0;
    time.minute += duration.minutes || 0;
    time.second += duration.seconds || 0;
    time.millisecond += duration.milliseconds || 0;
    return $435a2ceaa8778ed8$var$balanceTime(time);
  }
  function $435a2ceaa8778ed8$export$d52ced6badfb9a4c(value, field, amount, options) {
    let mutable = value.copy();
    switch (field) {
      case "era": {
        let eras = value.calendar.getEras();
        let eraIndex = eras.indexOf(value.era);
        if (eraIndex < 0) throw new Error("Invalid era: " + value.era);
        eraIndex = $435a2ceaa8778ed8$var$cycleValue(eraIndex, amount, 0, eras.length - 1, options?.round);
        mutable.era = eras[eraIndex];
        $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutable);
        break;
      }
      case "year":
        if (mutable.calendar.isInverseEra?.(mutable)) amount = -amount;
        mutable.year = $435a2ceaa8778ed8$var$cycleValue(value.year, amount, -Infinity, 9999, options?.round);
        if (mutable.year === -Infinity) mutable.year = 1;
        if (mutable.calendar.balanceYearMonth) mutable.calendar.balanceYearMonth(mutable, value);
        break;
      case "month":
        mutable.month = $435a2ceaa8778ed8$var$cycleValue(value.month, amount, 1, value.calendar.getMonthsInYear(value), options?.round);
        break;
      case "day":
        mutable.day = $435a2ceaa8778ed8$var$cycleValue(value.day, amount, 1, value.calendar.getDaysInMonth(value), options?.round);
        break;
      default:
        throw new Error("Unsupported field " + field);
    }
    if (value.calendar.balanceDate) value.calendar.balanceDate(mutable);
    $435a2ceaa8778ed8$export$c4e2ecac49351ef2(mutable);
    return mutable;
  }
  function $435a2ceaa8778ed8$export$dd02b3e0007dfe28(value, field, amount, options) {
    let mutable = value.copy();
    switch (field) {
      case "hour": {
        let hours = value.hour;
        let min = 0;
        let max = 23;
        if (options?.hourCycle === 12) {
          let isPM = hours >= 12;
          min = isPM ? 12 : 0;
          max = isPM ? 23 : 11;
        }
        mutable.hour = $435a2ceaa8778ed8$var$cycleValue(hours, amount, min, max, options?.round);
        break;
      }
      case "minute":
        mutable.minute = $435a2ceaa8778ed8$var$cycleValue(value.minute, amount, 0, 59, options?.round);
        break;
      case "second":
        mutable.second = $435a2ceaa8778ed8$var$cycleValue(value.second, amount, 0, 59, options?.round);
        break;
      case "millisecond":
        mutable.millisecond = $435a2ceaa8778ed8$var$cycleValue(value.millisecond, amount, 0, 999, options?.round);
        break;
      default:
        throw new Error("Unsupported field " + field);
    }
    return mutable;
  }
  function $435a2ceaa8778ed8$var$cycleValue(value, amount, min, max, round = false) {
    if (round) {
      value += Math.sign(amount);
      if (value < min) value = max;
      let div = Math.abs(amount);
      if (amount > 0) value = Math.ceil(value / div) * div;
      else value = Math.floor(value / div) * div;
      if (value > max) value = min;
    } else {
      value += amount;
      if (value < min) value = max - (min - value - 1);
      else if (value > max) value = min + (value - max - 1);
    }
    return value;
  }
  function $435a2ceaa8778ed8$export$96b1d28349274637(dateTime, duration) {
    let ms;
    if (duration.years != null && duration.years !== 0 || duration.months != null && duration.months !== 0 || duration.weeks != null && duration.weeks !== 0 || duration.days != null && duration.days !== 0) {
      let res2 = $435a2ceaa8778ed8$export$e16d8520af44a096($d07e34cce18680fd$export$b21e0b124e224484(dateTime), {
        years: duration.years,
        months: duration.months,
        weeks: duration.weeks,
        days: duration.days
      });
      ms = $d07e34cce18680fd$export$5107c82f94518f5c(res2, dateTime.timeZone);
    } else
      ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime) - dateTime.offset;
    ms += duration.milliseconds || 0;
    ms += (duration.seconds || 0) * 1e3;
    ms += (duration.minutes || 0) * 6e4;
    ms += (duration.hours || 0) * 36e5;
    let res = $d07e34cce18680fd$export$1b96692a1ba042ac(ms, dateTime.timeZone);
    return $d07e34cce18680fd$export$b4a036af3fc0b032(res, dateTime.calendar);
  }
  function $435a2ceaa8778ed8$export$6814caac34ca03c7(dateTime, duration) {
    return $435a2ceaa8778ed8$export$96b1d28349274637(dateTime, $435a2ceaa8778ed8$export$3e2544e88a25bff8(duration));
  }
  function $435a2ceaa8778ed8$export$9a297d111fc86b79(dateTime, field, amount, options) {
    switch (field) {
      case "hour": {
        let min = 0;
        let max = 23;
        if (options?.hourCycle === 12) {
          let isPM = dateTime.hour >= 12;
          min = isPM ? 12 : 0;
          max = isPM ? 23 : 11;
        }
        let plainDateTime = $d07e34cce18680fd$export$b21e0b124e224484(dateTime);
        let minDate = $d07e34cce18680fd$export$b4a036af3fc0b032($435a2ceaa8778ed8$export$e5d5e1c1822b6e56(plainDateTime, {
          hour: min
        }), new $93635573935797de$export$80ee6245ec4f29ec());
        let minAbsolute = [
          $d07e34cce18680fd$export$5107c82f94518f5c(minDate, dateTime.timeZone, "earlier"),
          $d07e34cce18680fd$export$5107c82f94518f5c(minDate, dateTime.timeZone, "later")
        ].filter((ms2) => $d07e34cce18680fd$export$1b96692a1ba042ac(ms2, dateTime.timeZone).day === minDate.day)[0];
        let maxDate = $d07e34cce18680fd$export$b4a036af3fc0b032($435a2ceaa8778ed8$export$e5d5e1c1822b6e56(plainDateTime, {
          hour: max
        }), new $93635573935797de$export$80ee6245ec4f29ec());
        let maxAbsolute = [
          $d07e34cce18680fd$export$5107c82f94518f5c(maxDate, dateTime.timeZone, "earlier"),
          $d07e34cce18680fd$export$5107c82f94518f5c(maxDate, dateTime.timeZone, "later")
        ].filter((ms2) => $d07e34cce18680fd$export$1b96692a1ba042ac(ms2, dateTime.timeZone).day === maxDate.day).pop();
        let ms = $d07e34cce18680fd$export$bd4fb2bc8bb06fb(dateTime) - dateTime.offset;
        let hours = Math.floor(ms / $435a2ceaa8778ed8$var$ONE_HOUR);
        let remainder = ms % $435a2ceaa8778ed8$var$ONE_HOUR;
        ms = $435a2ceaa8778ed8$var$cycleValue(hours, amount, Math.floor(minAbsolute / $435a2ceaa8778ed8$var$ONE_HOUR), Math.floor(maxAbsolute / $435a2ceaa8778ed8$var$ONE_HOUR), options?.round) * $435a2ceaa8778ed8$var$ONE_HOUR + remainder;
        return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, dateTime.timeZone), dateTime.calendar);
      }
      case "minute":
      case "second":
      case "millisecond":
        return $435a2ceaa8778ed8$export$dd02b3e0007dfe28(dateTime, field, amount, options);
      case "era":
      case "year":
      case "month":
      case "day": {
        let res = $435a2ceaa8778ed8$export$d52ced6badfb9a4c($d07e34cce18680fd$export$b21e0b124e224484(dateTime), field, amount, options);
        let ms = $d07e34cce18680fd$export$5107c82f94518f5c(res, dateTime.timeZone);
        return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, dateTime.timeZone), dateTime.calendar);
      }
      default:
        throw new Error("Unsupported field " + field);
    }
  }
  function $435a2ceaa8778ed8$export$31b5430eb18be4f8(dateTime, fields, disambiguation) {
    let plainDateTime = $d07e34cce18680fd$export$b21e0b124e224484(dateTime);
    let res = $435a2ceaa8778ed8$export$e5d5e1c1822b6e56($435a2ceaa8778ed8$export$adaa4cf7ef1b65be(plainDateTime, fields), fields);
    if (res.compare(plainDateTime) === 0) return dateTime;
    let ms = $d07e34cce18680fd$export$5107c82f94518f5c(res, dateTime.timeZone, disambiguation);
    return $d07e34cce18680fd$export$b4a036af3fc0b032($d07e34cce18680fd$export$1b96692a1ba042ac(ms, dateTime.timeZone), dateTime.calendar);
  }
  function $58246871e4652552$export$f59dee82248f5ad4(time) {
    return `${String(time.hour).padStart(2, "0")}:${String(time.minute).padStart(2, "0")}:${String(time.second).padStart(2, "0")}${time.millisecond ? String(time.millisecond / 1e3).slice(1) : ""}`;
  }
  function $58246871e4652552$export$60dfd74aa96791bd(date) {
    let gregorianDate = $d07e34cce18680fd$export$b4a036af3fc0b032(date, new $93635573935797de$export$80ee6245ec4f29ec());
    let year;
    if (gregorianDate.era === "BC") year = gregorianDate.year === 1 ? "0000" : "-" + String(Math.abs(1 - gregorianDate.year)).padStart(6, "00");
    else year = String(gregorianDate.year).padStart(4, "0");
    return `${year}-${String(gregorianDate.month).padStart(2, "0")}-${String(gregorianDate.day).padStart(2, "0")}`;
  }
  function $58246871e4652552$export$4223de14708adc63(date) {
    return `${$58246871e4652552$export$60dfd74aa96791bd(date)}T${$58246871e4652552$export$f59dee82248f5ad4(date)}`;
  }
  function $58246871e4652552$var$offsetToString(offset) {
    let sign = Math.sign(offset) < 0 ? "-" : "+";
    offset = Math.abs(offset);
    let offsetHours = Math.floor(offset / 36e5);
    let offsetMinutes = Math.floor(offset % 36e5 / 6e4);
    let offsetSeconds = Math.floor(offset % 36e5 % 6e4 / 1e3);
    let stringOffset = `${sign}${String(offsetHours).padStart(2, "0")}:${String(offsetMinutes).padStart(2, "0")}`;
    if (offsetSeconds !== 0) stringOffset += `:${String(offsetSeconds).padStart(2, "0")}`;
    return stringOffset;
  }
  function $58246871e4652552$export$bf79f1ebf4b18792(date) {
    return `${$58246871e4652552$export$4223de14708adc63(date)}${$58246871e4652552$var$offsetToString(date.offset)}[${date.timeZone}]`;
  }
  function $2aaf608024c21ca1$var$shiftArgs(args) {
    let calendar = typeof args[0] === "object" ? args.shift() : new $93635573935797de$export$80ee6245ec4f29ec();
    let era;
    if (typeof args[0] === "string") era = args.shift();
    else {
      let eras = calendar.getEras();
      era = eras[eras.length - 1];
    }
    let year = args.shift();
    let month = args.shift();
    let day = args.shift();
    return [
      calendar,
      era,
      year,
      month,
      day
    ];
  }
  class $2aaf608024c21ca1$export$99faa760c7908e4f {
    // This prevents TypeScript from allowing other types with the same fields to match.
    // i.e. a ZonedDateTime should not be be passable to a parameter that expects CalendarDate.
    // If that behavior is desired, use the AnyCalendarDate interface instead.
    // @ts-ignore
    #type;
    constructor(...args) {
      let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
      this.calendar = calendar;
      this.era = era;
      this.year = year;
      this.month = month;
      this.day = day;
      $435a2ceaa8778ed8$export$c4e2ecac49351ef2(this);
    }
    /** Returns a copy of this date. */
    copy() {
      if (this.era) return new $2aaf608024c21ca1$export$99faa760c7908e4f(this.calendar, this.era, this.year, this.month, this.day);
      else return new $2aaf608024c21ca1$export$99faa760c7908e4f(this.calendar, this.year, this.month, this.day);
    }
    /** Returns a new `CalendarDate` with the given duration added to it. */
    add(duration) {
      return $435a2ceaa8778ed8$export$e16d8520af44a096(this, duration);
    }
    /** Returns a new `CalendarDate` with the given duration subtracted from it. */
    subtract(duration) {
      return $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3(this, duration);
    }
    /**
    * Returns a new `CalendarDate` with the given fields set to the provided values. Other fields
    * will be constrained accordingly.
    */
    set(fields) {
      return $435a2ceaa8778ed8$export$adaa4cf7ef1b65be(this, fields);
    }
    /**
    * Returns a new `CalendarDate` with the given field adjusted by a specified amount.
    * When the resulting value reaches the limits of the field, it wraps around.
    */
    cycle(field, amount, options) {
      return $435a2ceaa8778ed8$export$d52ced6badfb9a4c(this, field, amount, options);
    }
    /**
    * Converts the date to a native JavaScript Date object, with the time set to midnight in the
    * given time zone.
    */
    toDate(timeZone) {
      return $d07e34cce18680fd$export$e67a095c620b86fe(this, timeZone);
    }
    /** Converts the date to an ISO 8601 formatted string. */
    toString() {
      return $58246871e4652552$export$60dfd74aa96791bd(this);
    }
    /**
    * Compares this date with another. A negative result indicates that this date is before the given
    * one, and a positive date indicates that it is after.
    */
    compare(b) {
      return $ad063034c8620db8$export$68781ddf31c0090f(this, b);
    }
  }
  class $2aaf608024c21ca1$export$ca871e8dbb80966f {
    // This prevents TypeScript from allowing other types with the same fields to match.
    // @ts-ignore
    #type;
    constructor(...args) {
      let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
      this.calendar = calendar;
      this.era = era;
      this.year = year;
      this.month = month;
      this.day = day;
      this.hour = args.shift() || 0;
      this.minute = args.shift() || 0;
      this.second = args.shift() || 0;
      this.millisecond = args.shift() || 0;
      $435a2ceaa8778ed8$export$c4e2ecac49351ef2(this);
    }
    /** Returns a copy of this date. */
    copy() {
      if (this.era) return new $2aaf608024c21ca1$export$ca871e8dbb80966f(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
      else return new $2aaf608024c21ca1$export$ca871e8dbb80966f(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
    }
    /** Returns a new `CalendarDateTime` with the given duration added to it. */
    add(duration) {
      return $435a2ceaa8778ed8$export$e16d8520af44a096(this, duration);
    }
    /** Returns a new `CalendarDateTime` with the given duration subtracted from it. */
    subtract(duration) {
      return $435a2ceaa8778ed8$export$4e2d2ead65e5f7e3(this, duration);
    }
    /**
    * Returns a new `CalendarDateTime` with the given fields set to the provided values. Other fields
    * will be constrained accordingly.
    */
    set(fields) {
      return $435a2ceaa8778ed8$export$adaa4cf7ef1b65be($435a2ceaa8778ed8$export$e5d5e1c1822b6e56(this, fields), fields);
    }
    /**
    * Returns a new `CalendarDateTime` with the given field adjusted by a specified amount.
    * When the resulting value reaches the limits of the field, it wraps around.
    */
    cycle(field, amount, options) {
      switch (field) {
        case "era":
        case "year":
        case "month":
        case "day":
          return $435a2ceaa8778ed8$export$d52ced6badfb9a4c(this, field, amount, options);
        default:
          return $435a2ceaa8778ed8$export$dd02b3e0007dfe28(this, field, amount, options);
      }
    }
    /** Converts the date to a native JavaScript Date object in the given time zone. */
    toDate(timeZone, disambiguation) {
      return $d07e34cce18680fd$export$e67a095c620b86fe(this, timeZone, disambiguation);
    }
    /** Converts the date to an ISO 8601 formatted string. */
    toString() {
      return $58246871e4652552$export$4223de14708adc63(this);
    }
    /**
    * Compares this date with another. A negative result indicates that this date is before the given
    * one, and a positive date indicates that it is after.
    */
    compare(b) {
      let res = $ad063034c8620db8$export$68781ddf31c0090f(this, b);
      if (res === 0) return $ad063034c8620db8$export$c19a80a9721b80f6(this, $d07e34cce18680fd$export$b21e0b124e224484(b));
      return res;
    }
  }
  class $2aaf608024c21ca1$export$d3b7288e7994edea {
    // This prevents TypeScript from allowing other types with the same fields to match.
    // @ts-ignore
    #type;
    constructor(...args) {
      let [calendar, era, year, month, day] = $2aaf608024c21ca1$var$shiftArgs(args);
      let timeZone = args.shift();
      let offset = args.shift();
      this.calendar = calendar;
      this.era = era;
      this.year = year;
      this.month = month;
      this.day = day;
      this.timeZone = timeZone;
      this.offset = offset;
      this.hour = args.shift() || 0;
      this.minute = args.shift() || 0;
      this.second = args.shift() || 0;
      this.millisecond = args.shift() || 0;
      $435a2ceaa8778ed8$export$c4e2ecac49351ef2(this);
    }
    /** Returns a copy of this date. */
    copy() {
      if (this.era) return new $2aaf608024c21ca1$export$d3b7288e7994edea(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
      else return new $2aaf608024c21ca1$export$d3b7288e7994edea(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
    }
    /** Returns a new `ZonedDateTime` with the given duration added to it. */
    add(duration) {
      return $435a2ceaa8778ed8$export$96b1d28349274637(this, duration);
    }
    /** Returns a new `ZonedDateTime` with the given duration subtracted from it. */
    subtract(duration) {
      return $435a2ceaa8778ed8$export$6814caac34ca03c7(this, duration);
    }
    /**
    * Returns a new `ZonedDateTime` with the given fields set to the provided values. Other fields
    * will be constrained accordingly.
    */
    set(fields, disambiguation) {
      return $435a2ceaa8778ed8$export$31b5430eb18be4f8(this, fields, disambiguation);
    }
    /**
    * Returns a new `ZonedDateTime` with the given field adjusted by a specified amount.
    * When the resulting value reaches the limits of the field, it wraps around.
    */
    cycle(field, amount, options) {
      return $435a2ceaa8778ed8$export$9a297d111fc86b79(this, field, amount, options);
    }
    /** Converts the date to a native JavaScript Date object. */
    toDate() {
      return $d07e34cce18680fd$export$83aac07b4c37b25(this);
    }
    /**
    * Converts the date to an ISO 8601 formatted string, including the UTC offset and time zone
    * identifier.
    */
    toString() {
      return $58246871e4652552$export$bf79f1ebf4b18792(this);
    }
    /** Converts the date to an ISO 8601 formatted string in UTC. */
    toAbsoluteString() {
      return this.toDate().toISOString();
    }
    /**
    * Compares this date with another. A negative result indicates that this date is before the given
    * one, and a positive date indicates that it is after.
    */
    compare(b) {
      return this.toDate().getTime() - $d07e34cce18680fd$export$84c95a83c799e074(b, this.timeZone).toDate().getTime();
    }
  }
  const $a0cc0739a536c3b1$var$PERSIAN_EPOCH = 1948320;
  const $a0cc0739a536c3b1$var$MONTH_START = [
    0,
    31,
    62,
    93,
    124,
    155,
    186,
    216,
    246,
    276,
    306,
    336
    // Esfand
  ];
  class $a0cc0739a536c3b1$export$37fccdbfd14c5939 {
    fromJulianDay(jd) {
      let daysSinceEpoch = jd - $a0cc0739a536c3b1$var$PERSIAN_EPOCH;
      let year = 1 + Math.floor((33 * daysSinceEpoch + 3) / 12053);
      let farvardin1 = 365 * (year - 1) + Math.floor((8 * year + 21) / 33);
      let dayOfYear = daysSinceEpoch - farvardin1;
      let month = dayOfYear < 216 ? Math.floor(dayOfYear / 31) : Math.floor((dayOfYear - 6) / 30);
      let day = dayOfYear - $a0cc0739a536c3b1$var$MONTH_START[month] + 1;
      return new $2aaf608024c21ca1$export$99faa760c7908e4f(this, year, month + 1, day);
    }
    toJulianDay(date) {
      let jd = $a0cc0739a536c3b1$var$PERSIAN_EPOCH - 1 + 365 * (date.year - 1) + Math.floor((8 * date.year + 21) / 33);
      jd += $a0cc0739a536c3b1$var$MONTH_START[date.month - 1];
      jd += date.day;
      return jd;
    }
    getMonthsInYear() {
      return 12;
    }
    getDaysInMonth(date) {
      if (date.month <= 6) return 31;
      if (date.month <= 11) return 30;
      let isLeapYear = $09ec6a572d60460f$export$842a2cf37af977e1(25 * date.year + 11, 33) < 8;
      return isLeapYear ? 30 : 29;
    }
    getMaximumMonthsInYear() {
      return 12;
    }
    getMaximumDaysInMonth() {
      return 31;
    }
    getEras() {
      return [
        "AP"
      ];
    }
    getYearsInEra() {
      return 9377;
    }
    constructor() {
      this.identifier = "persian";
    }
  }
  const t$2 = /* @__PURE__ */ new Map([["gregory", () => new $93635573935797de$export$80ee6245ec4f29ec()]]), r$1 = /* @__PURE__ */ new Set();
  function e$1(n2) {
    r$1.add(n2);
  }
  function o$1(n2, e2) {
    t$2.set(n2, e2), c.delete(n2);
    for (const t2 of r$1) t2(n2);
  }
  function a$1(n2) {
    return t$2.has(n2);
  }
  const c = /* @__PURE__ */ new Map();
  function u(r2) {
    const e2 = c.get(r2);
    if (e2) return e2;
    const o2 = t$2.get(r2);
    if (!o2) {
      console.warn(`Calendar "${r2}" not registered. Import 'intl-datepicker/calendars/${r2}' to enable it.`);
      const t2 = new $93635573935797de$export$80ee6245ec4f29ec();
      return c.set(r2, t2), t2;
    }
    const a2 = o2();
    return c.set(r2, a2), a2;
  }
  const i$1 = /* @__PURE__ */ new Set(["ar", "fa", "he", "ur", "ps", "sd", "ckb", "yi", "arc", "dv", "ku"]);
  function s$1(n2) {
    try {
      const t2 = new Intl.Locale(n2);
      return "function" == typeof t2.getTextInfo ? "rtl" === t2.getTextInfo().direction : t2.textInfo ? "rtl" === t2.textInfo.direction : i$1.has(t2.language);
    } catch {
      return false;
    }
  }
  const f = { fa: 6, ps: 6, "ar-SA": 6, "ar-AE": 6, "ar-BH": 6, "ar-DZ": 6, "ar-EG": 6, "ar-IQ": 6, "ar-JO": 6, "ar-KW": 6, "ar-LY": 6, "ar-OM": 6, "ar-QA": 6, "ar-SY": 6, "ar-YE": 6, "en-US": 7, "en-CA": 7, ja: 7, ko: 7, zh: 7, he: 7, hi: 7, "pt-BR": 7 };
  function l(n2, t2) {
    try {
      const r2 = new Intl.Locale(n2), e2 = "function" == typeof r2.getWeekInfo ? r2.getWeekInfo() : r2.weekInfo;
      if (e2) return e2[t2];
    } catch {
    }
  }
  const d = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  function y(n2) {
    const t2 = String(n2).trim().toLowerCase();
    return /^[0-6]$/.test(t2) ? +t2 : d.indexOf(t2);
  }
  function p(n2, t2) {
    const r2 = null == n2 ? -1 : y(n2);
    return d[r2 >= 0 ? r2 : (function(n3) {
      const t3 = l(n3, "firstDay");
      if (null != t3) return t3;
      if (void 0 !== f[n3]) return f[n3];
      const r3 = n3.split("-")[0];
      return void 0 !== f[r3] ? f[r3] : 1;
    })(t2) % 7];
  }
  function w(n2) {
    const t2 = l(n2, "minimalDays");
    if (t2) return t2;
    try {
      const t3 = new Intl.Locale(n2).maximize().region;
      return t3 && "AD AT AX BE BG CH CZ DE DK EE ES FI FJ FO FR GB GF GG GI GP GR HU IE IM IS IT JE LI LT LU MC MQ NL NO PL PT RE RU SE SJ SK SM VA".includes(t3) ? 4 : 1;
    } catch {
      return 4;
    }
  }
  function I$1(n2, t2) {
    if (!t2) return n2;
    try {
      return new Intl.Locale(n2, { numberingSystem: t2 }).toString();
    } catch {
      return n2;
    }
  }
  function S$1(n2) {
    return n2 || ("undefined" != typeof document && document.documentElement.lang ? document.documentElement.lang : "undefined" != typeof navigator ? navigator.language : "en-US");
  }
  function h(n2, t2 = "short", r2 = null, e2 = p(null, n2)) {
    const o2 = new Intl.DateTimeFormat(I$1(n2, r2), { weekday: t2 }), a2 = d.indexOf(e2);
    return Array.from({ length: 7 }, (n3, t3) => o2.format(new Date(2024, 0, 7 + a2 + t3)));
  }
  const e = Object.freeze({ today: "Today", clear: "Clear", clearDate: "Clear date", now: "Now", done: "Done", time: "Time", hour: "Hour", minute: "Minute", second: "Second", dayPeriod: "AM/PM", datePicker: "Date picker", rangePresets: "Date range presets", calendarNavigation: "Calendar navigation", monthSelection: "Month selection", yearSelection: "Year selection", previousMonth: "Previous month", nextMonth: "Next month", previousDecade: "Previous 20 years", nextDecade: "Next 20 years", selectMonth: "Select month", selectYear: "Select year", weekNumber: "Week number", selected: "selected", rangeStart: "range start", rangeEnd: "range end", rangeSelected: "{start} to {end}", formatHint: "Format: {format}", invalidDate: "Enter a date like {example}", dateUnavailable: "This date is not available", pleaseSelectDate: "Please select a date", dateTooEarly: "Date must be {date} or later", dateTooLate: "Date must be {date} or earlier", rangeTooShort: "Choose at least {nights}", rangeTooLong: "Choose at most {nights}", rangeUnavailable: "The range includes unavailable dates", rangeIncomplete: "Select an end date", minNightsHint: "Minimum stay: {nights}", maxNightsHint: "Maximum: {nights}", nights: { one: "{n} night", other: "{n} nights" } }), t$1 = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function n(e2) {
    a.add(e2);
  }
  function o(e2, n2) {
    t$1.set(e2, Object.freeze({ ...n2 }));
    for (const t2 of a) t2(e2);
  }
  function r(a2, n2) {
    const o2 = (a2 || "en").toLowerCase().split("-")[0], r2 = "en" === o2 ? e : t$1.get(o2), i2 = { ...e };
    if (r2 && Object.assign(i2, r2), n2 && "object" == typeof n2) for (const [t2, a3] of Object.entries(n2)) ("string" == typeof a3 && a3.length > 0 || "string" == typeof a3?.other && "object" == typeof e[t2]) && (i2[t2] = a3);
    return i2;
  }
  function i(e2, t2, a2) {
    return s("string" == typeof e2 ? e2 : e2[a2.plural.select(t2)] ?? e2.other, { n: a2.number.format(t2) });
  }
  function s(e2, t2) {
    return e2.replace(/\{(\w+)\}/g, (e3, a2) => a2 in t2 ? t2[a2] : e3);
  }
  const S = `:host{--idp-font-family: system-ui, -apple-system, sans-serif;--idp-primary: #2563eb;--idp-bg: #ffffff;--idp-text: #1f2937;--idp-border: #d1d5db;--idp-hover: #f3f4f6;--idp-selected-bg: var(--idp-primary);--idp-selected-text: #ffffff;--idp-today-border: var(--idp-primary);--idp-disabled: #9ca3af;--idp-radius: 8px;--idp-day-size: 40px;--idp-font-size: 14px;--idp-range-bg: #dbeafe;--idp-range-text: var(--idp-text);--idp-muted: #6b7280;--idp-error: #dc2626;--idp-z-index: 1000;--idp-input-min-width: 200px;--idp-calendar-min-width: 300px;display:inline-block;font-family:var(--idp-font-family);font-size:var(--idp-font-size);color:var(--idp-text);position:relative}@supports (color: light-dark(white,black)){:host{--idp-bg: light-dark(#ffffff, #1f2937);--idp-text: light-dark(#1f2937, #f9fafb);--idp-border: light-dark(#d1d5db, #4b5563);--idp-hover: light-dark(#f3f4f6, #374151);--idp-range-bg: light-dark(#dbeafe, #1e3a5f);--idp-muted: light-dark(#6b7280, #9ca3af)}}@supports not (color: light-dark(white,black)){:host([theme="dark"]){--idp-bg: #1f2937;--idp-text: #f9fafb;--idp-border: #4b5563;--idp-hover: #374151;--idp-range-bg: #1e3a5f;--idp-muted: #9ca3af}}:host([theme="light"]){color-scheme:light}:host([theme="dark"]){color-scheme:dark}:host([theme="auto"]){color-scheme:light dark}[hidden]{display:none!important}.idp-nav-btn,.idp-clear-btn,.idp-header-btn,.idp-year-cell,.idp-month-cell,.idp-day,.idp-footer-btn,.idp-preset-btn{background:none;border:none;cursor:pointer;color:var(--idp-text);font:inherit;transition:background .15s}.idp-nav-btn:hover,.idp-header-btn:hover,.idp-year-cell:hover,.idp-month-cell:hover,.idp-footer-btn:hover,.idp-preset-btn:hover,.idp-day:hover:not([aria-disabled=true]){background:var(--idp-hover)}.idp-nav-btn:focus-visible,.idp-clear-btn:focus-visible,.idp-header-btn:focus-visible,.idp-year-cell:focus-visible,.idp-month-cell:focus-visible,.idp-footer-btn:focus-visible,.idp-preset-btn:focus-visible,.idp-day:focus-visible,.idp-dropdown:focus-visible{outline:2px solid var(--idp-primary);outline-offset:2px}.idp-day:focus-visible{z-index:1}.idp-input-wrapper{display:flex;align-items:center;gap:8px;border:1px solid var(--idp-border);border-radius:var(--idp-radius);padding:8px 12px;background:var(--idp-bg);cursor:pointer;min-width:var(--idp-input-min-width);transition:border-color .15s}.idp-input-wrapper:focus-within{border-color:var(--idp-primary);outline:2px solid color-mix(in srgb,var(--idp-primary) 25%,transparent);outline-offset:-1px}.idp-input-wrapper:has(.idp-input[aria-invalid=true]){border-color:var(--idp-error);outline:2px solid color-mix(in srgb,var(--idp-error) 25%,transparent)}.idp-hint,.idp-error,.idp-range-hint,.idp-alternate{font-size:12px;margin-top:4px;color:var(--idp-muted)}.idp-range-hint,.idp-alternate{text-align:center}.idp-error{color:var(--idp-error)}:host(:disabled) .idp-input-wrapper,:host([disabled]) .idp-input-wrapper{opacity:.5;cursor:not-allowed;pointer-events:none}:host([readonly]) .idp-input-wrapper,:host([readonly]) .idp-input{cursor:default}.idp-input{border:none;background:transparent;color:var(--idp-text);font:inherit;outline:none;flex:1;min-width:0;cursor:pointer}.idp-input::placeholder{color:var(--idp-muted);opacity:1}.idp-calendar-icon{flex-shrink:0;width:20px;height:20px;color:var(--idp-muted)}.idp-clear-btn{flex-shrink:0;min-width:24px;min-height:24px;padding:2px;color:var(--idp-muted);border-radius:50%;display:flex;align-items:center;justify-content:center;line-height:1}.idp-clear-btn:hover{color:var(--idp-text);background:var(--idp-hover)}.idp-calendar{position:fixed;inset:-9999px auto auto -9999px;margin:0;color:var(--idp-text);font:inherit;background:var(--idp-bg);border:1px solid var(--idp-border);border-radius:var(--idp-radius);box-shadow:0 10px 25px #0000001a,0 4px 10px #0000000d;padding:16px;width:max-content;min-width:var(--idp-calendar-min-width);z-index:var(--idp-z-index);overflow-y:auto}:host([inline]) .idp-calendar{position:static;box-shadow:none;overflow-y:visible}.idp-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:4px}.idp-nav-btn{border:1px solid transparent;border-radius:var(--idp-radius);padding:6px;display:flex;align-items:center;justify-content:center;min-width:36px;min-height:36px}.idp-nav-btn[aria-disabled=true],.idp-footer-btn[aria-disabled=true]{opacity:.35;cursor:not-allowed;background:none}.idp-header-title{font-weight:600;font-size:15px;text-align:center;flex:1;display:flex;align-items:center;justify-content:center;gap:4px}.idp-header-btn{padding:4px 8px;border-radius:4px}.idp-header-dropdowns{gap:6px}.idp-dropdown{font:inherit;color:var(--idp-text);background:var(--idp-bg);border:1px solid var(--idp-border);border-radius:4px;padding:4px 24px 4px 8px;cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 6px center}:host([dir="rtl"]) .idp-dropdown{padding:4px 8px 4px 24px;background-position:left 6px center}.idp-dropdown:hover{border-color:var(--idp-primary)}.idp-year-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px 0}.idp-year-cell{padding:8px 4px;text-align:center;border-radius:var(--idp-radius)}.idp-year-cell.selected,.idp-month-cell.selected{background:var(--idp-selected-bg);color:var(--idp-selected-text)}.idp-year-cell[aria-disabled=true],.idp-month-cell[aria-disabled=true]{color:var(--idp-disabled);cursor:not-allowed;opacity:.4}.idp-year-cell[aria-disabled=true]:hover,.idp-month-cell[aria-disabled=true]:hover{background:none}.idp-month-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:8px 0}.idp-month-cell{padding:10px 4px;text-align:center;border-radius:var(--idp-radius)}.idp-grid{min-width:100%;border-collapse:separate;border-spacing:0 1px}.idp-grid th,.idp-grid td{padding:0;text-align:center}.idp-weekday{font-size:12px;font-weight:500;color:var(--idp-muted);padding:4px 0 8px;user-select:none}.idp-day{display:flex;align-items:center;justify-content:center;width:max(24px,var(--idp-day-size));height:max(24px,var(--idp-day-size));border-radius:50%;position:relative;user-select:none;margin:0 auto;transition:background .15s,color .15s}.idp-day.outside{color:var(--idp-muted);opacity:.4}.idp-day.today{border:2px solid var(--idp-today-border)}.idp-day.selected{background:var(--idp-selected-bg);color:var(--idp-selected-text);font-weight:600;opacity:1}.idp-day.selected.today{border-color:var(--idp-selected-text)}.idp-day[aria-disabled=true]{color:var(--idp-disabled);cursor:not-allowed;opacity:.4}.idp-day.in-range{background:var(--idp-range-bg);color:var(--idp-range-text);border-radius:0;opacity:1}.idp-day.range-start,.idp-day.range-end{background:var(--idp-selected-bg);color:var(--idp-selected-text);opacity:1}.idp-day.range-start{border-start-start-radius:50%;border-end-start-radius:50%;border-start-end-radius:0;border-end-end-radius:0}.idp-day.range-end{border-start-end-radius:50%;border-end-end-radius:50%;border-start-start-radius:0;border-end-start-radius:0}.idp-day.range-start.range-end{border-radius:50%}.idp-day.checkout-only:not(.range-end){color:var(--idp-muted)}.idp-footer{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid var(--idp-border);gap:8px}.idp-footer-btn{border:1px solid var(--idp-border);border-radius:var(--idp-radius);padding:6px 12px;font-size:13px}.idp-footer-btn[data-action=today]{margin-inline-end:auto}.idp-done-btn{background:var(--idp-primary);border-color:var(--idp-primary);color:var(--idp-selected-text);font-weight:600}.idp-done-btn:hover{background:color-mix(in srgb,var(--idp-primary) 85%,black)}.idp-time{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px}.idp-time-fields{display:inline-flex;align-items:center;gap:4px}.idp-time-select{font-variant-numeric:tabular-nums}.idp-time-sep{font-weight:600}.idp-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}:host([dir="rtl"]){direction:rtl}.idp-has-presets{display:flex;gap:0}.idp-presets{display:flex;flex-direction:column;gap:2px;padding:8px;border-inline-end:1px solid var(--idp-border);min-width:120px;max-width:160px}.idp-calendar-main{flex:1;min-width:0}.idp-preset-btn{border:1px solid transparent;border-radius:var(--idp-radius);padding:6px 10px;font-size:13px;text-align:start;white-space:nowrap}.idp-preset-btn.active{background:var(--idp-primary);color:var(--idp-selected-text)}@media(max-width:500px){.idp-has-presets{flex-direction:column}.idp-presets{flex-direction:row;overflow-x:auto;border-inline-end:none;border-block-end:1px solid var(--idp-border);max-width:none;min-width:0}}.idp-grid .idp-week-number,.idp-week-number-header{font-size:11px;font-weight:400;color:var(--idp-muted);opacity:.6;user-select:none}.idp-months-container{display:flex;gap:16px}.idp-month-panel{flex:1;min-width:280px}@media(max-width:600px){.idp-months-container{flex-direction:column}}@media(max-width:400px){.idp-calendar{min-width:unset;width:100%;padding:12px}.idp-day{--idp-day-size: 36px}}@media(forced-colors:active){.idp-day.selected,.idp-day.range-start,.idp-day.range-end,.idp-year-cell.selected,.idp-month-cell.selected,.idp-preset-btn.active{outline:2px solid Highlight;outline-offset:-2px}.idp-day.today{border:2px solid CanvasText}.idp-day.in-range{border:1px dashed Highlight}.idp-day[aria-disabled=true]{color:GrayText}.idp-day:focus-visible,.idp-nav-btn:focus-visible,.idp-header-btn:focus-visible,.idp-footer-btn:focus-visible,.idp-preset-btn:focus-visible,.idp-year-cell:focus-visible,.idp-month-cell:focus-visible,.idp-dropdown:focus-visible{outline:3px solid CanvasText;outline-offset:2px}.idp-calendar{border:2px solid ButtonText}}@keyframes idp-open{0%{opacity:0;transform:scale(.95) translateY(-4px)}to{opacity:1;transform:scale(1) translateY(0)}}@keyframes idp-open-from-top{0%{opacity:0;transform:scale(.95) translateY(4px)}to{opacity:1;transform:scale(1) translateY(0)}}.idp-calendar.idp-animating-in{animation:idp-open .15s ease-out forwards}.idp-calendar[data-placement=top].idp-animating-in{animation-name:idp-open-from-top}.idp-calendar.idp-animating-out{animation:idp-open .15s ease-out reverse forwards}.idp-calendar[data-placement=top].idp-animating-out{animation-name:idp-open-from-top}@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition-duration:0s!important;animation-duration:0s!important}}@media(pointer:coarse){.idp-day{--idp-day-size: 44px}.idp-nav-btn{min-width:44px;min-height:44px}.idp-time-select,.idp-time~.idp-footer .idp-footer-btn{min-height:44px;font-size:16px}}`;
  let T = null, E = false;
  const C = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 4L6 8L10 12"/></svg>', O = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 4L10 8L6 12"/></svg>', Y = '<svg aria-hidden="true" focusable="false" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4.5L6 7.5L9 4.5"/></svg>';
  function I(e2) {
    const i2 = $d07e34cce18680fd$export$b4a036af3fc0b032(e2, u("gregory"));
    return new Date(i2.year, i2.month - 1, i2.day);
  }
  function L(t2) {
    return "islamic" === t2 ? "islamic-umalqura" : t2;
  }
  let A = null;
  function W(e2) {
    return $d07e34cce18680fd$export$b4a036af3fc0b032($ad063034c8620db8$export$d0bdf45af03a6ea3((function() {
      if (A) return A;
      try {
        A = Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch {
        A = "UTC";
      }
      return A;
    })()), e2);
  }
  const z = { today: (t2) => t2, monthStart: $ad063034c8620db8$export$a5a3b454ada2268e, startOfMonth: $ad063034c8620db8$export$a5a3b454ada2268e, monthEnd: $ad063034c8620db8$export$a2258d9c4118825c, endOfMonth: $ad063034c8620db8$export$a2258d9c4118825c, prevMonthStart: (t2) => $ad063034c8620db8$export$a5a3b454ada2268e(t2.subtract({ months: 1 })), prevMonthEnd: (t2) => $ad063034c8620db8$export$a5a3b454ada2268e(t2).subtract({ days: 1 }), yearStart: $ad063034c8620db8$export$f91e89d3d0406102, startOfYear: $ad063034c8620db8$export$f91e89d3d0406102, yearEnd: $ad063034c8620db8$export$8b7aa55c66d5569e, endOfYear: $ad063034c8620db8$export$8b7aa55c66d5569e };
  function F(e2, i2, n2, s2) {
    const a2 = W(i2), o2 = e2.match(/^[+-]\d+(?=d$)/), d2 = e2.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    let l2 = null;
    if (Object.hasOwn(z, e2)) l2 = z[e2](a2);
    else if (o2) l2 = a2.add({ days: +o2[0] });
    else if (d2) {
      const e3 = +d2[1], n3 = +d2[2], s3 = +d2[3], a3 = new $2aaf608024c21ca1$export$99faa760c7908e4f(e3, n3, s3);
      a3.year === e3 && a3.month === n3 && a3.day === s3 && (l2 = $d07e34cce18680fd$export$b4a036af3fc0b032(a3, i2));
    }
    return l2 ? (n2 && l2.compare(n2) < 0 && (l2 = n2), s2 && l2.compare(s2) > 0 && (l2 = s2), l2) : null;
  }
  function N(t2) {
    return (t2 || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }
  function R(t2, e2) {
    if (!t2) return null;
    try {
      const i2 = JSON.parse(t2);
      return e2(i2) ? i2 : null;
    } catch {
      return null;
    }
  }
  const P = { year: "numeric", month: "2-digit", day: "2-digit" }, B = { weekday: "long", year: "numeric", month: "long", day: "numeric" }, j = /* @__PURE__ */ new Map();
  function V(t2, e2, i2 = null, n2, s2 = null) {
    const r2 = `${t2}|${e2}|${i2 || ""}|${n2 || ""}|${s2 ? `${s2.timeMode}:${s2.hourCycle}` : ""}`, a2 = j.get(r2);
    if (a2) return a2;
    const o2 = I$1(t2, i2), d2 = (t3, i3 = L(e2)) => new Intl.DateTimeFormat(o2, { ...t3, calendar: i3 }), l2 = s2 && { hour: "numeric", minute: "2-digit", second: "second" === s2.timeMode ? "2-digit" : void 0, hourCycle: 12 === s2.hourCycle ? "h12" : "h23" }, h$1 = l2 && d2(l2), c2 = { ...l2 && { time: h$1, timeLayout: H(h$1), dateTime: d2({ ...P, ...l2 }), dateTimeLong: d2({ ...B, ...l2 }), pad2: new Intl.NumberFormat(o2, { minimumIntegerDigits: 2, useGrouping: false }) }, short: d2(P), monthYear: d2({ year: "numeric", month: "long" }), month: d2({ month: "long" }), year: d2({ year: "numeric" }), dayLabel: d2(B), gregorian: d2({ year: "numeric", month: "short", day: "numeric" }, "gregory"), number: new Intl.NumberFormat(o2, { useGrouping: false }), plural: new Intl.PluralRules(t2), weekdaysNarrow: h(t2, "narrow", i2, n2), weekdaysLong: h(t2, "long", i2, n2) };
    return j.size >= 64 && j.delete(j.keys().next().value), j.set(r2, c2), c2;
  }
  function H(t2) {
    const e2 = (e3) => t2.formatToParts(new Date(2e3, 0, 1, e3, 30)), i2 = e2(21), n2 = i2.map((t3) => t3.type), s2 = (t3) => t3.find((t4) => "dayPeriod" === t4.type)?.value || "", r2 = n2.indexOf("dayPeriod");
    return { periodFirst: r2 >= 0 && r2 < n2.indexOf("hour"), sep: i2[n2.indexOf("hour") + 1]?.value.trim() || ":", am: s2(e2(9)), pm: s2(i2) };
  }
  function q(t2, e2) {
    return t2 ? e2.short.format(I(t2)) : "";
  }
  function U(t2, e2, i2, n2 = i2.dateTime) {
    const s2 = I(t2);
    return s2.setHours(e2.hour, e2.minute, e2.second), n2.format(s2);
  }
  function G(t2, e2) {
    return e2.monthYear.format(I(t2));
  }
  const K = (t2) => {
    const e2 = parseInt(t2);
    return e2 >= 0 ? e2 : null;
  };
  function J(t2, e2) {
    const { type: n2, locale: r2, firstDayOfWeek: a2, t: o2, i: h2 } = t2, c2 = "week" === n2, u2 = c2 ? $ad063034c8620db8$export$42c81a444fbfb5d4(e2, r2, a2) : "month" === n2 ? $ad063034c8620db8$export$a5a3b454ada2268e(e2) : "year" === n2 ? $ad063034c8620db8$export$f91e89d3d0406102(e2) : e2, p2 = c2 ? $ad063034c8620db8$export$ef8b6d9133084f4e(e2, r2, a2) : u2, f2 = t2.disablePast && (!o2 || u2.compare(o2) > 0) ? u2 : o2, m = t2.disableFuture && (!h2 || p2.compare(h2) < 0) ? p2 : h2;
    return { ...t2, today: e2, min: f2, max: m, minTime: f2 === o2 ? t2.o : null, maxTime: m === h2 ? t2.l : null };
  }
  function X(t2) {
    return { viewEra: t2.era, viewYear: t2.year, viewMonth: t2.month };
  }
  function Q(t2, e2 = 0) {
    const { calendar: i2, viewEra: n2, viewYear: s2, viewMonth: a2 } = t2, o2 = n2 ? new $2aaf608024c21ca1$export$99faa760c7908e4f(i2, n2, s2, a2, 1) : new $2aaf608024c21ca1$export$99faa760c7908e4f(i2, s2, a2, 1);
    return e2 ? o2.add({ months: e2 }) : o2;
  }
  function Z(t2) {
    const e2 = (t3) => mt(t3, u("gregory")), i2 = [];
    for (const n3 of Array.isArray(t2) ? t2 : []) {
      const [t3, s2 = t3, r2] = "string" == typeof n3 ? n3.split("/") : [];
      void 0 === r2 && e2(t3) && e2(s2) && i2.push(t3 <= s2 ? [t3, s2] : [s2, t3]);
    }
    i2.sort((t3, e3) => t3[0] < e3[0] ? -1 : 1);
    const n2 = [];
    for (const t3 of i2) {
      const e3 = n2[n2.length - 1];
      e3 && t3[0] <= e3[1] ? t3[1] > e3[1] && (e3[1] = t3[1]) : n2.push(t3);
    }
    return n2.length ? n2 : null;
  }
  function tt(t2, e2) {
    return { ...t2, ...e2 };
  }
  const et = (t2, e2) => t2.compare(e2) <= 0 ? [t2, e2] : [e2, t2];
  function it(t2, e2) {
    if ("range" === t2.type) {
      const i2 = t2.rangeStart;
      if (st(t2)) {
        if (nt(t2, i2, e2)) return $ad063034c8620db8$export$ea39ec197993aef0(e2, i2) ? tt(t2, { rangeStart: null, focusedDate: e2 }) : t2;
        const [n2, s2] = et(i2, e2);
        return tt(t2, { rangeStart: n2, rangeEnd: s2, focusedDate: e2 });
      }
      return ot(t2, e2) ? t2 : tt(t2, { rangeStart: e2, rangeEnd: null, focusedDate: e2, selectedDate: null });
    }
    if ("multiple" !== t2.type && ot(t2, e2)) return t2;
    if ("week" === t2.type) return tt(t2, { rangeStart: $ad063034c8620db8$export$42c81a444fbfb5d4(e2, t2.locale, t2.firstDayOfWeek), rangeEnd: $ad063034c8620db8$export$ef8b6d9133084f4e(e2, t2.locale, t2.firstDayOfWeek), focusedDate: e2 });
    if ("multiple" === t2.type) {
      const i2 = t2.selectedDates || [], n2 = i2.findIndex((t3) => $ad063034c8620db8$export$ea39ec197993aef0(t3, e2));
      let s2;
      if (n2 >= 0) s2 = [...i2.slice(0, n2), ...i2.slice(n2 + 1)];
      else {
        if (ot(t2, e2)) return t2;
        if (t2.maxDates && i2.length >= t2.maxDates) return t2;
        s2 = [...i2, e2];
      }
      return t2.sortDates && s2.sort((t3, e3) => t3.compare(e3)), tt(t2, { selectedDates: s2, focusedDate: e2 });
    }
    return tt(t2, { selectedDate: e2, focusedDate: e2 });
  }
  function nt(t2, e2, i2) {
    const [n2, s2] = et(e2, i2), r2 = t2.excludeDisabled;
    if (ot(t2, n2) || ("nights" === r2 ? at(t2, s2) : ot(t2, s2))) return "unavailable";
    if (r2) {
      for (let e3 = n2.add({ days: 1 }); e3.compare(s2) < 0; e3 = e3.add({ days: 1 })) if (ot(t2, e3)) return "unavailable";
    }
    const a2 = s2.compare(n2);
    return a2 < t2.minNights ? "short" : null != t2.maxNights && a2 > t2.maxNights ? "long" : null;
  }
  function st(t2) {
    return "range" === t2.type && !!t2.rangeStart && !t2.rangeEnd && !ot(t2, t2.rangeStart);
  }
  function rt(t2, e2, i2) {
    if (!i2) return false;
    const n2 = Math.abs(e2.compare(t2.rangeStart));
    return n2 > 0 && (n2 < t2.minNights || !!(i2.lo && e2.compare(i2.lo) < 0) || !!(i2.hi && e2.compare(i2.hi) > 0));
  }
  function at(t2, e2) {
    return !!(t2.min && e2.compare(t2.min) < 0 || t2.max && e2.compare(t2.max) > 0);
  }
  function ot(t2, e2, i2, n2) {
    if (at(t2, e2)) return true;
    const { h: s2, u: r2, disabledDatesFilter: a2 } = t2, o2 = s2 || a2 ? i2 ?? ft(e2) : "";
    if (s2 && (function(t3, e3) {
      let i3 = 0, n3 = t3.length - 1;
      for (; i3 <= n3; ) {
        const s3 = i3 + n3 >> 1;
        if (t3[s3][1] < e3) i3 = s3 + 1;
        else {
          if (!(t3[s3][0] > e3)) return true;
          n3 = s3 - 1;
        }
      }
      return false;
    })(s2, o2)) return true;
    if (!r2 && !a2) return false;
    const d2 = n2 ?? (function(t3) {
      return I(t3).getDay();
    })(e2);
    if (r2 && r2.includes(d2)) return true;
    if (a2) try {
      return !!a2({ year: e2.year, month: e2.month, day: e2.day, dayOfWeek: d2, iso: o2 });
    } catch {
    }
    return false;
  }
  function dt(t2) {
    return "week" !== t2.type || !t2.hoveredDate || t2.rangeStart ? null : { start: $ad063034c8620db8$export$42c81a444fbfb5d4(t2.hoveredDate, t2.locale, t2.firstDayOfWeek), end: $ad063034c8620db8$export$ef8b6d9133084f4e(t2.hoveredDate, t2.locale, t2.firstDayOfWeek) };
  }
  function lt(t2, e2, i2) {
    if ("range" !== t2.type && "week" !== t2.type) return false;
    if (i2) return e2.compare(i2.start) >= 0 && e2.compare(i2.end) <= 0;
    const n2 = t2.rangeStart, s2 = t2.rangeEnd || t2.hoveredDate;
    if (!n2 || !s2) return false;
    const r2 = n2.compare(s2) <= 0 ? n2 : s2, a2 = n2.compare(s2) <= 0 ? s2 : n2;
    return e2.compare(r2) >= 0 && e2.compare(a2) <= 0;
  }
  function ht(t2, e2, i2) {
    if ("range" !== t2.type && "week" !== t2.type) return { isStart: false, isEnd: false };
    if (i2) return { isStart: $ad063034c8620db8$export$ea39ec197993aef0(e2, i2.start), isEnd: $ad063034c8620db8$export$ea39ec197993aef0(e2, i2.end) };
    const n2 = t2.rangeEnd || t2.hoveredDate;
    return { isStart: t2.rangeStart && $ad063034c8620db8$export$ea39ec197993aef0(e2, t2.rangeStart), isEnd: n2 && $ad063034c8620db8$export$ea39ec197993aef0(e2, n2) };
  }
  function ct(t2, e2) {
    let i2 = t2.focusedDate.add(e2);
    return t2.min && i2.compare(t2.min) < 0 && (i2 = t2.min), t2.max && i2.compare(t2.max) > 0 && (i2 = t2.max), tt(t2, { focusedDate: i2, ...X(i2) });
  }
  function ut(t2, e2 = 1) {
    const i2 = Q(t2), n2 = i2.add({ months: e2 - 1 });
    return { prev: !!t2.min && i2.compare($ad063034c8620db8$export$a5a3b454ada2268e(t2.min)) <= 0, next: !!t2.max && n2.compare($ad063034c8620db8$export$a5a3b454ada2268e(t2.max)) >= 0 };
  }
  function pt(t2) {
    return `${yt(t2.year, 4)}-${yt(t2.month, 2)}-${yt(t2.day, 2)}`;
  }
  function ft(e2) {
    return e2 ? pt($d07e34cce18680fd$export$b4a036af3fc0b032(e2, u("gregory"))) : "";
  }
  function mt(e2, i2) {
    if (!e2) return null;
    const n2 = e2.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!n2) return null;
    const [, s2, a2, o2] = n2.map(Number), d2 = new $2aaf608024c21ca1$export$99faa760c7908e4f(s2, a2, o2);
    return d2.year !== s2 || d2.month !== a2 || d2.day !== o2 ? null : $d07e34cce18680fd$export$b4a036af3fc0b032(d2, i2);
  }
  const bt = /^(\d{4}-\d{2}-\d{2})(?:\[u-ca=[a-z0-9-]+\])?$/, yt = (t2, e2) => String(t2).padStart(e2, "0"), gt = Object.freeze({ hour: 0, minute: 0, second: 0 }), vt = (t2, e2, i2 = 0) => t2 < 24 && e2 < 60 && i2 < 60 ? { hour: t2, minute: e2, second: i2 } : null, wt = (t2) => 3600 * t2.hour + 60 * t2.minute + t2.second, xt = (t2) => ({ hour: Math.floor(t2 / 3600), minute: Math.floor(t2 / 60) % 60, second: t2 % 60 });
  function kt(t2) {
    const e2 = String(t2 ?? "").match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    return e2 && vt(+e2[1], +e2[2], +(e2[3] || 0));
  }
  function $t(t2, e2) {
    const i2 = String(t2 ?? "").match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2}))?)?$/), n2 = i2 && mt(i2[1], e2);
    if (!n2) return null;
    if (!i2[2]) return { date: n2, time: null };
    const s2 = vt(+i2[2], +i2[3], +(i2[4] || 0));
    return s2 && { date: n2, time: s2 };
  }
  function Dt(t2, e2) {
    if (12 == e2 || 24 == e2) return +e2;
    try {
      const e3 = new Intl.DateTimeFormat(t2, { hour: "numeric" }).resolvedOptions().hourCycle;
      return "h11" === e3 || "h12" === e3 ? 12 : 24;
    } catch {
      return 24;
    }
  }
  function _t(t2, e2, i2 = /* @__PURE__ */ new Date()) {
    const { min: n2, max: s2, minTime: r2, maxTime: a2 } = t2;
    let o2 = r2 && e2 && !e2.compare(n2) ? wt(r2) : 0, d2 = a2 && e2 && !e2.compare(s2) ? wt(a2) : 86399;
    if (t2.timeMode && e2 && !e2.compare(t2.today)) {
      const e3 = 3600 * i2.getHours() + 60 * i2.getMinutes() + i2.getSeconds(), n3 = "second" === t2.timeMode ? 1 : 60 * t2.minuteStep;
      t2.disablePast && (o2 = Math.max(o2, Math.ceil(e3 / n3) * n3)), t2.disableFuture && (d2 = Math.min(d2, e3));
    }
    return [o2, d2];
  }
  function Mt(t2, e2, i2) {
    let [n2, s2] = _t(t2, e2);
    "second" !== t2.timeMode && (n2 = 60 * Math.ceil(n2 / 60), s2 = 60 * Math.floor(s2 / 60));
    const r2 = wt(i2);
    return n2 > s2 ? i2 : r2 < n2 ? xt(n2) : r2 > s2 ? xt(s2) : i2;
  }
  function St(e2, n2, a2) {
    if (!e2) return null;
    if ("week" === n2) {
      const i2 = e2.match(/^(\d{4})-W(\d{2})$/);
      return i2 ? (function(e3, i3, n3) {
        if (i3 < 1 || i3 > 53) return null;
        const s2 = $ad063034c8620db8$export$42c81a444fbfb5d4(new $2aaf608024c21ca1$export$99faa760c7908e4f(e3, 1, 4), "en", "mon").add({ weeks: i3 - 1 });
        return s2.add({ days: 3 }).year !== e3 ? null : n3 ? $d07e34cce18680fd$export$b4a036af3fc0b032(s2, n3) : s2;
      })(parseInt(i2[1]), parseInt(i2[2]), a2) : null;
    }
    if ("month" === n2 || "year" === n2) {
      let r2 = null;
      const o2 = e2.match("month" === n2 ? /^(\d{4})-(\d{2})$/ : /^(\d{4})$/);
      if (o2) {
        if (a2 && "gregory" !== a2.identifier) return null;
        r2 = mt(`${o2[1]}-${o2[2] || "01"}-01`, u("gregory"));
      } else {
        const t2 = e2.match(bt);
        r2 = t2 && mt(t2[1], u("gregory"));
      }
      if (!r2) return null;
      const d2 = a2 ? $d07e34cce18680fd$export$b4a036af3fc0b032(r2, a2) : r2;
      return "month" === n2 ? $ad063034c8620db8$export$a5a3b454ada2268e(d2) : $ad063034c8620db8$export$f91e89d3d0406102(d2);
    }
    return mt(e2, a2);
  }
  function Tt(t2, e2, i2, n2, s2, r2) {
    if (!t2) return null;
    if ("week" !== e2) return St(t2, e2, i2);
    const a2 = t2.includes("W") && Et(t2, e2, i2, n2, s2);
    return a2 ? a2[r2 ? "rangeEnd" : "rangeStart"] : mt(t2, i2);
  }
  function Et(t2, e2, i2, n2, s2, r2 = null) {
    const a2 = { selectedDate: null, rangeStart: null, rangeEnd: null, selectedDates: [] };
    if (!t2) return a2;
    if (r2) {
      const e3 = $t(t2, i2);
      if (!e3) return null;
      const n3 = { ...e3.time || r2.defaultTime };
      return "second" !== r2.timeMode && (n3.second = 0), { ...a2, selectedDate: e3.date, time: n3 };
    }
    if ("range" === e2) {
      const [e3, n3, s3] = t2.split("/");
      if (void 0 !== s3) return null;
      const r3 = mt(e3, i2);
      if (!r3) return null;
      if (void 0 === n3) return { ...a2, rangeStart: r3 };
      const o2 = mt(n3, i2);
      return o2 ? r3.compare(o2) <= 0 ? { ...a2, rangeStart: r3, rangeEnd: o2 } : { ...a2, rangeStart: o2, rangeEnd: r3 } : null;
    }
    if ("multiple" === e2) {
      const e3 = [];
      for (const n3 of t2.split(",")) {
        const t3 = mt(n3.trim(), i2);
        t3 && !e3.some((e4) => $ad063034c8620db8$export$ea39ec197993aef0(e4, t3)) && e3.push(t3);
      }
      return e3.length ? { ...a2, selectedDates: e3 } : null;
    }
    if ("week" === e2) {
      const e3 = St(t2, "week", i2), r3 = e3 ? e3.add({ days: 3 }) : mt(t2, i2);
      return r3 ? { ...a2, rangeStart: $ad063034c8620db8$export$42c81a444fbfb5d4(r3, n2, s2), rangeEnd: $ad063034c8620db8$export$ef8b6d9133084f4e(r3, n2, s2) } : null;
    }
    const h2 = St(t2, e2, i2);
    return h2 ? { ...a2, selectedDate: h2 } : null;
  }
  function Ct(t2, r2) {
    return "year" === r2 ? { start: $ad063034c8620db8$export$f91e89d3d0406102(t2), end: $ad063034c8620db8$export$8b7aa55c66d5569e(t2) } : { start: $ad063034c8620db8$export$a5a3b454ada2268e(t2), end: $ad063034c8620db8$export$a2258d9c4118825c(t2) };
  }
  function Ot(t2, e2) {
    const n2 = $ad063034c8620db8$export$f91e89d3d0406102(Q(t2)), s2 = t2.calendar.getMonthsInYear(n2), r2 = [];
    for (let t3 = 0; t3 < s2; t3++) {
      const i2 = n2.add({ months: t3 });
      r2.push({ value: i2.month, iso: ft(i2), label: e2.month.format(I(i2)), date: i2 });
    }
    return r2;
  }
  const Yt = (t2) => "japanese" === t2.calendarId;
  function It(e2, i2) {
    return Yt(e2) ? $d07e34cce18680fd$export$b4a036af3fc0b032(i2, u("gregory")).year : i2.year;
  }
  function Lt(e2, i2) {
    return Yt(e2) ? $d07e34cce18680fd$export$b4a036af3fc0b032(new $2aaf608024c21ca1$export$99faa760c7908e4f(i2, 1, 1), e2.calendar) : new $2aaf608024c21ca1$export$99faa760c7908e4f(e2.calendar, i2, 1, 1);
  }
  function At(t2, e2) {
    return Yt(t2) ? t2.p.year.format(I(e2)) : t2.p.number.format(e2.year);
  }
  function Wt(t2, i2) {
    return Yt(t2) ? t2.p.year.formatRange(I(i2), I($ad063034c8620db8$export$8b7aa55c66d5569e(i2))) : At(t2, i2);
  }
  function zt(t2, e2, n2) {
    const s2 = [];
    for (let r2 = e2; r2 <= n2; r2++) {
      const e3 = Lt(t2, r2), n3 = !!(t2.min && e3.compare($ad063034c8620db8$export$f91e89d3d0406102(t2.min)) < 0 || t2.max && e3.compare(t2.max) > 0);
      s2.push({ year: r2, date: e3, disabled: n3 });
    }
    return s2;
  }
  function Ft(t2, e2) {
    const { min: i2, max: n2, viewMonth: r2 } = t2;
    let a2 = `<select class="idp-dropdown idp-month-dropdown" part="month-dropdown" data-action="dropdown-month" aria-label="${N(t2.labels.selectMonth)}">`;
    for (const t3 of e2) {
      const e3 = t3.value !== r2 && (i2 && t3.date.compare($ad063034c8620db8$export$a5a3b454ada2268e(i2)) < 0 || n2 && t3.date.compare(n2) > 0);
      a2 += `<option value="${t3.iso}"${t3.value === r2 ? " selected" : ""}${e3 ? " disabled" : ""}>${N(t3.label)}</option>`;
    }
    return a2 + "</select>";
  }
  function Nt(t2) {
    const e2 = It(t2, Q(t2)), i2 = Math.min(t2.min ? It(t2, t2.min) : e2 - 100, e2), n2 = Math.max(t2.max ? It(t2, t2.max) : e2 + 20, e2);
    let s2 = `<select class="idp-dropdown idp-year-dropdown" part="year-dropdown" data-action="dropdown-year" aria-label="${N(t2.labels.selectYear)}">`;
    for (const { year: r2, date: a2 } of zt(t2, i2, n2)) s2 += `<option value="${ft(a2)}"${r2 === e2 ? " selected" : ""}>${N(Wt(t2, a2))}</option>`;
    return s2 + "</select>";
  }
  function Rt(t2, e2, i2) {
    const n2 = "prev" === t2, s2 = n2 === !e2.m ? C : O;
    return `<button class="idp-nav-btn" part="nav-${t2}" data-action="${t2}-month" aria-label="${N(n2 ? e2.labels.previousMonth : e2.labels.nextMonth)}" type="button"${i2 ? ' aria-disabled="true"' : ""}>${s2}</button>`;
  }
  const Pt = [[1632, 1641], [1776, 1785], [1984, 1993], [2406, 2415], [2534, 2543], [2662, 2671], [2790, 2799], [2918, 2927], [3046, 3055], [3174, 3183], [3302, 3311], [3430, 3439], [3664, 3673], [3792, 3801], [3872, 3881], [4160, 4169], [6112, 6121], [6160, 6169]];
  function Bt(t2) {
    if (!t2) return t2;
    let e2 = "";
    for (let i2 = 0; i2 < t2.length; i2++) {
      const n2 = t2.charCodeAt(i2);
      if (n2 >= 48 && n2 <= 57) {
        e2 += t2[i2];
        continue;
      }
      let s2 = null;
      for (const [t3, e3] of Pt) if (n2 >= t3 && n2 <= e3) {
        s2 = String(n2 - t3);
        break;
      }
      e2 += s2 ?? t2[i2];
    }
    return e2;
  }
  const jt = /* @__PURE__ */ new Map();
  function Vt(t2, e2) {
    const i2 = `${t2}::${e2}`, n2 = jt.get(i2);
    if (n2) return n2;
    let s2 = "YMD";
    try {
      const i3 = L(e2), n3 = new Intl.DateTimeFormat(t2, { year: "numeric", month: "2-digit", day: "2-digit", calendar: i3 }).formatToParts(new Date(2024, 5, 17)).filter((t3) => "year" === t3.type || "month" === t3.type || "day" === t3.type).map((t3) => t3.type[0].toUpperCase()).join("");
      "YMD" !== n3 && "DMY" !== n3 && "MDY" !== n3 || (s2 = n3);
    } catch {
    }
    return jt.set(i2, s2), s2;
  }
  const Ht = /[/.\-\s]/;
  const qt = /(\d{1,2})\s*[:：]\s*(\d{2})(?:\s*[:：]\s*(\d{2}))?/, Ut = ["am", "a.m.", "a", "ق.ظ"], Gt = ["pm", "p.m.", "p", "ب.ظ"];
  function Kt(t2, e2) {
    return e2.some((e3) => {
      return e3 && new RegExp(`(?:^|[\\s\\d,،/.-])${i2 = e3, i2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[\\s\\d,،/.-])`).test(t2);
      var i2;
    });
  }
  const Jt = /* @__PURE__ */ new Map();
  const Xt = (t2) => t2 && "object" == typeof t2 && !Array.isArray(t2);
  let Qt = null;
  const Zt = /* @__PURE__ */ new Set();
  e$1((t2) => {
    for (const e2 of Zt) (e2.getAttribute("calendar") || "gregory") === t2 && e2.v?.calendarId !== t2 && e2.k(e2.$ ?? void 0);
  }), n((t2) => {
    for (const e2 of Zt) e2.v && e2.v.locale.toLowerCase().split("-")[0] === t2 && e2._();
  });
  const te = ["date", "range", "week", "multiple", "month", "year"], ee = /* @__PURE__ */ new Set(["dropdown", "dropdown-months", "dropdown-years"]);
  function ie(t2) {
    const e2 = parseInt(t2);
    return e2 > 0 ? e2 : null;
  }
  function ne(t2) {
    return { year: t2.year, month: t2.month, day: t2.day };
  }
  const se = "undefined" != typeof HTMLElement ? HTMLElement : class {
  };
  class re extends se {
    static formAssociated = true;
    static get observedAttributes() {
      return ["calendar", "locale", "numerals", "value", "type", "min", "max", "for", "inline", "disabled", "readonly", "required", "placeholder", "show-alternate", "name", "disabled-dates", "disable-weekends", "date-separator", "max-dates", "sort-dates", "months", "presets", "no-animation", "show-week-numbers", "hide-outside-days", "allow-input", "labels", "date-format", "caption-layout", "fixed-weeks", "first-day-of-week", "disabled-days-of-week", "disable-past", "disable-future", "min-nights", "max-nights", "exclude-disabled", "time", "minute-step", "hour-cycle", "default-time"];
    }
    constructor() {
      super(), this.attachShadow({ mode: "open", delegatesFocus: true });
      const t2 = (function() {
        if (E) return T;
        if (E = true, "undefined" == typeof CSSStyleSheet) return null;
        try {
          const t3 = new CSSStyleSheet();
          t3.replaceSync(S), T = t3;
        } catch {
          T = null;
        }
        return T;
      })();
      if (t2 && "adoptedStyleSheets" in this.shadowRoot) this.shadowRoot.adoptedStyleSheets = [t2];
      else {
        const t3 = document.createElement("style");
        t3.textContent = S, this.shadowRoot.appendChild(t3);
      }
      try {
        this.S = this.attachInternals();
      } catch {
        this.S = null;
      }
      this.v = null, this.T = "days", this.C = null, this.O = null, this.I = null, this.L = this.A.bind(this), this.W = this.F.bind(this), this.N = this.R.bind(this), this.P = null, this.B = null, this.j = null, this.V = null, this.H = false, this.q = false, this.U = "", this.G = void 0, this.K = null, this.J = 0, this.$ = null;
    }
    connectedCallback() {
      if (Zt.add(this), !this.v && (this.X(), void 0 !== this.G)) {
        const t2 = this.G;
        this.G = void 0, this.Z(t2, false);
      }
      this.tt(), this.et(), this.it(), this.nt(), this.st(), this.rt(), requestAnimationFrame(() => this.rt());
    }
    disconnectedCallback() {
      Zt.delete(this), clearTimeout(this.J), this.ot(), this.dt(), document.removeEventListener("click", this.L), document.removeEventListener("keydown", this.W), Qt === this && (Qt = null), this.v?.isOpen && !this.v.inline && (this.v = tt(this.v, { isOpen: false }), this.lt());
    }
    attributeChangedCallback(t2, e2, i2) {
      if (e2 !== i2 && this.v) switch (t2) {
        case "calendar":
        case "locale":
        case "numerals":
        case "type":
        case "min":
        case "max":
        case "disabled-dates":
        case "disable-weekends":
        case "first-day-of-week":
        case "disabled-days-of-week":
        case "disable-past":
        case "disable-future":
        case "min-nights":
        case "max-nights":
        case "exclude-disabled":
        case "time":
        case "minute-step":
        case "hour-cycle":
        case "default-time":
          this.k();
          break;
        case "value":
          this.Z(i2, false);
          break;
        case "inline":
          this.ht(this.hasAttribute("inline"));
          break;
        case "disabled":
        case "readonly":
          this.ct() && this.close(), this.tt();
          break;
        case "fixed-weeks":
          this.v = tt(this.v, { fixedWeeks: this.hasAttribute("fixed-weeks") }), this.tt();
          break;
        case "allow-input":
          this.U = "", this.tt(), this.nt();
          break;
        case "for":
          this.it(), this.tt(), this.nt();
          break;
        case "required":
          this.tt(), this.nt();
          break;
        case "max-dates":
          this.v = tt(this.v, { maxDates: ie(i2) }), this.tt(), this.nt();
          break;
        case "sort-dates": {
          const t3 = this.hasAttribute("sort-dates"), e3 = { sortDates: t3 };
          t3 && this.v.selectedDates.length > 1 && (e3.selectedDates = [...this.v.selectedDates].sort((t4, e4) => t4.compare(e4))), this.v = tt(this.v, e3), this.tt(), this.nt();
          break;
        }
        case "presets":
          this.ut = R(i2, Array.isArray), this.tt();
          break;
        case "labels":
          this.j = R(i2, Xt), this._();
          break;
        case "date-separator":
          this.tt(), this.nt(), this.ft();
          break;
        case "placeholder":
        case "show-alternate":
        case "show-week-numbers":
        case "hide-outside-days":
        case "months":
        case "no-animation":
        case "caption-layout":
        case "date-format":
          this.tt();
      }
    }
    bt() {
      const t2 = this.j, e2 = this.V;
      return t2 || e2 ? { ...t2 || {}, ...e2 || {} } : null;
    }
    _() {
      this.v && (this.v = tt(this.v, { labels: r(this.v.locale, this.bt()) }), this.tt());
    }
    get value() {
      return this.v ? (function(e2) {
        if (!e2) return "";
        const { type: i2, selectedDate: n2 } = e2;
        if ("range" === i2) {
          const t2 = ft(e2.rangeStart), i3 = ft(e2.rangeEnd);
          return t2 && i3 ? `${t2}/${i3}` : t2;
        }
        if ("multiple" === i2) return (e2.selectedDates || []).map(ft).join(",");
        if ("week" === i2) {
          if (!e2.rangeStart || !e2.rangeEnd) return "";
          const { year: i3, week: n3 } = (function(e3) {
            const i4 = $ad063034c8620db8$export$42c81a444fbfb5d4($d07e34cce18680fd$export$b4a036af3fc0b032(e3, u("gregory")), "en", "mon").add({ days: 3 });
            return { year: i4.year, week: Math.floor(i4.compare(new $2aaf608024c21ca1$export$99faa760c7908e4f(i4.year, 1, 1)) / 7) + 1 };
          })(e2.rangeStart.add({ days: 3 }));
          return `${i3}-W${yt(n3, 2)}`;
        }
        if (("month" === i2 || "year" === i2) && n2) {
          if ("gregory" === e2.calendarId) return "month" === i2 ? `${yt(n2.year, 4)}-${yt(n2.month, 2)}` : yt(n2.year, 4);
          const { start: t2 } = Ct(n2, i2);
          return `${ft(t2)}[u-ca=${L(e2.calendarId)}]`;
        }
        if (e2.timeMode && n2) {
          const { hour: t2, minute: i3, second: s2 } = e2.time || e2.defaultTime;
          return `${ft(n2)}T${yt(t2, 2)}:${yt(i3, 2)}${"second" === e2.timeMode ? `:${yt(s2, 2)}` : ""}`;
        }
        return ft(n2);
      })(this.v) : this.G ?? this.getAttribute("value") ?? "";
    }
    set value(t2) {
      this.Z(t2, true);
    }
    get valueAsDate() {
      const t2 = this.v;
      if (!t2 || !this.value) return null;
      if ("multiple" === t2.type || "range" === t2.type) return null;
      if ("week" === t2.type) return I(St(this.value, "week", t2.calendar));
      const e2 = I(t2.selectedDate);
      return t2.timeMode && e2.setHours(t2.time.hour, t2.time.minute, t2.time.second), e2;
    }
    get calendarValue() {
      return this.v?.selectedDate || null;
    }
    get displayValue() {
      const t2 = this.v;
      if (!t2) return "";
      const e2 = this.p;
      if ("range" === t2.type || "week" === t2.type) return (function(t3, e3, i2) {
        return t3 ? e3 ? `${q(t3, i2)} – ${q(e3, i2)}` : q(t3, i2) : "";
      })(t2.rangeStart, t2.rangeEnd, e2);
      if ("multiple" === t2.type) {
        const i2 = this.getAttribute("date-separator") || ", ";
        return (t2.selectedDates || []).map((t3) => q(t3, e2)).join(i2);
      }
      return t2.selectedDate ? t2.timeMode ? U(t2.selectedDate, t2.time, e2) : this.yt(t2.selectedDate) : "";
    }
    get rangeStart() {
      return this.v?.rangeStart ? ft(this.v.rangeStart) : null;
    }
    get rangeEnd() {
      return this.v?.rangeEnd ? ft(this.v.rangeEnd) : null;
    }
    gt() {
      const t2 = this.v, e2 = t2?.type || "date", i2 = { type: e2, value: this.value, formatted: this.displayValue };
      if ("multiple" === e2) return { ...i2, dates: (t2?.selectedDates || []).map(ne) };
      if ("range" === e2 || "week" === e2) {
        const n3 = "range" === e2 || t2?.rangeEnd;
        return { ...i2, start: n3 && t2?.rangeStart ? ne(t2.rangeStart) : null, end: n3 && t2?.rangeEnd ? ne(t2.rangeEnd) : null };
      }
      const n2 = t2?.selectedDate;
      if ("month" === e2 || "year" === e2) {
        if (!n2) return { ...i2, calendar: null, start: null, end: null };
        const { start: t3, end: s3 } = Ct(n2, e2);
        return { ...i2, calendar: "month" === e2 ? { year: n2.year, month: n2.month } : { year: n2.year }, start: ft(t3), end: ft(s3) };
      }
      const s2 = { ...i2, calendar: n2 ? ne(n2) : null };
      return t2?.timeMode && (s2.time = n2 ? { ...t2.time } : null), s2;
    }
    getValue() {
      const t2 = this.gt();
      return t2.value ? t2 : null;
    }
    setValue(t2) {
      this.Z(t2, true);
    }
    clear() {
      this.Z("", true);
    }
    open() {
      !this.v || this.v.inline || this.ct() || this.vt({ focus: true });
    }
    close() {
      this.v && !this.v.inline && this.wt();
    }
    goToMonth(t2, e2) {
      this.v = (function(t3, e3, i2) {
        const n2 = t3.focusedDate.set({ year: e3, month: i2, day: 1 });
        return tt(t3, { focusedDate: n2, ...X(n2) });
      })(this.v, t2, e2), this.T = "days", this.xt();
    }
    get selectedDates() {
      return this.v?.selectedDates || [];
    }
    get mapDays() {
      return this.kt || null;
    }
    set mapDays(t2) {
      this.kt = "function" == typeof t2 ? t2 : null, this.v && this.xt();
    }
    get presets() {
      return this.$t || null;
    }
    set presets(t2) {
      this.$t = "string" == typeof t2 ? R(t2, Array.isArray) : Array.isArray(t2) ? t2 : null, this.v && this.tt();
    }
    get disabledDatesFilter() {
      return this.Dt || null;
    }
    set disabledDatesFilter(t2) {
      this.Dt = "function" == typeof t2 ? t2 : null, this.v && (this.v = tt(this.v, { disabledDatesFilter: this.Dt }), this.tt(), this.nt());
    }
    get labels() {
      return this.v ? this.v.labels : r("en", null);
    }
    set labels(t2) {
      this.V = "string" == typeof t2 ? R(t2, Xt) : Xt(t2) ? t2 : null, this._();
    }
    get numerals() {
      return this.getAttribute("numerals");
    }
    set numerals(t2) {
      t2 ? this.setAttribute("numerals", t2) : this.removeAttribute("numerals");
    }
    get captionLayout() {
      return this._t();
    }
    set captionLayout(t2) {
      t2 && "button" !== t2 ? this.setAttribute("caption-layout", t2) : this.removeAttribute("caption-layout");
    }
    get fixedWeeks() {
      return this.hasAttribute("fixed-weeks");
    }
    set fixedWeeks(t2) {
      t2 ? this.setAttribute("fixed-weeks", "") : this.removeAttribute("fixed-weeks");
    }
    get theme() {
      return this.getAttribute("theme");
    }
    set theme(t2) {
      this.Mt("theme", t2);
    }
    get form() {
      return this.S?.form;
    }
    get name() {
      return this.getAttribute("name");
    }
    set name(t2) {
      this.Mt("name", t2);
    }
    get type() {
      const t2 = this.getAttribute("type");
      return te.includes(t2) ? t2 : "date";
    }
    set type(t2) {
      this.Mt("type", t2);
    }
    get validity() {
      return this.S?.validity;
    }
    get validationMessage() {
      return this.S?.validationMessage;
    }
    get willValidate() {
      return this.S?.willValidate;
    }
    checkValidity() {
      return this.S?.checkValidity();
    }
    reportValidity() {
      return this.S?.reportValidity();
    }
    formResetCallback() {
      this.U = "", this.Z(this.getAttribute("value") || "", false);
    }
    formStateRestoreCallback(t2) {
      t2 && this.Z(t2, false);
    }
    formDisabledCallback(t2) {
      this.q = t2, this.v && (t2 && this.close(), this.tt());
    }
    Mt(t2, e2) {
      null == e2 || false === e2 || "" === e2 ? this.removeAttribute(t2) : this.setAttribute(t2, String(e2));
    }
    St() {
      return this.hasAttribute("disabled") || this.q;
    }
    ct() {
      return this.St() || this.hasAttribute("readonly");
    }
    k(e2) {
      const i2 = this.v, { type: n2, selectedDate: s2 } = i2, r2 = "month" === n2 || "year" === n2 || i2.timeMode && !this.Tt(this.type, false), a2 = void 0 !== e2 ? e2 : r2 && s2 ? ft(s2) : this.value, o2 = this.T;
      this.X(a2);
      const d2 = this.v.calendar;
      this.v = tt(this.v, { isOpen: i2.isOpen }), this.v.type === n2 && void 0 === e2 && (this.T = o2, this.v = tt(this.v, { focusedDate: $d07e34cce18680fd$export$b4a036af3fc0b032(i2.focusedDate, d2), ...X($d07e34cce18680fd$export$b4a036af3fc0b032(Q(i2), d2)) })), this.st(), this.tt(), this.nt(), this.ft();
    }
    X(t2) {
      let e2 = this.getAttribute("calendar") || "gregory";
      a$1(e2) ? this.$ = null : (console.warn(`Calendar "${e2}" not registered. Import 'intl-datepicker/calendars/${e2}' to enable it.`), this.$ = void 0 === t2 ? this.getAttribute("value") : t2, e2 = "gregory");
      const i2 = S$1(this.getAttribute("locale")), n2 = R(this.getAttribute("disabled-dates"), Array.isArray), s2 = ie(this.getAttribute("max-dates")), r$12 = this.getAttribute("type") || "date", a2 = te.includes(r$12);
      a2 || console.warn(`[intl-datepicker] Unknown type="${r$12}". Valid types: ${te.join(", ")}. Falling back to "date".`);
      const o2 = this.getAttribute("numerals") || null;
      this.j = R(this.getAttribute("labels"), Xt);
      const d2 = this.bt();
      this.Et = w(i2);
      const l$1 = (t3) => this.hasAttribute(t3), h2 = t2 ?? this.getAttribute("value");
      this.v = (function(t3 = {}) {
        const { calendarId: e3 = "gregory", locale: i3 = "en-US", numerals: n3 = null, value: s3 = null, type: r$13 = "date", min: a3 = null, max: o3 = null, inline: d3 = false, disabledDates: l$12 = null, disabledDatesFilter: h3 = null, disableWeekends: c2 = false, disabledDaysOfWeek: p$1 = null, disablePast: f2 = false, disableFuture: g = false, minNights: v = null, maxNights: w2 = null, excludeDisabled: x = null, isRTL: k = false, maxDates: D = null, sortDates: _ = false, fixedWeeks: M = false, labels: S2 = null, timeMode: T2 = null, minuteStep: E2 = null, hourCycle: C2 = null, defaultTime: O2 = null } = t3, Y2 = u(e3), I2 = p(t3.firstDayOfWeek, i3), L2 = "date" === r$13 && T2 ? { timeMode: T2, minuteStep: Math.min(K(E2) || 1, 59) || 1, hourCycle: Dt(i3, C2), defaultTime: kt(O2) || gt } : null;
        let A2 = null, z2 = null, F2 = null, N2 = [], R2 = null;
        if (s3) {
          const t4 = Et(s3, r$13, Y2, i3, I2, L2);
          t4 && ({ selectedDate: A2, rangeStart: z2, rangeEnd: F2, selectedDates: N2, time: R2 = null } = t4, "multiple" === r$13 && (D && (N2 = N2.slice(0, D)), _ && N2.sort((t5, e4) => t5.compare(e4))));
        }
        const P2 = new Set(c2 ? (function(t4) {
          const e4 = l(t4, "weekend");
          if (e4 && e4.length) return e4.map((t5) => t5 % 7);
          const i4 = t4.split("-")[0];
          return "fa" === i4 || "ps" === i4 || "ar" === i4 ? [5, 6] : [0, 6];
        })(i3) : []);
        for (const t4 of String(p$1 ?? "").split(",")) {
          const e4 = y(t4);
          e4 >= 0 && P2.add(e4);
        }
        const B2 = L2 && $t(a3, Y2), j2 = L2 && $t(o3, Y2), H2 = J({ ...L2, time: R2, o: B2 ? B2.time : null, l: j2 ? j2.time : null, calendarId: e3, calendar: Y2, locale: i3, numerals: n3, type: r$13, firstDayOfWeek: I2, selectedDate: A2, selectedDates: N2, rangeStart: z2, rangeEnd: F2, isOpen: d3, inline: d3, t: B2 ? B2.date : Tt(a3, r$13, Y2, i3, I2, false), i: j2 ? j2.date : Tt(o3, r$13, Y2, i3, I2, true), disablePast: f2, disableFuture: g, hoveredDate: null, h: Z(l$12), disabledDatesFilter: h3 || null, u: P2.size ? [...P2] : null, minNights: K(v) || 0, maxNights: K(w2), excludeDisabled: "nights" === x ? "nights" : null != x && false !== x ? "days" : null, m: k, maxDates: D || null, sortDates: _, fixedWeeks: M, labels: S2 || r(i3, null), p: V(i3, e3, n3, I2, L2) }, W(Y2)), q2 = A2 || z2 || N2[0] || H2.today;
        return Object.assign(H2, { focusedDate: q2, ...X(q2) });
      })({ calendarId: e2, locale: i2, numerals: o2, value: h2 || null, type: a2 ? r$12 : "date", min: this.getAttribute("min") || null, max: this.getAttribute("max") || null, inline: this.hasAttribute("inline"), disabledDates: n2, disabledDatesFilter: this.Dt || null, disableWeekends: l$1("disable-weekends"), disabledDaysOfWeek: this.getAttribute("disabled-days-of-week"), disablePast: l$1("disable-past"), disableFuture: l$1("disable-future"), firstDayOfWeek: this.getAttribute("first-day-of-week"), minNights: this.getAttribute("min-nights"), maxNights: this.getAttribute("max-nights"), excludeDisabled: this.getAttribute("exclude-disabled"), isRTL: s$1(i2), maxDates: s2, sortDates: l$1("sort-dates"), fixedWeeks: l$1("fixed-weeks"), labels: r(i2, d2), timeMode: this.Tt(a2 ? r$12 : "date", true), minuteStep: this.getAttribute("minute-step"), hourCycle: this.getAttribute("hour-cycle"), defaultTime: this.getAttribute("default-time") }), this.p = this.v.p, this.T = this.Ct(), h2 && !this.value && void 0 === t2 && this.Ot(h2), this.ut = R(this.getAttribute("presets"), Array.isArray);
    }
    Tt(t2, e2) {
      const i2 = this.getAttribute("time");
      return null == i2 ? null : "date" !== t2 ? (e2 && console.warn(`[intl-datepicker] The time attribute only works with type="date"; ignoring it for type="${t2}".`), null) : "second" === i2 ? "second" : "minute";
    }
    Ot(t2) {
      const { type: e2, calendarId: i2 } = this.v, n2 = "month" !== e2 && "year" !== e2 || "gregory" === i2 ? "" : ` For calendar="${i2}", use an ISO date such as "2024-07-22[u-ca=${i2}]".`;
      console.warn(`[intl-datepicker] Ignoring value "${t2}" for type="${e2}".${n2}`);
    }
    Z(t2, e2) {
      if (!this.v) return void (this.G = t2 ?? "");
      const i2 = this.v, n2 = this.value, s2 = Et(t2 || "", i2.type, i2.calendar, i2.locale, i2.firstDayOfWeek, i2.timeMode && i2);
      if (!s2) return void this.Ot(t2);
      let { selectedDate: r2, rangeStart: a2, rangeEnd: o2, selectedDates: d2 } = s2;
      "multiple" === i2.type && (i2.maxDates && (d2 = d2.slice(0, i2.maxDates)), i2.sortDates && d2.sort((t3, e3) => t3.compare(e3)));
      const l2 = { selectedDate: r2, rangeStart: a2, rangeEnd: o2, selectedDates: d2, time: s2.time || null, hoveredDate: null }, h2 = r2 || a2 || d2[0];
      h2 && Object.assign(l2, { focusedDate: h2, ...X(h2) }), this.v = tt(i2, l2), this.U = "", this.$ = null, this.tt(), this.nt(), this.ft(), e2 && this.value !== n2 && this.Yt("intl-change", this.gt());
    }
    nt() {
      if (!this.S || !this.v) return;
      const t2 = this.value;
      this.S.setFormValue(t2 || null);
      const e2 = this.O || (this.C || this.hasAttribute("for") ? void 0 : this.It), i2 = this.v, { labels: n2, min: s$12, max: r2, type: a2 } = i2, o2 = (t3, i3) => this.S.setValidity({ [t3]: true }, i3, e2);
      if (this.U) return o2("badInput", this.U);
      if (this.hasAttribute("required")) {
        if (!t2) return o2("valueMissing", n2.pleaseSelectDate);
        if ("range" === a2 && !i2.rangeEnd) return o2("valueMissing", n2.rangeIncomplete);
      }
      const d2 = this.Lt(), l2 = i2.timeMode && i2.selectedDate ? wt(i2.time) : null, [h2, c2] = _t(i2, i2.selectedDate);
      if (s$12 && (d2.some((t3) => t3.compare(s$12) < 0) || null != l2 && l2 < h2)) return o2("rangeUnderflow", s(n2.dateTooEarly, { date: this.At(s$12, _t(i2, s$12)[0]) }));
      if (r2 && (d2.some((t3) => t3.compare(r2) > 0) || null != l2 && l2 > c2)) return o2("rangeOverflow", s(n2.dateTooLate, { date: this.At(r2, _t(i2, r2)[1], 86399) }));
      const u2 = "range" === a2 && i2.rangeEnd ? nt(i2, i2.rangeStart, i2.rangeEnd) : ("date" === a2 || "multiple" === a2 || "range" === a2) && d2.some((t3) => ot(i2, t3)) && "unavailable";
      if (u2) return o2("short" === u2 ? "tooShort" : "long" === u2 ? "tooLong" : "customError", this.Wt(u2));
      this.S.setValidity({});
    }
    Wt(t2) {
      const { labels: e2, minNights: i2, maxNights: n2, type: s$12 } = this.v;
      return "short" === t2 || "long" === t2 ? s("short" === t2 ? e2.rangeTooShort : e2.rangeTooLong, { nights: this.zt("short" === t2 ? i2 : n2) }) : "range" === s$12 ? e2.rangeUnavailable : e2.dateUnavailable;
    }
    Ft(t2) {
      const e2 = this.v;
      if (st(e2)) {
        const i2 = nt(e2, e2.rangeStart, t2);
        return i2 && !$ad063034c8620db8$export$ea39ec197993aef0(t2, e2.rangeStart) ? this.Wt(i2) : "";
      }
      return this.Nt(t2) ? "" : this.v.labels.dateUnavailable;
    }
    zt(t2) {
      return i(this.v.labels.nights, t2, this.p);
    }
    Rt() {
      const { minNights: t2, maxNights: e2, labels: i2 } = this.v;
      if (!st(this.v)) return "";
      const n2 = [];
      return t2 && n2.push(s(i2.minNightsHint, { nights: this.zt(t2) })), null != e2 && n2.push(s(i2.maxNightsHint, { nights: this.zt(e2) })), n2.join(" · ");
    }
    Lt() {
      const t2 = this.v;
      return "multiple" === t2.type ? t2.selectedDates || [] : "range" === t2.type || "week" === t2.type ? [t2.rangeStart, t2.rangeEnd].filter(Boolean) : t2.selectedDate ? [t2.selectedDate] : [];
    }
    Pt() {
      if (this.Bt) return;
      const t2 = document.createElement("template");
      t2.innerHTML = '\n      <div class="idp-input-wrapper" part="input-wrapper">\n        <slot name="input"><input class="idp-input" part="input" type="text"\n          role="combobox" aria-haspopup="dialog" aria-expanded="false" aria-controls="idp-calendar"\n          autocomplete="off" /></slot>\n        <button class="idp-clear-btn" data-action="clear" type="button" hidden><svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3L11 11M11 3L3 11"/></svg></button>\n        <svg aria-hidden="true" focusable="false" class="idp-calendar-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5">\n  <rect x="2" y="3" width="16" height="15" rx="2"/>\n  <path d="M2 7h16M6 1v4M14 1v4"/>\n</svg>\n      </div>\n      <div class="idp-hint" part="hint" id="idp-hint" hidden></div>\n      <div class="idp-error" part="error" id="idp-error" hidden></div>\n      <div class="idp-calendar" part="calendar" id="idp-calendar" role="dialog" hidden></div>\n      <div class="idp-sr-only" id="idp-live" aria-live="polite" aria-atomic="true"></div>\n    ', this.shadowRoot.appendChild(t2.content);
      const e2 = (t3) => this.shadowRoot.querySelector(t3);
      this.jt = e2(".idp-input-wrapper"), this.It = e2(".idp-input"), this.Vt = e2(".idp-clear-btn"), this.Ht = e2("#idp-hint"), this.qt = e2("#idp-error"), this.Bt = e2("#idp-calendar"), this.Ut = e2("#idp-live");
    }
    tt() {
      this.v && (this.Gt(), this.Pt(), this.Kt(), this.Jt());
    }
    Kt(t2 = false) {
      const e2 = this.v, i2 = this.It, n2 = this.hasAttribute("for"), s2 = this.hasAttribute("allow-input"), r2 = this.St(), a2 = this.hasAttribute("readonly"), o2 = this.displayValue;
      this.jt.hidden = n2, t2 || this.U || i2.value === o2 || (i2.value = o2), i2.placeholder = this.getAttribute("placeholder") || "", i2.readOnly = !s2 || a2, i2.disabled = r2, i2.setAttribute("aria-expanded", String(!!e2.isOpen && !e2.inline)), this.Xt(i2, "aria-required", this.hasAttribute("required") ? "true" : null), this.Xt(i2, "aria-invalid", this.U ? "true" : null), this.Xt(i2, "inputmode", s2 && !e2.timeMode ? "numeric" : null), this.Vt.hidden = !o2 || r2 || a2, this.Vt.setAttribute("aria-label", e2.labels.clearDate);
      const d2 = s2 && !n2;
      this.Ht.hidden = !d2, d2 && (this.Ht.textContent = this.Qt()), this.qt.hidden = !this.U, this.qt.textContent = this.U;
      const l2 = [d2 && "idp-hint", this.U && "idp-error"].filter(Boolean).join(" ");
      this.Xt(i2, "aria-describedby", l2 || null);
    }
    Gt() {
      const t2 = this.v;
      return this.v = (function(t3) {
        const e2 = W(t3.calendar);
        return t3.today && !e2.compare(t3.today) ? t3 : J(t3, e2);
      })(t2), this.v !== t2 && (this.nt(), true);
    }
    Xt(t2, e2, i2) {
      null == i2 ? t2.removeAttribute(e2) : t2.getAttribute(e2) !== i2 && t2.setAttribute(e2, i2);
    }
    rt() {
      const t2 = this.It;
      if (!t2) return;
      let e2 = this.getAttribute("aria-label") || "";
      if (!e2) try {
        const t3 = this.S?.labels;
        t3 && (e2 = Array.from(t3, (t4) => t4.textContent.trim()).filter(Boolean).join(" "));
      } catch {
      }
      this.Xt(t2, "aria-label", e2 || null);
    }
    Qt() {
      const { labels: t2 } = this.v, { format: e2, example: i2 } = this.Zt();
      return s(t2.formatHint, { format: e2, example: i2 });
    }
    Zt() {
      const t2 = this.v, e2 = t2.today.set({ day: Math.min(25, t2.calendar.getDaysInMonth(t2.today)) }), i2 = { year: "YYYY", month: "MM", day: "DD" };
      let n2 = "";
      const s2 = this.getAttribute("date-format");
      try {
        const r2 = this.p.short.formatToParts(I(e2)), a2 = r2.filter((t3) => t3.type in i2), o2 = r2.find((t3) => "literal" === t3.type)?.value.trim() || "/", d2 = s2 && "auto" !== s2 ? s2 : Vt(t2.locale, t2.calendarId);
        n2 = 3 === a2.length ? d2.split("").map((t3) => i2[{ Y: "year", M: "month", D: "day" }[t3]]).join(o2) : "YYYY/MM/DD";
      } catch {
        n2 = "YYYY/MM/DD";
      }
      if (t2.timeMode) {
        const { periodFirst: i3, pm: s3 } = this.p.timeLayout, r2 = `${12 === t2.hourCycle ? "hh" : "HH"}:mm${"second" === t2.timeMode ? ":ss" : ""}`;
        return { format: `${n2} ${12 !== t2.hourCycle ? r2 : i3 ? `${s3} ${r2}` : `${r2} ${s3}`}`, example: U(e2, { hour: 14, minute: 30, second: 0 }, this.p) };
      }
      return { format: n2, example: q(e2, this.p) };
    }
    Jt() {
      const t2 = this.v, e2 = this.Bt, i2 = t2.inline, n2 = this.te();
      this.ee(), e2.classList.toggle("idp-has-presets", "" !== n2), e2.setAttribute("role", i2 ? "group" : "dialog"), this.Xt(e2, "aria-modal", i2 ? null : "true"), e2.setAttribute("aria-label", t2.labels.datePicker), i2 || t2.isOpen ? e2.hidden = false : this.ie || (e2.hidden = true), e2.innerHTML = `${n2}<div class="idp-calendar-main">${this.ne()}</div>`;
    }
    ee() {
      if ("undefined" == typeof HTMLElement || !Object.prototype.hasOwnProperty.call(HTMLElement.prototype, "popover")) return;
      const t2 = this.Bt, e2 = !this.v.inline;
      e2 && "manual" !== t2.getAttribute("popover") ? t2.setAttribute("popover", "manual") : !e2 && t2.hasAttribute("popover") && t2.removeAttribute("popover");
    }
    se() {
      const t2 = this.Bt;
      if (t2.hidden = false, t2.hasAttribute("popover")) try {
        t2.matches(":popover-open") || t2.showPopover();
      } catch {
      }
    }
    lt() {
      const t2 = this.Bt;
      if (t2) {
        if (t2.hasAttribute("popover")) try {
          t2.matches(":popover-open") && t2.hidePopover();
        } catch {
        }
        t2.hidden = true;
      }
    }
    _t() {
      const t2 = this.getAttribute("caption-layout");
      return ee.has(t2) ? t2 : "button";
    }
    ne() {
      const t2 = this.re(), e2 = this._t(), i2 = this.ae();
      if ("years" === this.T || "months" === this.T || t2 <= 1) {
        let t3 = (function(t4, e3, i3 = "button", n3 = "idp-title-0") {
          const { viewMonth: s2, labels: r3 } = t4, a2 = t4.m;
          if ("years" === e3) return (function(t5, e4, i4) {
            const { labels: n4 } = t5, s3 = 20 * Math.floor(It(t5, Q(t5)) / 20), r4 = t5.p.number, a3 = !!t5.min && It(t5, t5.min) >= s3, o3 = !!t5.max && It(t5, t5.max) <= s3 + 19;
            return `
    <div class="idp-header" part="header" role="group" aria-label="${N(n4.yearSelection)}">
      <button class="idp-nav-btn" part="nav-prev" data-action="prev-decade" aria-label="${N(n4.previousDecade)}" type="button"${a3 ? ' aria-disabled="true"' : ""}>
        ${e4}
      </button>
      <div class="idp-header-title" part="header-title">
        <button class="idp-header-btn" data-action="show-days" type="button">
          ${r4.format(s3)} – ${r4.format(s3 + 19)}
        </button>
      </div>
      <button class="idp-nav-btn" part="nav-next" data-action="next-decade" aria-label="${N(n4.nextDecade)}" type="button"${o3 ? ' aria-disabled="true"' : ""}>
        ${i4}
      </button>
    </div>
  `;
          })(t4, a2 ? O : C, a2 ? C : O);
          if ("months" === e3) return (function(t5) {
            const { labels: e4 } = t5;
            return `
    <div class="idp-header" part="header" role="group" aria-label="${N(e4.monthSelection)}">
      <div class="idp-header-title" part="header-title">
        <button class="idp-header-btn" data-action="show-years" type="button" aria-label="${N(e4.selectYear)}">
          ${At(t5, Q(t5))} ${Y}
        </button>
      </div>
    </div>
  `;
          })(t4);
          if ("button" !== i3) {
            const e4 = Ot(t4, t4.p), a3 = ut(t4);
            let o3 = `<span class="idp-sr-only" id="${n3}">${G(Q(t4), t4.p)}</span>`;
            if ("dropdown" === i3) o3 += Ft(t4, e4) + Nt(t4);
            else if ("dropdown-months" === i3) o3 += Ft(t4, e4) + `<button class="idp-header-btn" data-action="show-years" type="button" aria-label="${N(r3.selectYear)}">${At(t4, Q(t4))} ${Y}</button>`;
            else if ("dropdown-years" === i3) {
              const i4 = e4.find((t5) => t5.value === s2)?.label || "";
              o3 += `<button class="idp-header-btn" data-action="show-months" type="button" aria-label="${N(r3.selectMonth)}">${N(i4)}</button>` + Nt(t4);
            }
            return `
      <div class="idp-header" part="header" role="group" aria-label="${N(r3.calendarNavigation)}">
        ${Rt("prev", t4, a3.prev)}
        <div class="idp-header-title idp-header-dropdowns" part="header-title">
          ${o3}
        </div>
        ${Rt("next", t4, a3.next)}
      </div>
    `;
          }
          const o2 = G(Q(t4), t4.p), d2 = ut(t4);
          return `
    <div class="idp-header" part="header" role="group" aria-label="${N(r3.calendarNavigation)}">
      ${Rt("prev", t4, d2.prev)}
      <div class="idp-header-title" part="header-title">
        <button class="idp-header-btn" data-action="show-months" type="button" aria-label="${N(`${o2}, ${r3.selectMonth}`)}">
          <span id="${n3}">${o2}</span> ${Y}
        </button>
      </div>
      ${Rt("next", t4, d2.next)}
    </div>
  `;
        })(this.v, this.T, e2);
        return "years" === this.T ? t3 += (function(t4) {
          const e3 = It(t4, Q(t4)), i3 = 20 * Math.floor(e3 / 20);
          let n3 = `<div class="idp-year-grid" role="group" aria-label="${N(t4.labels.yearSelection)}">`;
          for (const { year: s2, date: r3, disabled: a2 } of zt(t4, i3, i3 + 19)) {
            const i4 = s2 === e3;
            n3 += `<button class="idp-year-cell${i4 ? " selected" : ""}" part="year-cell" data-action="select-year" data-year="${s2}" data-iso="${ft(r3)}" type="button"
      ${i4 ? 'aria-current="true"' : ""}
      ${a2 ? 'aria-disabled="true" disabled' : ""}>${N(Wt(t4, r3))}</button>`;
          }
          return n3 + "</div>";
        })(this.v) : "months" === this.T ? t3 += (function(t4) {
          const { min: e3, max: i3 } = t4;
          let n3 = `<div class="idp-month-grid" role="group" aria-label="${N(t4.labels.monthSelection)}">`;
          for (const r3 of Ot(t4, t4.p)) {
            const a2 = r3.value === t4.viewMonth, o2 = e3 && r3.date.compare($ad063034c8620db8$export$a5a3b454ada2268e(e3)) < 0 || i3 && r3.date.compare(i3) > 0;
            n3 += `<button class="idp-month-cell${a2 ? " selected" : ""}" part="month-cell" data-action="select-month" data-month="${r3.value}" data-iso="${r3.iso}" type="button"
      ${a2 ? 'aria-current="true"' : ""}
      ${o2 ? 'aria-disabled="true" disabled' : ""}>${N(r3.label)}</button>`;
          }
          return n3 + "</div>";
        })(this.v) : t3 += this.oe(this.v, "idp-title-0"), t3 + i2;
      }
      const n2 = ut(this.v, t2);
      let r2 = '<div class="idp-months-container">';
      for (let e3 = 0; e3 < t2; e3++) {
        const i3 = this.de(e3), s2 = G(Q(i3), this.p), a2 = '<span class="idp-nav-btn" style="visibility:hidden"></span>';
        r2 += `<div class="idp-month-panel">
        <div class="idp-header" part="header" role="group">
          ${0 === e3 ? Rt("prev", this.v, n2.prev) : a2}
          <div class="idp-header-title" part="header-title">
            <span class="idp-header-btn" id="idp-title-${e3}">${s2}</span>
          </div>
          ${e3 === t2 - 1 ? Rt("next", this.v, n2.next) : a2}
        </div>
        ${this.oe(i3, `idp-title-${e3}`)}
      </div>`;
      }
      return r2 + "</div>" + i2;
    }
    ae() {
      const { labels: t2, selectedDate: e2, timeMode: i2, inline: n2, type: s2, today: r2 } = this.v, a2 = this.Rt(), o2 = this.ct(), d2 = "month" === s2 || "year" === s2 ? Ct(r2, s2).start : r2, l2 = o2 || !this.Nt(d2), h2 = i2 && !n2 ? `<button class="idp-footer-btn idp-done-btn" part="done-button" data-action="done" type="button">${N(t2.done)}</button>` : "";
      let c2 = `${a2 ? `<div class="idp-range-hint" part="range-hint">${N(a2)}</div>` : ""}${i2 ? this.le() : ""}
      <div class="idp-footer" part="footer">
        <button class="idp-footer-btn" part="today-btn" data-action="today" type="button"${l2 ? ' aria-disabled="true"' : ""}>${N(i2 ? t2.now : t2.today)}</button>
        <button class="idp-footer-btn" part="clear-btn" data-action="clear" type="button"${o2 ? ' aria-disabled="true"' : ""}>${N(t2.clear)}</button>${h2}
      </div>
    `;
      var u2, p2;
      return this.hasAttribute("show-alternate") && e2 && (c2 += `<div class="idp-alternate" part="alternate">${u2 = e2, p2 = this.p, u2 ? p2.gregorian.format(I(u2)) : ""}</div>`), c2;
    }
    le() {
      const { labels: t2, hourCycle: e2, timeMode: i2 } = this.v, { periodFirst: n2, sep: s2 } = this.p.timeLayout, r2 = this.ct() ? " disabled" : "", a2 = (t3, e3) => `<select class="idp-dropdown idp-time-select" part="time-select" data-action="time-${t3}" aria-label="${N(e3)}"${r2}>${this.he(t3)}</select>`, o2 = `<span class="idp-time-sep" aria-hidden="true">${N(s2)}</span>`, d2 = 12 === e2 ? a2("period", t2.dayPeriod) : "";
      return `<div class="idp-time" part="time" role="group" aria-label="${N(t2.time)}">${n2 ? d2 : ""}<span class="idp-time-fields" dir="ltr">${a2("hour", t2.hour)}${o2}${a2("minute", t2.minute)}${"second" === i2 ? o2 + a2("second", t2.second) : ""}</span>${n2 ? "" : d2}</div>`;
    }
    he(t2) {
      const e2 = this.v, i2 = e2.time || e2.defaultTime, [n2, s2] = e2.selectedDate ? _t(e2, e2.selectedDate) : [0, 86399], r2 = (t3) => this.p.pad2.format(t3), a2 = (t3, e3, i3, r3, a3) => `<option value="${t3}"${a3 ? " selected" : ""}${r3 < n2 || i3 > s2 ? " disabled" : ""}>${N(e3)}</option>`, o2 = 3600 * i2.hour, d2 = o2 + 60 * i2.minute;
      let l2 = "";
      if ("period" === t2) {
        const { am: t3, pm: e3 } = this.p.timeLayout;
        return a2("am", t3, 0, 43199, i2.hour < 12) + a2("pm", e3, 43200, 86399, i2.hour >= 12);
      }
      if ("hour" === t2) {
        const t3 = 12 === e2.hourCycle, n3 = t3 && i2.hour >= 12 ? 12 : 0;
        for (let e3 = n3; e3 < n3 + (t3 ? 12 : 24); e3++) l2 += a2(e3, r2(t3 ? e3 % 12 || 12 : e3), 3600 * e3, 3600 * e3 + 3599, e3 === i2.hour);
      } else if ("minute" === t2) for (let t3 = 0; t3 < 60; t3++) t3 % e2.minuteStep && t3 !== i2.minute || (l2 += a2(t3, r2(t3), o2 + 60 * t3, o2 + 60 * t3 + 59, t3 === i2.minute));
      else for (let t3 = 0; t3 < 60; t3++) l2 += a2(t3, r2(t3), d2 + t3, d2 + t3, t3 === i2.second);
      return l2;
    }
    ce(t2, e2) {
      if (this.ct()) return;
      const i2 = this.v, n2 = this.value, s2 = { ...i2.time || i2.defaultTime };
      "period" === t2 ? s2.hour = s2.hour % 12 + ("pm" === e2 ? 12 : 0) : s2[t2] = +e2, this.v = tt(i2, { time: i2.selectedDate ? Mt(i2, i2.selectedDate, s2) : s2 });
      for (const t3 of this.Bt.querySelectorAll(".idp-time-select")) t3.innerHTML = this.he(t3.dataset.action.slice(5));
      i2.selectedDate && (this.U = "", this.Kt(), this.nt(), this.ft(), this.ue(n2));
    }
    te() {
      if ("range" !== this.v.type) return "";
      const t2 = this.$t || this.ut;
      if (!t2 || 0 === t2.length) return "";
      const e2 = ft(this.v.rangeStart), i2 = ft(this.v.rangeEnd);
      let n2 = `<div class="idp-presets" part="presets" role="group" aria-label="${N(this.v.labels.rangePresets)}">`;
      for (const s2 of t2) {
        if (!s2.label || !s2.value) continue;
        const t3 = this.pe(s2.value), r2 = !!t3 && ft(t3.start) === e2 && ft(t3.end) === i2;
        n2 += `<button class="idp-preset-btn${r2 ? " active" : ""}"
        data-action="apply-preset"
        data-preset-value="${N(s2.value)}"
        aria-pressed="${r2}"${t3 ? "" : ' aria-disabled="true"'}
        type="button">${N(s2.label)}</button>`;
      }
      return n2 += "</div>", n2;
    }
    pe(t2) {
      try {
        const [e2, i2] = t2.split("/"), n2 = this.v, s2 = F(e2, n2.calendar, n2.min, n2.max), r2 = F(i2, n2.calendar, n2.min, n2.max);
        if (!s2 || !r2) return null;
        const [a2, o2] = s2.compare(r2) <= 0 ? [s2, r2] : [r2, s2];
        return nt(n2, a2, o2) ? null : { start: a2, end: o2 };
      } catch {
        return null;
      }
    }
    fe(t2) {
      if (this.ct()) return;
      const e2 = this.pe(t2);
      if (!e2) return;
      const { start: i2, end: n2 } = e2, s2 = this.value;
      this.v = tt(this.v, { rangeStart: i2, rangeEnd: n2, hoveredDate: null, focusedDate: i2, ...X(i2) }), this.$ = null, this.tt(), this.nt(), this.ft(), this.me(), this.ue(s2);
    }
    re() {
      const t2 = this.getAttribute("months");
      if (!t2) return 1;
      const e2 = parseInt(t2);
      return isNaN(e2) ? 1 : Math.max(1, Math.min(3, e2));
    }
    de(t2) {
      return 0 === t2 ? this.v : tt(this.v, X(Q(this.v, t2)));
    }
    oe(e2, i2) {
      const { labels: n2, type: s2 } = this.v, r2 = this.p, a2 = (function(e3) {
        const { locale: i3, firstDayOfWeek: n3, selectedDate: s3, selectedDates: r3, focusedDate: a3 } = e3, d3 = Q(e3), p3 = $ad063034c8620db8$export$42c81a444fbfb5d4(d3, i3, n3), f3 = e3.fixedWeeks ? 6 : $ad063034c8620db8$export$ccc1b2479e7dd654(d3, i3, n3), m2 = dt(e3), b2 = (function(t2, e4, i4) {
          const { rangeStart: n4, minNights: s4, maxNights: r4, excludeDisabled: a4 } = t2;
          if (!s4 && null == r4 && !a4 || !st(t2)) return null;
          const o2 = { lo: null, hi: null, checkout: null };
          for (const s5 of [1, -1]) {
            const d4 = s5 > 0 ? i4 : e4;
            let l2 = null != r4 ? n4.add({ days: s5 * r4 }) : null;
            if (a4) {
              for (let e5 = n4.add({ days: s5 }); e5.compare(d4) * s5 <= 0 && !(l2 && e5.compare(l2) * s5 > 0); e5 = e5.add({ days: s5 })) if (ot(t2, e5)) {
                s5 > 0 && "nights" === a4 && !at(t2, e5) ? o2.checkout = l2 = e5 : l2 = e5.add({ days: -s5 });
                break;
              }
            }
            o2[s5 > 0 ? "hi" : "lo"] = l2;
          }
          return o2;
        })(e3, p3, p3.add({ days: 7 * f3 - 1 })), y3 = [];
        let g2 = p3, v = $d07e34cce18680fd$export$b4a036af3fc0b032(p3, u("gregory"));
        for (let t2 = 0; t2 < f3; t2++) {
          const t3 = [];
          for (let i4 = 0; i4 < 7; i4++) {
            const i5 = pt(v), n4 = new Date(v.year, v.month - 1, v.day), l2 = n4.getDay(), h2 = s3 ? $ad063034c8620db8$export$ea39ec197993aef0(g2, s3) : !!(r3 && r3.length > 0) && r3.some((t4) => $ad063034c8620db8$export$ea39ec197993aef0(g2, t4)), { isStart: u2, isEnd: p4 } = ht(e3, g2, m2), f4 = rt(e3, g2, b2);
            t3.push({ date: g2, day: g2.day, iso: i5, dayOfWeek: l2, native: n4, isCurrentMonth: $ad063034c8620db8$export$a18c89cbd24170ff(g2, d3), isToday: $ad063034c8620db8$export$ea39ec197993aef0(g2, e3.today), isSelected: h2, isFocused: $ad063034c8620db8$export$ea39ec197993aef0(g2, a3), disabled: ot(e3, g2, i5, l2), inRange: lt(e3, g2, m2), isRangeStart: u2, isRangeEnd: p4, isRangeBlocked: f4, isCheckoutOnly: !f4 && !!b2?.checkout && $ad063034c8620db8$export$ea39ec197993aef0(g2, b2.checkout) }), g2 = g2.add({ days: 1 }), v = v.add({ days: 1 });
          }
          y3.push(t3);
        }
        return y3;
      })(e2), d2 = this.hasAttribute("show-week-numbers"), p2 = this.hasAttribute("hide-outside-days"), f2 = this.kt, { rangeStart: m, rangeEnd: b } = e2, y2 = "range" === s2 || "week" === s2;
      let g = `<table class="idp-grid" role="grid" aria-labelledby="${i2}"><thead><tr class="idp-weekdays">`;
      d2 && (g += `<th scope="col" class="idp-weekday idp-week-number-header" abbr="${N(n2.weekNumber)}">#</th>`), r2.weekdaysNarrow.forEach((t2, e3) => {
        const i3 = N(r2.weekdaysLong[e3]);
        g += `<th scope="col" class="idp-weekday" part="weekday" abbr="${i3}"><span aria-hidden="true">${N(t2)}</span><span class="idp-sr-only">${i3}</span></th>`;
      }), g += '</tr></thead><tbody class="idp-days">';
      for (const t2 of a2) {
        g += "<tr>", d2 && (g += `<th scope="row" class="idp-week-number">${this.be(this.ye(t2[0].date))}</th>`);
        for (const e3 of t2) {
          let t3 = null;
          if (f2) try {
            t3 = f2({ date: { year: e3.date.year, month: e3.date.month, day: e3.date.day, dayOfWeek: e3.dayOfWeek, iso: e3.iso }, isToday: e3.isToday, isSelected: e3.isSelected, isDisabled: e3.disabled, isInRange: e3.inRange, isRangeStart: e3.isRangeStart, isRangeEnd: e3.isRangeEnd, isRangeBlocked: e3.isRangeBlocked, isCheckoutOnly: e3.isCheckoutOnly, isCurrentMonth: e3.isCurrentMonth });
          } catch {
            t3 = null;
          }
          if (t3 = t3 || {}, true === t3.hidden || p2 && !e3.isCurrentMonth) {
            g += "<td></td>";
            continue;
          }
          const i3 = e3.isCheckoutOnly || "multiple" === s2 && e3.isSelected, r3 = e3.disabled && !i3 || e3.isRangeBlocked || true === t3.disabled, a3 = y2 && m && $ad063034c8620db8$export$ea39ec197993aef0(e3.date, m), d3 = y2 && b && $ad063034c8620db8$export$ea39ec197993aef0(e3.date, b), l2 = y2 && m && b && e3.date.compare(m) >= 0 && e3.date.compare(b) <= 0, h2 = !!(e3.isSelected || a3 || d3 || l2), c2 = ["idp-day"];
          e3.isCurrentMonth || c2.push("outside"), e3.isToday && c2.push("today"), e3.isSelected && c2.push("selected"), r3 && c2.push("disabled"), e3.isRangeBlocked && c2.push("range-blocked"), e3.isCheckoutOnly && c2.push("checkout-only"), e3.inRange && c2.push("in-range"), e3.isRangeStart && c2.push("range-start"), e3.isRangeEnd && c2.push("range-end"), t3.className && c2.push(t3.className);
          let u2 = this.ge(e3.date, e3.native);
          a3 && (u2 += `, ${n2.rangeStart}`), d3 && (u2 += `, ${n2.rangeEnd}`), !h2 || a3 || d3 || (u2 += `, ${n2.selected}`), g += `<td aria-selected="${h2}"><button class="${N(c2.join(" "))}" part="day"
          tabindex="${e3.isFocused ? "0" : "-1"}"
          ${r3 ? 'aria-disabled="true"' : ""}
          ${e3.isToday ? 'aria-current="date"' : ""}
          aria-label="${N(u2)}"
          data-action="select-day"
          data-month="${e3.date.month}"
          data-day="${e3.date.day}"
          data-iso="${e3.iso}"
          type="button"${t3.style ? ` style="${N(t3.style)}"` : ""}${t3.title ? ` title="${N(t3.title)}"` : ""}
        >${this.be(e3.day)}${t3.content || ""}</button></td>`;
        }
        g += "</tr>";
      }
      return g + "</tbody></table>";
    }
    xt() {
      const t2 = this.Bt?.querySelector(".idp-calendar-main");
      t2 ? t2.innerHTML = this.ne() : this.tt();
    }
    ve() {
      const t2 = this.v, e2 = dt(t2), i2 = ft(e2 ? e2.start : t2.rangeStart), n2 = ft(e2 ? e2.end : t2.rangeEnd || t2.hoveredDate), s2 = !(!i2 || !n2), r2 = s2 ? i2 <= n2 ? i2 : n2 : "", a2 = s2 ? i2 <= n2 ? n2 : i2 : "";
      for (const t3 of this.Bt.querySelectorAll(".idp-day[data-iso]")) {
        const e3 = t3.dataset.iso;
        t3.classList.toggle("in-range", s2 && e3 >= r2 && e3 <= a2), t3.classList.toggle("range-start", s2 ? e3 === r2 : e3 === i2), t3.classList.toggle("range-end", s2 && e3 === a2);
      }
    }
    et() {
      if (this.H) return;
      this.H = true;
      const t2 = this.shadowRoot;
      t2.addEventListener("click", (t3) => {
        this.Gt() && this.xt();
        const e2 = t3.target.closest("[data-action]");
        e2 ? this.we(e2.dataset.action, e2) : t3.target.closest(".idp-input-wrapper") && this.xe();
      }), t2.addEventListener("change", (t3) => {
        const e2 = t3.target.closest("select.idp-dropdown[data-action]");
        if (!e2) return;
        const i2 = e2.dataset.action;
        if (i2.startsWith("time-")) return void this.ce(i2.slice(5), e2.value);
        const { calendar: n2, viewMonth: s2 } = this.v, r2 = Q(this.v);
        let a2 = mt(e2.value, n2);
        a2 && ("dropdown-year" === i2 && (a2 = a2.add({ months: Math.min(s2, n2.getMonthsInYear(a2)) - 1 })), this.ke(a2), this.xt(), this.$e(), this.De(r2));
      }), t2.addEventListener("input", (t3) => {
        this.U && this._e(t3.target) && (this.U = "", this.Kt(true), this.nt());
      }), t2.addEventListener("focusout", (e2) => {
        this._e(e2.target) && (e2.relatedTarget && t2.contains(e2.relatedTarget) || this.Me(e2.target));
      }), t2.addEventListener("focusin", (t3) => {
        t3.target === this.It && this.rt();
      }), t2.addEventListener("keydown", (t3) => {
        this.Gt(), "Tab" !== t3.key || !this.v.isOpen || this.v.inline ? t3.target !== this.It && t3.target !== this.O ? "months" !== this.T ? "years" !== this.T ? t3.target.closest(".idp-day") && this.Se(t3) : t3.target.closest(".idp-year-cell") && this.Te(t3, ".idp-year-cell", "select-year") : t3.target.closest(".idp-month-cell") && this.Te(t3, ".idp-month-cell", "select-month") : this.Ee(t3) : this.Ce(t3);
      }), t2.addEventListener("mouseover", (t3) => {
        const e2 = this.v.type;
        if ("week" !== e2 && ("range" !== e2 || !this.v.rangeStart || this.v.rangeEnd)) return;
        const i2 = t3.target.closest(".idp-day");
        if (i2 && "true" !== i2.getAttribute("aria-disabled")) {
          const t4 = this.Oe(i2);
          if (!t4) return;
          const n2 = this.v.hoveredDate, { locale: s2, firstDayOfWeek: r2 } = this.v;
          if ("week" === e2 && n2 && $ad063034c8620db8$export$ea39ec197993aef0($ad063034c8620db8$export$42c81a444fbfb5d4(t4, s2, r2), $ad063034c8620db8$export$42c81a444fbfb5d4(n2, s2, r2))) return;
          if ("range" === e2 && n2 && $ad063034c8620db8$export$ea39ec197993aef0(t4, n2)) return;
          this.v = tt(this.v, { hoveredDate: t4 }), this.ve();
        } else this.v.hoveredDate && (this.v = tt(this.v, { hoveredDate: null }), this.ve());
      }), t2.addEventListener("slotchange", (t3) => {
        if ("input" !== t3.target.name) return;
        const e2 = t3.target.assignedElements()[0] || null;
        e2 !== this.O && (this.O?.removeEventListener("click", this.N), this.O = e2, e2?.addEventListener("click", this.N), this.ft(), this.nt());
      });
    }
    R() {
      this.xe();
    }
    xe() {
      this.ct() || (this.v.isOpen ? this.wt() : this.vt({ focus: !this.hasAttribute("allow-input") }));
    }
    _e(t2) {
      return this.hasAttribute("allow-input") && (t2 === this.It || t2 === this.O);
    }
    Ee(t2) {
      if ("ArrowDown" === t2.key && !this.v.inline) {
        if (this.ct()) return;
        return t2.preventDefault(), void (this.v.isOpen ? this.Ye() : this.vt({ focus: true }));
      }
      "Enter" === t2.key && this._e(t2.target) && (t2.preventDefault(), this.Me(t2.target));
    }
    Me(t2) {
      const e2 = t2.value.trim();
      if (e2 === this.displayValue && !this.U) return;
      if (!e2) return this.U = "", this.value ? this.clear() : this.tt(), void this.nt();
      const i2 = this.v, n2 = this.Ie(e2), s$12 = n2 && this.Ft(n2.date);
      n2 && !s$12 ? (this.U = "", this.Le(n2.date, n2.time)) : (this.U = s$12 || s(i2.labels.invalidDate, this.Zt()), this.Kt(), this.nt());
    }
    Ie(t2) {
      const e2 = this.v;
      let i2 = null;
      if (e2.timeMode) {
        const n3 = (function(t3, e3) {
          const i3 = Bt(String(t3 || "")), n4 = i3.match(qt);
          if (!n4) return { text: i3, time: null };
          const s2 = i3.slice(0, n4.index), r2 = i3.slice(n4.index + n4[0].length), a2 = `${s2} ${r2}`.toLowerCase();
          let o2 = +n4[1];
          const d2 = +n4[2], l2 = +(n4[3] || 0), [h2, c2] = (function(t4) {
            const e4 = Jt.get(t4);
            if (e4) return e4;
            let i4 = ["", ""];
            try {
              const e5 = new Intl.DateTimeFormat(t4, { hour: "numeric", hourCycle: "h12" }), n5 = (t5) => e5.formatToParts(new Date(2e3, 0, 1, t5)).find((t6) => "dayPeriod" === t6.type)?.value.toLowerCase() || "";
              i4 = [n5(9), n5(21)];
            } catch {
            }
            return Jt.set(t4, i4), i4;
          })(e3), u2 = Kt(a2, [...Gt, c2]);
          if (u2 || Kt(a2, [...Ut, h2])) {
            if (o2 < 1 || o2 > 12) return null;
            o2 = o2 % 12 + (u2 ? 12 : 0);
          }
          return o2 > 23 || d2 > 59 || l2 > 59 ? null : { text: (/\d/.test(s2) ? s2 : r2).replace(/^[^0-9]+|[^0-9]+$/g, ""), time: { hour: o2, minute: d2, second: l2 } };
        })(t2, e2.locale);
        if (!n3) return null;
        ({ text: t2, time: i2 } = n3), i2 && "second" !== e2.timeMode && (i2.second = 0);
      }
      const n2 = (function(t3, e3, i3, n3) {
        if (!t3 || "string" != typeof t3) return null;
        const s2 = t3.trim();
        if (!s2) return null;
        const a2 = Bt(s2).replace(/^[^0-9]+/, "");
        let o2 = n3 && "auto" !== n3 ? n3 : Vt(i3, e3);
        ["YMD", "DMY", "MDY"].includes(o2) || (o2 = "YMD");
        let d2 = a2.split(Ht).filter(Boolean);
        if (1 === d2.length && /^\d{8}$/.test(d2[0])) {
          const t4 = d2[0];
          d2 = "YMD" === o2 ? [t4.slice(0, 4), t4.slice(4, 6), t4.slice(6)] : [t4.slice(0, 2), t4.slice(2, 4), t4.slice(4)];
        }
        if (3 !== d2.length) return null;
        if (!d2.every((t4) => /^\d+$/.test(t4))) return null;
        const l2 = d2.map((t4) => t4.length);
        if (l2.every((t4) => t4 <= 2)) return null;
        const h2 = d2.map(Number);
        if (h2.some((t4) => t4 < 0)) return null;
        const c2 = l2.findIndex((t4) => t4 >= 3);
        let p2, f2, m;
        return 0 === c2 || -1 === c2 && "YMD" === o2 ? [p2, f2, m] = h2 : 2 === c2 || -1 === c2 && "DMY" === o2 ? "MDY" === o2 ? [f2, m, p2] = h2 : [m, f2, p2] = h2 : -1 === c2 && "MDY" === o2 ? [f2, m, p2] = h2 : "YMD" === o2 ? [p2, f2, m] = h2 : "DMY" === o2 ? [m, f2, p2] = h2 : [f2, m, p2] = h2, (function(t4, e4, i4, n4) {
          if (!Number.isFinite(t4) || !Number.isFinite(e4) || !Number.isFinite(i4)) return null;
          if (t4 < 1 || e4 < 1 || e4 > 13 || i4 < 1 || i4 > 31) return null;
          try {
            const s3 = u(n4), a3 = new $2aaf608024c21ca1$export$99faa760c7908e4f(s3, t4, e4, i4);
            return a3.year !== t4 || a3.month !== e4 || a3.day !== i4 ? null : a3;
          } catch {
            return null;
          }
        })(p2, f2, m, e3);
      })(t2, e2.calendarId, e2.locale, this.getAttribute("date-format"));
      return n2 && { date: n2, time: i2 };
    }
    we(t2, e2) {
      if ("true" !== e2.getAttribute("aria-disabled")) switch (t2) {
        case "prev-month":
          this.Ae(-1);
          break;
        case "next-month":
          this.Ae(1);
          break;
        case "prev-decade":
        case "next-decade":
          this.v = tt(this.v, X(Q(this.v).add({ years: "prev-decade" === t2 ? -20 : 20 }))), this.xt();
          break;
        case "show-months":
        case "show-years":
          "days" === this.T && (this.K = Q(this.v)), this.T = "show-months" === t2 ? "months" : "years", this.xt(), this.Ye();
          break;
        case "show-days":
          this.We();
          break;
        case "select-year":
        case "select-month": {
          const i2 = "select-year" === t2, n2 = mt(e2.dataset.iso, this.v.calendar);
          if (!n2) break;
          if (this.v.type === (i2 ? "year" : "month")) {
            this.Le(n2);
            break;
          }
          if (i2) {
            const t3 = Math.min(this.v.viewMonth, this.v.calendar.getMonthsInYear(n2));
            this.v = tt(this.v, X(n2.add({ months: t3 - 1 }))), this.T = "months", this.xt();
          } else this.ke(n2), this.We();
          this.Ye();
          break;
        }
        case "select-day":
          this.Le(this.Oe(e2));
          break;
        case "today":
          this.ct() || this.ze();
          break;
        case "done":
          this.wt();
          break;
        case "apply-preset":
          this.fe(e2.dataset.presetValue);
          break;
        case "clear":
          if (this.ct()) break;
          this.clear(), this.v.inline || this.wt();
      }
    }
    ke(t2) {
      this.v = tt(this.v, { focusedDate: t2, ...X(t2) });
    }
    Ae(t2) {
      const e2 = Q(this.v);
      this.v = tt(this.v, X(Q(this.v, t2))), this.T = "days", this.xt(), this.$e(), this.De(e2);
    }
    We() {
      this.T = "days", this.xt(), this.K && this.De(this.K), this.K = null;
    }
    De(t2) {
      const e2 = Q(this.v), i2 = e2.compare(t2);
      i2 && this.Yt("intl-navigate", { year: e2.year, month: e2.month, direction: i2 > 0 ? "forward" : "backward", start: ft(e2), end: ft($ad063034c8620db8$export$a2258d9c4118825c(Q(this.v, this.re() - 1))) });
    }
    Nt(t2) {
      const { type: e2, min: i2, max: n2 } = this.v;
      return "month" === e2 || "year" === e2 ? !(i2 && t2.compare(i2) < 0 || n2 && t2.compare(n2) > 0) : !ot(this.v, t2);
    }
    Le(t2, e2 = null) {
      if (!t2 || this.ct()) return;
      const i2 = this.v, n2 = this.value, s2 = i2.type, r2 = "month" === s2 || "year" === s2;
      r2 && (t2 = Ct(t2, s2).start);
      let a2 = r2 ? this.Nt(t2) ? tt(i2, { selectedDate: t2, focusedDate: t2, ...X(t2) }) : i2 : it(i2, t2);
      if (a2 === i2) return void this.Fe(this.Ft(t2));
      const o2 = { hoveredDate: null };
      i2.timeMode && (o2.time = e2 || Mt(a2, t2, i2.time || i2.defaultTime)), a2 = tt(a2, o2);
      const d2 = i2.selectedDates?.length || 0, l2 = this.Bt?.contains(this.shadowRoot.activeElement);
      this.v = a2, this.U = "", this.$ = null, this.tt(), i2.timeMode && l2 && this.Ye(), this.nt(), this.ft(), this.me(t2, "multiple" === s2 && this.v.selectedDates.length < d2), this.ue(n2);
      const h2 = !i2.timeMode && "multiple" !== s2 && ("range" !== s2 || this.v.rangeEnd);
      clearTimeout(this.J), h2 && !this.v.inline && (this.J = setTimeout(() => this.wt(), 150));
    }
    ze() {
      const { type: t2, today: e2, timeMode: i2, minuteStep: n2 } = this.v, s2 = "month" === t2 || "year" === t2 ? Ct(e2, t2).start : e2;
      if (!this.Nt(s2)) return;
      const r2 = this.v;
      let a2 = null;
      if (i2) {
        const t3 = /* @__PURE__ */ new Date(), e3 = t3.getMinutes();
        a2 = Mt(r2, s2, { hour: t3.getHours(), minute: e3 - e3 % n2, second: "second" === i2 && 1 === n2 ? t3.getSeconds() : 0 });
      }
      const o2 = tt(r2, X(s2));
      this.v = o2, this.Le(s2, a2), this.v === o2 ? this.v = r2 : "days" === this.T && this.De(Q(r2));
    }
    Oe(t2) {
      return mt(t2.dataset.iso, this.v.calendar);
    }
    Se(t2) {
      const e2 = { ArrowLeft: { days: this.v.m ? 1 : -1 }, ArrowRight: { days: this.v.m ? -1 : 1 }, ArrowUp: { days: -7 }, ArrowDown: { days: 7 }, PageUp: t2.shiftKey ? { years: -1 } : { months: -1 }, PageDown: t2.shiftKey ? { years: 1 } : { months: 1 }, Home: "startOfWeek", End: "endOfWeek", Enter: "select", " ": "select", Escape: "close" }[t2.key];
      if (!e2) return;
      if (t2.preventDefault(), "select" === e2) {
        const e3 = this.v.focusedDate;
        return void ("true" === t2.target.closest(".idp-day")?.getAttribute("aria-disabled") ? this.Fe(this.Ft(e3) || this.v.labels.dateUnavailable) : this.Le(e3));
      }
      if ("close" === e2) return t2.stopPropagation(), void this.wt();
      const i2 = Q(this.v);
      if ("startOfWeek" === e2 || "endOfWeek" === e2) {
        const { focusedDate: t3, locale: i3, firstDayOfWeek: n3 } = this.v, s3 = ("startOfWeek" === e2 ? $ad063034c8620db8$export$42c81a444fbfb5d4 : $ad063034c8620db8$export$ef8b6d9133084f4e)(t3, i3, n3);
        this.v = ct(this.v, { days: s3.compare(t3) });
      } else this.v = ct(this.v, e2);
      "PageUp" !== t2.key && "PageDown" !== t2.key && this.Ne(i2);
      const n2 = this.v, s2 = 0 === Q(n2).compare(i2), r2 = ft(n2.focusedDate), a2 = s2 && (this.Bt.querySelector(`.idp-day:not(.outside)[data-iso="${r2}"]`) || this.Bt.querySelector(`.idp-day[data-iso="${r2}"]`)), o2 = "week" === n2.type && !n2.rangeStart || st(n2);
      if (a2) {
        const t3 = this.Bt.querySelector('.idp-day[tabindex="0"]');
        if (t3 && t3 !== a2 && (t3.tabIndex = -1), a2.tabIndex = 0, a2.focus(), o2) {
          const t4 = "true" === a2.getAttribute("aria-disabled") ? null : n2.focusedDate;
          this.v = tt(n2, { hoveredDate: t4 }), this.ve();
        }
        return;
      }
      if (o2) {
        const t3 = st(n2) ? !!nt(n2, n2.rangeStart, n2.focusedDate) : ot(n2, n2.focusedDate);
        this.v = tt(n2, { hoveredDate: t3 ? null : n2.focusedDate });
      }
      this.xt(), this.Ye(), this.De(i2);
    }
    Te(t2, e2, i2) {
      const n2 = Array.from(this.shadowRoot.querySelectorAll(e2)), s2 = t2.target.closest(e2), r2 = n2.indexOf(s2);
      if (-1 === r2) return;
      const a2 = "months" === this.T ? 3 : 4;
      let o2 = -1;
      switch (t2.key) {
        case "ArrowRight":
          o2 = this.v.m ? r2 - 1 : r2 + 1;
          break;
        case "ArrowLeft":
          o2 = this.v.m ? r2 + 1 : r2 - 1;
          break;
        case "ArrowDown":
          o2 = r2 + a2;
          break;
        case "ArrowUp":
          o2 = r2 - a2;
          break;
        case "Enter":
        case " ":
          return t2.preventDefault(), void this.we(i2, s2);
        case "Escape":
          return t2.preventDefault(), t2.stopPropagation(), void ("month" === this.v.type || "year" === this.v.type ? this.wt() : (this.We(), this.Ye()));
        default:
          return;
      }
      t2.preventDefault(), o2 >= 0 && o2 < n2.length && n2[o2].focus();
    }
    Ce(t2) {
      const e2 = Array.from(this.Bt.querySelectorAll('button:not([disabled]):not([hidden]), select:not([disabled]), [tabindex="0"]')).filter((t3) => -1 !== t3.tabIndex);
      if (0 === e2.length) return;
      const i2 = e2[0], n2 = e2[e2.length - 1], s2 = this.Bt.contains(t2.target);
      (t2.shiftKey ? t2.target !== i2 && s2 : t2.target !== n2 && s2) || (t2.preventDefault(), (t2.shiftKey ? n2 : i2).focus());
    }
    Ye() {
      this.Bt?.querySelector('.idp-day[tabindex="0"], .idp-month-cell.selected, .idp-year-cell.selected, .idp-month-cell:not([disabled]), .idp-year-cell:not([disabled])')?.focus();
    }
    Ne(t2) {
      const e2 = this.re();
      if (e2 <= 1) return;
      const i2 = this.v.focusedDate;
      i2.compare(t2) >= 0 && i2.compare(t2.add({ months: e2 })) < 0 && (this.v = tt(this.v, X(t2)));
    }
    Re() {
      return !this.hasAttribute("no-animation") && !this.v.inline;
    }
    ht(t2) {
      t2 && this.Bt && this.Bt.removeAttribute("style"), t2 && this.v.isOpen && (this.ot(), this.lt(), document.removeEventListener("click", this.L), document.removeEventListener("keydown", this.W), Qt === this && (Qt = null)), this.v = tt(this.v, { inline: t2, isOpen: t2 }), this.T = this.Ct(), this.tt();
    }
    Ct() {
      const t2 = this.v.type;
      return "month" === t2 ? "months" : "year" === t2 ? "years" : "days";
    }
    Pe() {
      return this.hasAttribute("for") && this.C || this;
    }
    vt({ focus: t2 = true } = {}) {
      if (this.v.isOpen) return;
      const e2 = new CustomEvent("intl-open", { bubbles: true, composed: true, cancelable: true });
      if (!this.dispatchEvent(e2)) return;
      clearTimeout(this.J), this.ie && this.Be(), Qt && Qt !== this && Qt.close(), Qt = this;
      const i2 = document.activeElement;
      this.je = this.C || this.O || (i2 && i2 !== this && i2 !== document.body ? i2 : this.It), this.v = tt(this.v, { isOpen: true, hoveredDate: null }), this.T = this.Ct(), this.K = null, this.tt(), this.se();
      const n2 = this.Bt;
      if (this.ot(), this.I = (function(t3, e3, { isRTL: i3 = false } = {}) {
        e3.style.position = "fixed", e3.style.margin = "0";
        const n3 = () => {
          const n4 = t3.getBoundingClientRect(), s3 = "undefined" != typeof window ? window.visualViewport : null, r3 = s3?.width ?? window.innerWidth, a3 = s3?.height ?? window.innerHeight, o2 = s3?.offsetLeft ?? 0, d2 = s3?.offsetTop ?? 0;
          e3.style.maxWidth = "", e3.style.maxHeight = "";
          const l2 = e3.offsetHeight, h2 = e3.offsetWidth, c2 = a3 - (n4.bottom - d2) - 8, u2 = n4.top - d2 - 8, p2 = l2 + 4 <= c2 || c2 >= u2, f2 = p2 ? n4.bottom + 4 : Math.max(8 + d2, n4.top - l2 - 4);
          e3.style.maxHeight = `${Math.max(0, p2 ? c2 : u2)}px`, e3.dataset.placement = p2 ? "bottom" : "top";
          const m = i3 ? n4.right - h2 : n4.left, b = o2 + 8, y2 = o2 + r3 - Math.max(300, Math.min(h2, r3 - 16)) - 8;
          e3.style.maxWidth = r3 - 16 + "px", e3.style.left = `${Math.max(b, Math.min(m, y2))}px`, e3.style.top = `${f2}px`;
        };
        let s2 = 0;
        const r2 = () => {
          cancelAnimationFrame(s2), s2 = requestAnimationFrame(n3);
        };
        n3();
        const a2 = "undefined" != typeof ResizeObserver ? new ResizeObserver(r2) : null;
        return a2?.observe(t3), a2?.observe(e3), window.addEventListener("scroll", r2, { capture: true, passive: true }), window.addEventListener("resize", r2, { passive: true }), window.visualViewport?.addEventListener("resize", r2), window.visualViewport?.addEventListener("scroll", r2), () => {
          cancelAnimationFrame(s2), a2?.disconnect(), window.removeEventListener("scroll", r2, { capture: true }), window.removeEventListener("resize", r2), window.visualViewport?.removeEventListener("resize", r2), window.visualViewport?.removeEventListener("scroll", r2);
        };
      })(this.Pe(), n2, { isRTL: !!this.v.m }), this.Re()) {
        n2.classList.add("idp-animating-in");
        const t3 = () => {
          n2.classList.remove("idp-animating-in"), n2.removeEventListener("animationend", t3);
        };
        n2.addEventListener("animationend", t3);
      }
      document.addEventListener("keydown", this.W), requestAnimationFrame(() => {
        this.v.isOpen && document.addEventListener("click", this.L);
      }), t2 && this.Ye();
    }
    wt() {
      if (clearTimeout(this.J), !this.v.isOpen || this.v.inline) return;
      const t2 = new CustomEvent("intl-close", { bubbles: true, composed: true, cancelable: true });
      if (!this.dispatchEvent(t2)) return;
      this.v = tt(this.v, { isOpen: false, hoveredDate: null });
      const e2 = this.Bt;
      if (this.Re() && e2 && !e2.hidden) {
        this.ie = true, e2.classList.add("idp-animating-out");
        const t3 = () => this.Be();
        e2.addEventListener("animationend", t3, { once: true }), this.Ve = setTimeout(t3, 400);
      } else this.Be();
      if (this.It?.setAttribute("aria-expanded", "false"), document.removeEventListener("click", this.L), document.removeEventListener("keydown", this.W), Qt === this && (Qt = null), this.shadowRoot.activeElement || "undefined" != typeof document && document.activeElement === this) {
        this.He = true;
        const t3 = this.je || this.It || this.C;
        t3 && "function" == typeof t3.focus && t3.focus(), this.He = false;
      }
      this.je = null;
    }
    Be() {
      clearTimeout(this.Ve), this.ie = false;
      const t2 = this.Bt;
      t2 && (t2.classList.remove("idp-animating-out", "idp-animating-in"), this.v.isOpen || (this.lt(), this.ot()));
    }
    A(t2) {
      if (!this.v.isOpen) return;
      const e2 = t2.composedPath();
      e2.includes(this) || e2.includes(this.shadowRoot) || this.C && e2.includes(this.C) || this.wt();
    }
    F(t2) {
      "Escape" === t2.key && this.v.isOpen && this.wt();
    }
    dt() {
      this.C && (this.P && this.C.removeEventListener("click", this.P), this.B && this.C.removeEventListener("focus", this.B), this.qe && this.C.removeEventListener("mousedown", this.qe)), this.P = null, this.B = null, this.qe = null;
    }
    it() {
      this.dt();
      const t2 = this.getAttribute("for"), e2 = t2 ? document.getElementById(t2) : null;
      if (this.C = e2, e2) if (this.qe = () => {
        this.Ue = true;
      }, this.B = () => {
        const t3 = this.Ue;
        this.Ue = false, t3 || this.ct() || this.v.isOpen || this.He || this.vt();
      }, this.P = () => {
        this.Ue = false, this.ct() || (this.v.isOpen ? this.wt() : this.vt());
      }, e2.addEventListener("mousedown", this.qe), e2.addEventListener("click", this.P), e2.addEventListener("focus", this.B), e2.value && !this.value) {
        const t3 = this.Ie(e2.value);
        if (t3) {
          const { date: e3, time: i2 } = t3, n2 = it(this.v, e3);
          this.v = tt(n2, { ...X(e3), ...n2.timeMode && { time: i2 || n2.time || n2.defaultTime } }), this.tt(), this.nt(), this.ft();
        }
      } else this.value && this.ft();
    }
    ft() {
      const t2 = this.displayValue;
      this.C && (this.C.value = t2), this.O && (this.O.value = t2);
    }
    Fe(t2) {
      const e2 = this.Ut;
      e2 && t2 && (e2.textContent = e2.textContent === t2 ? `${t2} ` : t2);
    }
    $e() {
      const t2 = "days" === this.T ? this.re() : 1, e2 = [];
      for (let i2 = 0; i2 < t2; i2++) e2.push(G(Q(this.v, i2), this.p));
      this.Fe(e2.join(" – "));
    }
    me(t2, e2 = false) {
      const i2 = this.v, { labels: n2 } = i2;
      if ("range" === i2.type || "week" === i2.type) {
        if (i2.rangeStart && i2.rangeEnd) this.Fe(s(n2.rangeSelected, { start: this.ge(i2.rangeStart), end: this.ge(i2.rangeEnd) }));
        else if (i2.rangeStart) {
          const t3 = this.Rt();
          this.Fe(`${this.ge(i2.rangeStart)}, ${n2.rangeStart}${t3 ? `. ${t3}` : ""}`);
        }
        return;
      }
      if (e2 || !t2) return;
      const s$12 = "month" === i2.type || "year" === i2.type ? this.displayValue : i2.timeMode ? U(t2, i2.time, this.p, this.p.dateTimeLong) : this.ge(t2);
      this.Fe(`${s$12}, ${n2.selected}`);
    }
    ge(t2, e2) {
      try {
        return this.p.dayLabel.format(e2 || I(t2));
      } catch {
        return `${t2.day}`;
      }
    }
    yt(t2) {
      const { type: e2 } = this.v;
      return "month" === e2 ? G(t2, this.p) : "year" === e2 ? this.p.year.format(I(Ct(t2, "year").start)) : q(t2, this.p);
    }
    At(t2, e2, i2 = 0) {
      return this.v.timeMode && e2 !== i2 ? U(t2, xt(e2), this.p) : this.yt(t2);
    }
    be(t2) {
      return this.p.number.format(t2);
    }
    st() {
      this.v?.m ? this.setAttribute("dir", "rtl") : this.removeAttribute("dir");
    }
    ye(t2) {
      try {
        const { locale: e2, firstDayOfWeek: i2 } = this.v, n2 = 7 - this.Et, s2 = $ad063034c8620db8$export$42c81a444fbfb5d4(t2, e2, i2), r2 = s2.add({ days: n2 }).set({ month: 1, day: 1 });
        let a2 = $ad063034c8620db8$export$42c81a444fbfb5d4(r2, e2, i2);
        return a2.add({ days: n2 }).compare(r2) < 0 && (a2 = a2.add({ days: 7 })), Math.floor(s2.compare(a2) / 7) + 1;
      } catch {
        return 0;
      }
    }
    ot() {
      this.I && (this.I(), this.I = null);
    }
    ue(t2) {
      const e2 = this.gt();
      this.Yt("intl-select", e2), e2.value !== t2 && this.Yt("intl-change", e2);
    }
    Yt(t2, e2) {
      this.dispatchEvent(new CustomEvent(t2, { detail: e2, bubbles: true, composed: true }));
    }
  }
  function ae() {
    "undefined" != typeof customElements && (customElements.get("intl-datepicker") || customElements.define("intl-datepicker", re));
  }
  ae();
  o$1("persian", () => new $a0cc0739a536c3b1$export$37fccdbfd14c5939());
  const t = Object.freeze({ today: "امروز", clear: "پاک کردن", clearDate: "پاک کردن تاریخ", now: "اکنون", done: "تأیید", time: "زمان", hour: "ساعت", minute: "دقیقه", second: "ثانیه", dayPeriod: "ق.ظ/ب.ظ", datePicker: "انتخاب تاریخ", rangePresets: "پیش‌فرض‌های بازه تاریخ", calendarNavigation: "پیمایش تقویم", monthSelection: "انتخاب ماه", yearSelection: "انتخاب سال", previousMonth: "ماه قبل", nextMonth: "ماه بعد", previousDecade: "بیست سال قبل", nextDecade: "بیست سال بعد", selectMonth: "انتخاب ماه", selectYear: "انتخاب سال", weekNumber: "شماره هفته", selected: "انتخاب‌شده", rangeStart: "شروع بازه", rangeEnd: "پایان بازه", rangeSelected: "{start} تا {end}", formatHint: "مثال: {example}", invalidDate: "تاریخ را مانند {example} وارد کنید", dateUnavailable: "این تاریخ قابل انتخاب نیست", pleaseSelectDate: "لطفاً یک تاریخ انتخاب کنید", dateTooEarly: "تاریخ باید {date} یا بعد از آن باشد", dateTooLate: "تاریخ باید {date} یا قبل از آن باشد", rangeTooShort: "حداقل {nights} انتخاب کنید", rangeTooLong: "حداکثر {nights} انتخاب کنید", rangeUnavailable: "این بازه شامل تاریخ‌های غیرقابل‌انتخاب است", rangeIncomplete: "تاریخ پایان را انتخاب کنید", minNightsHint: "حداقل اقامت: {nights}", maxNightsHint: "حداکثر: {nights}", nights: "{n} شب" });
  o("fa", t);
  const persian = new $a0cc0739a536c3b1$export$37fccdbfd14c5939();
  const gregorian = new $93635573935797de$export$80ee6245ec4f29ec();
  const PERSIAN_LABELS = ["ps", "ckb"];
  const FALLBACK_LOCALES = { ps: "fa-AF", ckb: "fa-IR" };
  function language(locale) {
    return String(locale || "").toLowerCase().split("-")[0];
  }
  function hasJalaliNames(locale) {
    try {
      const format = new Intl.DateTimeFormat(locale, { calendar: "persian", month: "long", weekday: "long", timeZone: "UTC" });
      return format.resolvedOptions().calendar === "persian" && !/[A-Za-z]/.test(format.format(new Date(Date.UTC(2026, 9, 4))));
    } catch (error) {
      return false;
    }
  }
  window.PersianKitCalendar = {
    /** A Jalali date as an ISO date, or null when there is no such day. */
    jalaliToIso(year, month, day) {
      year = Number(year);
      month = Number(month);
      day = Number(day);
      if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day) || month < 1 || month > 12 || day < 1) {
        return null;
      }
      const date = new $2aaf608024c21ca1$export$99faa760c7908e4f(persian, year, month, 1);
      if (day > persian.getDaysInMonth(date)) {
        return null;
      }
      return $d07e34cce18680fd$export$b4a036af3fc0b032(date.set({ day }), gregorian).toString();
    },
    /** An ISO date as {year, month, day} in the Jalali calendar, or null. */
    isoToJalali(iso) {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
      if (!match) {
        return null;
      }
      const date = new $2aaf608024c21ca1$export$99faa760c7908e4f(gregorian, Number(match[1]), Number(match[2]), Number(match[3]));
      if (date.toString() !== match[0]) {
        return null;
      }
      const jalali = $d07e34cce18680fd$export$b4a036af3fc0b032(date, persian);
      return { year: jalali.year, month: jalali.month, day: jalali.day };
    },
    /**
     * The locale for a picker: the one asked for, or for Pashto and Kurdish,
     * fa-AF or fa-IR when the browser lacks their Jalali names. A locale it
     * does not know would fall back to English and the Gregorian calendar.
     */
    pickerLocale(locale) {
      const fallback = FALLBACK_LOCALES[language(locale)];
      return fallback && !hasJalaliNames(locale) ? fallback : locale;
    },
    /**
     * The Persian labels as JSON, for the picker's labels attribute, when
     * the locale is Pashto or Kurdish; otherwise null, and the picker uses
     * its own (Persian for fa, English for most others).
     */
    labelsFor(locale) {
      return PERSIAN_LABELS.includes(language(locale)) ? JSON.stringify(t) : null;
    }
  };
})();
