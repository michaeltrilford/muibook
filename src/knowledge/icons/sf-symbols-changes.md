# SF Symbols update • 12 December 2026

[Catalogue in Figma](https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=4063-20695) · [Reviewed Icons](https://www.figma.com/design/l0mt1lXu97XoHJCEdnrWLp/Mui-Design-System?node-id=3-3416) · [Snapshot](sf-symbols-26A5353q.tsv)

The installed SF Symbols 7.2 app (build 119) has 8,302 names after removing aliases. The reference artwork comes from macOS 27.0 build 26A5353q, with 8,478 ordered names. Of these, 8,186 names carried over, 116 resolve through new names and 176 are additional. No old name was left unresolved. This compares two installed sources. It does not assign an app version to the newer OS artwork or claim that retained names have identical shapes.

The catalogue covers monochrome Bold at Small scale. Each reference is a 36 px component with a 108 px alpha mask. The 661 restricted entries are grouped separately. Consult the SF Symbols inspector for permitted uses. Reference components stay private. Promote selected artwork through the Muibook icon skill before export. The existing 104 reviewed families include custom artwork, adaptations and a rotated ellipsis. An empty mapping means there is no verified direct mapping, even if a similar design exists.

## Active usage review

The reviewed mui-icon-accessibility maps to accessibility. The local CoreGlyphs restriction limits it to Apple Accessibility features and prohibits modification. All six descriptions flag this. Hold general-purpose export and review an independent design for that use. The artwork and instance connections are unchanged.

## Next update

1. Record the app version, build, OS version, build and review date. For the app use Metadata/name_availability.plist symbols minus Metadata/name_aliases.strings keys. For the OS use CoreGlyphs.bundle symbol_order.plist, name_aliases.strings, symbol_categories.plist and symbol_restrictions.strings.
2. Compare against the previous TSV by exact symbol name. Resolve missing keys through the new aliases before counting additions. Record renames and unexplained removals separately. Keep the previous snapshot and existing component IDs.
3. Compare restrictions, categories and alpha hashes independently. For reproducibility use AppKit NSImage(systemSymbolName:), 144 pt Bold, Small scale, monochrome, 1× RGBA at rounded-up intrinsic size. Crop to nonzero alpha. Draw at high interpolation into a centred 96 px fit on a transparent 108 × 108 px square. Hash the raw row-major 8-bit alpha bytes with SHA-256. Hash the original UTF-8 restriction string separately. Renderer changes can affect hashes. Inspect flagged pairs before revising reviewed artwork.
4. Add missing references, update names in place and review changed artwork against its mapped family at all display sizes. Preserve custom drawings and colour overrides. Log each addition, change, hold and retirement. Reconcile component counts and names, then update the Figma spec, snapshot and skill.

## Added names • 176

The 56 additions marked restricted require an Apple usage check.

- airpods.pro.gen1 (restricted)
- airpods.pro.gen1.chargingcase.wireless (restricted)
- airpods.pro.gen1.chargingcase.wireless.fill (restricted)
- airpods.pro.gen1.chargingcase.wireless.radiowaves.left.and.right (restricted)
- airpods.pro.gen1.chargingcase.wireless.radiowaves.left.and.right.fill (restricted)
- airpods.pro.gen1.left (restricted)
- airpods.pro.gen1.right (restricted)
- airpods.pro.gen3 (restricted)
- airpods.pro.gen3.chargingcase.wireless (restricted)
- airpods.pro.gen3.chargingcase.wireless.fill (restricted)
- airpods.pro.gen3.chargingcase.wireless.radiowaves.left.and.right (restricted)
- airpods.pro.gen3.chargingcase.wireless.radiowaves.left.and.right.fill (restricted)
- airpods.pro.gen3.left (restricted)
- airpods.pro.gen3.right (restricted)
- alarm.badge.exclamationmark
- alarm.badge.exclamationmark.fill
- alarm.badge.minus
- alarm.badge.minus.fill
- alarm.badge.xmark
- alarm.badge.xmark.fill
- alarm.slash
- alarm.slash.fill
- app.slash
- app.slash.fill
- apps.ipad.badge.exclamationmark (restricted)
- apps.iphone.badge.exclamationmark (restricted)
- arrowtriangle.backward.leadingside.rectangle
- arrowtriangle.forward.trailingside.rectangle
- arrowtriangle.left.inset.filled.leftthird.rectangle
- arrowtriangle.left.leftside.rectangle
- arrowtriangle.right.inset.filled.rightthird.rectangle
- arrowtriangle.right.rightside.rectangle
- backward.bubble
- backward.bubble.fill
- backward.bubble.fill.rtl
- backward.bubble.rtl
- bubble.left.and.heart.bubble.right
- bubble.left.and.heart.bubble.right.fill
- calendar.day
- car.card
- car.card.fill
- cellularbars.short.cellularbars
- exclamationmark.viewfinder
- figure.2.ascending
- figure.2.descending
- figure.stand.and.figure.teen
- figure.teen
- figure.teen.and.lock
- figure.teen.and.lock.fill
- figure.teen.and.lock.open
- figure.teen.and.lock.open.fill
- globe.and.person
- hammer.slash
- hammer.slash.fill
- hifispeaker.2.badge.checkmark
- hifispeaker.2.badge.checkmark.fill
- hifispeaker.2.badge.checkmark.fill.rtl
- hifispeaker.2.badge.checkmark.rtl
- hifispeaker.2.badge.exclamationmark
- hifispeaker.2.badge.exclamationmark.fill
- hifispeaker.and.homepod.badge.checkmark (restricted)
- hifispeaker.and.homepod.badge.checkmark.fill (restricted)
- hifispeaker.and.homepod.badge.checkmark.fill.rtl (restricted)
- hifispeaker.and.homepod.badge.checkmark.rtl (restricted)
- hifispeaker.and.homepod.badge.exclamationmark (restricted)
- hifispeaker.and.homepod.badge.exclamationmark.fill (restricted)
- hifispeaker.and.homepod.mini.badge.checkmark (restricted)
- hifispeaker.and.homepod.mini.badge.checkmark.fill (restricted)
- hifispeaker.and.homepod.mini.badge.checkmark.fill.rtl (restricted)
- hifispeaker.and.homepod.mini.badge.checkmark.rtl (restricted)
- hifispeaker.and.homepod.mini.badge.exclamationmark (restricted)
- hifispeaker.and.homepod.mini.badge.exclamationmark.fill (restricted)
- hifispeaker.badge.checkmark
- hifispeaker.badge.checkmark.fill
- hifispeaker.badge.checkmark.fill.rtl
- hifispeaker.badge.checkmark.rtl
- hifispeaker.badge.exclamationmark
- hifispeaker.badge.exclamationmark.fill
- homepod.2.badge.checkmark (restricted)
- homepod.2.badge.checkmark.fill (restricted)
- homepod.2.badge.checkmark.fill.rtl (restricted)
- homepod.2.badge.checkmark.rtl (restricted)
- homepod.2.badge.exclamationmark (restricted)
- homepod.2.badge.exclamationmark.fill (restricted)
- homepod.and.homepod.mini.badge.checkmark (restricted)
- homepod.and.homepod.mini.badge.checkmark.fill (restricted)
- homepod.and.homepod.mini.badge.checkmark.fill.rtl (restricted)
- homepod.and.homepod.mini.badge.checkmark.rtl (restricted)
- homepod.and.homepod.mini.badge.exclamationmark (restricted)
- homepod.and.homepod.mini.badge.exclamationmark.fill (restricted)
- homepod.badge.exclamationmark (restricted)
- homepod.badge.exclamationmark.fill (restricted)
- homepod.mini.2.badge.checkmark (restricted)
- homepod.mini.2.badge.checkmark.fill (restricted)
- homepod.mini.2.badge.checkmark.fill.rtl (restricted)
- homepod.mini.2.badge.checkmark.rtl (restricted)
- homepod.mini.2.badge.exclamationmark (restricted)
- homepod.mini.2.badge.exclamationmark.fill (restricted)
- homepod.mini.badge.exclamationmark (restricted)
- homepod.mini.badge.exclamationmark.fill (restricted)
- info.app
- info.app.fill
- inset.filled.bubble
- inset.filled.leadinghalf.arrowtriangle.backward.rectangle
- inset.filled.leadingthird.rectangle.badge.xmark
- inset.filled.lefthalf.arrowtriangle.left.rectangle
- inset.filled.leftthird.rectangle.badge.xmark
- inset.filled.righthalf.arrowtriangle.right.rectangle
- inset.filled.rightthird.rectangle.badge.xmark
- inset.filled.square.dashed.micro
- inset.filled.trailinghalf.arrowtriangle.forward.rectangle
- inset.filled.trailingthird.rectangle.badge.xmark
- inset.left.half.filled.square.dashed.micro
- inset.left.half.square.dashed.micro
- inset.square.dashed.micro
- interface.window.dashed
- interface.window.on.rectangle.dashed
- interface.window.on.rectangle.dashed.rtl
- laptopcomputer.display.clean
- paintbrush.slash
- paintbrush.slash.fill
- person.badge.checkmark
- person.badge.checkmark.fill
- person.badge.checkmark.seal
- person.badge.checkmark.seal.fill
- person.badge.creditcard
- person.badge.creditcard.fill
- person.badge.gearshape
- person.badge.gearshape.fill
- person.badge.location
- person.badge.location.fill
- person.building.classical
- person.building.classical.fill
- person.number.sign.rectangle
- person.number.sign.rectangle.fill
- person.text.rectangle.badge.clock
- person.text.rectangle.badge.clock.fill
- photo.badge.questionmark
- photo.badge.questionmark.fill
- photo.slash
- photo.slash.fill
- pizza.slice
- pizza.slice.fill
- pl.button.horizontal
- pl.button.horizontal.fill
- play.bubble
- play.bubble.fill
- play.bubble.fill.rtl
- play.bubble.rtl
- pr.button.horizontal
- pr.button.horizontal.fill
- recordingtape.badge
- ring.light
- scope.continuous
- siri.gen1 (restricted)
- siri.gen2 (restricted)
- square.dashed.micro
- squareshape.on.pattern.diagonalline
- star.calendar
- text.bubble.badge.sparkles
- text.bubble.badge.sparkles.fill
- text.bubble.badge.sparkles.fill.rtl
- text.bubble.badge.sparkles.rtl
- text.menu
- text.page.and.line.vertical.and.text.page
- text.page.and.line.vertical.and.text.page.rtl
- vent.airflow.diffused
- vent.airflow.focused
- vent.airflow.manual
- vent.airflow.oscillating
- video.badge.questionmark (restricted)
- video.badge.questionmark.ar (restricted)
- video.badge.questionmark.fill (restricted)
- video.badge.questionmark.fill.ar (restricted)
- xmark.interface.window
- xmark.viewfinder

## Renamed • 116

| Previous | Current |
| --- | --- |
| arrowtriangle.backward.inset.filled.trailingthird.rectangle | arrowtriangle.backward.inset.filled.leadingthird.rectangle |
| australiandollarsign.bank.building | australiandollarsign.building.classical |
| australiandollarsign.bank.building.fill | australiandollarsign.building.classical.fill |
| australsign.bank.building | australsign.building.classical |
| australsign.bank.building.fill | australsign.building.classical.fill |
| bahtsign.bank.building | bahtsign.building.classical |
| bahtsign.bank.building.fill | bahtsign.building.classical.fill |
| bitcoinsign.bank.building | bitcoinsign.building.classical |
| bitcoinsign.bank.building.fill | bitcoinsign.building.classical.fill |
| brazilianrealsign.bank.building | brazilianrealsign.building.classical |
| brazilianrealsign.bank.building.fill | brazilianrealsign.building.classical.fill |
| building.columns | building.classical.columns |
| building.columns.circle | building.classical.columns.circle |
| building.columns.fill | building.classical.columns.fill |
| cedisign.bank.building | cedisign.building.classical |
| cedisign.bank.building.fill | cedisign.building.classical.fill |
| centsign.bank.building | centsign.building.classical |
| centsign.bank.building.fill | centsign.building.classical.fill |
| chineseyuanrenminbisign.bank.building | chineseyuanrenminbisign.building.classical |
| chineseyuanrenminbisign.bank.building.fill | chineseyuanrenminbisign.building.classical.fill |
| coloncurrencysign.bank.building | coloncurrencysign.building.classical |
| coloncurrencysign.bank.building.fill | coloncurrencysign.building.classical.fill |
| cruzeirosign.bank.building | cruzeirosign.building.classical |
| cruzeirosign.bank.building.fill | cruzeirosign.building.classical.fill |
| danishkronesign.bank.building | danishkronesign.building.classical |
| danishkronesign.bank.building.fill | danishkronesign.building.classical.fill |
| dollarsign.bank.building | dollarsign.building.classical |
| dollarsign.bank.building.fill | dollarsign.building.classical.fill |
| dongsign.bank.building | dongsign.building.classical |
| dongsign.bank.building.fill | dongsign.building.classical.fill |
| eurosign.bank.building | eurosign.building.classical |
| eurosign.bank.building.fill | eurosign.building.classical.fill |
| eurozonesign.bank.building | eurozonesign.building.classical |
| eurozonesign.bank.building.fill | eurozonesign.building.classical.fill |
| florinsign.bank.building | florinsign.building.classical |
| florinsign.bank.building.fill | florinsign.building.classical.fill |
| francsign.bank.building | francsign.building.classical |
| francsign.bank.building.fill | francsign.building.classical.fill |
| guaranisign.bank.building | guaranisign.building.classical |
| guaranisign.bank.building.fill | guaranisign.building.classical.fill |
| hryvniasign.bank.building | hryvniasign.building.classical |
| hryvniasign.bank.building.fill | hryvniasign.building.classical.fill |
| indianrupeesign.bank.building | indianrupeesign.building.classical |
| indianrupeesign.bank.building.fill | indianrupeesign.building.classical.fill |
| inset.filled.rectangle.and.person.filled | inset.filled.rectangle.and.person |
| inset.filled.rectangle.and.person.filled.slash | inset.filled.rectangle.and.person.slash |
| inset.filled.rectangle.and.person.filled.slash.rtl | inset.filled.rectangle.and.person.slash.rtl |
| keyboard.macwindow | keyboard.interface.window |
| kipsign.bank.building | kipsign.building.classical |
| kipsign.bank.building.fill | kipsign.building.classical.fill |
| larisign.bank.building | larisign.building.classical |
| larisign.bank.building.fill | larisign.building.classical.fill |
| lirasign.bank.building | lirasign.building.classical |
| lirasign.bank.building.fill | lirasign.building.classical.fill |
| macpro.gen3.badge.ckeckmark | macpro.gen3.badge.checkmark |
| macpro.gen3.badge.ckeckmark.fill | macpro.gen3.badge.checkmark.fill |
| macwindow | interface.window |
| macwindow.and.pointer.arrow | interface.window.and.pointer.arrow |
| macwindow.and.pointer.arrow.rtl | interface.window.and.pointer.arrow.rtl |
| macwindow.badge.plus | interface.window.badge.plus |
| macwindow.on.rectangle | interface.window.on.rectangle |
| macwindow.on.rectangle.rtl | interface.window.on.rectangle.rtl |
| macwindow.stack | interface.window.stack |
| malaysianringgitsign.bank.building | malaysianringgitsign.building.classical |
| malaysianringgitsign.bank.building.fill | malaysianringgitsign.building.classical.fill |
| manatsign.bank.building | manatsign.building.classical |
| manatsign.bank.building.fill | manatsign.building.classical.fill |
| millsign.bank.building | millsign.building.classical |
| millsign.bank.building.fill | millsign.building.classical.fill |
| music.microphone | microphone.dynamic.on.stand |
| music.microphone.circle | microphone.dynamic.on.stand.circle |
| music.microphone.circle.fill | microphone.dynamic.on.stand.circle.fill |
| nairasign.bank.building | nairasign.building.classical |
| nairasign.bank.building.fill | nairasign.building.classical.fill |
| norwegiankronesign.bank.building | norwegiankronesign.building.classical |
| norwegiankronesign.bank.building.fill | norwegiankronesign.building.classical.fill |
| number | number.sign |
| number.circle | number.sign.circle |
| number.circle.fill | number.sign.circle.fill |
| number.square | number.sign.square |
| number.square.fill | number.sign.square.fill |
| numbersign | numero.sign |
| person.crop.badge.magnifyingglass | person.crop.circle.badge.magnifyingglass |
| person.crop.badge.magnifyingglass.fill | person.crop.circle.badge.magnifyingglass.fill |
| peruviansolessign.bank.building | peruviansolessign.building.classical |
| peruviansolessign.bank.building.fill | peruviansolessign.building.classical.fill |
| pesetasign.bank.building | pesetasign.building.classical |
| pesetasign.bank.building.fill | pesetasign.building.classical.fill |
| pesosign.bank.building | pesosign.building.classical |
| pesosign.bank.building.fill | pesosign.building.classical.fill |
| polishzlotysign.bank.building | polishzlotysign.building.classical |
| polishzlotysign.bank.building.fill | polishzlotysign.building.classical.fill |
| rublesign.bank.building | rublesign.building.classical |
| rublesign.bank.building.fill | rublesign.building.classical.fill |
| rupeesign.bank.building | rupeesign.building.classical |
| rupeesign.bank.building.fill | rupeesign.building.classical.fill |
| shekelsign.bank.building | shekelsign.building.classical |
| shekelsign.bank.building.fill | shekelsign.building.classical.fill |
| singaporedollarsign.bank.building | singaporedollarsign.building.classical |
| singaporedollarsign.bank.building.fill | singaporedollarsign.building.classical.fill |
| sterlingsign.bank.building | sterlingsign.building.classical |
| sterlingsign.bank.building.fill | sterlingsign.building.classical.fill |
| swedishkronasign.bank.building | swedishkronasign.building.classical |
| swedishkronasign.bank.building.fill | swedishkronasign.building.classical.fill |
| tengesign.bank.building | tengesign.building.classical |
| tengesign.bank.building.fill | tengesign.building.classical.fill |
| text.and.command.macwindow | text.and.command.interface.window |
| tugriksign.bank.building | tugriksign.building.classical |
| tugriksign.bank.building.fill | tugriksign.building.classical.fill |
| turkishlirasign.bank.building | turkishlirasign.building.classical |
| turkishlirasign.bank.building.fill | turkishlirasign.building.classical.fill |
| waveform.and.person.filled | waveform.and.person |
| wonsign.bank.building | wonsign.building.classical |
| wonsign.bank.building.fill | wonsign.building.classical.fill |
| yensign.bank.building | yensign.building.classical |
| yensign.bank.building.fill | yensign.building.classical.fill |
