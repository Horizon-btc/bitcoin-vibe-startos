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
  volumes: ['main', 'public'],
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
        dockerTag:
          'paulscode/btc-rpc-proxy:v0.8.5-blake2b.1@sha256:6f94e7f16a9e3a3d899828eaad50a319ef2958bdc60c778541caee6c1d6bb496',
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
