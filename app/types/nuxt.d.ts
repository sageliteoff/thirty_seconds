import type { DIContainer } from '~/core/lib/di-container'
import type { UserService } from '~/core/services/user.service'

declare module '#app' {
  interface NuxtApp {
    $container: DIContainer
    $services: {
      user: () => UserService
      // Add more service types here as you create them
    }
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $container: DIContainer
    $services: {
      user: () => UserService
      // Add more service types here as you create them
    }
  }
}

export {}

