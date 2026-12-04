import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { current as knots } from 'bitcoin-knots-startos/startos/versions/current'

export const current = VersionInfo.of({
  version: '#vibe:29.5.1:2',
  releaseNotes: {
    en_US: `Initial release at commit def468a6da8652f2b6fb140c4f12e07762304bf7`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
    other: {
      // `#knotsrdts` (the "Bitcoin Knots plus BIP-110" build) is being
      // retired. Users on it can move here; preserve their RDTS acceptance
      // so the consensusrules critical-task gate doesn't re-fire. No
      // `down` — `#knotsrdts` is being de-listed, so the inverse path
      // can't be selected by a user.
      ['^#knotsrdts:29.3']: {
        up: async ({ effects }) => {},
      },
      [knots.options.version]: {
        up: async ({ effects }) => {},
        down: async ({ effects }) => {},
      },
    },
  },
}).satisfies(knots.options.version)
