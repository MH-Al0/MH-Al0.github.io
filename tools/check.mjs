import Assert123 from 'node:assert/strict'
import { readFileSync as Read123 } from 'node:fs'
import { createHash as CreateHash123 } from 'node:crypto'

const Root123 = new URL('../', import.meta.url)
const Text123 = File123 => Read123(new URL(File123, Root123), 'utf8').replaceAll('\r\n', '\n')
const Flight123 = JSON.parse(Text123('tools/flight.json'))
const Css123 = Text123('style.css')
const Range123 = Flight123.at(-1)[1]
const Height123 = Math.max(...Flight123.map(Row123 => Row123[2]))

function CheckChart123() {
    Assert123.deepEqual(Flight123[0], [0, 0, 0])
    Assert123.equal(Flight123.at(-1)[2], 0)
    for (const [Index123, Point123] of Flight123.entries()) {
        Assert123.ok(Point123.length === 3 && Point123.every(Number.isFinite))
        if (Index123 === 0) continue
        const Previous123 = Flight123[Index123 - 1]
        Assert123.ok(Point123[0] > Previous123[0] && Point123[1] > Previous123[1])
    }
    const Markers123 = [...Css123.matchAll(/\.(at-\d+|peak) \{ left: ([\d.]+)%; top: ([\d.]+)/g)]
    Assert123.equal(Markers123.length, 5)
    for (const [, Name123, Left123, Top123] of Markers123) {
        const Point123 = Flight123.find(([Time123, , Y123]) =>
            Name123 === 'peak' ? Y123 === Height123 : Name123 === `at-${Time123}`
        )
        Assert123.ok(Point123, Name123)
        Assert123.ok(Math.abs(100 * Point123[1] / Range123 - Number(Left123)) < .001, Name123)
        Assert123.ok(Math.abs(100 * (1 - Point123[2] / Height123) - Number(Top123)) < .001, Name123)
    }
    const Scales123 = [...Css123.matchAll(/aspect-ratio: ([\d.]+)/g)].map(Match123 =>
        Number((Number(Match123[1]) * Height123 / Range123).toFixed(4))
    )
    Assert123.deepEqual(Scales123, [11, 7])
}

function CheckPage123(File123, Lang123) {
    const Html123 = Text123(File123)
    for (const Asset123 of ['style.css', 'favicon.svg']) {
        const Version123 = CreateHash123('sha256').update(Text123(Asset123)).digest('hex').slice(0, 12)
        Assert123.ok(Html123.includes(`href="/${Asset123}?v=${Version123}"`), `Stale ${Asset123} in ${File123}`)
    }
    const Ids123 = [...Html123.matchAll(/\sid="([^"]+)"/g)].map(Match123 => Match123[1])
    Assert123.equal(new Set(Ids123).size, Ids123.length, 'Duplicate ID')
    for (const [, Target123] of Html123.matchAll(/(?:href="#|aria-controls="|aria-labelledby=")([^"]+)"/g)) {
        Assert123.ok(Ids123.includes(Target123), Target123)
    }
    const Script123 = Html123.match(/<script>([\s\S]*?)<\/script>/)[1]
    const Digest123 = CreateHash123('sha256').update(Script123).digest('base64')
    Assert123.ok(Html123.includes(`script-src 'sha256-${Digest123}'`))
    Assert123.doesNotMatch(Html123, /unsafe-inline|unsafe-eval|innerHTML|<script\s+src=/)
    const Image123 = `assets/apogee-${Lang123}.png`
    const Bytes123 = Read123(new URL(Image123, Root123))
    Assert123.deepEqual([Bytes123.readUInt32BE(16), Bytes123.readUInt32BE(20)], [1200, 630])
    for (const Key123 of ['og:image', 'twitter:image']) {
        Assert123.ok(Html123.includes(`"${Key123}" content="https://mh-al0.github.io/${Image123}"`))
    }
    return Ids123
}

CheckChart123()
Assert123.deepEqual(CheckPage123('index.html', 'fr'), CheckPage123('en/index.html', 'en'))
