import { purgeCSSPlugin } from '@fullhuman/postcss-purgecss'
import autoprefixer from 'autoprefixer'

export default {
  plugins: [
    autoprefixer(),
    purgeCSSPlugin({
      content: [
        './layouts/*.html',
        './layouts/**/*.html',
        './assets/scripts/*.js',
        './assets/scripts/**/*.js',
        './themes/**/layouts/*.html',
        './themes/**/layouts/**/*.html',
        './themes/**/assets/scripts/*.js',
        './themes/**/assets/scripts/**/*.js',
      ],
      safelist: {
        standard: [/^algolia-autocomplete/, /^ds-dropdown-menu/],
        deep: [
          /highlight/,
          /services/,
          /carbon/,
          /table/,
          /code/,
          /template-grid/,
          /version-tag/,
          /turbo-banner__avatar/,
          /home-comparison__card/,
          /icon-card__icon/,
          /service/,
        ],
      },
    }),
  ],
}
