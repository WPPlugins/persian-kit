<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Abzar\Exception;

use PersianKit\Dependencies\Eram\Abzar\Internal\ErrorInput;
use PersianKit\Dependencies\Eram\Abzar\Validation\ErrorCode;

/**
 * Thrown by formatters when their input is unusable. Formatters are fail-fast
 * (see {@code docs/en/api-stability.md}) — they expect a caller that already
 * holds a valid value and therefore raise rather than return.
 */
final class FormatException extends AbzarException
{
    public static function forInput(ErrorCode $code, string $input, int $maxLen = 64): self
    {
        $safe = ErrorInput::truncate($input, $maxLen);
        $message = $safe === ''
            ? $code->message()
            : $code->message() . ': ' . $safe;

        return new self($code, $message);
    }
}
