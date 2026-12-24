import type { PageMetadata } from './components/route-metadata'

export const routeMetadata = {
  ai: { page: 'ai' },
  auth: { page: 'auth' },
  changelog: { page: 'changelog' },
  home: { page: 'home' },
  introduction: { page: 'introduction' },
  myPosts: { hideFooter: true, page: 'myPosts' },
  notFound: { page: 'notFound' },
  poetries: { page: 'poetries' },
  postEditor: { page: 'postEditor' },
  posts: { hideFooter: true, page: 'posts' },
  productIndex: { page: 'productIndex' },
  profile: { hideFooter: true, page: 'profile' },
  profileSetup: { page: 'profileSetup' },
  underDevelopment: { page: 'underDevelopment' },
} satisfies Record<string, PageMetadata>
