/**
 * Not the login request domain. Platform Admin sends `panel.joorweb.com` from
 * the resolved context. A store sends only its own registry hostname. This
 * empty string is never written into the login body.
 */
export const loginDomain = ''
