function facts(req) {
    let url = '/';
    try {
        url = new URL(req.url ?? '/', 'http://localhost').href;
    }
    catch {
        url = '/';
    }
    return {
        url,
        method: req.method ?? 'GET',
        headers: (req.headers ?? {}),
    };
}
function rejectionOf(admission) {
    return 'rejection' in admission ? admission.rejection : undefined;
}
/**
 * Resolve the credential-verifier sub-service of DSH Connection.
 *
 * DSH 0.3 names this associated service `connection.authentication`
 * (Cordis dotted key); DSH 0.4 renames it to `connection:authentication`
 * (colon key) while keeping the dotted property access on the handle.
 * Look up the new key first and fall back to the old one (and then to the
 * handle's own property) so one build runs on both generations.
 */
export function resolveConnectionAuthentication(ctx) {
    for (const key of ['connection:authentication', 'connection.authentication']) {
        try {
            const candidate = ctx.get(key);
            if (candidate && typeof candidate === 'object')
                return candidate;
        }
        catch { /* An unknown key on an older Cordis must not abort the lookup. */ }
    }
    const connection = ctx.get('connection');
    return connection && connection.authentication && typeof connection.authentication === 'object'
        ? connection.authentication
        : undefined;
}
/** Build a rejection check for the Connection services present on this runtime. */
export function createRequestRejection(connection, authentication) {
    if (typeof connection.requestRejection === 'function') {
        return req => connection.requestRejection(req);
    }
    if (typeof authentication?.authenticate === 'function') {
        return req => rejectionOf(authentication.authenticate(facts(req)));
    }
    if (typeof connection.admit === 'function') {
        return req => rejectionOf(connection.admit(facts(req)));
    }
    return undefined;
}
//# sourceMappingURL=browser-auth.js.map