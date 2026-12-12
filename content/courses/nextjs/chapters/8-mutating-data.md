---
{
  "title": "Mutating data",
  "excerpt": "Server Functions, forms, pending state, and a redirect that happens after the write.",
  "order": 8
}
---

Read [Mutating Data](https://nextjs.org/docs/app/getting-started/mutating-data) and [Server Actions](https://nextjs.org/docs/app/guides/server-actions).

## What to study

- A Server Function is an async function that runs on the server. In a form or a transition it is also called a Server Action
- `'use server'` on the function, or at the top of a file of actions
- Forms work in Server Components without JavaScript. In Client Components, submissions wait for hydration and then do not refresh the whole page
- You cannot define a Server Function inside a Client Component. Import it from a server file, or pass it as a prop
- `useActionState` for the result and the pending flag
- Optimistic UI and transitions, in the [interactive apps guide](https://nextjs.org/docs/app/guides/interactive-apps)
- After the write: `revalidatePath` or `revalidateTag`, then `redirect` if the user should leave the form. `redirect` throws, so revalidate first
- `cookies()` inside an action. Setting a cookie re-renders the current tree
- Security: anyone can POST to a Server Function. Check auth inside the function, not only in the button that called it
- The client runs actions one at a time. Do not use them as a parallel fetch API

## Lab

Add a form that creates a post. Show a pending label. Validate an empty title and return an error through `useActionState`. On success, revalidate `/blog` and redirect to the new post. Submit once with JavaScript disabled and confirm the Server Component form still posts.

## Before you move on

You can trace one mutation from the form to the database and back to the list the user sees.

Official reference: [forms](https://nextjs.org/docs/app/guides/forms) and the [`Form` component](https://nextjs.org/docs/app/api-reference/components/form).
