(() => {
    const VARIANTS = [
        ['01-schicht-fuer-schicht.html', 'Schicht für Schicht', 'Das Porträt druckt sich beim Überfahren selbst aus.'],
        ['02-kontakt-icons.html', 'Kontakt-Icons', 'Statt LinkedIn und E-Mail: Düse, Filament, WLAN.'],
        ['03-schiffchen-regen.html', 'Schiffchen-Regen', 'Dreimal aufs Porträt klicken, dann regnet es Testdrucke.'],
        ['04-filament-spur.html', 'Filament-Spur', 'Der Mauszeiger zieht einen Filamentfaden über die Seite.'],
        ['05-tippe-print.html', 'Tippe «print»', 'Wer «print» tippt, lässt die Überschrift neu drucken.'],
        ['06-live-status.html', 'Live-Status', 'Die Funktionszeile zeigt, was gerade gedruckt wird.'],
        ['07-steckbrief.html', 'Steckbrief', 'Klick auf die Karte öffnet das Personalblatt.'],
        ['08-team-drucken.html', 'Team drucken', 'Der Drucker druckt die Kolleginnen und Kollegen nach.'],
        ['09-konsole.html', 'Konsole', 'Ein Gruss in G-Code für alle, die in die Konsole schauen.'],
        ['10-filamentwechsel.html', 'Filamentwechsel', 'Filamentfarbe wählen, die Seite färbt sich um.'],
    ]

    const person = `<svg viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" fill="#e5e7eb"/><circle cx="64" cy="50" r="22" fill="#9ca3af"/><path d="M20 128c0-28 20-44 44-44s44 16 44 44z" fill="#9ca3af"/></svg>`

    const printer = `<svg viewBox="0 0 128 128" role="img" aria-label="BamBu X2D">
<rect width="128" height="128" fill="#f3f4f6"/>
<rect x="40" y="10" width="48" height="14" rx="7" fill="#d1d5db"/><rect class="obj" x="46" y="13" width="36" height="8" rx="4"/>
<rect x="20" y="22" width="88" height="92" rx="8" fill="#1f2937"/>
<rect x="28" y="30" width="72" height="60" rx="4" fill="#4b5563"/>
<rect x="28" y="30" width="72" height="60" rx="4" fill="#fff" opacity=".08"/>
<rect x="30" y="42" width="68" height="3" rx="1.5" fill="#9ca3af"/>
<g class="th"><rect x="56" y="37" width="16" height="13" rx="2" fill="#111827"/><path d="M61 50h6l-3 5z" fill="#d1d5db"/></g>
<rect class="obj" x="52" y="66" width="24" height="16" rx="2"/>
<path class="ln" d="M52 70h24M52 74h24M52 78h24" stroke="#fff" stroke-opacity=".25" stroke-width="1"/>
<rect x="32" y="82" width="64" height="4" rx="2" fill="#9ca3af"/>
<rect x="28" y="96" width="34" height="12" rx="3" fill="#111827"/>
<rect class="eye" x="37" y="99" width="4" height="6" rx="2" fill="#a7f3d0"/><rect class="eye" x="49" y="99" width="4" height="6" rx="2" fill="#a7f3d0"/>
<circle cx="92" cy="102" r="4" fill="#374151"/>
<path d="M30 34l10 0-10 14z" fill="#fff" opacity=".12"/>
</svg>`

    const icons = {
        spool: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>`,
        wifi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 9a13 13 0 0 1 18 0M6.5 12.5a8 8 0 0 1 11 0M10 16a3 3 0 0 1 4 0"/><circle cx="12" cy="19" r=".8" fill="currentColor"/></svg>`,
        temp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7"/></svg>`,
    }

    const file = location.pathname.split('/').pop()
    const idx = VARIANTS.findIndex(v => v[0] === file)

    const people = Array.from({ length: 5 }, () => `<div class="pc person"><div class="pc-img">${person}</div><div class="pc-body"><i class="sk n"></i><i class="sk r"></i><i class="sk l"></i></div></div>`).join('')

    const bar = idx < 0 ? '' : `<div class="sh"><div class="sh-in"><strong>Easter Egg ${idx + 1}/10</strong><nav><a href="index.html" title="Übersicht">↑</a>${VARIANTS.map((v, i) => `<a href="${v[0]}" title="${v[1]}"${i === idx ? ' aria-current="true"' : ''}>${i + 1}</a>`).join('')}</nav></div><div class="sh-meta"><b>${VARIANTS[idx][1]}</b><span id="sh-how"></span><button class="sh-fire" id="sh-fire" hidden>Auslösen</button></div></div>`

    document.body.insertAdjacentHTML('afterbegin', `${bar}
<header class="site-head"><b>codebar</b><span>Leistungen</span><span>Produkte</span><span class="on">Team</span><span>News</span><span>Kontakt</span></header>
<main class="frame">
<div class="ph"><h1 id="h1">Team</h1><p>Klein aus Überzeugung: Bei uns arbeitest du direkt mit den Menschen, die deine Lösung verstehen – und bauen.</p></div>
<section class="sec"><h2>Wie wir arbeiten</h2><p>Ein kleines Team, keine Zwischenebene: Wer dein Projekt baut, sitzt auch im Gespräch. Das spart einen Übersetzungsschritt und macht Zusagen verbindlich.</p></section>
<section class="sec"><h2>Mitarbeitende</h2><div class="grid" id="grid">${people}
<div class="pc" id="x2d"><div class="pc-img" id="x2d-img">${printer}</div><div class="pc-body"><div class="pc-name">BamBu X2D</div><div class="pc-role" id="x2d-role">3D-Drucker · Prototypen, Halterungen, Ersatzteile</div><div class="pc-links" id="x2d-links">${icons.spool}${icons.wifi}</div></div></div>
</div></section>
<div class="foot">codebar Solutions AG</div>
</main><div class="toast" id="toast" role="status"></div>`)

    const $ = id => document.getElementById(id)
    let toastTimer

    window.TB = {
        VARIANTS, icons, printer,
        card: $('x2d'), img: $('x2d-img'), role: $('x2d-role'), links: $('x2d-links'), h1: $('h1'),
        people: [...document.querySelectorAll('.person')],
        baseRole: $('x2d-role').textContent,
        how(text, fire) {
            if (!$('sh-how')) return
            $('sh-how').textContent = text
            if (fire) { $('sh-fire').hidden = false; $('sh-fire').onclick = fire; if (location.search === '?fire') setTimeout(fire, 300) }
        },
        toast(text, ms = 3200) {
            const t = $('toast')
            t.textContent = text
            t.classList.add('on')
            clearTimeout(toastTimer)
            toastTimer = setTimeout(() => t.classList.remove('on'), ms)
        },
    }
})()
