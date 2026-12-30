/** The site's fonts as one block of CSS, for pictures made outside the site. */
import { readFileSync, readdirSync } from 'node:fs';
const font = (family, pkg, style = 'normal', weight = '100 900') => {
  const [name, want] = pkg.split('#'); const dir = `node_modules/${name}/files`;
  const f = readdirSync(dir).find((n) => n.endsWith('.woff2') && n.includes(want));
  if (!f) throw new Error(`No font file for ${pkg}`);
  return `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(`${dir}/${f}`).toString('base64')})}`;
};
export const fontCss = () => [font('Caprasimo', '@fontsource/caprasimo#latin-400'), font('Unbounded Variable', '@fontsource-variable/unbounded#unbounded-latin-wght'), font('Barlow Condensed', '@fontsource/barlow-condensed#latin-800-italic', 'italic', '800'), font('Special Elite', '@fontsource/special-elite#latin-400'), font('Kalam', '@fontsource/kalam#kalam-latin-700', 'normal', '700'), font('Bodoni Moda Variable', '@fontsource-variable/bodoni-moda#latin-wght-italic', 'italic'), font('Anek Devanagari Variable', '@fontsource-variable/anek-devanagari#devanagari-wght'), font('Dela Gothic One', '@fontsource/dela-gothic-one#dela-gothic-one-latin-400'), font('Schibsted Grotesk Variable', '@fontsource-variable/schibsted-grotesk#schibsted-grotesk-latin-wght-normal')].join('');
