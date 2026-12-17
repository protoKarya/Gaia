# Credential References

This public repository stores no credentials, account identifiers, recovery
instructions, passphrase conventions, or decryptable credential bundles.

`westgate_api_keys.json` contains opaque PocketBook handles only. A handle
names a capability; it never resolves to secret material from this repository.

All handles are currently `null` because earlier credential material appeared
in public Git history. They remain unusable until the provider credential has
been revoked or rotated and the replacement has been admitted directly into
Gaia's private librarian.

The librarian is the only component allowed to apply a credential to a
provider request. Gates receive typed capabilities and masked results, never
raw key values.
