(() => {
    const Root123 = document.documentElement
    const Key123 = 'theme'
    const Scheme123 = window.matchMedia?.('(prefers-color-scheme: light)')
    const Modes123 = ['light', 'dark', 'system']
    const Color123 = document.querySelector('meta[name="theme-color"]')

    function ReadTheme123() {
        try {
            return localStorage.getItem(Key123)
        } catch {
            return null
        }
    }

    function ApplyTheme123(Value123) {
        const Mode123 = Modes123.includes(Value123) ? Value123 : 'dark'
        const Light123 = Mode123 === 'light' || (Mode123 === 'system' && Scheme123?.matches)
        Root123.dataset.theme = Light123 ? 'light' : 'dark'
        if (Color123) Color123.content = Light123 ? '#f4f3ef' : '#191a1c'
        return Mode123
    }

    const Initial123 = ApplyTheme123(ReadTheme123())

    function SetupTheme123() {
        const Select123 = document.getElementById('theme')
        if (!Select123) return
        Select123.value = Initial123
        Select123.parentElement.hidden = false
        Select123.addEventListener('change', () => {
            const Mode123 = ApplyTheme123(Select123.value)
            try {
                localStorage.setItem(Key123, Mode123)
            } catch {
                const Notice123 = document.getElementById('theme-notice')
                if (Notice123) Notice123.hidden = false
            }
        })
        Scheme123?.addEventListener?.('change', () => ApplyTheme123(Select123.value))
        window.addEventListener('storage', Event123 => {
            if (Event123.key === Key123 || Event123.key === null) {
                Select123.value = ApplyTheme123(Event123.newValue)
            }
        })
        window.addEventListener('pageshow', Event123 => {
            if (Event123.persisted) Select123.value = ApplyTheme123(ReadTheme123() ?? Select123.value)
        })
    }

    function SetupMenu123() {
        const Toggle123 = document.getElementById('menu')
        const Nav123 = document.getElementById('navigation')
        if (!Toggle123 || !Nav123) return
        const Close123 = () => Toggle123.setAttribute('aria-expanded', 'false')
        Toggle123.hidden = false
        Toggle123.addEventListener('click', Event123 => {
            const Opening123 = Toggle123.getAttribute('aria-expanded') !== 'true'
            Toggle123.setAttribute('aria-expanded', String(Opening123))
            if (Opening123 && !Event123.detail) Nav123.querySelector('a')?.focus()
        })
        Nav123.addEventListener('keydown', Event123 => {
            if (Toggle123.getAttribute('aria-expanded') !== 'true') return
            if (!['ArrowDown', 'ArrowUp'].includes(Event123.key)) return
            Event123.preventDefault()
            const Links123 = Array.from(Nav123.querySelectorAll('a'))
            const Next123 = Links123.indexOf(Event123.target) + (Event123.key === 'ArrowDown' ? 1 : -1)
            Links123[Next123]?.focus()
        })
        document.addEventListener('keydown', Event123 => {
            if (Event123.key !== 'Escape' || Toggle123.getAttribute('aria-expanded') !== 'true') return
            Close123()
            Toggle123.focus()
        })
        document.addEventListener('click', Event123 => {
            if (!Toggle123.contains(Event123.target)) Close123()
        })
        document.addEventListener('focusin', Event123 => {
            if (!Nav123.contains(Event123.target) && Event123.target !== Toggle123) Close123()
        })
    }

    function SetupProjects123() {
        const Toggle123 = document.getElementById('all-projects')
        const Archive123 = document.getElementById('archive')
        if (!Toggle123 || !Archive123) return
        function ShowArchive123(Expanded123) {
            Archive123.hidden = !Expanded123
            Toggle123.setAttribute('aria-expanded', String(Expanded123))
            Toggle123.textContent = Expanded123 ? Toggle123.dataset.less : Toggle123.dataset.more
        }
        Toggle123.hidden = false
        ShowArchive123(false)
        Toggle123.addEventListener('click', () => {
            ShowArchive123(Archive123.hidden)
            if (!Archive123.hidden) Archive123.querySelector('summary')?.focus()
        })
        function RevealProject123() {
            const Project123 = document.getElementById(location.hash.slice(1))
            if (!Project123?.matches('details.entry, #archive')) return
            if (Archive123.contains(Project123)) ShowArchive123(true)
            if (Project123.matches('details')) Project123.open = true
            Project123.querySelector('summary')?.focus({ preventScroll: true })
            Project123.scrollIntoView()
        }
        window.addEventListener('hashchange', RevealProject123)
        RevealProject123()
    }

    document.addEventListener('DOMContentLoaded', () => {
        SetupMenu123()
        SetupProjects123()
        SetupTheme123()
    })
})()
