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