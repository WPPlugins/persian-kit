<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Daynum\Calendar\Hijri;

use PersianKit\Dependencies\Eram\Daynum\Calendar;
use PersianKit\Dependencies\Eram\Daynum\Calendar\AbstractCalendarView;

/**
 * View of an {@see \PersianKit\Dependencies\Eram\Daynum\CivilDateTime} as an Umm al-Qura (Saudi KACST) Hijri date.
 *
 * Use `$dateTime->hijri()` to construct; never `new` directly. The view will
 * throw {@see \PersianKit\Dependencies\Eram\Daynum\Exception\UmmAlQuraOutOfRangeException} when asked to
 * read components for a JDN outside the bundled UAQ table — use
 * `$dateTime->hijriCivil()` in that case instead.
 */
final class HijriUmmAlQuraView extends AbstractCalendarView
{
    public function calendar(): Calendar
    {
        return HijriUmmAlQuraCalendar::instance();
    }

    protected static function calendarInstance(): Calendar
    {
        return HijriUmmAlQuraCalendar::instance();
    }

    protected function defaultFormat(): string
    {
        return 'Y/m/d';
    }
}
