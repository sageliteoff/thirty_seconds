import services from '~/core/services'

export const useServices = () => {
  return {
    wordService: services.wordService,
    utils: services.utils
  }
}

