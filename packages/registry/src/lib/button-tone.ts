// Internal — not re-exported from the package barrel.
//
// One-colour solid look (progressive enhancement), shared by Button and
// SplitButton so both render the same tone. Where relative colour syntax is
// supported, hover, pressed, the bottom-half shade and the inset edges are all
// derived from the variant's single `--btn-base` token (see the `btn-tone`
// utility in styles.css). Other browsers ignore every `relative-color:` class
// and keep the plain fallback classes beside them.
export const SOLID_TONE =
  'btn-tone relative-color:bg-(image:--btn-gradient) relative-color:shadow-(--btn-shadow) relative-color:hover:bg-(--btn-hover) relative-color:hover:shadow-(--btn-shadow) relative-color:active:bg-(--btn-active) relative-color:active:bg-(image:--btn-gradient-pressed) relative-color:active:shadow-(--btn-shadow-pressed) relative-color:disabled:shadow-none';
