@props(['name', 'role'])

<div x-data="printerCard" class="group flex flex-row overflow-hidden rounded-panel transition">
    <div class="size-32 shrink-0 overflow-hidden rounded-panel">
        <svg viewBox="0 0 128 128" role="img" aria-label="{{ $name }}"
             class="size-full transition-transform duration-300 ease-in-out group-hover:scale-105">
            <rect width="128" height="128" fill="#e4e6e9"/>
            <rect x="40" y="10" width="48" height="14" rx="7" class="fill-gray-300"/>
            <rect x="46" y="13" width="36" height="8" rx="4" class="fill-brand"/>
            <rect x="20" y="22" width="88" height="92" rx="8" class="fill-gray-800"/>
            <rect x="28" y="30" width="72" height="60" rx="4" class="fill-gray-600"/>
            <path d="M30 34h10L30 48z" class="fill-white/10"/>
            <g x-ref="gantry">
                <rect x="30" y="42" width="68" height="3" rx="1.5" class="fill-gray-400"/>
                <g x-ref="head">
                    <rect x="56" y="37" width="16" height="13" rx="2" class="fill-gray-900"/>
                    <path d="M61 50h6l-3 5z" class="fill-gray-300"/>
                </g>
            </g>
            <rect x-ref="object" x="52" y="81" width="24" height="1" rx="1" class="fill-brand"/>
            <rect x-ref="layer" x="52" y="79.4" width="0" height="1.6" class="fill-purple-500"/>
            <rect x="32" y="82" width="64" height="4" rx="2" class="fill-gray-400"/>
            <rect x="28" y="96" width="34" height="12" rx="3" class="fill-gray-900"/>
            <rect x="37" y="99" width="4" height="6" rx="2" class="fill-emerald-200"/>
            <rect x="49" y="99" width="4" height="6" rx="2" class="fill-emerald-200"/>
            <circle cx="92" cy="102" r="4" class="fill-gray-700"/>
        </svg>
    </div>

    <div class="flex min-w-0 flex-col justify-center p-4">
        <div class="text-base leading-tight font-bold text-gray-800">{{ $name }}</div>
        <div class="mt-1 text-sm leading-snug text-muted">{{ $role }}</div>

        <div class="mt-1 flex h-8 items-center sm:mt-2">
            <x-ui.badge x-cloak size="xs" class="gap-1.5 tabular-nums" data-done="{{ __('components.team.printer_done') }}" x-ref="badge">
                <span class="size-1.5 rounded-full bg-brand"></span>
                <span x-text="status"></span>
            </x-ui.badge>
        </div>
    </div>
</div>
