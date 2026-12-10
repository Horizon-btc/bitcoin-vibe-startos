import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { current as knots } from 'bitcoin-knots-startos/startos/versions/current'
import { sdk } from '../sdk'
import { rootDir } from '../utils'
import { moveLegacyWallets } from '../walletLayout'

const moveWallets = () => moveLegacyWallets(sdk.volumes.main.path, rootDir)

export const current = VersionInfo.of({
  version: '#vibe:29.5.1:3',
  releaseNotes: {
    en_US: `Wallets using the default location move into the wallets folder, so backups keep wallets named after blockchain data folders and keep wallet journals. Backups no longer include the temporary chainstate and download of Download UTXO Snapshot. After a restore, Download UTXO Snapshot is offered again until the node has synced.`,
  },
  migrations: {
    up: moveWallets,
    // Older releases also default to wallets/ when it exists.
    down: async ({ effects }) => {},
    other: {
      // `#knotsrdts` (the "Bitcoin Knots plus BIP-110" build) is being
      // retired. Users on it can move here; preserve their RDTS acceptance
      // so the consensusrules critical-task gate doesn't re-fire. No
      // `down` — `#knotsrdts` is being de-listed, so the inverse path
      // can't be selected by a user.
      ['^#knotsrdts:29.3']: {
        up: moveWallets,
      },
      [knots.options.version]: {
        up: moveWallets,
        down: async ({ effects }) => {},
      },
    },
  },
}).satisfies(knots.options.version)
