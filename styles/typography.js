const size = {
  XS: 12,
  S: 16,
  M: 20,
  L: 24,
};

const letterSpacing = {
  S: 2,
  M: 5,
  L: 10,
};
const fontWeights = {
  Normal: 'normal',
  Bold: 'bold',
  W_100: '100',
  W_200: '200',
  W_300: '300',
  W_400: '400',
  W_500: '500',
  W_600: '600',
  W_700: '700',
  W_800: '800',
  W_900: '900',
};
const textAlign = {
  TEXT_ALIGN_AUTO: 'auto',
  TEXT_ALIGN_LEFT: 'left',
  TEXT_ALIGN_CENTER: 'center',
  TEXT_ALIGN_RIGHT: 'right',
  TEXT_ALIGN_JUSTIFY: 'justify',
};
const fontVariants = [
  undefined,
  'small-caps',
  'oldstyle-nums',
  'lining-nums',
  'tabular-nums',
  'proportional-nums',
];
const textTransformations = ['none', 'uppercase', 'lowercase', 'capitalize'];
export const typography = {size, letterSpacing, fontWeights, textAlign};
