<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Daynum\Exception;

/**
 * Marker interface implemented by every exception Daynum throws.
 *
 * Catch this to catch anything from the library without catching unrelated
 * user-code exceptions.
 */
interface DaynumException extends \Throwable {}
