<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Abzar\Exception;

use PersianKit\Dependencies\Eram\Abzar\Validation\ErrorCode;

/**
 * Raised when an abzar feature is opted into but its required runtime
 * prerequisite isn't available — e.g. {@see \PersianKit\Dependencies\Eram\Abzar\Text\CharNormalizer::$normalizeToNfc}
 * without {@code ext-intl}. Carries the canonical {@see ErrorCode} so it can
 * be caught uniformly via {@see AbzarException}.
 */
final class EnvironmentException extends AbzarException
{
    public static function missing(ErrorCode $code, string $detail): self
    {
        return new self($code, $code->message() . ': ' . $detail);
    }
}
