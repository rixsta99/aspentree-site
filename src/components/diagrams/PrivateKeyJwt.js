import React from "react";
import { Sequence } from "./parts";

// External partner gateway: client ingress auth, gateway enforcement, certificate-based JWT exchange, delivery.
const PrivateKeyJwt = ({ thumb }) => (
  <Sequence
    thumb={thumb}
    width={1200}
    title="Private Key JWT gateway sequence"
    desc="A partner client gets an OAuth2 token and calls the API gateway, which authorises the token. The integration service signs a JWT assertion with its private key, exchanges it for an access token at the enterprise directory, then pushes to or reads from the target API."
    participants={[
      { id: "client", title: "Client system", sub: "Servicing partner", tone: "ext" },
      { id: "waf", title: "WAF / ingress" },
      { id: "idp", title: "Identity provider" },
      { id: "gw", title: "API gateway", tone: "acc" },
      { id: "auth", title: "Auth service" },
      { id: "int", title: "Integration service", tone: "acc" },
      { id: "dir", title: "Enterprise directory", sub: "OAuth / identity" },
      { id: "api", title: "Target API", sub: "SaaS platform", tone: "ext" },
    ]}
    groups={[
      { label: "API gateway layer", from: "waf", to: "int" },
      { label: "SaaS platform", from: "api", to: "api" },
    ]}
    rows={[
      { section: "1 · Client ingress authentication" },
      { from: "client", to: "idp", label: "Request OAuth2 token" },
      { from: "idp", to: "client", label: "JWT access token", reply: true },
      { section: "2 · API gateway enforcement" },
      { from: "client", to: "waf", label: "Call API · Bearer <JWT>" },
      { from: "waf", to: "gw", label: "Forward request" },
      {
        frame: "auth",
        label: "Gateway token authoriser",
        from: "idp",
        to: "int",
        rows: [
          { from: "gw", to: "auth", label: "Invoke token authoriser" },
          { from: "auth", to: "idp", label: "Validate claims and signature" },
          { from: "idp", to: "auth", label: "Token valid", reply: true },
          { from: "auth", to: "gw", label: "Access granted", reply: true },
          { from: "gw", to: "int", label: "Forward request" },
        ],
      },
      { from: "gw", to: "client", label: "401 Unauthorised (if denied)", reply: true },
      { section: "3 · Certificate-based JWT exchange" },
      { from: "int", to: "int", label: "Build assertion header and claims" },
      { from: "int", to: "int", label: "Sign with private key (secrets store)" },
      { from: "int", to: "dir", label: ["POST /token", "client_credentials · jwt-bearer assertion"] },
      {
        frame: "alt",
        label: "Assertion valid",
        from: "int",
        to: "api",
        rows: [
          { from: "dir", to: "dir", label: "Match certificate thumbprint" },
          { from: "dir", to: "int", label: "200 OK · access token", reply: true },
        ],
        branches: [{ label: "Assertion invalid", rows: [{ from: "dir", to: "int", label: "400 / 401 client assertion error", reply: true }] }],
      },
      { note: ["Assertion: key ID (thumbprint), algorithm, issuer,", "subject, audience, expiry, unique JTI"], at: "int", w: 310 },
      { section: "4 · Payload delivery" },
      {
        frame: "alt",
        label: "Asynchronous push",
        from: "client",
        to: "api",
        rows: [
          { from: "int", to: "api", label: "POST /resource/send · Bearer <token>" },
          { from: "int", to: "client", label: "202 Accepted", reply: true },
        ],
        branches: [
          {
            label: "Synchronous read and state update",
            rows: [
              { from: "int", to: "api", label: "GET /resource/items" },
              { from: "api", to: "int", label: "200 OK · item list", reply: true },
              {
                frame: "loop",
                label: "Each item",
                from: "int",
                to: "api",
                rows: [
                  { from: "int", to: "api", label: "PATCH /resource/items/{id} · processed" },
                  { from: "api", to: "int", label: "200 OK", reply: true },
                ],
              },
              { from: "int", to: "client", label: "Response payload", reply: true },
            ],
          },
        ],
      },
    ]}
  />
);

export default PrivateKeyJwt;
