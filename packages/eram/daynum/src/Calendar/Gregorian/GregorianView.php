<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Daynum\Calendar\Gregorian;

use PersianKit\Dependencies\Eram\Daynum\Calendar;
use PersianKit\Dependencies\Eram\Daynum\Calendar\AbstractCalendarView;

/**
 * View of an {@see \PersianKit\Dependencies\Eram\Daynum\CivilDateTime} as a proleptic Gregorian date.
 *
 * Use `$dateTime->gregorian()` to construct; never `new` directly.
 */
final class GregorianView extends AbstractCalendarView
{
    public function calendar(): Calendar
    {
        return GregorianCalendar::instance();
    }

    protected static function calendarInstance(): Calendar
    {
        return GregorianCalendar::instance();
    }

    protected function defaultFormat(): string
    {
        return 'Y-m-d';
    }
}
