import { FileHelper, VersionInfo } from '@start9labs/start-sdk'
import { bitcoinConfFile } from '../fileModels/bitcoin.conf'
import { rpcBindingBeforeRest } from './rpcBinding'
import { current as knots } from 'bitcoin-knots-startos/startos/versions/current'

const bitcoinConfText = FileHelper.string(bitcoinConfFile.path)

export const current = VersionInfo.of({
  version: '#vibe:29.5.1:4',
  releaseNotes: {
    en_US: `Rebase on Bitcoin Knots package and update to commit ada29f1f772bf4af70558aaa9210eb8ecf89ba49`,
  },
  migrations: {
    up: async ({ effects }) => {},
    // Keep with the release that moves REST to `rpc-local` (see rpcBinding.ts).
    down: async ({ effects }) => {
      const conf = await bitcoinConfFile.read().once()
      await bitcoinConfText.update(effects, (text) =>
        text === null ? null : rpcBindingBeforeRest(text, !!conf?.prune),
      )
    },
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
