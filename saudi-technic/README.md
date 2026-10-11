# React + Vite

## Contact form email

The contact form sends submissions to `fawzi@saudi-technic.com` by default through the
serverless function in `api/emailsender.js`. Deploy the project on Vercel (or a
platform that supports this API-function format) and configure these environment
variables for the deployment:

- `GMAIL_USER`: the Gmail account used to send messages
- `GMAIL_APP_PASSWORD`: an app password for that Gmail account
- `TO_EMAIL` (optional): overrides the default recipient, if you want to send
  submissions elsewhere

The Gmail account must have 2-Step Verification enabled to create an app
password. Keep these credentials server-side; do not add them to client-side
`VITE_` variables. The plain Vite development server does not run the `api/`
function, so verify email delivery from a deployment that supports the function.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
