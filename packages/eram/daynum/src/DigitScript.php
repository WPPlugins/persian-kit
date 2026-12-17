<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Daynum;

/**
 * Unicode numeral scripts supported for formatting and digit transliteration.
 */
enum DigitScript: string
{
    case Latin   = 'latn';
    case Persian = 'persian';
    case Arabic  = 'arab';
}
