import yekanThin from '../assets/fonts/YekanBakh-Thin.woff'
import yekanLight from '../assets/fonts/YekanBakh-Light.woff'
import yekanRegular from '../assets/fonts/YekanBakh-Regular.woff'
import yekanSemiBold from '../assets/fonts/YekanBakh-SemiBold.woff'
import yekanBold from '../assets/fonts/YekanBakh-Bold.woff'
import yekanExtraBold from '../assets/fonts/YekanBakh-ExtraBold.woff'
import yekanBlack from '../assets/fonts/YekanBakh-Black.woff'
import yekanExtraBlack from '../assets/fonts/YekanBakh-ExtraBlack.woff'
import poppinsExtraBold from '../assets/fonts/PoppinsLatin-ExtraBold.ttf'

const fonts = [
  { family: 'Yekan Bakh', source: yekanThin, weight: '100' },
  { family: 'Yekan Bakh', source: yekanLight, weight: '300' },
  { family: 'Yekan Bakh', source: yekanRegular, weight: '400' },
  { family: 'Yekan Bakh', source: yekanSemiBold, weight: '600' },
  { family: 'Yekan Bakh', source: yekanBold, weight: '700' },
  { family: 'Yekan Bakh', source: yekanExtraBold, weight: '800' },
  { family: 'Yekan Bakh', source: yekanBlack, weight: '900' },
  { family: 'Yekan Bakh', source: yekanExtraBlack, weight: '950' },
  { family: 'Poppins Latin', source: poppinsExtraBold, weight: '800' },
]

for (const { family, source, weight } of fonts) {
  document.fonts.add(new FontFace(family, `url(${source})`, { weight, style: 'normal', display: 'swap' }))
}

// Typed properties let the Tailwind keyframes interpolate numeric progress.
if ('registerProperty' in CSS) {
  for (const name of ['--lighthouse-progress', '--workflow-progress']) {
    CSS.registerProperty({ name, syntax: '<number>', inherits: true, initialValue: '1' })
  }
}
