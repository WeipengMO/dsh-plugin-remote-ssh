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
  admit?(facts: AdmissionRequest): { rejection?: number } | { peer?: unknown };
}

export interface AuthenticationLike {
  authenticate?(facts: AdmissionRequest): { rejection?: number } | { peer?: unknown };
}

function facts(req: IncomingMessage): AdmissionRequest {
  let url = '/';
  try {
    url = new URL(req.url ?? '/', 'http://localhost').href;
  } catch {
    url = '/';
  }
  return {
    url,
    method: req.method ?? 'GET',
    headers: (req.headers ?? {}) as Record<string, unknown>,
  };
}

function rejectionOf(admission: { rejection?: number } | { peer?: unknown }): number | undefined {
  return 'rejection' in admission ? admission.rejection : undefined;
}

/** Build a rejection check for the Connection services present on this runtime. */
export function createRequestRejection(
  connection: ConnectionLike,
  authentication?: AuthenticationLike,
): RequestRejection | undefined {
  if (typeof connection.requestRejection === 'function') {
    return req => connection.requestRejection!(req);
  }
  if (typeof authentication?.authenticate === 'function') {
    return req => rejectionOf(authentication.authenticate!(facts(req)));
  }
  if (typeof connection.admit === 'function') {
    return req => rejectionOf(connection.admit!(facts(req)));
  }
  return undefined;
}
