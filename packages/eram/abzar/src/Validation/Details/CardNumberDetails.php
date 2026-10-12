<?php

// phpcs:ignoreFile -- Bundled third-party library (MIT), checked upstream; not WordPress code.

declare(strict_types=1);

namespace PersianKit\Dependencies\Eram\Abzar\Validation\Details;

use PersianKit\Dependencies\Eram\Abzar\Validation\Bank;

final class CardNumberDetails implements ValidationDetail
{
    public function __construct(
        public readonly string $value,
        public readonly string $bin,
        public readonly ?string $bank,
    ) {
    }

    public function bankEnum(): ?Bank
    {
        return $this->bank === null ? null : Bank::fromPersian($this->bank);
    }

    /**
     * @return array{value: string, bin: string, bank: ?string}
     */
    public function jsonSerialize(): array
    {
        return [
            'value' => $this->value,
            'bin'   => $this->bin,
            'bank'  => $this->bank,
        ];
    }
}
