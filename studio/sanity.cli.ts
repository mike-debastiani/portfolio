import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'dn63o2e7',
    dataset: 'development'
  },
  deployment: {
    appId: 'uiscdnv93i56nzik6my488mb',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  }
})
