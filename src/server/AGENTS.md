# Server

Place backend implementation, privileged data access, and secrets here. No module outside `src/server/` imports these files, even for types. Keep results serializable and validate untrusted inputs at the server-function boundary.

`wrapper/` is the only public seam: export TanStack Start `createServerFn` functions there. Client, route loaders, features, and shared code import those functions, not the implementation. A route loader is isomorphic and is not a security boundary; enforce authorization in each protected server function.
