// Colors palette source https://flatuicolors.com/palette/defo

const GREEN = '#28a745';
const ASBESTOS = '#7f8c8d';
const MARRON = '#dc3545';

const PROGRESS = '#ffc017';
const DANGER = '#dc3545';
const YELLOW = '#ffc107';
const WHITE = '#fff';
const TEXT_DARK = '#222';
const TEXT_GREY = '#6c757d';
const TEXT_LIGHT = '#777';
const BACKGROUND_GREY = '#f8f8f8';
const BACKGROUND_THEME_LIGHT = '#fbeded';
const TEXT_DESC = '#4a5568';
const common = {
  COMPLETE: GREEN,
  INPROGRESS: PROGRESS,
  CANCEL: DANGER,
};

const yellow = {
  // ...common,
  BACKGROUND: YELLOW,
  TEXT_DARK: TEXT_DARK,
  TEXT_DESC: TEXT_DESC,
  TEXT_LIGHT: TEXT_LIGHT,
  TEXT_COLOR: YELLOW,
  BACKGROUND_GREY: BACKGROUND_GREY,
  BACKGROUND_THEME_LIGHT: BACKGROUND_THEME_LIGHT,
  WHITE: WHITE,
};

const marron = {
  ...common,
  BACKGROUND: MARRON,
  TEXT_DARK: TEXT_DARK,
  TEXT_GREY: TEXT_GREY,
  TEXT_DESC: TEXT_DESC,
  TEXT_LIGHT: TEXT_LIGHT,
  TEXT_COLOR: MARRON,
  BACKGROUND_GREY: BACKGROUND_GREY,
  BACKGROUND_THEME_LIGHT: BACKGROUND_THEME_LIGHT,
  WHITE: WHITE,
};

export const colors = {yellow, marron};
