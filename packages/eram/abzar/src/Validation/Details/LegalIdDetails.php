<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Abzar\Validation\Details;

final class LegalIdDetails implements ValidationDetail
{
    public function __construct(
        public readonly string $value,
    ) {
    }

    /**
     * @return array{value: string}
     */
    public function jsonSerialize(): array
    {
        return ['value' => $this->value];
    }
}
