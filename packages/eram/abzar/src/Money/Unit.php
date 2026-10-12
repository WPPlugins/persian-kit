<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Abzar\Money;

enum Unit: string
{
    case TOMAN = 'toman';
    case RIAL  = 'rial';

    public function persianName(): string
    {
        return match ($this) {
            self::TOMAN => 'تومان',
            self::RIAL  => 'ریال',
        };
    }
}
