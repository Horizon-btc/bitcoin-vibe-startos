import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'bitcoind',
  title: 'Bitcoin Vibes',
  license: 'MIT',
  donationUrl: null,
  packageRepo: 'https://github.com/horizon-btc/bitcoin-vibe-startos',
  upstreamRepo: 'https://github.com/bitcoinvibe/bitcoin',
  marketingUrl: 'https://github.com/bitcoinvibe/bitcoin',
  description: { short, long },
  volumes: ['main'],
  images: {
    bitcoind: {
      source: {
        dockerBuild: {},
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
    proxy: {
      source: {
        dockerTag: 'ghcr.io/start9labs/btc-rpc-proxy:v0.8.0',
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
    python: {
      source: {
        dockerTag: 'python:3.14.2-alpine',
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
  },
})
