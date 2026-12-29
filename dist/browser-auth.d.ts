/**
 * Browser-session admission bridge across DSH Connection generations.
 *
 * DSH 0.2 exposed `connection.requestRejection(req)` (a numeric status or
 * undefined). DSH 0.3 removed it in favour of the
 * `connection.authentication` provider registry, where `authenticate(facts)`
 * answers `{ rejection: status }` or an admitted peer. Both shapes are accepted
 * here so the plugin keeps working on 0.2.x while running on 0.3.x.
 */
import type { IncomingMessage } from 'node:http';
export type RequestRejection = (req: IncomingMessage) => number | undefined;
export interface AdmissionRequest {
    url: string;
    method: string;
    headers: Record<string, unknown>;
}
export interface ConnectionLike {
    requestRejection?(req: unknown): number | undefined;
    admit?(facts: AdmissionRequest): {
        rejection?: number;
    } | {
        peer?: unknown;
    };
}
export interface AuthenticationLike {
    authenticate?(facts: AdmissionRequest): {
        rejection?: number;
    } | {
        peer?: unknown;
    };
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
export declare function resolveConnectionAuthentication(ctx: {
    get(name: string): unknown;
}): AuthenticationLike | undefined;
/** Build a rejection check for the Connection services present on this runtime. */
export declare function createRequestRejection(connection: ConnectionLike, authentication?: AuthenticationLike): RequestRejection | undefined;
