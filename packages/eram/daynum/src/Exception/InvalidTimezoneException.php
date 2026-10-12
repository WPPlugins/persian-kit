<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Daynum\Exception;

final class InvalidTimezoneException extends \RuntimeException implements DaynumException
{
    public static function forLabel(string $label): self
    {
        return new self("Invalid or unknown timezone: \"{$label}\".");
    }
}
