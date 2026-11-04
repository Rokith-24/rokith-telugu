<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture
- Learning content lives in src/content/*.ts as plain data; progress/scheduling logic lives in src/lib/progress.ts (localStorage). Keep them separate so content can grow without touching logic.
- All exercise types render through src/components/ExerciseCard.tsx; add new exercises as data, not new UI.
- Course relationships live in src/content/curriculum.ts and reference vocabulary, grammar and exercise IDs; progress guards enforce lesson, checkpoint and final completion independently of page visits.
