<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Abzar\Exception;

use PersianKit\Dependencies\Eram\Abzar\Internal\ErrorInput;
use PersianKit\Dependencies\Eram\Abzar\Validation\ErrorCode;

/**
 * Thrown by {@see \PersianKit\Dependencies\Eram\Abzar\Money\Amount} when an operation would leave the
 * valid range — a negative amount ({@see ErrorCode::AMOUNT_NEGATIVE}) or one
 * past {@code PHP_INT_MAX} rials ({@see ErrorCode::AMOUNT_OVERFLOW}).
 */
final class MoneyException extends AbzarException
{
    public static function forInput(ErrorCode $code, string $input, int $maxLen = 64): self
    {
        $safe = ErrorInput::truncate($input, $maxLen);

        return new self($code, $safe === '' ? $code->message() : $code->message() . ': ' . $safe);
    }
}
